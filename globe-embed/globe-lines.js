/*!
 * Alchemi Globe — "Globe with Overlaying Lines" variant (Figma node 347:10385).
 * Dark dot-matrix sphere + animated connection arcs. Vanilla JS, no dependencies.
 * Shares the flat-map texture (Gall stereographic) with globe-base.js — the
 * shader samples it as a land mask and lays dots on a latitude-row grid.
 *
 * Usage:
 *   <div id="globe" style="width:100%;aspect-ratio:1"></div>
 *   <script src="globe-lines.js"></script>
 *   <script>AlchemiGlobeLines(document.getElementById('globe'), { texture: 'map-texture-2k.png' });</script>
 */
(function () {
  'use strict';

  var VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

  var FRAG = [
    '#ifdef GL_OES_standard_derivatives',
    '#extension GL_OES_standard_derivatives : enable',
    '#endif',
    'precision highp float;',
    'uniform vec2 uRes;',
    'uniform float uPhi;',
    'uniform float uTilt;',
    'uniform float uDotStep;',   // dot row pitch in radians
    'uniform float uTheme;',     // 0 = dark, 1 = light background
    'uniform float uR;',         // sphere radius in unit space (inset)
    'uniform sampler2D uMap;',
    'const float MAP_C = 497.5;',   // Gall stereographic constants (1548x816 map space)
    'const float MAP_K = 537.0;',
    'const float MAP_H = 816.0;',
    'const vec3 SPHERE_D = vec3(0.137,0.149,0.149);', // #232626
    'const vec3 SPHERE_L = vec3(0.961,0.969,0.976);', // #F5F7F9
    'const vec3 DOT    = vec3(0.0,0.4549,0.4078);',   // #007468 (--alchemi-dark-aqua)
    // land mask via same inverse-Gall lookup as globe-base
    'float land(float lat, float lon){',
    '  float v = (MAP_C - MAP_K * tan(lat*0.5)) / MAP_H;',
    '  if (v < 0.0 || v > 1.0) return 0.0;',
    '  vec4 t = texture2D(uMap, vec2(fract((degrees(lon)+170.0)/360.0), v));',
    '  return step(0.03, t.g - t.r);',   // land fill/borders are green-dominant
    '}',
    'void main(){',
    '  float s = min(uRes.x,uRes.y);',
    '  vec2 p = (gl_FragCoord.xy - 0.5*uRes) / (0.5*s);',
    '  float R = uR;',
    '  float d = length(p);',
    '#ifdef GL_OES_standard_derivatives',
    '  float aa = fwidth(d);',
    '#else',
    '  float aa = 2.0/s;',
    '#endif',
    '  if (d > R + aa) { gl_FragColor = vec4(0.); return; }',
    '  float edge = smoothstep(R + aa, R - aa, d);',
    '  vec3 vn = vec3(p, sqrt(max(0., R*R - d*d)) ) / R;',
    '  float ct = cos(uTilt), st = sin(uTilt);',
    '  vec3 n = vec3(vn.x, ct*vn.y - st*vn.z, st*vn.y + ct*vn.z);',
    '  float cp = cos(uPhi), sp = sin(uPhi);',
    '  n = vec3(cp*n.x + sp*n.z, n.y, -sp*n.x + cp*n.z);',
    '  float lat = asin(clamp(n.y,-1.,1.));',
    '  float lon = atan(n.x, n.z);',
    // latitude-row dot grid (equal spacing along each row)
    '  float row = floor(lat/uDotStep);',
    '  float rowLat = (row + 0.5) * uDotStep;',
    '  float step_ = uDotStep / max(cos(rowLat), 0.06);',
    '  float colIdx = floor(lon/step_);',
    '  float dotLon = (colIdx + 0.5) * step_;',
    '  float dx = (lon - dotLon) * cos(rowLat);',
    '  float dy = lat - rowLat;',
    '  float dd = length(vec2(dx,dy)) / uDotStep;',      // 0..~0.5 within a cell
    // halftone: per-dot size from a cell hash + land coverage (shrinks at coasts)
    '  float h = fract(sin(dot(vec2(row,colIdx), vec2(12.9898,78.233))) * 43758.5453);',
    '  float o = uDotStep * 0.6;',
    '  float cov = ( land(rowLat+o, dotLon+o/cos(rowLat)) + land(rowLat+o, dotLon-o/cos(rowLat))',
    '             + land(rowLat-o, dotLon+o/cos(rowLat)) + land(rowLat-o, dotLon-o/cos(rowLat)) ) * 0.25;',
    '  float rad = (0.20 + 0.20*h) * (0.55 + 0.45*cov);',
    '#ifdef GL_OES_standard_derivatives',
    '  float daa = fwidth(dd)*1.2;',
    '#else',
    '  float daa = 0.12;',
    '#endif',
    '  float isDot = land(rowLat, dotLon) * smoothstep(rad + daa, rad - daa, dd);',
    '  isDot *= 0.80 + 0.20*vn.z;',                      // slight fade toward the limb
    // sphere with subtle limb shading + faint teal rim; theme picks base tone
    '  vec3 sphere = mix(SPHERE_D, SPHERE_L, uTheme);',
    '  vec3 col = sphere * (0.94 + 0.10*vn.z + 0.03*vn.y);',
    '  float rim = smoothstep(R*0.88, R, d);',
    '  col = mix(col, DOT, rim*0.10);',
    '  col = mix(col, DOT, isDot);',                     // exact #007468 in both themes
    '  float ring = smoothstep(3.0*aa, 1.5*aa, abs(d - (R - 1.5*aa)));',
    '  col = mix(col, DOT, ring*0.35);',
    '  gl_FragColor = vec4(col, 1.0) * edge;',
    '}'
  ].join('\n');

  // The lines are smooth orbital great circles per the mockup (Figma
  // 337:250724 inside "Globe with Overlaying Lines" 347:10385): each orbit
  // lives on its own independently oriented 3D plane (varied inclination and
  // azimuth), a mixture of diagonal / near-vertical / near-horizontal paths
  // crossing at different angles. Some orbits sit slightly off the surface so
  // they sweep past the silhouette. A fixed seed keeps the composition stable.
  function norm(v) { var m = Math.hypot(v[0], v[1], v[2]); return [v[0] / m, v[1] / m, v[2] / m]; }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function AlchemiGlobeLines(container, opts) {
    opts = opts || {};
    var speed = opts.speed != null ? opts.speed : 0.15;
    // Default tilt +0.2 rad: view center sits ~11°S so southern-hemisphere
    // countries pull toward the vertical center (camera angled slightly upward).
    var tilt = opts.tilt != null ? opts.tilt : 0.2;
    var phi = opts.phi != null ? opts.phi : 4.75;
    var dotStep = opts.dotStep != null ? opts.dotStep : 0.024; // rad (~1.4 deg pitch)
    var theme = opts.theme === 'light' ? 1 : 0;
    // Sphere inset within the canvas. Lines with lift project past the sphere's
    // silhouette; without this headroom the overlay canvas raster clips them.
    var inset = opts.inset != null ? opts.inset : 0.86;
    var texURL = opts.texture;
    if (!texURL) throw new Error('AlchemiGlobeLines: opts.texture (map image URL) is required');

    var orbitCount = opts.rings != null ? opts.rings : 12;
    var rnd = mulberry32(opts.seed != null ? opts.seed : 20260720); // fixed seed: stable composition
    var orbits = [];
    for (var oi = 0; oi < orbitCount; oi++) {
      // orbit plane normal: inclination -70..+70 deg, azimuth 0..360 deg
      var incl = (rnd() * 140 - 70) * Math.PI / 180;
      var az = rnd() * 6.2831853;
      var n_ = [Math.cos(incl) * Math.cos(az), Math.sin(incl), Math.cos(incl) * Math.sin(az)];
      var ref = Math.abs(n_[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      var u = norm(cross(n_, ref)), v = cross(n_, u);
      var nodes = [];
      if (rnd() < 0.4) {                       // occasional circular nodes on a few paths
        nodes.push(rnd() * 6.2831853);
        if (rnd() < 0.4) nodes.push(rnd() * 6.2831853);
      }
      orbits.push({
        u: u, v: v,
        lift: rnd() < 0.4 ? 1 + 0.04 + rnd() * 0.06 : 1 + rnd() * 0.015, // some sweep past the limb
        phase: rnd(),
        tone: oi % 3,
        nodes: nodes
      });
    }
    function orbitPoint(o, a, out) {
      var ca = Math.cos(a), sa = Math.sin(a), L = o.lift;
      out[0] = (ca * o.u[0] + sa * o.v[0]) * L;
      out[1] = (ca * o.u[1] + sa * o.v[1]) * L;
      out[2] = (ca * o.u[2] + sa * o.v[2]) * L;
    }

    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative;width:100%;height:100%;';
    var canvas = document.createElement('canvas');
    var glow = document.createElement('canvas');
    var overlay = document.createElement('canvas');
    canvas.style.cssText = glow.style.cssText = overlay.style.cssText =
      'position:absolute;inset:0;display:block;width:100%;height:100%;';
    glow.style.cssText += 'pointer-events:none;filter:blur(2px);';
    wrap.appendChild(canvas); wrap.appendChild(glow); wrap.appendChild(overlay);
    container.appendChild(wrap);

    var gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance'
    });
    if (!gl) { container.removeChild(wrap); return null; }
    gl.getExtension('OES_standard_derivatives');
    var glowCtx = glow.getContext('2d', { alpha: true, desynchronized: true });
    var ctx = overlay.getContext('2d', { alpha: true, desynchronized: true });

    function sh(type, src) {
      var x = gl.createShader(type);
      gl.shaderSource(x, src); gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));
      return x;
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
    var uDotStep = gl.getUniformLocation(prog, 'uDotStep');
    var uTheme = gl.getUniformLocation(prog, 'uTheme');
    var uR = gl.getUniformLocation(prog, 'uR');

    var tex = gl.createTexture(), texReady = false;
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      texReady = true;
    };
    img.src = texURL;

    // 1.5x stays crisp at the intended Webflow sizes while drawing 44% fewer
    // pixels than the former 2x cap on Retina displays. It remains tunable for
    // unusually small or large placements.
    var maxDpr = opts.maxDpr != null ? opts.maxDpr : 1.5;
    var dpr = Math.min(window.devicePixelRatio || 1, Math.max(1, maxDpr));
    function resize() {
      var w = container.clientWidth, h = container.clientHeight || w;
      var pw = Math.max(1, Math.round(w * dpr));
      var ph = Math.max(1, Math.round(h * dpr));
      if (canvas.width === pw && canvas.height === ph) return;
      canvas.width = glow.width = overlay.width = pw;
      canvas.height = glow.height = overlay.height = ph;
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
    overlay.style.cursor = 'grab';
    overlay.style.touchAction = 'pan-y'; // horizontal touch-drag rotates; vertical still scrolls the page
    overlay.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      overlay.setPointerCapture(e.pointerId);
      overlay.style.cursor = 'grabbing';
    });
    overlay.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      phi -= dx * 0.005; velX = -dx * 0.005;
      tilt = Math.max(-TILT_MAX, Math.min(TILT_MAX, tilt - dy * 0.005)); velY = -dy * 0.005;
    });
    overlay.addEventListener('pointerup', function () {
      dragging = false; overlay.style.cursor = 'grab';
      idleAt = performance.now();
    });

    // world -> view (inverse of the shader's view -> world rotations)
    function toView(w, out) {
      var cp = Math.cos(phi), sp = Math.sin(phi);
      var x = cp * w[0] - sp * w[2], y = w[1], z = sp * w[0] + cp * w[2];
      var ct = Math.cos(tilt), st = Math.sin(tilt);
      out[0] = x; out[1] = ct * y + st * z; out[2] = -st * y + ct * z;
    }

    var M = 96, TRAIL_BANDS = 8, tmp = [0, 0, 0];
    var palettes = [
      [[0, 160, 149], [156, 185, 45], [208, 221, 39]],
      [[156, 185, 45], [208, 221, 39], [0, 160, 149]],
      [[208, 221, 39], [0, 160, 149], [156, 185, 45]]
    ];
    // Reuse projection buffers instead of allocating ~1,200 point objects on
    // every frame. Precomputed paint strings remove the remaining color churn.
    var projected = [];
    var paint = [[], []];
    for (var pi = 0; pi < orbits.length; pi++) {
      projected.push({
        x: new Float32Array(M + 1),
        y: new Float32Array(M + 1),
        viz: new Uint8Array(M + 1)
      });
    }
    for (var pt = 0; pt < 2; pt++) {
      for (var pc = 0; pc < palettes.length; pc++) {
        var palette = palettes[pc];
        var end = palette[2];
        var startMix = pt ? 0.50 : 0.58;
        var trailStart = [
          Math.round(palette[0][0] + (palette[1][0] - palette[0][0]) * startMix),
          Math.round(palette[0][1] + (palette[1][1] - palette[0][1]) * startMix),
          Math.round(palette[0][2] + (palette[1][2] - palette[0][2]) * startMix)
        ];
        var style = {
          baseBloom: rgba(palette[1], pt ? 0.11 : 0.12),
          base: rgba(palette[0], pt ? 0.60 : 0.62),
          nodeBloom: rgba(palette[1], pt ? 0.18 : 0.24),
          node: rgba(palette[1], 0.98),
          bloom: [],
          core: []
        };
        for (var pb = 0; pb < TRAIL_BANDS; pb++) {
          var pk = (pb + 0.5) / TRAIL_BANDS;
          var visibility = 0.32 + 0.68 * pk;
          style.bloom.push(rgbaMix(trailStart, end, pk, (pt ? 0.24 : 0.28) * visibility));
          style.core.push(rgbaMix(trailStart, end, pk, (pt ? 0.98 : 1) * visibility));
        }
        paint[pt].push(style);
      }
    }

    function drawLines(time) {
      var W = overlay.width, H = overlay.height, S = Math.min(W, H) * 0.5;
      var R = inset;
      glowCtx.clearRect(0, 0, W, H);
      ctx.clearRect(0, 0, W, H);
      glowCtx.lineCap = ctx.lineCap = 'round';
      glowCtx.lineJoin = ctx.lineJoin = 'round';
      glowCtx.globalCompositeOperation = 'lighter';
      ctx.globalCompositeOperation = 'source-over';
      var lw = Math.max(1, dpr);
      for (var oi = 0; oi < orbits.length; oi++) {
        var o = orbits[oi];
        var pts = projected[oi];
        var styles = paint[theme][o.tone];
        for (var i = 0; i <= M; i++) {
          orbitPoint(o, i / M * 6.2831853, tmp);
          toView(tmp, tmp);
          var rho2 = tmp[0] * tmp[0] + tmp[1] * tmp[1];
          pts.x[i] = W * 0.5 + tmp[0] * R * S;
          pts.y[i] = H * 0.5 - tmp[1] * R * S;
          // Front of sphere, or past the limb — wraps, never flat.
          pts.viz[i] = tmp[2] > 0 || rho2 > 1 ? 1 : 0;
        }

        // Two inexpensive strokes approximate the old blur: a broad translucent
        // bloom and a crisp core, both occluded behind the sphere.
        glowCtx.strokeStyle = styles.baseBloom;
        glowCtx.lineWidth = lw * (theme ? 4.5 : 4);
        strokeRuns(pts, glowCtx);
        ctx.strokeStyle = styles.base;
        ctx.lineWidth = lw * 1.2;
        strokeRuns(pts, ctx);

        // A small set of bands replaces dozens of individual segment strokes.
        // Band width follows a thin -> thick -> thin sine envelope while color
        // and luminance still advance linearly along the moving trail.
        var head = ((time / 1000 * 0.1) + o.phase) % 1;
        var span = 0.22, tail = head - span;
        var j0 = Math.ceil(tail * M), j1 = Math.floor(head * M);
        paintTrail(pts, j0, j1, styles, lw);

        // circular nodes pinned to this orbit
        for (var ni = 0; ni < o.nodes.length; ni++) {
          orbitPoint(o, o.nodes[ni], tmp);
          toView(tmp, tmp);
          if (tmp[2] <= 0 && tmp[0] * tmp[0] + tmp[1] * tmp[1] < 1) continue;
          var nx = W * 0.5 + tmp[0] * R * S;
          var ny = H * 0.5 - tmp[1] * R * S;
          mark(glowCtx, nx, ny, 5.5 * dpr, styles.nodeBloom);
          mark(ctx, nx, ny, 2.6 * dpr, styles.node);
        }
      }

      function paintTrail(pts, j0, j1, styles, width) {
        var count = Math.max(1, j1 - j0);
        for (var pass = 0; pass < 2; pass++) {
          var painter = pass === 0 ? glowCtx : ctx;
          var widths = pass === 0 ? (theme ? 7 : 6.2) : (theme ? 3.2 : 2.8);
          var colors = pass === 0 ? styles.bloom : styles.core;
          for (var band = 0; band < TRAIL_BANDS; band++) {
            var from = j0 + Math.floor(count * band / TRAIL_BANDS);
            var to = j0 + Math.floor(count * (band + 1) / TRAIL_BANDS);
            if (to <= from) continue;
            var k = (band + 0.5) / TRAIL_BANDS;
            var taper = 0.18 + 0.82 * Math.sin(Math.PI * k);
            painter.lineWidth = width * widths * taper;
            painter.strokeStyle = colors[band];
            strokeBand(pts, from, to, painter);
          }
        }
      }

      function strokeRuns(pts, painter) {
        var open = false;
        painter.beginPath();
        for (var i = 0; i <= M; i++) {
          if (pts.viz[i]) {
            if (!open) { painter.moveTo(pts.x[i], pts.y[i]); open = true; }
            else painter.lineTo(pts.x[i], pts.y[i]);
          } else open = false;
        }
        painter.stroke();
      }

      function strokeBand(pts, from, to, painter) {
        var open = false;
        painter.beginPath();
        for (var j = from; j <= to; j++) {
          var i = ((j % M) + M) % M;
          if (pts.viz[i]) {
            if (!open) { painter.moveTo(pts.x[i], pts.y[i]); open = true; }
            else painter.lineTo(pts.x[i], pts.y[i]);
          } else open = false;
        }
        painter.stroke();
      }

      function mark(painter, x, y, r, color) {
        painter.beginPath();
        painter.arc(x, y, r, 0, 6.2832);
        painter.fillStyle = color;
        painter.fill();
      }
    }

    function rgba(color, alpha) {
      return 'rgba(' + color[0] + ',' + color[1] + ',' + color[2] + ',' + alpha.toFixed(3) + ')';
    }
    function rgbaMix(from, to, amount, alpha) {
      return rgba([
        Math.round(from[0] + (to[0] - from[0]) * amount),
        Math.round(from[1] + (to[1] - from[1]) * amount),
        Math.round(from[2] + (to[2] - from[2]) * amount)
      ], alpha);
    }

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
        phi += velX; velX *= 0.94;
        tilt = Math.max(-TILT_MAX, Math.min(TILT_MAX, tilt + velY)); velY *= 0.94;
        if (Math.abs(velX) < 1e-4) velX = 0;
        if (Math.abs(velY) < 1e-4) velY = 0;
      }
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uPhi, phi);
      gl.uniform1f(uTilt, tilt);
      gl.uniform1f(uDotStep, dotStep);
      gl.uniform1f(uTheme, theme);
      gl.uniform1f(uR, inset);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      drawLines(reduced ? 0 : t);
    }
    raf = requestAnimationFrame(frame);

    return {
      destroy: function () {
        destroyed = true; cancelAnimationFrame(raf);
        ro.disconnect(); io.disconnect();
        container.removeChild(wrap);
      },
      setSpeed: function (s) { speed = s; },
      setTheme: function (t) { theme = t === 'light' ? 1 : 0; }
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = AlchemiGlobeLines;
  else window.AlchemiGlobeLines = AlchemiGlobeLines;
})();
