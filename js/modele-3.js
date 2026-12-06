/* ==========================================================================
   MODÈLE 3 — INTERACTIONS : VITRINE COMPTOIR + VOILE LUMINEUX WEBGL SUBTIL
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Sélecteur interactif des 5 créations du Comptoir Miremont */
  var stageImg = document.getElementById('m3-comptoir-img');
  var stageTitle = document.getElementById('m3-comptoir-name');
  var stageDesc = document.getElementById('m3-comptoir-desc');
  var buttons = document.querySelectorAll('[data-comptoir-item]');

  if (stageImg && stageTitle && stageDesc && buttons.length) {
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');

        stageImg.src = btn.getAttribute('data-img') || stageImg.src;
        stageImg.alt = btn.getAttribute('data-alt') || '';
        stageTitle.textContent = btn.getAttribute('data-title') || '';
        stageDesc.textContent = btn.getAttribute('data-desc') || '';
      });
    });
  }

  /* 2. WebGL discret : fines ondes dorées très lentes en fond de la section Bleu Nuit */
  var canvas = document.getElementById('m3-ambient-webgl');
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canvas || prefersReduced) return;

  var gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;

  var vsSrc = [
    'attribute vec2 aPos;',
    'varying vec2 vUv;',
    'void main() {',
    '  vUv = aPos * 0.5 + 0.5;',
    '  gl_Position = vec4(aPos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var fsSrc = [
    'precision mediump float;',
    'varying vec2 vUv;',
    'uniform float uTime;',
    'void main() {',
    '  float w1 = sin(vUv.x * 4.5 + uTime * 0.25 + cos(vUv.y * 3.0 - uTime * 0.18));',
    '  float w2 = cos(vUv.y * 5.2 - uTime * 0.2 + sin(vUv.x * 2.8));',
    '  float band = smoothstep(0.68, 0.99, (w1 * w2) * 0.5 + 0.5);',
    '  float vignette = 1.0 - distance(vUv, vec2(0.5, 0.5)) * 1.1;',
    '  float alpha = max(0.0, band * vignette * 0.22);',
    '  gl_FragColor = vec4(0.812, 0.651, 0.345, alpha);',
    '}'
  ].join('\n');

  var compile = function (type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  };

  var vs = compile(gl.VERTEX_SHADER, vsSrc);
  var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return;

  var prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

  var quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

  var aPos = gl.getAttribLocation(prog, 'aPos');
  var uTime = gl.getUniformLocation(prog, 'uTime');

  var resize = function () {
    var w = Math.max(1, Math.round((canvas.clientWidth || 1) * 0.5));
    var h = Math.max(1, Math.round((canvas.clientHeight || 1) * 0.5));
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  var t = 0;
  var rafId = null;

  var render = function () {
    if (document.hidden) {
      rafId = null;
      return;
    }
    t += 0.016;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(uTime, t);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    rafId = window.requestAnimationFrame(render);
  };

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && !rafId) {
      rafId = window.requestAnimationFrame(render);
    }
  });

  rafId = window.requestAnimationFrame(render);
})();
