/* covers.js: animated line art for every piece of writing on pulinpprabhu.com.
   Usage:  <canvas data-cover="work-mcp-developer-surface"></canvas>  and load this file with defer.
   The name is the post's slug, so work/posts/<slug>.md and its art always match.
   Each drawing takes p, its place in the loop from 0 to 1, on a 640 by 400 board.
   Colours come from the page tokens, so light and dark both work.
   Plays only while on screen. Shows a finished still frame when motion is paused
   (html[data-still]) or the visitor prefers reduced motion. No dependencies. */
(function () {
  'use strict';
  var W = 640, H = 400, c, C;

  // ---- helpers
  var PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max;
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function seg(p, a, b) { return ease((p - a) / (b - a)); }
  // Rises between a and b, holds, then settles back at the end so the loop has no jump.
  function up(p, a, b) { return seg(p, a, b) * (1 - seg(p, 0.92, 1)); }
  function rnd(i) { var x = sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(x, y, r, col) { if (r <= 0) return; c.fillStyle = col || C.ink; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function ring(x, y, r, col, w) { if (r <= 0) return; c.strokeStyle = col || C.ink; c.lineWidth = w || 1.5; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
  function line(pts, col, w) { c.strokeStyle = col || C.line; c.lineWidth = w || 1.5; c.beginPath(); pts.forEach(function (q, i) { i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); }
  function rect(x, y, w, h, fill, stroke, r, lw) {
    if (w <= 0 || h <= 0) return;
    c.beginPath(); c.roundRect(x, y, w, h, r || 0);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1.5; c.stroke(); }
  }
  function curve(f, a, b, n) { var o = []; for (var i = 0; i <= n; i++) o.push(f(lerp(a, b, i / n))); return o; }
  // The first part (0 to 1) of a list of points, by length.
  function part(pts, u) {
    var L = 0, d = [], i, o = [pts[0]], k;
    for (i = 1; i < pts.length; i++) { k = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); d.push(k); L += k; }
    var want = L * clamp(u);
    for (i = 1; i < pts.length; i++) {
      if (want >= d[i - 1]) { o.push(pts[i]); want -= d[i - 1]; }
      else { k = d[i - 1] ? want / d[i - 1] : 0; o.push([lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]); break; }
    }
    return o;
  }
  function at(pts, u) { var o = part(pts, u); return o[o.length - 1]; }
  function bez(x1, y1, x2, y2) { var m = (x1 + x2) / 2; return curve(function (u) { var v = 1 - u; return [v * v * v * x1 + 3 * v * v * u * m + 3 * v * u * u * m + u * u * u * x2, v * v * v * y1 + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y2]; }, 0, 1, 24); }
  function fade(a, f) { var g = c.globalAlpha; c.globalAlpha = g * clamp(a); f(); c.globalAlpha = g; }

  var A = {};

  // ======== Selected case studies
  // Questions from many people reach one server, and answers come straight back.
  A['work-mcp-developer-surface'] = [9, function (p) {
    for (var i = 0; i < 7; i++) {
      var y = 65 + i * 45, a = bez(90, y, 330, 200), b = bez(370, 200, 550, y);
      line(a); line(b); dot(90, y, 6); ring(550, y, 6);
      var u = (p * 2 + i / 7) % 1, q = u < .5 ? at(a, u * 2) : at(b, u * 2 - 1);
      dot(q[0], q[1], 5, u < .5 ? C.faint : C.accent);
      if (u > .94) dot(550, y, 6, C.accent);
    }
    rect(322, 172, 56, 56, C.accent, null, 10);
  }];
  // One question goes to two agents; six months of work shrinks to eight weeks.
  A['work-ai-agent-marketplace'] = [9, function (p) {
    var out = up(p, .05, .3), back = up(p, .4, .65), i;
    for (i = 0; i < 2; i++) {
      var y = 95 + i * 140, a = bez(120, 165, 320, y), b = bez(320, y, 520, 165);
      line(a); line(b); line(part(a, out), C.ink); line(part(b, back), C.accent, 2);
      rect(309, y - 11, 22, 22, out > .95 ? C.ink : C.paper, C.ink, 5);
      if (out > 0 && out < 1) { var q = at(a, out); dot(q[0], q[1], 5, C.accent); }
    }
    dot(120, 165, 13); dot(520, 165, 13, back > .97 ? C.accent : C.line);
    line([[120, 335], [520, 335]]);
    rect(120, 328, lerp(400, 400 * 8 / 26, up(p, .3, .75)), 14, C.ink, null, 3);
  }];
  // Health, motor and travel become one line, then people arrive.
  A['work-icici-zero-to-one'] = [9, function (p) {
    var m = up(p, .05, .4), g = up(p, .4, .85), i;
    for (i = -1; i < 2; i++) {
      var a = bez(50, 200 + i * 95, 270, 200);
      c.setLineDash([10, 9]); line(a, C.line, 3); c.setLineDash([]);
      line(part(a, m), C.ink, 3); dot(50, 200 + i * 95, 8);
    }
    line([[270, 200], [330, 200]], C.accent, 5 * m + .5);
    rect(330, 150, 56, 100, C.paper, C.ink, 9, 2); rect(341, 166, 34, 34, m > .95 ? C.accent : C.line, null, 4);
    for (i = 0; i < 120; i++) { var gx = 420 + (i % 10) * 19, gy = 96 + Math.floor(i / 10) * 19; dot(gx, gy, i < g * 120 ? 4.5 : 1.8, i < g * 120 ? C.ink : C.line); }
  }];
  // Interview notes gather into themes: affinity mapping.
  A['work-eventvol-overview'] = [9, function (p) {
    var g = up(p, .12, .6), k = [[165, 125], [470, 115], [185, 295], [460, 290]], i;
    k.forEach(function (q, j) { fade(g, function () { ring(q[0], q[1], 78, j === 1 ? C.accent : C.line, 1.5); }); });
    for (i = 0; i < 28; i++) {
      var j = i % 4, s = Math.floor(i / 4), x0 = 40 + rnd(i) * 540, y0 = 30 + rnd(i + 50) * 320;
      var x1 = k[j][0] - 42 + (s % 3) * 32, y1 = k[j][1] - 40 + Math.floor(s / 3) * 30;
      c.save(); c.translate(lerp(x0, x1, g) + 10, lerp(y0, y1, g) + 10); c.rotate((rnd(i + 9) - .5) * 1.2 * (1 - g));
      rect(-10, -10, 20, 20, j === 1 ? C.accent : (j ? C.ink : C.faint), null, 2); c.restore();
    }
  }];

  // ======== Added December 2026
  // Requests run down a line. Safe ones pass; the one that cannot be undone waits for a person.
  A['agents-that-act'] = [9, function (p) {
    line([[50, 200], [590, 200]], C.line, 2); rect(300, 140, 40, 120, C.paper, C.ink, 8, 2.5); dot(320, 105, 13);
    var ok = up(p, .5, .58);
    for (var i = 0; i < 5; i++) {
      var hot = i === 2, u = hot ? seg(p, .1, .35) * .46 + seg(p, .62, .85) * .54 : (p * 1.4 + i * .23) % 1, y = 200 + (hot ? 0 : (i % 2 ? 34 : -34)), x = lerp(50, 590, u);
      if (hot) rect(x - 13, y - 13, 26, 26, C.accent, null, 5); else fade(sin(u * PI) * 3, function () { dot(x, y, 6, C.faint); });
    }
    ring(320, 105, 24, ok > .5 ? C.accent : C.line, 3); if (ok > 0) line(part([[310, 330], [318, 340], [336, 318]], ok), C.accent, 5);
  }];
  // The airport bar ends in October 1993. The baggage bar, on the same sheet, runs past it.
  A['denver-schedule-said-no'] = [9, function (p) {
    var a = up(p, .05, .35), b = up(p, .2, .65), f = up(p, .66, .74);
    for (var i = 0; i < 9; i++) line([[70 + i * 62, 70], [70 + i * 62, 330]]);
    rect(70, 120, 310, 44, null, C.line, 6); rect(70, 120, 310 * a, 44, C.ink, null, 6);
    rect(132, 220, 430, 44, null, C.line, 6); rect(132, 220, 430 * b, 44, C.ink, null, 6);
    if (b * 430 > 248) rect(380, 220, b * 430 - 248, 44, C.accent, null, 6);
    c.setLineDash([8, 7]); line([[380, 60], [380, 340]], f > .5 ? C.accent : C.ink, 2.5); c.setLineDash([]); dot(380, 56, 7, f > .5 ? C.accent : C.ink);
  }];
  // The box fills itself in with where you are. The trip starts at the other dot.
  A['the-helpful-default'] = [9, function (p) {
    var g = up(p, .08, .3), w = up(p, .45, .6), t = up(p, .62, .85), r = bez(440, 130, 200, 290);
    rect(60, 60, 220, 56, C.paper, C.ink, 10, 2); rect(78, 80, 120 * g, 16, w > .5 ? C.accent : C.ink, null, 4);
    line(r, C.line, 2); dot(200, 290, 11, C.ink); ring(200, 290, 11 + 14 * ((p * 3) % 1), C.faint, 1.5); ring(440, 130, 11, C.ink, 2.5);
    c.setLineDash([5, 7]); line([[170, 118], [196, 272]], C.faint, 1.5); c.setLineDash([]);
    if (w > 0) fade(w, function () { ring(440, 130, 22, C.accent, 3); });
    if (t > 0) { line(part(r, t), C.accent, 3.5); var q = at(r, t); dot(q[0], q[1], 7, C.accent); }
  }];
  // Two bars. The top of the second is only an outline: 18 points it had not learned.
  A['heard-93-understood-75'] = [9, function (p) {
    var a = up(p, .05, .35), b = up(p, .3, .6), k = up(p, .62, .72), i;
    line([[60, 340], [580, 340]], C.ink, 2);
    rect(150, 340 - 279 * a, 120, 279 * a, C.ink, null, 5); rect(370, 340 - 225 * b, 120, 225 * b, C.ink, null, 5);
    if (k > 0) fade(k, function () { c.setLineDash([8, 6]); rect(370, 61, 120, 50, null, C.accent, 5, 3); line([[270, 61], [370, 61]], C.accent, 2); c.setLineDash([]); });
    for (i = 0; i < 11; i++) { var h = 6 + 16 * Math.abs(sin(p * TAU * 2 + i * .8)); line([[158 + i * 10.4, 366 - h / 2], [158 + i * 10.4, 366 + h / 2]], C.faint, 3); }
  }];
  // Five days of questions come first. The timeline waits outside the week.
  A['first-week-of-a-program'] = [10, function (p) {
    for (var i = 0; i < 5; i++) {
      var x = 50 + i * 108, u = up(p, .04 + i * .12, .14 + i * .12); rect(x, 80, 94, 130, C.paper, C.ink, 9, 2);
      for (var k = 0; k < 3; k++) { var v = clamp(u * 3 - k); line([[x + 16, 112 + k * 32], [x + 16 + 62, 112 + k * 32]], C.line, 3); if (v > 0) line([[x + 16, 112 + k * 32], [x + 16 + 62 * v, 112 + k * 32]], i === 3 ? C.accent : C.ink, 5); }
    }
    var t = up(p, .7, .88); c.setLineDash([9, 8]); [[60, 220], [160, 260], [300, 280]].forEach(function (b, j) { rect(b[0], 252 + j * 34, b[1], 18, null, C.line, 4, 2); }); c.setLineDash([]);
    [[60, 220], [160, 260], [300, 280]].forEach(function (b, j) { rect(b[0], 252 + j * 34, b[1] * t, 18, C.faint, null, 4); });
  }];

  // ======== Product
  // A downtown whose free tables and rooms light up in real time.
  A['easy-bryan'] = [8, function (p) {
    var hs = [130, 200, 160, 240, 150, 185], x = 62, i, r, q, n = 0;
    line([[40, 330], [600, 330]], C.ink, 2);
    for (i = 0; i < 6; i++) {
      rect(x, 330 - hs[i], 74, hs[i], C.paper, C.ink);
      for (r = 0; r < Math.floor((hs[i] - 24) / 30); r++) for (q = 0; q < 3; q++) {
        var on = sin(p * TAU + rnd(n) * TAU) > .45; rect(x + 12 + q * 19, 330 - hs[i] + 15 + r * 30, 12, 16, on ? C.accent : C.line, null, 2); n++;
      }
      x += 88;
    }
  }];
  // The hype curve everyone pitched, and the steady cloud line underneath.
  A['ecommerce-tech-strategy'] = [8, function (p) {
    var f = function (x) { var u = x / 520; return [60 + x, 320 - 235 * Math.exp(-Math.pow((u - .24) / .11, 2)) - 120 * clamp((u - .42) / .58) * clamp((u - .42) / .58)]; };
    var h = curve(f, 0, 520, 90), s = [[60, 290], [580, 175]];
    line([[60, 50], [60, 340], [590, 340]], C.line); line(h, C.faint, 2);
    line(part(s, up(p, .05, .8)), C.accent, 4);
    var a = at(h, up(p, .05, .8)); dot(a[0], a[1], 8); var b = at(s, up(p, .05, .8)); dot(b[0], b[1], 8, C.accent);
  }];
  // A Gantt chart: the critical path fills as the day line moves.
  A['thompson-discount-mover'] = [8, function (p) {
    var b = [[0, 110, 1], [70, 90, 0], [110, 130, 1], [160, 150, 0], [240, 120, 1], [270, 180, 0], [360, 140, 1]], d = up(p, .04, .85) * 510, i;
    for (i = 0; i < 9; i++) line([[70 + i * 62.5, 50], [70 + i * 62.5, 350]]);
    b.forEach(function (q, j) {
      var y = 66 + j * 40; rect(70 + q[0], y, q[1], 20, C.paper, q[2] ? C.accent : C.faint, 4);
      rect(70 + q[0], y, clamp((d - q[0]) / q[1]) * q[1], 20, q[2] ? C.accent : C.ink, null, 4);
    });
    line([[70 + d, 40], [70 + d, 360]], C.ink, 2); dot(70 + d, 40, 5);
  }];
  // The normal course, with alternate courses that leave and rejoin it.
  A['understanding-use-cases'] = [9, function (p) {
    var m = [[60, 200], [580, 200]], alts = [[150, 310, -95], [270, 430, 95], [400, 540, -75]], i;
    line(m, C.ink, 2);
    var paths = alts.map(function (a) { return [[60, 200], [a[0], 200], [a[0] + 25, 200 + a[2]], [a[1] - 25, 200 + a[2]], [a[1], 200], [580, 200]]; });
    paths.forEach(function (q) { line(q.slice(1, 5)); });
    for (i = 0; i < 7; i++) { rect(60 + i * 86.6 - 8, 192, 16, 16, C.paper, C.ink, 3); }
    var k = Math.floor(p * 3) % 3, u = p * 3 % 1; line(part(paths[k], ease(u)), C.accent, 3); var q = at(paths[k], ease(u)); dot(q[0], q[1], 8, C.accent);
  }];
  // Two scanners pass over the same page and flag different things.
  A['usability-accessibility'] = [8, function (p) {
    var b = [[150, 60, 340, 34], [150, 112, 160, 90], [330, 112, 160, 40], [330, 162, 160, 40], [150, 222, 100, 60], [270, 222, 100, 60], [390, 222, 100, 60], [150, 302, 340, 34]];
    var y1 = lerp(30, 370, up(p, .02, .45)), y2 = lerp(30, 370, up(p, .45, .88));
    rect(126, 36, 388, 324, C.paper, C.ink, 10, 2);
    b.forEach(function (q, i) {
      var a = [0, 2, 5].indexOf(i) > -1 && y1 > q[1] + q[3], w = [2, 4, 7].indexOf(i) > -1 && y2 > q[1] + q[3];
      rect(q[0], q[1], q[2], q[3], C.soft, null, 4);
      if (a) rect(q[0], q[1], q[2], q[3], null, C.accent, 4, 3);
      if (w) rect(q[0] - 5, q[1] - 5, q[2] + 10, q[3] + 10, null, C.ink, 7, 2);
    });
    if (p < .47) line([[100, y1], [540, y1]], C.accent, 3); else if (p < .92) line([[100, y2], [540, y2]], C.ink, 3);
  }];
  // A page assembles from boxes, with no visual design yet.
  A['understanding-wireframes'] = [8, function (p) {
    [[150, 45, 340, 26], [150, 85, 340, 110], [150, 210, 104, 88], [268, 210, 104, 88], [386, 210, 104, 88], [150, 313, 340, 40]].forEach(function (q, i) {
      var u = up(p, .05 + i * .1, .2 + i * .1), hot = i === 1;
      fade(u, function () {
        var x = q[0] + (1 - u) * (i % 2 ? 90 : -90); rect(x, q[1], q[2], q[3], C.paper, hot ? C.accent : C.ink, 3, 2);
        if (i > 0 && i < 5) { line([[x, q[1]], [x + q[2], q[1] + q[3]]], hot ? C.accent : C.line); line([[x + q[2], q[1]], [x, q[1] + q[3]]], hot ? C.accent : C.line); }
      });
    });
  }];
  // Four people, four epics, stacked in story points.
  A['personas-user-stories'] = [8, function (p) {
    [[4, 4, 2], [3, 2, 4, 1], [2, 4], [4, 3, 3, 2]].forEach(function (col, i) {
      var x = 95 + i * 122, y = 318; dot(x + 42, 350, 11, i === 1 ? C.accent : C.ink);
      col.forEach(function (pt, j) {
        var h = pt * 19, u = up(p, .05 + j * .16 + i * .04, .2 + j * .16 + i * .04); y -= h + 5;
        fade(u, function () { rect(x, y - (1 - u) * 50, 84, h, i === 1 ? C.accent : (j % 2 ? C.paper : C.ink), i === 1 ? C.accent : C.ink, 4); });
      });
    });
  }];
  // Two flushes: one empties the tank, the smarter one uses a third of it.
  A['smart-toilet'] = [7, function (p) {
    function loo(x, drop, col) {
      c.save(); c.beginPath(); c.roundRect(x, 62, 128, 112, 8); c.clip(); var lv = 82 + 88 * drop;
      c.fillStyle = col; c.beginPath(); curve(function (q) { return [x + q, lv + sin(q / 20 + p * TAU * 2) * 4]; }, 0, 128, 30).forEach(function (q) { c.lineTo(q[0], q[1]); }); c.lineTo(x + 128, 180); c.lineTo(x, 180); c.fill(); c.restore();
      rect(x, 62, 128, 112, null, C.ink, 8, 2.5); rect(x + 48, 50, 32, 12, C.ink, null, 4);
      rect(x - 8, 184, 182, 16, C.ink, null, 8);
      c.beginPath(); c.moveTo(x + 2, 206); c.bezierCurveTo(x + 6, 282, x + 40, 292, x + 48, 300); c.lineTo(x + 40, 346); c.lineTo(x + 124, 346); c.lineTo(x + 118, 300); c.bezierCurveTo(x + 150, 284, x + 166, 250, x + 168, 206); c.closePath(); c.fillStyle = C.paper; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 2.5; c.stroke();
    }
    var d = up(p, .15, .5), i, u; loo(110, d, C.faint); loo(370, d * .34, C.accent);
    if (d > .03 && p < .55) for (i = 0; i < 5; i++) { u = (p * 5 + i / 5) % 1; fade(1 - u, function () { dot(150 + i * 18, 215 + u * 55, 4.5, C.faint); if (i < 2) dot(436 + i * 24, 215 + u * 55, 4.5, C.accent); }); }
  }];
  // Facial landmarks first, then the mask they make possible to find.
  A['face-mask-detection'] = [8, function (p) {
    var u = up(p, .38, .6), pts = [], i, a;
    for (i = 0; i < 27; i++) { a = PI * i / 26; pts.push([320 + cos(a) * 112, 165 + sin(a) * 165]); }
    for (i = 0; i < 7; i++) { pts.push([236 + i * 11, 128 - sin(i / 6 * PI) * 14]); pts.push([338 + i * 11, 128 - sin(i / 6 * PI) * 14]); a = TAU * i / 7; pts.push([268 + cos(a) * 19, 160 + sin(a) * 9]); pts.push([372 + cos(a) * 19, 160 + sin(a) * 9]); pts.push([320 + (i - 3) * 7, 226 - Math.abs(i - 3) * 4 + 6]); }
    for (i = 0; i < 16; i++) { a = TAU * i / 16; pts.push([320 + cos(a) * 38, 268 + sin(a) * 13]); }
    pts.forEach(function (q, j) { var s = up(p, .02 + j / pts.length * .28, .06 + j / pts.length * .28); dot(q[0], q[1], 3.2 * s); });
    fade(u, function () { var y = (1 - u) * 90; c.fillStyle = C.accent; c.beginPath(); [[214, 196], [320, 178], [426, 196], [410, 278], [368, 325], [320, 336], [272, 325], [230, 278]].forEach(function (q) { c.lineTo(q[0], q[1] + y); }); c.closePath(); c.fill(); for (i = 0; i < 3; i++) line([[250, 226 + i * 28 + y], [390, 226 + i * 28 + y]], C.paper, 2); });
    var k = up(p, .6, .72); fade(k, function () { var g = 14 * (1 - k); [[185, 65, 1, 1], [455, 65, -1, 1], [185, 355, 1, -1], [455, 355, -1, -1]].forEach(function (q) { var x = q[0] - g * q[2], y = q[1] - g * q[3]; line([[x + 30 * q[2], y], [x, y], [x, y + 30 * q[3]]], C.ink, 3); }); });
  }];
  // Growth moves out from the metro to the ring of smaller cities.
  A['tata-neu'] = [8, function (p) {
    var i, a, u; ring(320, 200, 75); ring(320, 200, 150);
    dot(320, 200, 26);
    for (i = 0; i < 8; i++) { a = TAU * i / 8 + .3; dot(320 + cos(a) * 75, 200 + sin(a) * 75, 9); }
    for (i = 0; i < 20; i++) {
      a = TAU * i / 20; u = up(p, .1 + (i % 7) * .08, .28 + (i % 7) * .08); var hot = i % 3 === 0, x = 320 + cos(a) * 150, y = 200 + sin(a) * 150;
      if (hot) line(part([[320 + cos(a) * 30, 200 + sin(a) * 30], [x, y]], u), C.accent, 1.5);
      dot(x, y, hot ? 6 + 6 * u : 6, hot && u > .5 ? C.accent : C.faint);
    }
  }];
  // A household basket next to a business order.
  A['apm-instacart'] = [8, function (p) {
    var i, u; for (i = 0; i < 4; i++) rect(95 + (i % 2) * 34, 226 + Math.floor(i / 2) * 34, 28, 28, C.ink, null, 4);
    line([[75, 210], [87, 302], [170, 302], [182, 210]], C.ink, 2.5);
    for (i = 0; i < 48; i++) { u = up(p, .06 + i * .013, .14 + i * .013); fade(u, function () { rect(275 + (i % 8) * 38, 256 - Math.floor(i / 8) * 38 - (1 - u) * 30, 32, 32, i % 11 === 4 ? C.accent : C.paper, i % 11 === 4 ? C.accent : C.ink, 4); }); }
    line([[262, 302], [590, 302]], C.ink, 2.5); dot(300, 318, 9); dot(550, 318, 9);
  }];

  // ======== Case studies
  // A rental journey, and the detour when something goes wrong.
  A['hertz-case-study'] = [9, function (p) {
    var f = function (x) { return [x, 215 + sin(x / 78) * 62]; }, road = curve(f, 30, 610, 90);
    line(road, C.line, 30); c.setLineDash([12, 12]); line(road, C.paper, 2); c.setLineDash([]);
    var b = f(350), j = f(480), by = [b, [365, 80], [450, 70], j], u = up(p, .02, .9);
    line([[b[0] + 40, b[1] - 30], [b[0] + 66, b[1] + 6]], C.ink, 4); line([[b[0] + 66, b[1] - 30], [b[0] + 40, b[1] + 6]], C.ink, 4);
    var all = curve(f, 30, 350, 50).concat(by.slice(1), curve(f, 480, 610, 20)); line(by, C.accent, 3); var q = at(all, u); dot(q[0], q[1], 13, C.paper); dot(q[0], q[1], 11, C.accent);
  }];
  // Check-in queue, with a direct lane for emergencies.
  A['apollo-case-study'] = [8, function (p) {
    var u = up(p, .15, .6), i, s = p * 3 % 1; line([[50, 250], [500, 250]], C.line, 2);
    for (i = 0; i < 9; i++) ring(70 + i * 46 + s * 0, 250, 11, C.ink, 2);
    var lane = [[116, 250], [150, 130], [430, 130], [530, 210]]; line(lane, C.accent, 2); var q = at(lane, u); dot(q[0], q[1], 12, C.accent);
    rect(510, 200, 80, 90, C.paper, C.ink, 9, 2.5); rect(544, 222, 12, 46, u > .97 ? C.accent : C.ink); rect(527, 239, 46, 12, u > .97 ? C.accent : C.ink);
  }];

  // ======== Presentations
  // A robot kit builds itself.
  A['build-my-bot'] = [8, function (p) {
    [[270, 60, 100, 74, 14], [240, 146, 160, 112, 12], [196, 152, 30, 92, 10], [414, 152, 30, 92, 10], [262, 270, 40, 74, 8], [338, 270, 40, 74, 8]].forEach(function (q, i) {
      var u = up(p, .04 + i * .1, .2 + i * .1), dx = [0, 0, -140, 140, -60, 60][i] * (1 - u), dy = [-90, 0, 0, 0, 90, 90][i] * (1 - u);
      fade(.25 + .75 * u, function () { rect(q[0] + dx, q[1] + dy, q[2], q[3], i === 1 ? C.ink : C.paper, C.ink, q[4], 2.5); });
    });
    var e = up(p, .7, .75), bl = p > .82 && p < .84 ? .1 : 1; fade(e, function () { rect(296, 98 - 8 * bl, 12, 16 * bl, C.accent, null, 4); rect(332, 98 - 8 * bl, 12, 16 * bl, C.accent, null, 4); dot(320, 202, 16, C.accent); });
    line([[320, 60], [320, 38]], C.ink, 2.5); dot(320, 34, 6, e > .5 ? C.accent : C.ink);
  }];
  // A montage of nostalgia: snapshots fan out.
  A['oculus'] = [8, function (p) {
    var g = up(p, .08, .5); for (var i = 0; i < 5; i++) {
      c.save(); c.translate(320 + (i - 2) * 92 * g, 205 + Math.abs(i - 2) * 14 * g); c.rotate((i - 2) * .13 * g + (1 - g) * (i - 2) * .02);
      rect(-60, -78, 120, 150, C.paper, C.ink, 5, 2); rect(-49, -67, 98, 98, i === 2 ? C.accent : C.soft, null, 2);
      if (i === 0) { dot(0, -18, 22); } if (i === 1) line([[-40, 20], [-12, -30], [8, 0], [22, -20], [42, 20]], C.ink, 2.5); if (i === 2) { ring(0, -18, 28, C.ink, 3); dot(0, -18, 12); } if (i === 3) for (var k = 0; k < 5; k++) rect(-36 + k * 16, 18 - 12 * (1 + (k * 2) % 5), 9, 12 * (1 + (k * 2) % 5), C.ink); if (i === 4) { line([[-26, 18], [0, -46], [26, 18]], C.ink, 2.5); line([[0, -46], [0, 18]], C.ink, 2.5); }
      c.restore();
    }
  }];
  // Clean on the test bench, dirty on the road.
  A['vw-emission-scandal'] = [9, function (p) {
    var f = function (x) { var t = clamp((x - 290) / 40); return [x, 305 - (18 + 5 * sin(x / 9)) * (1 - t) - t * (165 + 26 * sin(x / 13) + 14 * sin(x / 5))]; }, u = up(p, .05, .85), g = curve(f, 60, 590, 160);
    rect(60, 60, 230, 270, C.soft, null, 8); line([[60, 330], [590, 330]], C.ink, 2); c.setLineDash([7, 7]); line([[60, 255], [590, 255]], C.faint); c.setLineDash([]);
    var a = part(g, u); line(a.filter(function (q) { return q[0] <= 292; }), C.ink, 3); var r = a.filter(function (q) { return q[0] >= 290; }); if (r.length > 1) line(r, C.accent, 3);
    var q = a[a.length - 1]; dot(q[0], q[1], 8, q[0] > 290 ? C.accent : C.ink);
  }];
  // Two businesses on one base: moving air, and watching for fire.
  A['carrier-case-study'] = [8, function (p) {
    for (var i = 0; i < 6; i++) { var y = 90 + i * 34; line(curve(function (x) { return [x, y + sin(x / 30 - p * TAU * 2 + i * .5) * 9]; }, 60, 290, 50), i % 2 ? C.faint : C.ink, 2.5); }
    for (i = 0; i < 4; i++) { var u = (p * 2 + i / 4) % 1; fade(1 - u, function () { ring(465, 175, 20 + u * 95, C.accent, 2.5); }); }
    dot(465, 175, 20, C.accent); line([[320, 70], [320, 285]], C.line, 2); rect(60, 312, 530, 22, C.ink, null, 5);
  }];
  // An append-only file: new revisions land at the end, then the header commits.
  A['couchdb'] = [9, function (p) {
    var n = 14, k = Math.floor(up(p, .05, .7) * n), i; line([[60, 245], [590, 245]], C.ink, 2);
    for (i = 0; i < n; i++) { var x = 66 + i * 37; if (i < k) { rect(x, 170, 30, 66, i % 4 === 0 ? C.ink : C.paper, C.ink, 4, 2); if (i >= 4) line(curve(function (u) { return [x + 15 - u * 148, 165 - sin(u * PI) * 62]; }, 0, 1, 24), C.line); } else rect(x, 170, 30, 66, null, C.line, 4); }
    [0, 1].forEach(function (j) { var u = up(p, .72 + j * .07, .78 + j * .07); rect(230 + j * 95, 280, 80, 34, u > .5 ? C.accent : C.paper, u > .5 ? C.accent : C.faint, 6, 2); });
  }];
  // New students matched with returning ones.
  A['buddy-connect'] = [8, function (p) {
    var o = [2, 0, 4, 1, 5, 3]; for (var i = 0; i < 6; i++) {
      var y = 60 + i * 56, j = 60 + o[i] * 56, u = up(p, .05 + i * .09, .25 + i * .09), g = bez(150, y, 490, j); line(g, C.line, 1); line(part(g, u), i === 2 ? C.accent : C.ink, 2.5);
      dot(150, y, 14, i === 2 ? C.accent : C.ink); if (u > .97) dot(490, j, 14, i === 2 ? C.accent : C.ink); else ring(490, j, 13, C.ink, 2);
    }
  }];
  // Locks held over time: grow, reach the lock point, then only release.
  A['two-phase-locking'] = [9, function (p) {
    var s = [[70, 330]], i, x = 70; for (i = 1; i <= 5; i++) { x += 46; s.push([x, 330 - (i - 1) * 48], [x, 330 - i * 48]); } s.push([x + 70, 90]); x += 70; for (i = 4; i >= 0; i--) { s.push([x, 330 - i * 48]); x += 42; s.push([x, 330 - i * 48]); }
    line([[70, 50], [70, 330], [590, 330]], C.line, 2); line(s, C.line, 2); var u = up(p, .05, .85); line(part(s, u), C.ink, 4); c.setLineDash([6, 7]); line([[335, 60], [335, 330]], C.accent, 2); c.setLineDash([]); var q = at(s, u); dot(q[0], q[1], 9, C.accent);
  }];
  // Changes branch and merge, and a baseline freezes one version.
  A['software-change-management'] = [9, function (p) {
    var m = [[50, 200], [590, 200]], b = [bez(110, 200, 190, 110).concat([[260, 110]], bez(260, 110, 340, 200)), bez(200, 200, 280, 295).concat([[400, 295]], bez(400, 295, 480, 200)), bez(400, 200, 450, 120).concat([[590, 120]])], u = up(p, .04, .8);
    line(m); b.forEach(function (q) { line(q); }); line(part(m, u), C.ink, 3); b.forEach(function (q, i) { line(part(q, clamp((u * 540 + 50 - [110, 200, 400][i]) / [230, 280, 190][i])), C.faint, 3); });
    for (var i = 0; i < 9; i++) { var x = 70 + i * 62; if (x < 50 + u * 540) dot(x, 200, 8); } var k = up(p, .55, .65); line([[356, 200 - 145 * k], [356, 200 + 145 * k]], C.accent, 3); if (k > 0) rect(346, 190, 20, 20, C.accent, null, 3);
  }];
  // A thread spreads, and its shape gives the rumour away.
  A['fake-news-twitter'] = [9, function (p) {
    var N = [[80, 200]], E = []; [90, 200, 310].forEach(function (y, i) { N.push([210, y]); E.push([0, i + 1]); }); [55, 105, 155, 205, 260, 310, 355].forEach(function (y, i) { N.push([350, y]); E.push([1 + Math.min(2, Math.floor(i / 2.5)), 4 + i]); }); for (var i = 0; i < 14; i++) { N.push([510 + rnd(i) * 40, 35 + i * 25.5]); E.push([4 + Math.floor(i / 2), 11 + i]); }
    var hot = { 0: 1, 1: 1, 4: 1, 5: 1, 6: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1, 16: 1 }, f = up(p, .62, .75);
    E.forEach(function (e) { var d = N[e[1]][0], u = up(p, .03 + d / 1300, .14 + d / 1300), g = bez(N[e[0]][0], N[e[0]][1], N[e[1]][0], N[e[1]][1]), h = hot[e[1]] && f > .5; line(part(g, u), h ? C.accent : C.faint, h ? 2.5 : 1.5); if (u > .95) dot(N[e[1]][0], N[e[1]][1], 7, h ? C.accent : C.ink); }); dot(80, 200, 13, f > .5 ? C.accent : C.ink);
  }];
  // Three studies, and the few people the model says will leave.
  A['employee-churn-prediction'] = [9, function (p) {
    var f = up(p, .1, .3), g = up(p, .4, .85); for (var i = 0; i < 70; i++) { var x = 75 + (i % 10) * 36, y = 70 + Math.floor(i / 10) * 43, h = [7, 18, 33, 46, 59].indexOf(i) > -1; if (h) { ring(x, y, 9, C.line); dot(lerp(x, 560, g), lerp(y, 200, ease(g)), 10, f > .5 ? C.accent : C.ink); } else dot(x, y, 9); }
    line([[480, 110], [480, 50], [600, 50], [600, 350], [480, 350], [480, 290]], C.ink, 2.5);
  }];
  // A Feistel network: halves cross, round after round.
  A['cast-128'] = [9, function (p) {
    var R = 5, w = 100, u = up(p, .04, .85), a = [[60, 120]], b = [[60, 280]], i; for (i = 0; i < R; i++) { var x = 60 + i * w; a.push([x + 45, i % 2 ? 280 : 120], [x + w, i % 2 ? 120 : 280]); b.push([x + 45, i % 2 ? 120 : 280], [x + w, i % 2 ? 280 : 120]); } a.push([590, 280]); b.push([590, 120]);
    line(a); line(b); for (i = 0; i < R; i++) { line([[82 + i * w, 120], [82 + i * w, 280]]); rect(66 + i * w, 184, 32, 32, u * 530 > 30 + i * w ? C.ink : C.paper, C.ink, 7, 2); } line(part(a, u), C.ink, 3.5); line(part(b, u), C.accent, 3.5); var q = at(a, u); dot(q[0], q[1], 8); q = at(b, u); dot(q[0], q[1], 8, C.accent);
  }];
  // Furrows, and the funded crop that comes up higher.
  A['agro-tech-program'] = [8, function (p) {
    var i, r; for (i = 0; i < 11; i++) line([[320 + (i - 5) * 22, 215], [320 + (i - 5) * 95, 380]], C.line, 2); line([[30, 215], [610, 215]], C.ink, 2);
    for (r = 0; r < 3; r++) for (i = 0; i < 9; i++) { var x = 320 + (i - 4) * (32 + r * 24), y = 238 + r * 52, h = (22 + r * 13) * (i === 5 ? 1.9 : 1) * up(p, .06 + rnd(i + r * 9) * .25, .5 + rnd(i + r * 9) * .25), k = i === 5 ? C.accent : C.ink; if (h < 2) continue; line([[x, y], [x, y - h]], k, 2 + r * .5); c.fillStyle = k; [-1, 1].forEach(function (s) { c.beginPath(); c.ellipse(x + s * h * .2, y - h * .75, h * .24, h * .1, -s * .6, 0, TAU); c.fill(); }); }
  }];
  // Transactions stream past, and the odd ones cross the line.
  A['financial-fraud-ml'] = [9, function (p) {
    c.setLineDash([8, 8]); line([[50, 145], [590, 145]], C.faint, 2); c.setLineDash([]); line([[50, 340], [590, 340]], C.ink, 2);
    for (var i = 0; i < 64; i++) { var x = 50 + ((rnd(i) + p) % 1) * 540, odd = i % 13 === 5, y = odd ? 75 + rnd(i + 7) * 45 : 180 + rnd(i + 7) * 140, a = min(1, (x - 50) / 40, (590 - x) / 40); fade(a, function () { dot(x, y, odd ? 9 : 5.5, odd ? C.accent : C.ink); if (odd) ring(x, y, 17, C.accent, 2); }); }
  }];

  // ======== Design diary
  A['design-diary-credit-karma'] = [8, function (p) { // a score you can watch move
    var u = lerp(.32, .8, up(p, .1, .6)), i; for (i = 0; i <= 40; i++) { var a = PI + PI * i / 40, on = i / 40 <= u; line([[320 + cos(a) * 150, 290 + sin(a) * 150], [320 + cos(a) * 196, 290 + sin(a) * 196]], on ? (i / 40 > u - .13 ? C.accent : C.ink) : C.line, 6); }
    var b = PI + PI * u; line([[320, 290], [320 + cos(b) * 122, 290 + sin(b) * 122]], C.ink, 5); dot(320, 290, 13);
  }];
  A['design-diary-shein'] = [8, function (p) { // a cart that remembers
    for (var i = 0; i < 8; i++) { var x = 65 + (i % 4) * 82, y = 85 + Math.floor(i / 4) * 125, h = [1, 4, 6].indexOf(i), u = h < 0 ? 0 : up(p, .1 + h * .17, .3 + h * .17); rect(x, y, 66, 100, C.soft, C.line, 6); if (h < 0) rect(x, y, 66, 100, C.paper, C.ink, 6); else rect(lerp(x, 470 + h * 14, u), lerp(y, 150 + h * 24, u) - sin(u * PI) * 40, lerp(66, 56, u), lerp(100, 84, u), h === 2 ? C.accent : C.ink, C.paper, 6); }
    line([[425, 118], [450, 118], [472, 300], [580, 300], [598, 170]], C.ink, 3); dot(490, 326, 10); dot(562, 326, 10);
  }];
  A['design-diary-doordash'] = [8, function (p) { // one order across town
    for (var i = 0; i < 8; i++) for (var j = 0; j < 5; j++) rect(62 + i * 67, 48 + j * 64, 48, 45, C.soft, null, 5); var r = [[119, 325], [119, 230], [253, 230], [253, 102], [454, 102], [454, 166], [521, 166]], u = up(p, .06, .8); line(r, C.line, 4); line(part(r, u), C.accent, 5); rect(106, 312, 26, 26, C.ink, null, 5); c.fillStyle = C.ink; c.beginPath(); c.moveTo(499, 164); c.lineTo(521, 142); c.lineTo(543, 164); c.lineTo(537, 164); c.lineTo(537, 186); c.lineTo(505, 186); c.lineTo(505, 164); c.fill(); var q = at(r, u); if (u < .97) dot(q[0], q[1], 11, C.accent);
  }];
  A['design-diary-shazam'] = [6, function (p) { // one button, listening
    for (var i = 0; i < 4; i++) { var u = (p * 2 + i / 4) % 1; fade(1 - u, function () { ring(320, 200, 66 + u * 125, C.ink, 2.5); }); } dot(320, 200, 66, C.accent); for (i = -3; i < 4; i++) { var h = 14 + 34 * Math.abs(sin(p * TAU * 3 + i * 1.1)) * (1 - Math.abs(i) * .18); rect(320 + i * 13 - 3, 200 - h / 2, 6, h, C.ink, null, 3); }
  }];
  A['design-diary-myntra'] = [9, function (p) { // the banner changes, the rest stays put
    rect(225, 30, 190, 340, C.paper, C.ink, 22, 2.5); var k = Math.floor(p * 3) % 3, s = seg(p * 3 % 1, .85, 1); c.save(); c.beginPath(); c.roundRect(240, 66, 160, 92, 8); c.clip(); [k, (k + 1) % 3].forEach(function (m, j) { var x = 240 + 160 * (j - s); rect(x, 66, 160, 92, m === 0 ? C.accent : m === 1 ? C.ink : C.soft); for (var i = 0; i < 6; i++) { if (m === 0) { for (var a = 0; a < 6; a++) line([[x + 80, 112], [x + 80 + cos(a * PI / 3 + i) * 34, 112 + sin(a * PI / 3 + i) * 34]], C.ink, 2); } if (m === 1) dot(x + 18 + i * 25, 100 + (i % 2) * 26, 9, C.accent); if (m === 2) line([[x + i * 32, 158], [x + 32 + i * 32, 66]], C.ink, 3); } }); c.restore();
    for (var i = 0; i < 6; i++) { rect(240 + (i % 3) * 56, 174 + Math.floor(i / 3) * 80, 48, 66, C.soft, null, 5); } for (i = 0; i < 4; i++) dot(262 + i * 39, 347, 5, i ? C.faint : C.ink);
  }];
  A['design-diary-airbnb'] = [8, function (p) { // five principles in place, one missing
    for (var i = 0; i < 6; i++) { var x = 120 + (i % 3) * 200, y = 60 + Math.floor(i / 3) * 160, u = up(p, .05 + i * .1, .17 + i * .1), g = [[x - 48, y + 50], [x, y], [x + 48, y + 50], [x + 48, y + 118], [x - 48, y + 118], [x - 48, y + 50], [x, y]]; if (i < 5) { line(g, C.line, 2); if (u > 0) fade(u, function () { c.fillStyle = C.ink; c.beginPath(); g.forEach(function (q) { c.lineTo(q[0], q[1]); }); c.fill(); rect(x - 11, y + 78, 22, 40, C.paper); }); } else { c.setLineDash([9, 8]); c.lineDashOffset = -p * 68; line(g, C.accent, 3); c.setLineDash([]); c.lineDashOffset = 0; } }
  }];
  A['design-diary-back-market'] = [8, function (p) { // the same phone, round again
    var a0 = p * TAU, R = 145; c.strokeStyle = C.line; c.lineWidth = 3; c.beginPath(); c.arc(320, 200, R, 0, TAU); c.stroke(); [0, PI].forEach(function (o) { c.strokeStyle = C.accent; c.lineWidth = 6; c.beginPath(); c.arc(320, 200, R, a0 + o, a0 + o + 2.1); c.stroke(); var e = a0 + o + 2.1, x = 320 + cos(e) * R, y = 200 + sin(e) * R; c.save(); c.translate(x, y); c.rotate(e + PI / 2); c.fillStyle = C.accent; c.beginPath(); c.moveTo(20, 0); c.lineTo(-6, -15); c.lineTo(-6, 15); c.fill(); c.restore(); });
    rect(270, 110, 100, 180, C.paper, C.ink, 14, 3); var k = up(p, .3, .6); fade(1 - k, function () { line([[285, 150], [312, 178], [303, 205], [340, 240]], C.ink, 2); line([[312, 178], [352, 160]], C.ink, 2); }); fade(k, function () { line([[296, 202], [314, 222], [346, 180]], C.accent, 6); });
  }];
  A['design-diary-duolingo'] = [9, function (p) { // a path of small lessons
    var n = 9, u = up(p, .04, .85) * n, g = []; for (var i = 0; i < n; i++) g.push([70 + i * 62, 200 + sin(i * .95) * 95]); line(g, C.line, 5); line(part(g, u / n), C.ink, 5); g.forEach(function (q, j) { var on = j < u, last = j === Math.floor(u) || (j === n - 1 && u >= n - .2), b = last ? 4 * sin(p * TAU * 6) : 0; dot(q[0], q[1], 23 + b, C.paper); if (on || last) dot(q[0], q[1], 21 + b, last ? C.accent : C.ink); else ring(q[0], q[1], 20, C.faint, 3); if (on && !last) line([[q[0] - 8, q[1]], [q[0] - 2, q[1] + 7], [q[0] + 9, q[1] - 7]], C.paper, 3); });
  }];
  A['design-diary-goodnotes'] = [9, function (p) { // the pencil that won me over
    rect(110, 40, 420, 320, C.paper, C.ink, 12, 2); for (var i = 0; i < 5; i++) line([[140, 105 + i * 55], [500, 105 + i * 55]]); var w = curve(function (t) { return [150 + t * 9.6 + sin(t * 1.3) * 15, 142 - sin(t * 1.3 + 1.2) * (15 + 9 * sin(t * .43))]; }, 0, 33, 320), w2 = curve(function (t) { return [150 + t * 9.6 + sin(t * 1.45) * 13, 252 - sin(t * 1.45 + 1) * (13 + 9 * sin(t * .7))]; }, 0, 22, 220), a = up(p, .03, .5), b = up(p, .5, .82); line(part(w, a), C.ink, 3); if (b > 0) line(part(w2, b), C.accent, 3); var q = b > 0 ? at(w2, b) : at(w, a); line([[q[0], q[1]], [q[0] + 12, q[1] - 20]], C.ink, 3); line([[q[0] + 12, q[1] - 20], [q[0] + 58, q[1] - 96]], C.ink, 11);
  }];
  A['design-diary-headspace'] = [8, function (p) { // breathe in, breathe out
    var b = (1 - cos(p * TAU)) / 2; for (var i = 5; i > 0; i--) { c.strokeStyle = C.line; c.lineWidth = 2; c.beginPath(); for (var k = 0; k <= 80; k++) { var a = TAU * k / 80, r = 55 + (18 + 13 * b) * i + sin(a * 3 + i + p * TAU) * 4 * b; c.lineTo(320 + cos(a) * r, 200 + sin(a) * r); } c.closePath(); c.stroke(); } dot(320, 200, 46 + 22 * b, C.accent); c.strokeStyle = C.ink; c.lineWidth = 3.5; c.beginPath(); c.arc(302, 196, 8, .2, PI - .2); c.stroke(); c.beginPath(); c.arc(338, 196, 8, .2, PI - .2); c.stroke(); c.beginPath(); c.arc(320, 210, 11, .3, PI - .3); c.stroke();
  }];

  // ======== Essays on Medium
  A['essay-instacart-apm'] = [9, function (p) { // rounds of an application, fewer people each time
    var n = [24, 14, 7, 3, 1], u = up(p, .04, .82) * 5; n.forEach(function (k, i) { var x = 95 + i * 112; if (i) line([[x - 56, 60], [x - 56, 340]]); for (var j = 0; j < k; j++) { var col = k > 12 ? 3 : k > 5 ? 2 : 1, rows = Math.ceil(k / col), px = x + (j % col - (col - 1) / 2) * 23, py = 200 + (Math.floor(j / col) - (rows - 1) / 2) * 29; if (i < u) dot(px, py, i === 4 ? 17 : 8.5, i === 4 ? C.accent : C.ink); else ring(px, py, i === 4 ? 16 : 7.5, C.line); } });
  }];
  A['essay-user-centered-pm'] = [9, function (p) { // the product circles the person, then settles close
    var g = up(p, .1, .7), i; [150, 110, 72].forEach(function (r) { ring(320, 200, r); }); for (i = 0; i < 9; i++) { var a = TAU * i / 9 + p * TAU, r = lerp(110 + rnd(i) * 65, 84, g), x = 320 + cos(a) * r, y = 200 + sin(a) * r; if (i % 3 === 0) rect(x - 12, y - 12, 24, 24, C.ink, null, 4); else if (i % 3 === 1) dot(x, y, 12); else ring(x, y, 11, C.ink, 3); } dot(320, 184, 15, C.accent); c.fillStyle = C.accent; c.beginPath(); c.arc(320, 232, 28, PI, TAU); c.fill();
  }];
  A['essay-code-to-product'] = [9, function (p) { // lines of code become a screen
    var g = up(p, .25, .65), L = [[0, 120], [26, 170], [52, 110], [52, 150], [26, 90], [0, 60], [0, 140], [26, 190]], S = [[215, 60, 210, 34], [215, 104, 210, 92], [215, 206, 100, 60], [325, 206, 100, 60], [215, 276, 210, 12], [215, 296, 150, 12], [215, 320, 90, 26], [325, 320, 100, 26]]; fade(g, function () { rect(200, 40, 240, 322, C.paper, C.ink, 18, 2.5); }); L.forEach(function (q, i) { var hot = i === 6, s = S[i], ty = up(p, .01 + i * .02, .05 + i * .02) || (p > .9 ? 0 : 0); rect(lerp(170 + q[0], s[0], g), lerp(58 + i * 37, s[1], g), lerp(q[1] * 1.5 * ty, s[2], g), lerp(14, s[3], g), hot ? C.accent : (i % 3 === 1 ? C.faint : C.ink), null, 5); });
  }];

  // ======== Published papers
  A['paper-irrigation'] = [9, function (p) { // sensors find the dry cells and water only those
    for (var i = 0; i < 32; i++) { var x = 80 + (i % 8) * 61, y = 150 + Math.floor(i / 8) * 54, dry = [3, 10, 13, 22, 28].indexOf(i), u = dry < 0 ? 1 : up(p, .15 + dry * .12, .3 + dry * .12); rect(x, y, 52, 45, dry < 0 ? C.soft : C.paper, C.line, 6); if (dry > -1) { fade(u, function () { rect(x, y, 52, 45, C.accent, null, 6); }); var d = clamp((p - .08 - dry * .12) / .1); if (d > 0 && d < 1) { line([[x + 26, 70], [x + 26, y]], C.line); dot(x + 26, lerp(70, y, d * d), 7, C.accent); } } dot(x + 26, y + 22, 3.5); } line([[60, 70], [590, 70]], C.ink, 5); for (i = 0; i < 8; i++) rect(100 + i * 61, 70, 12, 12, C.ink);
  }];
  A['paper-fraud-detection'] = [9, function (p) { // many small trees vote
    var votes = 0; for (var k = 0; k < 5; k++) { var x = 90 + k * 115, u = up(p, .04 + k * .1, .22 + k * .1), hot = k !== 3, g = [[x, 80], [x + (k % 2 ? 26 : -26), 140], [x + (k % 2 ? 40 : -40) + (k % 3 ? 0 : 26), 200]]; [[-26, 140], [26, 140]].forEach(function (q, s) { line([[x, 80], [x + q[0], q[1]]]); [-14, 12].forEach(function (o) { line([[x + q[0], 140], [x + q[0] + o * (s ? -1 : 1), 200]]); dot(x + q[0] + o * (s ? -1 : 1), 200, 5, C.faint); }); dot(x + q[0], 140, 7); }); var e = [x + (k % 2 ? 26 : -26) + (k % 2 ? 14 : -14), 200], r = [[x, 80], g[1], e]; line(part(r, u), hot ? C.accent : C.ink, 3); dot(x, 80, 9); if (u > .97) { dot(e[0], e[1], 8, hot ? C.accent : C.ink); if (hot) votes++; } line(bez(x, 222, 320, 300), C.line); } rect(180, 306, 280, 26, C.paper, C.ink, 6, 2); rect(180, 306, 280 * votes / 5, 26, C.accent, null, 6);
  }];
  A['paper-detox'] = [8, function (p) { // the harsh word is found and softened
    var rows = [[90, 60, 130, 70], [110, 95, 60, 100], [70, 140, 85]], u = up(p, .15, .35), v = up(p, .45, .7), y = 110; rows.forEach(function (r, i) { var x = 105; r.forEach(function (w, j) { var h = i === 1 && j === 1; if (!h) rect(x, y, w, 26, C.ink, null, 13); else { var n = curve(function (t) { return [x + t * w, y + 13 + (Math.round(t * 16) % 2 ? 17 : -17) * (1 - v)]; }, 0, 1, 16); fade(1 - v, function () { line(n, u > .5 ? C.accent : C.ink, 5); }); fade(v, function () { rect(x, y, w, 26, C.accent, null, 13); }); fade(u * (1 - v), function () { rect(x - 10, y - 14, w + 20, 54, null, C.accent, 10, 2); }); } x += w + 20; }); y += 78; });
  }];

  // ======== Site pages
  A['page-speaking'] = [8, function (p) { // one voice reaches a room, row by row
    var r, i; dot(90, 200, 20, C.accent); for (i = 0; i < 3; i++) { var k = (p * 2 + i / 3) % 1; fade(1 - k, function () { c.strokeStyle = C.accent; c.lineWidth = 2; c.beginPath(); c.arc(90, 200, 34 + k * 80, -.8, .8); c.stroke(); }); }
    for (r = 0; r < 8; r++) { var n = 5 + r, R = 150 + r * 48; for (i = 0; i < n; i++) { var a = (i / (n - 1) - .5) * 1.25, x = 90 + cos(a) * R, y = 200 + sin(a) * R; if (y < 24 || y > 376) continue; var u = up(p, .08 + r * .08, .16 + r * .08); if (u > .5) dot(x, y, 8); else ring(x, y, 7, C.line, 2); } }
  }];
  A['page-judging'] = [9, function (p) { // every entry is read, a few rise
    var pick = [4, 13, 21]; for (var i = 0; i < 27; i++) { var x = 74 + (i % 9) * 55, y = 170 + Math.floor(i / 9) * 68, j = pick.indexOf(i), u = j < 0 ? 0 : up(p, .5 + j * .09, .66 + j * .09), read = p * 1.9 * 27 > i && p < .95; if (j > -1) rect(x, y, 42, 54, null, C.line, 5); rect(lerp(x, 190 + j * 98, u), lerp(y, 48, u), lerp(42, 62, u), lerp(54, 80, u), j > -1 && u > .02 ? C.accent : C.paper, j > -1 && u > .02 ? C.accent : (read ? C.ink : C.line), 5, 2); if (read && u < .02) line([[x + 10, y + 16], [x + 32, y + 16]], C.ink, 2.5), line([[x + 10, y + 27], [x + 26, y + 27]], C.faint, 2.5); }
  }];
  A['page-about'] = [10, function (p) { // engineer first, then product: one line through both
    var i, s = curve(function (t) { return [50 + t * 540, 200 + sin(t * PI * 3) * 80 * (1 - t * .55)]; }, 0, 1, 90), u = up(p, .05, .8);
    for (i = 0; i < 7; i++) line([[60 + i * 36, 60], [60 + i * 36, 340]]); for (i = 0; i < 8; i++) line([[60, 60 + i * 40], [276, 60 + i * 40]]);
    for (i = 0; i < 26; i++) { var x = 345 + rnd(i) * 240, y = 70 + rnd(i + 40) * 260; ring(x, y, 5 + rnd(i + 80) * 11, C.line, 2); } line(part(s, u), C.accent, 4); var q = at(s, u); dot(50, 200, 9); dot(q[0], q[1], 12, C.accent);
  }];
  A['page-webinar'] = [10, function (p) { // raw requests, sorted into lanes, approved by a person, then acted on
    var i; [120, 200, 280].forEach(function (y) { line([[250, y], [380, y]]); line(bez(380, y, 440, 200)); }); line([[504, 200], [610, 200]]);
    for (i = 0; i < 16; i++) { var u = (p + i / 16) % 1, x = 34 + u * 580, no = i % 5 === 4, y = lerp(55 + rnd(i + 2) * 290, 120 + (i % 3) * 80, ease((x - 140) / 110)); y = lerp(y, 200, ease((x - 380) / 60)); if (no && x > 440) { fade(1 - (x - 440) / 90, function () { dot(440, 200 + (x - 440) * 1.3, 7, C.faint); }); continue; } fade(min(1, u * 14, (1 - u) * 14), function () { dot(x, y, 7, x < 240 ? C.faint : x < 472 ? C.ink : C.accent); }); }
    ring(472, 200, 33, C.ink, 2.5); dot(472, 200, 31, C.paper); dot(472, 190, 8); c.fillStyle = C.ink; c.beginPath(); c.arc(472, 220, 16, PI, TAU); c.fill();
  }];
  A['page-leadership'] = [9, function (p) { // a scattered crowd falls in behind one person
    var g = up(p, .1, .62), k = 0, r, i; for (r = 1; r < 7; r++) for (i = 0; i <= r; i++) { var x = 520 - r * 62, y = 200 + (i - r / 2) * 52, x0 = 60 + rnd(k + 3) * 420, y0 = 45 + rnd(k + 47) * 310, u = ease(g * 1.6 - r * .1); if (u > .97 && i < r) line([[x, y], [x + 62, 200 + (i - (r - 1) / 2) * 52]]); dot(lerp(x0, x, u), lerp(y0, y, u) + sin(p * TAU * 2 + k) * 4 * (1 - u), 10, u > .5 ? C.ink : C.faint); k++; }
    dot(520, 200, 18, C.accent); for (i = 0; i < 2; i++) { var w = (p * 2 + i / 2) % 1; fade(1 - w, function () { ring(520, 200, 18 + w * 44, C.accent, 2); }); }
  }];
  A['page-contact'] = [7, function (p) { // a note crosses over and gets an answer
    var g = bez(130, 260, 510, 140), h = bez(510, 260, 130, 140), a = up(p, .05, .4), b = up(p, .5, .85); line(g); line(h); ring(95, 200, 62, C.ink, 2.5); ring(545, 200, 62, C.ink, 2.5); dot(95, 200, 18); dot(545, 200, 18, a > .97 ? C.accent : C.ink);
    function note(q, k) { rect(q[0] - 24, q[1] - 16, 48, 32, C.paper, k, 4, 2.5); line([[q[0] - 22, q[1] - 13], [q[0], q[1] + 4], [q[0] + 22, q[1] - 13]], k, 2.5); } if (p < .45 && a > 0) note(at(g, a), C.ink); if (b > 0) note(at(h, min(b, .94)), C.accent);
  }];

  // ---- runner: one clock for the page, only for art on screen
  var items = [], raf = 0, reduce = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var STILL = .88;
  function still() { return reduce.matches || document.documentElement.hasAttribute('data-still'); }
  function tokens(el) {
    var s = getComputedStyle(el), g = function (n, d) { return s.getPropertyValue(n).trim() || d; };
    return { paper: g('--surface', '#FBF9F4'), soft: g('--surface-2', '#EBE8E0'), ink: g('--ink', '#1B1A17'), faint: g('--art-mid', '#9A9486'), line: g('--line-strong', '#C2BCAF'), accent: g('--accent', '#FF4D00') };
  }
  function paint(it, p) {
    var el = it.el, r = Math.min(window.devicePixelRatio || 1, 2), w = Math.round((el.clientWidth || W) * r), h = Math.round(w * H / W);
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
    c = el.getContext('2d'); C = it.colors; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.setLineDash([]); c.fillStyle = C.paper; c.fillRect(0, 0, w, h);
    c.setTransform(w / W, 0, 0, w / W, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; it.draw(p, c, C);
  }
  function tick(now) {
    raf = 0; var any = false, s = still();
    items.forEach(function (it) { if (!it.on || s) return; any = true; paint(it, ((now / 1000 + it.shift) / it.secs) % 1); });
    if (any) raf = requestAnimationFrame(tick);
  }
  function wake() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); }
  function refresh() { items.forEach(function (it) { it.colors = tokens(it.el); paint(it, STILL); }); wake(); }
  var io = window.IntersectionObserver ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { items.forEach(function (it) { if (it.el === e.target) it.on = e.isIntersecting; }); }); wake();
  }, { threshold: .25 }) : null;

  function mount(el) {
    var name = el.getAttribute('data-cover'), a = A[name]; if (!a || el.__cover === name) return; el.__cover = name;
    items = items.filter(function (o) { return o.el !== el && o.el.isConnected; });
    var it = { el: el, secs: a[0], draw: a[1], on: !io, shift: rnd(name.length + items.length) * a[0], colors: tokens(el) };
    items.push(it); paint(it, STILL); if (io) { io.unobserve(el); io.observe(el); } else wake();
  }
  function mountAll(root) { (root || document).querySelectorAll('canvas[data-cover]').forEach(mount); }

  document.addEventListener('visibilitychange', wake);
  if (reduce.addEventListener) reduce.addEventListener('change', refresh);
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['data-still', 'data-theme'] });
  window.addEventListener('resize', function () { items.forEach(function (it) { paint(it, STILL); }); wake(); });

  // Picks up art already on the page, and art added later by filters or search.
  function auto() {
    mountAll();
    new MutationObserver(function () { mountAll(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-cover'] });
  }
  if (document.body) auto(); else document.addEventListener('DOMContentLoaded', auto);

  // Adds drawings from another file: make(helpers) returns { name: [seconds, draw(p, c, C)] }.
  function extend(make) {
    var more = make({ clamp: clamp, ease: ease, lerp: lerp, seg: seg, up: up, rnd: rnd, dot: dot, ring: ring, line: line, rect: rect, curve: curve, part: part, at: at, bez: bez, fade: fade });
    Object.keys(more).forEach(function (k) { A[k] = more[k]; window.Covers.names.push(k); });
    mountAll();
  }

  window.Covers = { extend: extend, mount: mount, mountAll: mountAll, refresh: refresh, names: Object.keys(A),
    frame: function (el, name, p) { paint({ el: el, draw: A[name][1], colors: tokens(el) }, p); } };
})();
