/*!
 * Alchemi Globe — vanilla WebGL spinning globe.
 * Renders the Alchemi flat world map (Gall stereographic projection) onto an
 * orthographic 3D sphere. No dependencies.
 *
 * Usage:
 *   <div id="globe" style="width:100%;aspect-ratio:1"></div>
 *   <script src="globe.js"></script>
 *   <script>AlchemiGlobe(document.getElementById('globe'), { texture: 'map-texture.png' });</script>
 */
(function () {
  'use strict';

  var VERT =
    'attribute vec2 a;' +
    'void main(){gl_Position=vec4(a,0.,1.);}';

  var FRAG = [
    '#ifdef GL_OES_standard_derivatives',
    '#extension GL_OES_standard_derivatives : enable',
    '#endif',
    'precision highp float;',
    'uniform vec2 uRes;',        // canvas size in px
    'uniform float uPhi;',       // current rotation (radians)
    'uniform float uTilt;',      // axial tilt (radians)
    'uniform sampler2D uMap;',
    // Inverse Gall-stereographic constants of the source map (1548x816 space):
    // x = (lon + 170) * 1548/360 ; y = C - K * tan(lat/2), C=497.5, K=537
    'const float MAP_C = 497.5;',
    'const float MAP_K = 537.0;',
    'const float MAP_H = 816.0;',
    'const vec3 OCEAN  = vec3(0.9608,0.9686,0.9765);', // #F5F7F9
    'const vec3 RIM    = vec3(0.8314,0.8667,0.8980);', // #D4DDE5
    'const vec3 GRAT   = vec3(0.0,0.4549,0.4078);',    // #007468
    'void main(){',
    '  float s = min(uRes.x,uRes.y);',
    '  vec2 p = (gl_FragCoord.xy - 0.5*uRes) / (0.5*s);',
    '  float R = 0.985;',                 // sphere radius in unit space
    '  float d = length(p);',
    '#ifdef GL_OES_standard_derivatives',
    '  float aa = fwidth(d);',
    '#else',
    '  float aa = 2.0/s;',
    '#endif',
    '  if (d > R + aa) { gl_FragColor = vec4(0.); return; }',
    '  float edge = smoothstep(R + aa, R - aa, d);',    // sphere coverage
    '  vec3 vn = vec3(p, sqrt(max(0., R*R - d*d)) ) / R;', // view-space normal
    '  vec3 n = vn;',
    // axial tilt (around x), then spin (around y)
    '  float ct = cos(uTilt), st = sin(uTilt);',
    '  n = vec3(n.x, ct*n.y - st*n.z, st*n.y + ct*n.z);',
    '  float cp = cos(uPhi), sp = sin(uPhi);',
    '  n = vec3(cp*n.x + sp*n.z, n.y, -sp*n.x + cp*n.z);',
    '  float lat = asin(clamp(n.y,-1.,1.));',
    '  float lon = atan(n.x, n.z);',                    // -pi..pi
    '  float u = fract((degrees(lon) + 170.0) / 360.0);',
    '  float v = (MAP_C - MAP_K * tan(lat*0.5)) / MAP_H;',
    '  vec3 col = (v < 0.0 || v > 1.0) ? OCEAN : texture2D(uMap, vec2(u, v)).rgb;',
    // faint graticule every 20 deg, matching the Figma render
    '  vec2 g = vec2(degrees(lon)/20.0, degrees(lat)/20.0);',
    '  vec2 gf = abs(fract(g) - 0.5);',
    '#ifdef GL_OES_standard_derivatives',
    '  vec2 gw = fwidth(g);',
    '#else',
    '  vec2 gw = vec2(0.01);',
    '#endif',
    '  vec2 gLine = smoothstep(vec2(0.5) - gw*1.2, vec2(0.5), gf);',
    '  float grat = max(gLine.x, gLine.y) * 0.06;',
    '  col = mix(col, GRAT, grat);',
    // subtle lighting: soft top-left light + edge falloff toward rim tone
    '  float light = 0.55 + 0.45 * dot(vn, normalize(vec3(-0.35,0.5,0.8)));',
    '  col *= mix(0.97, 1.03, clamp(light,0.,1.));',
    '  float fres = smoothstep(R*0.82, R, d);',
    '  col = mix(col, RIM, fres*0.35);',
    // 1.5px outer stroke ring
    '  float ring = smoothstep(3.0*aa, 1.5*aa, abs(d - (R - 1.5*aa)));',
    '  col = mix(col, RIM, ring*0.9);',
    '  gl_FragColor = vec4(col, 1.0) * edge;',
    '}'
  ].join('\n');

  function AlchemiGlobe(container, opts) {
    opts = opts || {};
    var speed = opts.speed != null ? opts.speed : 0.15; // rad/s
    var tilt = opts.tilt != null ? opts.tilt : -0.8;    // radians; matches Figma globe pose (146:9772)
    var phi = opts.phi != null ? opts.phi : 4.75;       // start facing Americas
    var texURL = opts.texture;
    if (!texURL) throw new Error('AlchemiGlobe: opts.texture (map image URL) is required');

    var canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%;';
    container.appendChild(canvas);

    var gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!gl) { container.removeChild(canvas); return null; }
    gl.getExtension('OES_standard_derivatives');

    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var uRes = gl.getUniformLocation(prog, 'uRes');
    var uPhi = gl.getUniformLocation(prog, 'uPhi');
    var uTilt = gl.getUniformLocation(prog, 'uTilt');

    // texture
    var tex = gl.createTexture();
    var texReady = false;
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); // wraps at antimeridian
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      texReady = true;
    };
    img.src = texURL;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      var w = container.clientWidth, h = container.clientHeight || w;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    var ro = new ResizeObserver(resize);
    ro.observe(container);

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var visible = true;
    var io = new IntersectionObserver(function (e) { visible = e[0].isIntersecting; });
    io.observe(container);

    // free drag: horizontal -> phi, vertical -> tilt, combined freely
    var dragging = false, lastX = 0, lastY = 0, velX = 0, velY = 0, idleAt = -1e9;
    var TILT_MAX = 1.5, RESUME_MS = 2000;
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      phi -= dx * 0.005; velX = -dx * 0.005;
      tilt = Math.max(-TILT_MAX, Math.min(TILT_MAX, tilt - dy * 0.005)); velY = -dy * 0.005;
    });
    canvas.addEventListener('pointerup', function () {
      dragging = false; canvas.style.cursor = 'grab';
      idleAt = performance.now();
    });

    var last = 0, raf = 0, destroyed = false;
    function frame(t) {
      if (destroyed) return;
      raf = requestAnimationFrame(frame);
      if (!texReady || !visible) { last = t; return; }
      var dt = Math.min((t - last) / 1000, 0.1); last = t;
      if (!dragging) {
        // auto-spin eases back in ~2s after the drag ends
        var since = t - idleAt - RESUME_MS;
        var spin = since < 0 ? 0 : Math.min(1, since / 1000);
        if (!reduced) phi += speed * dt * spin;
        phi += velX; velX *= 0.94; // drag inertia
        tilt = Math.max(-TILT_MAX, Math.min(TILT_MAX, tilt + velY)); velY *= 0.94;
        if (Math.abs(velX) < 1e-4) velX = 0;
        if (Math.abs(velY) < 1e-4) velY = 0;
      }
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uPhi, phi);
      gl.uniform1f(uTilt, tilt);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    raf = requestAnimationFrame(frame);

    return {
      destroy: function () {
        destroyed = true; cancelAnimationFrame(raf);
        ro.disconnect(); io.disconnect();
        container.removeChild(canvas);
      },
      setSpeed: function (s) { speed = s; }
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = AlchemiGlobe;
  else window.AlchemiGlobe = AlchemiGlobe;
})();
