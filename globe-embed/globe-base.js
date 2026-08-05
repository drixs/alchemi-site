/*!
 * Alchemi Globe — solid-fill WebGL globe with market focus controls.
 * No dependencies. Uses the Alchemi Gall-stereographic map and an optional
 * RGB mask texture for exact market highlighting.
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
    'uniform vec2 uRes;',
    'uniform float uPhi;',
    'uniform float uTilt;',
    'uniform sampler2D uMap;',
    'uniform sampler2D uMask;',
    'uniform vec3 uMarket;',
    'const float MAP_C = 497.5;',
    'const float MAP_K = 537.0;',
    'const float MAP_H = 816.0;',
    'const vec3 OCEAN  = vec3(0.9608,0.9686,0.9765);',
    'const vec3 RIM    = vec3(0.8314,0.8667,0.8980);',
    'const vec3 GRAT   = vec3(0.0,0.4549,0.4078);',
    'const vec3 ACTIVE = vec3(0.0,0.6275,0.5843);',
    'void main(){',
    '  float s = min(uRes.x,uRes.y);',
    '  vec2 p = (gl_FragCoord.xy - 0.5*uRes) / (0.5*s);',
    '  float R = 0.985;',
    '  float d = length(p);',
    '#ifdef GL_OES_standard_derivatives',
    '  float aa = fwidth(d);',
    '#else',
    '  float aa = 2.0/s;',
    '#endif',
    '  if (d > R + aa) { gl_FragColor = vec4(0.); return; }',
    '  float edge = smoothstep(R + aa, R - aa, d);',
    '  vec3 vn = vec3(p, sqrt(max(0., R*R - d*d))) / R;',
    '  float ct = cos(uTilt), st = sin(uTilt);',
    '  vec3 n = vec3(vn.x, ct*vn.y - st*vn.z, st*vn.y + ct*vn.z);',
    '  float cp = cos(uPhi), sp = sin(uPhi);',
    '  n = vec3(cp*n.x + sp*n.z, n.y, -sp*n.x + cp*n.z);',
    '  float lat = asin(clamp(n.y,-1.,1.));',
    '  float lon = atan(n.x, n.z);',
    '  float mapV = (MAP_C - MAP_K * tan(lat*0.5)) / MAP_H;',
    '  vec2 uv = vec2(fract((degrees(lon) + 170.0) / 360.0), mapV);',
    '  vec3 col = (mapV < 0.0 || mapV > 1.0) ? OCEAN : texture2D(uMap, uv).rgb;',
    '  vec3 maskRgb = (mapV < 0.0 || mapV > 1.0) ? vec3(0.) : texture2D(uMask, uv).rgb;',
    '  float active = smoothstep(0.08, 0.72, dot(maskRgb, uMarket));',
    '  col = mix(col, ACTIVE, active);',
    '  vec2 g = vec2(degrees(lon)/20.0, degrees(lat)/20.0);',
    '  vec2 gf = abs(fract(g) - 0.5);',
    '#ifdef GL_OES_standard_derivatives',
    '  vec2 gw = fwidth(g);',
    '#else',
    '  vec2 gw = vec2(0.01);',
    '#endif',
    '  vec2 gLine = smoothstep(vec2(0.5) - gw*1.2, vec2(0.5), gf);',
    '  float grat = max(gLine.x, gLine.y) * 0.045 * (1.0-active);',
    '  col = mix(col, GRAT, grat);',
    '  float light = 0.55 + 0.45 * dot(vn, normalize(vec3(-0.35,0.5,0.8)));',
    '  col *= mix(0.97, 1.03, clamp(light,0.,1.));',
    '  float fres = smoothstep(R*0.82, R, d);',
    '  col = mix(col, RIM, fres*0.30);',
    '  float ring = smoothstep(3.0*aa, 1.5*aa, abs(d - (R - 1.5*aa)));',
    '  col = mix(col, RIM, ring*0.9);',
    '  gl_FragColor = vec4(col, 1.0) * edge;',
    '}'
  ].join('\n');

  var DEG = Math.PI / 180;
  var DEFAULT_MARKETS = {
    philippines: { phi: 121.8 * DEG, tilt: -12.9 * DEG, channel: [1, 0, 0] },
    zambia: { phi: 27.8 * DEG, tilt: 13.1 * DEG, channel: [0, 1, 0] },
    'jordan-drc': { phi: 29.0 * DEG, tilt: -14.0 * DEG, channel: [0, 0, 1] }
  };

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function shortestTarget(from, to) {
    var turn = Math.PI * 2;
    var delta = ((to - from + Math.PI) % turn + turn) % turn - Math.PI;
    return from + delta;
  }

  function easeOutQuint(value) {
    return 1 - Math.pow(1 - value, 5);
  }

  function AlchemiGlobe(container, opts) {
    opts = opts || {};
    var speed = opts.speed != null ? opts.speed : 0.10;
    var introPhi = opts.phi != null ? opts.phi : 4.75;
    var introTilt = opts.tilt != null ? opts.tilt : -0.22;
    var phi = introPhi;
    var tilt = introTilt;
    var markets = opts.markets || DEFAULT_MARKETS;
    var texURL = opts.texture;
    var maskURL = opts.marketMask;
    var maxDpr = opts.maxDpr != null ? opts.maxDpr : 2;

    if (!texURL) throw new Error('AlchemiGlobe: opts.texture is required');

    var canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;';
    container.appendChild(canvas);

    var gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance'
    });
    if (!gl) {
      container.removeChild(canvas);
      container.classList.add('is-webgl-fallback');
      return null;
    }
    gl.getExtension('OES_standard_derivatives');

    function shader(type, src) {
      var instance = gl.createShader(type);
      gl.shaderSource(instance, src);
      gl.compileShader(instance);
      if (!gl.getShaderParameter(instance, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(instance));
      }
      return instance;
    }

    var program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program));
    }
    gl.useProgram(program);

    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var position = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    var uRes = gl.getUniformLocation(program, 'uRes');
    var uPhi = gl.getUniformLocation(program, 'uPhi');
    var uTilt = gl.getUniformLocation(program, 'uTilt');
    var uMarket = gl.getUniformLocation(program, 'uMarket');
    var uMap = gl.getUniformLocation(program, 'uMap');
    var uMask = gl.getUniformLocation(program, 'uMask');

    var anisotropy = gl.getExtension('EXT_texture_filter_anisotropic') ||
      gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic') ||
      gl.getExtension('MOZ_EXT_texture_filter_anisotropic');

    function isPowerOfTwo(value) {
      return value > 0 && (value & (value - 1)) === 0;
    }

    function loadTexture(url, unit, fallbackPixel, textureOptions) {
      textureOptions = textureOptions || {};
      var texture = gl.createTexture();
      var state = { texture: texture, ready: false };
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array(fallbackPixel)
      );
      if (!url) {
        state.ready = true;
        return state;
      }
      var image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = function () {
        var format = textureOptions.rgb ? gl.RGB : gl.RGBA;
        var canMipmap = textureOptions.mipmap !== false &&
          isPowerOfTwo(image.naturalWidth) && isPowerOfTwo(image.naturalHeight);
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, format, format, gl.UNSIGNED_BYTE, image);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (canMipmap) {
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        } else {
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        }
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        if (anisotropy) {
          var supported = gl.getParameter(anisotropy.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 1;
          gl.texParameterf(
            gl.TEXTURE_2D,
            anisotropy.TEXTURE_MAX_ANISOTROPY_EXT,
            Math.min(8, supported)
          );
        }
        state.ready = true;
      };
      image.onerror = function () {
        state.ready = true;
      };
      image.src = url;
      return state;
    }

    var mapTexture = loadTexture(texURL, 0, [245, 247, 249, 255], { rgb: true });
    var maskTexture = loadTexture(maskURL, 1, [0, 0, 0, 255], { rgb: true });
    gl.uniform1i(uMap, 0);
    gl.uniform1i(uMask, 1);

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, Math.max(1, maxDpr));
      var width = container.clientWidth;
      var height = container.clientHeight || width;
      var nextWidth = Math.max(1, Math.round(width * dpr));
      var nextHeight = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        gl.viewport(0, 0, nextWidth, nextHeight);
      }
    }
    resize();
    var resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var visible = true;
    var intersectionObserver = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    });
    intersectionObserver.observe(container);

    var autoSpin = !reduced;
    var currentMarket = null;
    var channel = [0, 0, 0];
    var transition = null;
    var dragging = false;
    var pointerType = 'mouse';
    var lastX = 0;
    var lastY = 0;

    function focusMarket(id, focusOptions) {
      focusOptions = focusOptions || {};
      var market = id ? markets[id] : null;
      if (id && !market) throw new Error('Unknown market: ' + id);
      var duration = reduced ? 0 : (focusOptions.duration != null ? focusOptions.duration : 900);
      var targetPhi = market ? market.phi : introPhi;
      var targetTilt = market ? market.tilt : introTilt;
      var targetChannel = market ? market.channel : [0, 0, 0];
      transition = {
        startedAt: performance.now(),
        duration: duration,
        fromPhi: phi,
        fromTilt: tilt,
        fromChannel: channel.slice(),
        toPhi: shortestTarget(phi, targetPhi),
        toTilt: targetTilt,
        toChannel: targetChannel.slice()
      };
      currentMarket = id || null;
      autoSpin = !market && !reduced;
      if (!duration) {
        phi = transition.toPhi;
        tilt = transition.toTilt;
        channel = transition.toChannel.slice();
        transition = null;
      }
    }

    function nearestMarket() {
      var nearest = null;
      var best = Infinity;
      Object.keys(markets).forEach(function (id) {
        var market = markets[id];
        var targetPhi = shortestTarget(phi, market.phi);
        var distance = Math.pow(targetPhi - phi, 2) + Math.pow((market.tilt - tilt) * 1.25, 2);
        if (distance < best) {
          best = distance;
          nearest = id;
        }
      });
      return nearest;
    }

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerenter', function () {
      if (opts.onHover) opts.onHover(true);
    });
    canvas.addEventListener('pointerleave', function () {
      if (!dragging && opts.onHover) opts.onHover(false);
    });
    canvas.addEventListener('pointerdown', function (event) {
      dragging = true;
      pointerType = event.pointerType || 'mouse';
      lastX = event.clientX;
      lastY = event.clientY;
      transition = null;
      autoSpin = false;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = 'grabbing';
      if (opts.onInteract) opts.onInteract('drag-start');
    });
    canvas.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      var dx = event.clientX - lastX;
      var dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      phi -= dx * 0.005;
      if (pointerType !== 'touch') tilt = clamp(tilt - dy * 0.005, -1.35, 1.35);
    });
    function finishDrag() {
      if (!dragging) return;
      dragging = false;
      canvas.style.cursor = 'grab';
      var nearest = nearestMarket();
      if (opts.onHover) opts.onHover(false);
      if (opts.onSnap) opts.onSnap(nearest);
      else focusMarket(nearest, { duration: 700 });
      if (opts.onInteract) opts.onInteract('drag-end');
    }
    canvas.addEventListener('pointerup', finishDrag);
    canvas.addEventListener('pointercancel', finishDrag);

    var lastFrame = 0;
    var animationFrame = 0;
    var destroyed = false;
    function frame(time) {
      if (destroyed) return;
      animationFrame = requestAnimationFrame(frame);
      if (!mapTexture.ready || !maskTexture.ready || !visible) {
        lastFrame = time;
        return;
      }
      var dt = Math.min((time - lastFrame) / 1000, 0.1);
      lastFrame = time;

      if (!dragging && transition) {
        var progress = transition.duration ? clamp((time - transition.startedAt) / transition.duration, 0, 1) : 1;
        var eased = easeOutQuint(progress);
        phi = transition.fromPhi + (transition.toPhi - transition.fromPhi) * eased;
        tilt = transition.fromTilt + (transition.toTilt - transition.fromTilt) * eased;
        for (var index = 0; index < 3; index++) {
          channel[index] = transition.fromChannel[index] +
            (transition.toChannel[index] - transition.fromChannel[index]) * eased;
        }
        if (progress >= 1) transition = null;
      } else if (!dragging && autoSpin && !reduced) {
        phi += speed * dt;
      }

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uPhi, phi);
      gl.uniform1f(uTilt, tilt);
      gl.uniform3f(uMarket, channel[0], channel[1], channel[2]);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, mapTexture.texture);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, maskTexture.texture);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    animationFrame = requestAnimationFrame(frame);

    return {
      destroy: function () {
        destroyed = true;
        cancelAnimationFrame(animationFrame);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        container.removeChild(canvas);
      },
      focusMarket: focusMarket,
      getMarket: function () { return currentMarket; },
      setAutoSpin: function (enabled) { autoSpin = !!enabled && !reduced; },
      setSpeed: function (nextSpeed) { speed = nextSpeed; }
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = AlchemiGlobe;
  else window.AlchemiGlobe = AlchemiGlobe;
})();
