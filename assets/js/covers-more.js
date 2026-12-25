/* covers-more.js: a second drawing for each article on the site, shown on the Art page.
   Each one picks a different idea from the article than its first drawing in covers.js.
   The name is the post's slug plus "-2". Load after covers.js, which supplies the
   helpers and the player. Each draw(p, c, C) gets its place in the loop (0 to 1), the
   canvas context and the theme colours, on a 640 by 400 board. */
window.Covers.extend(function (h) {
  'use strict';
  var PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, floor = Math.floor;
  var clamp = h.clamp, ease = h.ease, lerp = h.lerp, seg = h.seg, up = h.up, rnd = h.rnd, dot = h.dot, ring = h.ring,
      line = h.line, rect = h.rect, curve = h.curve, part = h.part, at = h.at, bez = h.bez, fade = h.fade;
  var A = {};

  function dashed(c, d, f) { c.setLineDash(d); f(); c.setLineDash([]); }
  function check(x, y, s, col, w) { line([[x - s, y], [x - s * .25, y + s * .75], [x + s, y - s * .8]], col, w || 3); }
  function turn(c, x, y, a, f) { c.save(); c.translate(x, y); c.rotate(a); f(); c.restore(); }
  function car(c, C, x, y, s, body) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = body; c.beginPath(); c.moveTo(-34, -20); c.lineTo(-20, -42); c.lineTo(22, -42); c.lineTo(38, -20); c.closePath(); c.fill();
    rect(-60, -22, 120, 26, body, null, 9); rect(-16, -37, 15, 15, C.paper, null, 2); rect(4, -37, 15, 15, C.paper, null, 2);
    [-34, 34].forEach(function (q) { dot(q, 5, 13, C.paper); dot(q, 5, 10, C.ink); });
    c.restore();
  }

  // ======== Selected case studies
  // The old route went through two people. The new one goes straight to the source.
  A['work-mcp-developer-surface'] = [10, function (p, c, C) {
    var old = [[90, 230], [90, 90], [230, 90], [410, 90], [550, 90], [550, 230]], q = at(old, p), t = (p * 6) % 1, u = t < .5 ? ease(t * 2) : ease(2 - t * 2);
    dashed(c, [6, 8], function () { line(old, C.faint, 2); });
    line([[90, 262], [550, 262]], C.accent, 3);
    [230, 410].forEach(function (x) { rect(x - 32, 58, 64, 64, C.paper, C.ink, 32, 2); dot(x, 81, 9); c.fillStyle = C.ink; c.beginPath(); c.arc(x, 112, 17, PI, TAU); c.fill(); });
    dot(90, 248, 24); [0, 1, 2].forEach(function (i) { rect(516, 214 + i * 25, 68, 20, C.ink, C.paper, 6, 2); });
    dot(q[0], q[1], 9, C.faint); dot(lerp(122, 508, u), 262, 10, C.accent);
  }];
  // Two agents, one after the other. A gap in the report stays empty and gets a label.
  A['work-ai-agent-marketplace'] = [9, function (p, c, C) {
    var a = up(p, .05, .3), b = up(p, .3, .55), g = up(p, .68, .78);
    line([[90, 110], [550, 110]], C.line, 2); line([[90, 110], [90 + 460 * (a + b) / 2, 110]], C.ink, 3);
    [[230, a], [410, b]].forEach(function (q) { rect(q[0] - 36, 74, 72, 72, q[1] > .9 ? C.ink : C.paper, C.ink, 12, 2.5); });
    dot(90, 110, 9); dot(90 + 460 * (a + b) / 2, 110, 8, C.accent);
    for (var i = 0; i < 8; i++) { var x = 110 + (i % 4) * 110, y = 200 + floor(i / 4) * 74, u = clamp((i < 4 ? a : b) * 4 - i % 4); if (i === 6) { dashed(c, [7, 6], function () { rect(x, y, 90, 54, null, g > .5 ? C.accent : C.line, 7, 3); }); if (g > 0) fade(g, function () { rect(x + 20, y + 23, 50, 8, C.accent, null, 4); }); } else { rect(x, y, 90, 54, null, C.line, 7, 1.5); rect(x, y, 90 * u, 54, C.ink, null, 7); } }
  }];
  // Four releases. Each has to pass its check before the next step appears.
  A['work-icici-zero-to-one'] = [10, function (p, c, C) {
    var pos = [];
    for (var i = 0; i < 4; i++) {
      var u = up(p, .02 + i * .2, .12 + i * .2), ok = up(p, .14 + i * .2, .18 + i * .2), x = 70 + i * 128, y = 320 - i * 62;
      fade(u, function () { rect(x, y + (1 - u) * 40, 118, 350 - y, i === 3 ? C.accent : C.ink, null, 6); });
      ring(x + 59, y - 34, 19, ok > .5 ? C.ink : C.line, 2.5); if (ok > .5) check(x + 59, y - 34, 8, C.ink, 3);
      if (ok > 0) pos.push([x + 59, y]);
    }
    line([[50, 350], [600, 350]], C.ink, 2.5);
  }];
  // How volunteering feels: it dips at the moment of committing, and the end invites the next person in.
  A['work-eventvol-overview'] = [9, function (p, c, C) {
    var f = function (t) { return [80 + t * 480, 215 + sin(t * TAU * .92 + 2.55) * -72 - t * 45]; }, g = curve(f, 0, 1, 80), u = up(p, .04, .6), b = up(p, .62, .84);
    var back = curve(function (t) { return [560 - t * 480, f(1)[1] * (1 - t) + f(0)[1] * t + sin(t * PI) * 175]; }, 0, 1, 50);
    line([[60, 215], [585, 215]], C.line); line(g, C.line, 2); line(part(g, u), C.ink, 4);
    for (var i = 0; i < 5; i++) { var q = f(i / 4), on = u >= i / 4 - .01 && u > 0; dot(q[0], q[1], 15, C.paper); on ? dot(q[0], q[1], 12, i === 4 ? C.accent : C.ink) : ring(q[0], q[1], 11, C.line, 2); }
    if (b > 0) { dashed(c, [8, 8], function () { line(part(back, b), C.accent, 2.5); }); var e = at(back, b); dot(e[0], e[1], 7, C.accent); }
  }];

  // ======== Product
  // A table empties, and the phone knows at the same moment.
  A['easy-bryan'] = [9, function (p, c, C) {
    rect(40, 40, 350, 320, null, C.ink, 10, 2); rect(450, 60, 140, 280, C.paper, C.ink, 20, 2.5);
    for (var i = 0; i < 9; i++) {
      var free = sin(p * TAU + rnd(i + 4) * TAU) > .35, x = 98 + (i % 3) * 117, y = 98 + floor(i / 3) * 102;
      for (var k = 0; k < 4; k++) { var a = k * PI / 2 + PI / 4; free ? ring(x + cos(a) * 34, y + sin(a) * 34, 7, C.line, 2) : dot(x + cos(a) * 34, y + sin(a) * 34, 8); }
      dot(x, y, 20, free ? C.accent : C.soft); ring(x, y, 20, free ? C.accent : C.ink, 2);
      rect(467 + (i % 3) * 37, 92 + floor(i / 3) * 37, 30, 30, free ? C.accent : C.soft, null, 5);
    }
    rect(467, 222, 106, 10, C.line, null, 5); rect(467, 244, 72, 10, C.line, null, 5); rect(467, 290, 106, 28, C.ink, null, 8);
  }];
  // Eight technologies wobble until the unglamorous base slides in.
  A['ecommerce-tech-strategy'] = [8, function (p, c, C) {
    var u = up(p, .3, .5), hs = [150, 210, 120, 235, 175, 140, 195, 160];
    hs.forEach(function (t, i) { turn(c, 98 + i * 63.5, 306, sin(p * TAU * 4 + i * 1.7) * .13 * (1 - u), function () { rect(-21, -t, 42, t, i % 3 === 1 ? C.soft : C.paper, C.ink, 5, 2); rect(-11, -t + 14, 22, 8, C.ink, null, 3); }); });
    rect(lerp(-560, 55, u), 308, 530, 36, C.accent, null, 6); line([[40, 352], [600, 352]], C.line, 2);
  }];
  // Which task holds up which: the longest chain sets the delivery date.
  A['thompson-discount-mover'] = [9, function (p, c, C) {
    var N = [[65, 200], [190, 95], [190, 200], [190, 310], [325, 95], [325, 245], [455, 150], [455, 310], [580, 200]];
    var E = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [3, 5], [3, 7], [4, 6], [5, 6], [5, 7], [6, 8], [7, 8]], K = [0, 3, 5, 6, 8], u = up(p, .1, .8);
    E.forEach(function (e) { line([N[e[0]], N[e[1]]], C.line, 2.5); });
    var path = K.map(function (i) { return N[i]; }); line(part(path, u), C.accent, 5);
    N.forEach(function (q, i) { var k = K.indexOf(i), on = k > -1 && u > 0 && at(path, u)[0] >= q[0] - 1; rect(q[0] - 23, q[1] - 17, 46, 34, on ? C.accent : C.paper, on ? C.accent : C.ink, 7, 2); });
  }];
  // A seat paid for in cash is held for four days, then let go.
  A['understanding-use-cases'] = [9, function (p, c, C) {
    var d = p < .9 ? p / .9 * 4 : 4, held = d < 4;
    c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.arc(320, 420, 372, PI * 1.32, PI * 1.68); c.stroke();
    for (var r = 0; r < 5; r++) for (var i = 0; i < 12; i++) {
      var a = PI * (1.335 + i * .03), R = 330 - r * 36, x = 320 + cos(a) * R, y = 420 + sin(a) * R, me = r === 2 && i === 7;
      if (me) { rect(x - 11, y - 11, 22, 22, held ? C.accent : C.paper, C.accent, 5, 2.5); } else rect(x - 8, y - 8, 16, 16, rnd(r * 12 + i) > .45 ? C.ink : C.paper, C.ink, 4);
    }
    for (var k = 0; k < 4; k++) { rect(182 + k * 72, 322, 60, 36, C.paper, C.ink, 7, 2); rect(182 + k * 72, 322, 60 * clamp(k + 1 - d) || 0, 36, C.accent, null, 7); }
  }];
  // Two plain pages that look equally clean. The tools found 257 issues in one and 16 in the other.
  A['usability-accessibility'] = [9, function (p, c, C) {
    [[50, 257], [345, 16]].forEach(function (s, k) {
      var x = s[0]; rect(x, 45, 245, 310, C.paper, C.ink, 10, 2); rect(x + 18, 63, 90, 12, C.ink, null, 4);
      for (var r = 0; r < 9; r++) rect(x + 18, 98 + r * 27, 120 + rnd(r + k * 9) * 85, 8, C.line, null, 4);
      var n = floor(up(p, .1, .75) * s[1]); for (var i = 0; i < n; i++) dot(x + 14 + rnd(i * 1.7 + k * 300) * 217, 60 + rnd(i * 2.3 + 90 + k * 300) * 280, 4.6, C.accent);
    });
  }];
  // Seven pages, one agreed corner: the logo never moves.
  A['understanding-wireframes'] = [9, function (p, c, C) {
    for (var i = 0; i < 7; i++) {
      var top = i < 4, x = top ? 52 + i * 137 : 120 + (i - 4) * 137, y = top ? 38 : 212, u = up(p, .03 + i * .08, .16 + i * .08), v = up(p, .66, .74);
      fade(u, function () {
        rect(x, y + (1 - u) * 30, 122, 150, C.paper, C.ink, 7, 2); y += (1 - u) * 30;
        rect(x + 10, y + 10, 42, 18, v > .5 ? C.accent : C.ink, null, 3);
        if (i === 0) { rect(x + 10, y + 38, 102, 48, C.soft, null, 3); [0, 1, 2].forEach(function (k) { rect(x + 10 + k * 36, y + 96, 30, 40, C.line, null, 3); }); }
        if (i === 1) [0, 1, 2].forEach(function (k) { rect(x + 28, y + 50 + k * 28, 66, 18, k === 2 ? C.ink : C.paper, C.ink, 4); });
        if (i === 2) { rect(x + 10, y + 38, 24, 100, C.soft, null, 3); for (var k = 0; k < 6; k++) rect(x + 42 + (k % 2) * 36, y + 38 + floor(k / 2) * 35, 31, 29, C.line, null, 3); }
        if (i === 3) { rect(x + 10, y + 38, 54, 74, C.soft, null, 3); [0, 1, 2].forEach(function (k) { rect(x + 72, y + 40 + k * 17, 38 - k * 8, 8, C.line, null, 3); }); rect(x + 72, y + 98, 38, 14, C.ink, null, 4); }
        if (i === 4) { [0, 1, 2].forEach(function (k) { rect(x + 10, y + 40 + k * 24, 18, 18, C.line, null, 3); rect(x + 36, y + 45 + k * 24, 60, 8, C.line, null, 3); }); rect(x + 10, y + 120, 102, 16, C.ink, null, 4); }
        if (i === 5) { rect(x + 10, y + 38, 102, 66, C.soft, null, 3); line([[x + 20, y + 92], [x + 44, y + 62], [x + 70, y + 80], [x + 100, y + 50]], C.ink, 2.5); dot(x + 100, y + 50, 5); rect(x + 10, y + 114, 70, 8, C.line, null, 3); }
        if (i === 6) { ring(x + 61, y + 66, 18, C.ink, 2); [0, 1, 2].forEach(function (k) { rect(x + 22, y + 96 + k * 14, 78, 7, C.line, null, 3); }); }
      });
    }
  }];
  // Finding old receipts, at 8 points, outweighs booking the seat, at 6.
  A['personas-user-stories'] = [8, function (p, c, C) {
    var a = up(p, .08, .38), b = up(p, .34, .66), n6 = floor(a * 6 + .001), n8 = floor(b * 8 + .001), t = lerp(0, -.13, a) + lerp(0, .26, b);
    line([[320, 80], [320, 345]], C.ink, 5); rect(250, 340, 140, 14, C.ink, null, 6);
    var L = [320 - cos(t) * 180, 100 - sin(t) * 180], R = [320 + cos(t) * 180, 100 + sin(t) * 180]; line([L, R], C.ink, 5); dot(320, 100, 10);
    [[L, n6, C.ink], [R, n8, C.accent]].forEach(function (s) {
      var x = s[0][0], y = s[0][1] + 140; line([[x - 62, y], s[0], [x + 62, y]], C.faint, 2); rect(x - 70, y, 140, 10, C.ink, null, 5);
      for (var i = 0; i < s[1]; i++) rect(x - 58 + (i % 4) * 30, y - 28 - floor(i / 4) * 30, 26, 26, s[2], null, 4);
    });
  }];
  // The sensor on the U-bend stops the flush before the bowl overflows.
  A['smart-toilet'] = [9, function (p, c, C) {
    var g = [[95, 60]].concat(curve(function (u) { return [205 - cos(u * PI) * 110, 230 + sin(u * PI) * 105]; }, 0, 1, 40), curve(function (u) { return [420 - cos(u * PI) * 105, 230 - sin(u * PI) * 105]; }, 0, 1, 40), [[525, 360]]);
    var stop = p > .4 && p < .92, hot = up(p, .4, .46), i;
    line(g, C.ink, 62); line(g, C.surface || C.paper, 54);
    for (i = 0; i < 22; i++) { var u = (p * 2 + i / 22) % 1; if (stop) { u = i / 22 * .36; } else if (p > .2 && p <= .4 && u > .37) continue; var q = at(g, u); dot(q[0] + (rnd(i) - .5) * 26, q[1] + (rnd(i + 30) - .5) * 26, 6.5, C.faint); }
    if (p > .16 && p < .95) { var b = at(g, .42); [[-10, -8], [9, -11], [0, 8], [14, 7], [-14, 9]].forEach(function (d) { dot(b[0] + d[0], b[1] + d[1], 12, C.ink); }); }
    dot(205, 372, 9, hot > .5 ? C.accent : C.line); if (hot > .5) { ring(205, 372, 16 + (p * 6 % 1) * 14, C.accent, 2); rect(56, 82, 78, 13, C.accent, null, 5); }
  }];
  // Train once, then judge every face in the stream as it passes.
  A['face-mask-detection'] = [8, function (p, c, C) {
    line([[40, 200], [600, 200]], C.line, 2);
    for (var i = 0; i < 6; i++) {
      var x = ((i / 6 + p) % 1) * 760 - 60, mask = i % 3 !== 1, past = x > 320, k = past && !mask ? C.accent : C.ink;
      rect(x - 46, 146, 92, 108, C.paper, past ? k : C.line, 8, past ? 3 : 2); ring(x, 198, 30, C.ink, 2.5); dot(x - 11, 190, 3.5); dot(x + 11, 190, 3.5);
      if (mask) { c.fillStyle = C.ink; c.beginPath(); c.arc(x, 198, 30, .08 * PI, .92 * PI); c.closePath(); c.fill(); } else line([[x - 9, 212], [x + 9, 212]], C.ink, 2.5);
      if (past) mask ? check(x, 284, 9, C.ink, 3) : (line([[x - 8, 276], [x + 8, 292]], C.accent, 3.5), line([[x + 8, 276], [x - 8, 292]], C.accent, 3.5));
    }
    rect(312, 70, 16, 260, C.ink, null, 8); dot(320, 58, 14);
  }];
  // A funnel that leaks in three places, each needing its own fix.
  A['tata-neu'] = [9, function (p, c, C) {
    var X = [205, 345, 485], top = function (x) { return 60 + (x - 60) * .19; }, fix = X.map(function (_, i) { return up(p, .35 + i * .15, .42 + i * .15); });
    var edge = [60, 190, 220, 330, 360, 470, 500, 590]; for (var i = 0; i < 8; i += 2) { line([[edge[i], top(edge[i])], [edge[i + 1], top(edge[i + 1])]], C.ink, 4); line([[edge[i], 400 - top(edge[i])], [edge[i + 1], 400 - top(edge[i + 1])]], C.ink, 4); }
    for (i = 0; i < 70; i++) {
      var u = (rnd(i) + p * 2) % 1, x = 60 + u * 530, s = i % 5, y = 200 + (rnd(i + 99) - .5) * 1.75 * (200 - top(x) - 6);
      if (s < 3 && x > X[s] && fix[s] < .5) { var d = (x - X[s]) / 90; if (d > 1) continue; var up1 = i % 2 ? 1 : -1; fade(1 - d, function () { dot(X[s] + d * 40, up1 > 0 ? 400 - top(X[s]) + d * 60 : top(X[s]) - d * 50, 6, C.faint); }); continue; }
      dot(x, y, 6);
    }
    X.forEach(function (x, i) { if (fix[i] > 0) fade(fix[i], function () { line([[x - 17, top(x - 17)], [x + 17, top(x + 17)]], C.accent, 9); line([[x - 17, 400 - top(x - 17)], [x + 17, 400 - top(x + 17)]], C.accent, 9); }); });
  }];
  // Three ideas scored the same way. Bulk Save wins at 162, then 58.8, then 30.
  A['apm-instacart'] = [8, function (p, c, C) {
    [[162, [9, 8, 9, 4]], [58.8, [7, 6, 7, 5]], [30, [5, 8, 6, 8]]].forEach(function (r, i) {
      var y = 62 + i * 104, u = up(p, .3 + i * .08, .62 + i * .08), k = i ? C.ink : C.accent;
      r[1].forEach(function (v, j) { var w = up(p, .03 + j * .05, .12 + j * .05); line([[62 + j * 26, y + 58], [62 + j * 26, y + 58 - v * 6.2 * w]], j === 3 ? C.faint : C.ink, 11); });
      rect(178, y, 402, 60, C.soft, null, 8); rect(178, y, 402 * r[0] / 162 * u, 60, k, null, 8);
    });
  }];

  // ======== Case studies
  // Every car shows what it emits, so a hidden cost becomes a choice.
  A['hertz-case-study'] = [9, function (p, c, C) {
    [14, 9, 5, 2].forEach(function (n, i) {
      var x = i % 2 ? 450 : 150, y = i > 1 ? 325 : 150, pick = i === 3 && p > .5 && p < .95;
      if (pick) rect(x - 115, y - 125, 260, 152, null, C.accent, 14, 3);
      car(c, C, x - 20, y, 1, pick ? C.accent : C.ink);
      for (var k = 0; k < n; k++) { var u = (p * 2 + k / n) % 1; fade(1 - u * .8, function () { dot(x + 48 + u * 62 + sin(k * 9) * 6, y - 8 - u * 78 + cos(k * 7) * 12, 5 + u * 8, C.faint); }); }
    });
  }];
  // A known wait is easier than an unknown one: the clock says how long.
  A['apollo-case-study'] = [9, function (p, c, C) {
    var u = p < .9 ? p / .9 : 1, a0 = -PI / 2, end = a0 + TAU * .42 * (1 - u);
    if (u < 1) { c.fillStyle = C.accent; c.beginPath(); c.moveTo(210, 200); c.arc(210, 200, 122, a0, end); c.closePath(); c.fill(); }
    ring(210, 200, 140, C.ink, 4); for (var i = 0; i < 12; i++) { var a = TAU * i / 12; line([[210 + cos(a) * 124, 200 + sin(a) * 124], [210 + cos(a) * 134, 200 + sin(a) * 134]], C.ink, 3); }
    line([[210, 200], [210 + cos(end) * 108, 200 + sin(end) * 108]], C.ink, 6); dot(210, 200, 10);
    var s = u * 4; for (i = 0; i < 5; i++) { var x = 420 + (i - Math.min(s, 4)) * 0, y = 70 + i * 65; i < 4 - s + .02 || i === 4 ? (dot(x, y - 8, 11, i === 4 ? C.accent : C.ink), c.fillStyle = i === 4 ? C.accent : C.ink, c.beginPath(), c.arc(x, y + 26, 19, PI, TAU), c.fill()) : ring(x, y + 6, 14, C.line, 2); }
    rect(505, 165, 74, 74, u > .97 ? C.accent : C.paper, C.ink, 10, 2.5); rect(536, 181, 12, 42, C.ink); rect(521, 196, 42, 12, C.ink);
  }];

  // ======== Presentations
  // Seven screens joined into one path you can click through.
  A['build-my-bot'] = [9, function (p, c, C) {
    var g = [[95, 110], [245, 110], [395, 110], [545, 110], [545, 290], [395, 290], [245, 290]], u = up(p, .04, .84), q = at(g, u), n = u * 6 + .06;
    line(g, C.line, 3); line(part(g, u), C.ink, 3);
    g.forEach(function (s, i) {
      var on = u > 0 && n >= i; rect(s[0] - 50, s[1] - 56, 100, 112, C.paper, on ? C.ink : C.line, 9, on ? 2.5 : 2); line([[s[0] - 50, s[1] - 38], [s[0] + 50, s[1] - 38]], on ? C.ink : C.line);
      var k = on ? C.ink : C.line; if (i === 0) rect(s[0] - 36, s[1] - 24, 72, 40, k, null, 4); if (i === 1 || i === 2) [0, 1, 2].slice(i - 1).forEach(function (j) { rect(s[0] - 32, s[1] - 24 + j * 20, 64, 12, k, null, 4); }); if (i === 3) for (var j = 0; j < 6; j++) rect(s[0] - 36 + (j % 3) * 26, s[1] - 22 + floor(j / 3) * 30, 20, 22, k, null, 3); if (i === 4) rect(s[0] - 34, s[1] - 24, 34, 60, k, null, 4); if (i === 5) { line([[s[0] - 28, s[1] - 14], [s[0] - 18, s[1] + 20], [s[0] + 20, s[1] + 20], [s[0] + 28, s[1] - 8], [s[0] - 24, s[1] - 8]], k, 3); dot(s[0] - 12, s[1] + 32, 5, k); dot(s[0] + 14, s[1] + 32, 5, k); } if (i === 6) { line([[s[0] - 32, s[1] + 28], [s[0] - 8, s[1] - 6], [s[0] + 10, s[1] + 14], [s[0] + 32, s[1] - 18]], k, 3); dot(s[0] + 32, s[1] - 18, 6, k); }
    });
    c.fillStyle = C.accent; c.strokeStyle = C.paper; c.lineWidth = 3; c.beginPath(); [[0, 0], [0, 36], [10, 27], [18, 42], [25, 38], [18, 24], [30, 23]].forEach(function (d) { c.lineTo(q[0] + d[0], q[1] + d[1]); }); c.closePath(); c.stroke(); c.fill();
  }];
  // Three budgets, not one hopeful number: 2.7, 13 and 22 lakh rupees.
  A['oculus'] = [8, function (p, c, C) {
    [2.7, 13, 22].forEach(function (v, i) {
      var x = 150 + i * 170, n = v * up(p, .05 + i * .1, .5 + i * .14); line([[x - 62, 352], [x + 62, 352]], C.ink, 3);
      for (var k = 0; k < Math.ceil(n); k++) { var w = k + 1 > n ? n - k : 1; rect(x - 46 + sin(k * 5 + i) * 4, 348 - (k + w) * 13.6, 92, Math.max(2, 11 * w), i === 1 ? C.accent : (i ? C.ink : C.faint), null, 5); }
    });
  }];
  // The software knows when it is being tested, and behaves only then.
  A['vw-emission-scandal'] = [10, function (p, c, C) {
    var test = p < .46, k = test ? 1 : 0, x = 300, roll = p * 60; line([[40, 300], [600, 300]], C.ink, 3);
    if (test) { rect(110, 70, 390, 262, null, C.ink, 12, 3); for (var i = 0; i < 6; i++) rect(130 + i * 62, 86, 34, 10, C.ink, null, 4); } else for (i = 0; i < 7; i++) { var lx = 640 - ((p * 1500 + i * 100) % 700); line([[lx, 325], [lx + 44, 325]], C.faint, 4); }
    var n = test ? 3 : 22; for (i = 0; i < n; i++) { var u = (p * 5 + i / n) % 1; fade(1 - u, function () { dot(400 + u * 185, 268 - u * (test ? 24 : 130) * rnd(i + 3) + (rnd(i) - .5) * 24, test ? 4 : 7 + u * 13, test ? C.line : C.faint); }); }
    c.save(); c.translate(x, 290); c.scale(1.75, 1.75);
    c.fillStyle = C.ink; c.beginPath(); c.moveTo(-34, -20); c.lineTo(-20, -44); c.lineTo(20, -44); c.lineTo(38, -20); c.closePath(); c.fill(); rect(-60, -23, 120, 26, C.ink, null, 9); [-34, 34].forEach(function (q) { dot(q, 3, 14, C.paper); dot(q, 3, 11, C.ink); turn(c, q, 3, -roll, function () { line([[-6, 0], [6, 0]], C.paper, 2); }); }); c.restore();
    rect(x - 22, 254, 44, 30, C.accent, C.paper, 5, 2); [-12, 0, 12].forEach(function (d) { line([[x + d, 249], [x + d, 254]], C.accent, 3); line([[x + d, 284], [x + d, 289]], C.accent, 3); }); dot(x + (k ? -9 : 9), 269, 6, C.ink);
  }];
  // Three tiers holding the same temperature, each more tightly than the last.
  A['carrier-case-study'] = [9, function (p, c, C) {
    [36, 18, 4].forEach(function (a, i) {
      var y = 82 + i * 118, f = function (x) { return [x, y + sin(x / (30 - i * 5) - p * TAU * 3) * a * (.8 + .2 * sin(x / 71 + i))]; };
      dashed(c, [7, 7], function () { line([[70, y], [510, y]], C.faint); }); line(curve(f, 70, 510, 150), i === 2 ? C.accent : C.ink, 3.5); var q = f(510); dot(q[0], q[1], 7, i === 2 ? C.accent : C.ink);
      rect(546, y - 44, 24, 88, C.paper, C.ink, 12, 2.5); var t = (q[1] - y) * .7; rect(551, y + t, 14, 39 - t, i === 2 ? C.accent : C.ink, null, 7);
    });
  }];
  // The header is written twice, so when one copy breaks the other recovers the file.
  A['couchdb'] = [9, function (p, c, C) {
    var b = up(p, .25, .33), r = up(p, .5, .75), i;
    [[0, -1], [1, 1]].forEach(function (s) { turn(c, 195 + s[1] * b * 13, 120 + s[0] * b * 12, s[1] * b * .09, function () { c.save(); c.beginPath(); s[0] ? c.rect(0, -70, 120, 140) : c.rect(-120, -70, 120, 140); c.clip(); rect(-90, -52, 180, 104, b > .5 ? C.paper : C.ink, C.ink, 9, 2.5); c.restore(); }); });
    if (b > 0) line([[188, 46], [206, 88], [184, 116], [208, 146], [192, 194]], C.accent, 4);
    rect(355, 68, 180, 104, r > 0 ? C.accent : C.ink, null, 9); for (i = 0; i < 3; i++) rect(375, 90 + i * 24, 140 - i * 34, 10, C.paper, null, 4);
    for (i = 0; i < 11; i++) { var on = r * 11 > i; rect(66 + i * 47, 270, 38, 74, b > 0 && !on ? C.paper : C.ink, b > 0 && !on ? C.line : C.ink, 6, 2); }
    if (r > 0) line(part([[445, 172], [445, 225], [80, 225]].concat([[80, 262]]), r), C.accent, 3);
  }];
  // A new student wanders until a buddy falls in alongside.
  A['buddy-connect'] = [9, function (p, c, C) {
    var f = function (x) { var t = ease((x - 230) / 130); return [x, 225 + (sin(x / 17) * 62 + sin(x / 41) * 46) * (1 - t)]; }, w = curve(f, 50, 590, 160), b = curve(function (x) { var t = ease((x - 270) / 90); return [x, lerp(70, 182, t)]; }, 215, 590, 80), u = up(p, .03, .82), x = 50 + u * 540;
    line(w, C.line, 2); var a = part(w, u), q; dashed(c, [2, 11], function () { line(a, C.ink, 5); }); q = a[a.length - 1];
    x = q[0]; if (x > 215) { var v = b.filter(function (s) { return s[0] <= x; }); if (v.length > 1) { dashed(c, [2, 11], function () { line(v, C.accent, 5); }); var e = v[v.length - 1]; dot(e[0], e[1], 15, C.accent); } } else dot(215, 70, 15, C.accent);
    dot(q[0], q[1], 15);
  }];
  // Deadlock: each holds what the other needs, until one is rolled back.
  A['two-phase-locking'] = [9, function (p, c, C) {
    var L = [130, 200], R = [510, 200], T = [320, 85], B = [320, 315], stuck = p < .5, go = up(p, .58, .74), give = up(p, .5, .58), pulse = (p * 6) % 1;
    line([L, T], C.ink, 6); if (give < 1) fade(1 - give, function () { line([R, B], C.ink, 6); });
    dashed(c, [9, 9], function () { line([L, B], stuck ? C.accent : C.line, 3); line([R, T], stuck ? C.accent : C.line, 3); });
    if (go > 0) line(part([L, B], go), C.ink, 6);
    if (stuck) { ring(L[0], L[1], 34 + pulse * 18, C.accent, 2); ring(R[0], R[1], 34 + pulse * 18, C.accent, 2); }
    dot(L[0], L[1], 32); give > .5 ? (dot(R[0], R[1], 32, C.paper), ring(R[0], R[1], 31, C.faint, 3)) : dot(R[0], R[1], 32);
    [T, B].forEach(function (q, i) { var mine = i === 0 || stuck || go > .95; rect(q[0] - 30, q[1] - 22, 60, 50, mine ? C.ink : C.paper, C.ink, 8, 2.5); c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.arc(q[0], q[1] - 22, 17, PI, mine ? TAU : PI * 1.75); c.stroke(); dot(q[0], q[1] + 3, 6, mine ? C.accent : C.ink); });
  }];
  // One process, seen from four seats, and each one sees a different job.
  A['software-change-management'] = [8, function (p, c, C) {
    var V = [[80, 70], [560, 70], [560, 330], [80, 330]], k = floor(p * 4) % 4;
    V.forEach(function (v, i) { var on = i === k, dx = v[0] < 320 ? -1 : 1, dy = v[1] < 200 ? -1 : 1; c.fillStyle = on ? C.accent : C.soft; c.globalAlpha = on ? .28 : .7; c.beginPath(); c.moveTo(v[0], v[1]); c.lineTo(320 + dx * 82, 200 + dy * -6); c.lineTo(320 - dx * 6, 200 + dy * 92); c.closePath(); c.fill(); c.globalAlpha = 1; dot(v[0], v[1], 21, on ? C.accent : C.ink); });
    var a = [320, 200], P = function (n) { var t = PI / 6 + n * PI / 3; return [a[0] + cos(t) * 88, a[1] + sin(t) * 88]; };
    [[5, 0, 1], [1, 2, 3], [3, 4, 5]].forEach(function (f, i) { c.fillStyle = [C.ink, C.paper, C.faint][i]; c.strokeStyle = C.ink; c.lineWidth = 2.5; c.beginPath(); c.moveTo(a[0], a[1]); f.forEach(function (n) { var q = P(n); c.lineTo(q[0], q[1]); }); c.closePath(); c.fill(); c.stroke(); });
  }];
  // The highest score of the three stands on a single feature that is easy to fake.
  A['fake-news-twitter'] = [8, function (p, c, C) {
    line([[50, 356], [590, 356]], C.ink, 3);
    [[65.29, 7], [89.34, 5], [98.3, 1]].forEach(function (s, i) {
      var x = 145 + i * 175, t = s[0] * 2.65 * up(p, .04 + i * .08, .3 + i * .08), tip = i === 2 ? sin(p * TAU * 3) * .055 * up(p, .4, .5) : 0;
      turn(c, x, 354, tip, function () { for (var k = 0; k < s[1]; k++) { var lx = s[1] === 1 ? 0 : -45 + k * 90 / (s[1] - 1); line([[lx, 0], [lx, -38]], i === 2 ? C.accent : C.ink, i === 2 ? 5 : 6); } rect(-54, -38 - t, 108, t, i === 2 ? C.paper : C.ink, i === 2 ? C.accent : C.ink, 7, 3); });
    });
  }];
  // Thirty signals cut down to the best fourteen, and the prediction improves.
  A['employee-churn-prediction'] = [9, function (p, c, C) {
    var u = up(p, .12, .7), rank = [], i, kept = 0; for (i = 0; i < 30; i++) rank.push(i); rank.sort(function (a, b) { return rnd(a + 5) - rnd(b + 5); });
    for (i = 0; i < 30; i++) {
      var r = rank.indexOf(i), t = 45 + rnd(i + 5) * 125, x = 60 + i * 18; if (r < 16) { var d = clamp((u * 17 - r) / 1.6); fade(1 - d, function () { rect(x, 350 - t + d * 60, 12, t, C.faint, null, 3); }); } else rect(x, 350 - t, 12, t, C.ink, null, 3);
    }
    line([[50, 352], [600, 352]], C.ink, 2.5); var g = curve(function (v) { return [60 + v * 520, 150 - 82 * (1 - Math.exp(-v * 2.4)) + sin(v * 22) * 5 * (1 - v)]; }, 0, 1, 70); line(g, C.line, 2); line(part(g, u), C.accent, 4); var q = at(g, u); dot(q[0], q[1], 9, C.accent);
  }];
  // Flip one bit of the key and nearly every pixel of the output changes.
  A['cast-128'] = [8, function (p, c, C) {
    var f = up(p, .18, .22), w = up(p, .28, .7) * 26, i; for (i = 0; i < 16; i++) { var me = i === 6, on = rnd(i + 8) > .5; rect(88 + i * 29.5, 48, 22, 30, me && f > .5 ? C.accent : (on ? C.ink : C.paper), me && f > .5 ? C.accent : C.ink, 4, 2); }
    line([[276, 84], [276, 118]], f > .5 ? C.accent : C.line, 3);
    for (var y = 0; y < 10; y++) for (var x = 0; x < 20; x++) { n = y * 20 + x; var hit = Math.hypot(x - 8, y) < w, a = Math.hypot(x - 9.5, y - 4.5) < 4.2, n, v = hit ? rnd(n * 3.1 + 7) > .5 : a; rect(92 + x * 23, 124 + y * 23.5, 19, 19, v ? (hit && rnd(n + 60) > .8 ? C.accent : C.ink) : C.soft, null, 3); }
  }];
  // Good research often stops at the lab. The scheme pays for the bridge to the farm.
  A['agro-tech-program'] = [9, function (p, c, C) {
    var u = up(p, .1, .5), go = up(p, .52, .86), i; rect(30, 250, 180, 120, C.ink, null, 6); rect(430, 250, 180, 120, C.ink, null, 6);
    c.strokeStyle = C.ink; c.lineWidth = 3.5; c.beginPath(); c.moveTo(98, 130); c.lineTo(98, 172); c.lineTo(62, 238); c.quadraticCurveTo(60, 248, 72, 248); c.lineTo(158, 248); c.quadraticCurveTo(170, 248, 168, 238); c.lineTo(132, 172); c.lineTo(132, 130); c.stroke(); line([[90, 130], [140, 130]], C.ink, 4); c.fillStyle = C.accent; c.beginPath(); c.moveTo(82, 208); c.lineTo(148, 208); c.lineTo(164, 240); c.lineTo(66, 240); c.closePath(); c.fill();
    for (i = 0; i < 8; i++) { var k = clamp(u * 8 - i); if (k > 0) fade(k, function () { rect(211 + i * 27.5, 250 - (1 - k) * 50, 25, 13, C.accent, null, 3); }); }
    for (i = 0; i < 6; i++) { var g = 26 + 62 * clamp((go - .75) * 4), x = 452 + i * 27; line([[x, 250], [x, 250 - g]], C.ink, 3); c.fillStyle = C.ink; [-1, 1].forEach(function (s) { [.55, .85].forEach(function (z) { c.beginPath(); c.ellipse(x + s * Math.min(g * .13, 6), 250 - g * z, Math.min(g * .17, 7.5), Math.min(g * .08, 4), -s * .7, 0, TAU); c.fill(); }); }); }
    if (go > 0 && go < 1) dot(lerp(180, 450, go), 236, 11, C.ink);
  }];
  // Money arrives, yet the receiving account still reads zero. That is the red flag.
  A['financial-fraud-ml'] = [8, function (p, c, C) {
    var u = seg(p, .1, .55), f = up(p, .58, .66);
    [120, 520].forEach(function (x, n) { line([[x - 58, 130], [x - 58, 300], [x + 58, 300], [x + 58, 130]], C.ink, 4); if (!n) { var h = lerp(140, 70, u * (1 - seg(p, .92, 1))); rect(x - 50, 296 - h, 100, h, C.ink, null, 4); return; } dashed(c, [6, 7], function () { line([[x - 50, 285], [x + 50, 285]], C.faint, 2); }); c.strokeStyle = f > .5 ? C.accent : C.ink; c.lineWidth = 6; c.beginPath(); c.ellipse(x, 215, 20, 30, 0, 0, TAU); c.stroke(); });
    var g = curve(function (t) { return [120 + t * 400, 105 - sin(t * PI) * 48]; }, 0, 1, 40); dashed(c, [7, 8], function () { line(g, C.line, 2.5); });
    for (var i = 0; i < 5; i++) { var v = clamp(u * 1.5 - i * .1), q = at(g, v); if (v > 0 && v < 1) dot(q[0], q[1], 17 - i * 2, C.ink); }
    if (f > 0) fade(f, function () { turn(c, 320, 235, 0, function () { c.fillStyle = C.accent; c.beginPath(); c.moveTo(0, -58); c.lineTo(62, 48); c.lineTo(-62, 48); c.closePath(); c.fill(); rect(-5, -22, 10, 38, C.ink, null, 4); dot(0, 32, 6.5); }); });
  }];

  // ======== Design diary
  // The keyboard drops every key you cannot use, so the mistake cannot happen.
  A['design-diary-credit-karma'] = [8, function (p, c, C) {
    var u = up(p, .18, .5), press = floor(p * 24) % 12; for (var i = 0; i < 40; i++) {
      var x = 88 + (i % 10) * 47, y = 105 + floor(i / 10) * 52, k = [3, 4, 5, 13, 14, 15, 23, 24, 25, 33, 34, 35].indexOf(i); if (k < 0) { fade(1 - u, function () { rect(x, y + u * 40, 38, 42, C.paper, C.line, 7, 2); }); continue; }
      var tx = 204 + (k % 3) * 80, ty = 62 + floor(k / 3) * 72, on = u > .98 && k === press; rect(lerp(x, tx, u), lerp(y, ty, u), lerp(38, 72, u), lerp(42, 62, u), on ? C.accent : C.ink, null, 9);
    }
  }];
  // You start to type, and it offers the rest. Recognising is easier than recalling.
  A['design-diary-shein'] = [8, function (p, c, C) {
    var u = up(p, .06, .28), o = up(p, .3, .45), s = up(p, .58, .64); rect(80, 55, 480, 62, C.paper, C.ink, 31, 2.5); ring(118, 83, 11, C.ink, 3); line([[126, 91], [135, 100]], C.ink, 3);
    rect(158, 77, 118 * u, 18, C.ink, null, 9); rect(162 + 118 * u, 72, 3, 28, floor(p * 16) % 2 ? C.accent : C.paper); if (s > 0) rect(158, 77, lerp(118, 300, s), 18, C.accent, null, 9);
    [230, 300, 180, 262].forEach(function (w, i) { var k = clamp(o * 4 - i); if (k > 0) fade(k, function () { var y = 138 + i * 58, me = i === 1; rect(80, y, 480, 50, me && s > .1 ? C.soft : C.paper, me && s > .1 ? C.accent : C.line, 10, 2); rect(158, y + 17, 118, 16, C.ink, null, 8); rect(158, y + 17, w, 16, null, C.faint, 8, 2); ring(118, y + 25, 9, C.faint, 2.5); line([[118, y + 25], [118, y + 19]], C.faint, 2.5); }); });
  }];
  // Four needs, stacked. Delight only stands because of what is under it.
  A['design-diary-doordash'] = [8, function (p, c, C) {
    for (var i = 0; i < 4; i++) { var u = up(p, .05 + i * .16, .2 + i * .16), y = 292 - i * 78, w = 235 - i * 58, w2 = w - 50; fade(clamp(u * 2), function () { var d = -(1 - u) * 90; c.fillStyle = i === 3 ? C.accent : [C.ink, C.ink, C.faint][i]; c.beginPath(); c.moveTo(320 - w, y + 68 + d); c.lineTo(320 - w2 - (i === 3 ? -8 : 0), y + d); c.lineTo(320 + w2 + (i === 3 ? -8 : 0), y + d); c.lineTo(320 + w, y + 68 + d); c.closePath(); c.fill(); }); }
    line([[60, 366], [580, 366]], C.line, 2);
  }];
  // One party, half a dozen songs caught.
  A['design-diary-shazam'] = [9, function (p, c, C) {
    var n = up(p, .06, .84) * 6; for (var i = 0; i < 6; i++) { var a = -PI / 2 + i * TAU / 6, u = ease(n - i), R = lerp(30, 138, u), x = 320 + cos(a) * R * 1.5, y = 200 + sin(a) * R * .95; ring(320 + cos(a) * 207, 200 + sin(a) * 131, 40, C.line, 1.5); if (u > 0) { dot(x, y, 42 * u); ring(x, y, 30 * u, C.faint, 1.5); ring(x, y, 23 * u, C.faint, 1.5); dot(x, y, 13 * u, C.paper); dot(x, y, 3.5); } }
    var b = 1 + .06 * sin(p * TAU * 12); dot(320, 200, 54 * b, C.accent); for (i = -2; i < 3; i++) { var t = 14 + 30 * abs(sin(p * TAU * 5 + i)); rect(317 + i * 14, 200 - t / 2, 6, t, C.ink, null, 3); }
  }];
  // The app he remembered, laid over the app today. Only the banner has moved.
  A['design-diary-myntra'] = [9, function (p, c, C) {
    var u = up(p, .1, .5), d = (1 - u) * 125, x0 = 225; function app(x, now) { var k = now ? C.ink : C.faint, f = function () { rect(x, 30, 190, 340, null, k, 22, 2.5); if (!now) rect(x + 15, 56, 160, 74, null, k, 8, 2); for (var i = 0; i < 6; i++) rect(x + 15 + (i % 3) * 56, 148 + floor(i / 3) * 86, 48, 72, null, k, 6, 2); for (i = 0; i < 4; i++) ring(x + 38 + i * 38, 345, 7, k, 2); }; now ? f() : dashed(c, [6, 6], f); }
    app(x0 - d, false); app(x0 + d, true); rect(x0 + d + 15, 48, 160, 88, C.accent, null, 8); for (var i = 0; i < 8; i++) { var a = TAU * i / 8 + p * TAU; line([[x0 + d + 95 + cos(a) * 12, 92 + sin(a) * 12], [x0 + d + 95 + cos(a) * 30, 92 + sin(a) * 30]], C.ink, 3); }
  }];
  // Dates that are taken cannot be picked, so a clash never starts.
  A['design-diary-airbnb'] = [8, function (p, c, C) {
    var out = [2, 3, 9, 10, 11, 20, 27, 28, 33], u = up(p, .15, .6), a = 14, b = a + floor(u * 5.99), i; rect(95, 30, 450, 340, C.paper, C.ink, 14, 2.5); line([[95, 78], [545, 78]], C.ink, 2.5); rect(120, 48, 110, 14, C.ink, null, 6);
    for (i = 0; i < 35; i++) { var x = 134 + (i % 7) * 62, y = 108 + floor(i / 7) * 56, no = out.indexOf(i) > -1, on = u > 0 && i >= a && i <= b; if (on) { rect(x - (i === a ? 20 : 32), y - 20, i === a || i === b ? 52 : 64, 40, C.accent, null, i === a || i === b ? 14 : 0); } if (no) { dot(x, y, 13, C.soft); line([[x - 10, y + 10], [x + 10, y - 10]], C.faint, 2.5); } else dot(x, y, 7, C.ink); }
  }];
  // Fair, good, excellent: three plain grades do the work of a paragraph.
  A['design-diary-back-market'] = [8, function (p, c, C) {
    var k = Math.min(2, floor(p * 3.2)); [5, 2, 0].forEach(function (n, i) {
      var x = 130 + i * 190, on = i === k; rect(x - 58, 45 - (on ? 8 : 0), 116, 232, C.paper, on ? C.accent : C.ink, 18, on ? 4 : 2.5); var y = 45 - (on ? 8 : 0); rect(x - 46, y + 20, 92, 180, C.soft, null, 6); dot(x, y + 216, 6);
      for (var j = 0; j < n; j++) { var sx = x - 34 + rnd(j + i * 7) * 50, sy = y + 36 + rnd(j + 20 + i * 7) * 120; line([[sx, sy], [sx + 12, sy + 16], [sx + 7, sy + 26], [sx + 22, sy + 40]], C.ink, 2.5); }
      for (j = 0; j < 3; j++) j <= i ? dot(x - 30 + j * 30, 325, 11, on ? C.accent : C.ink) : ring(x - 30 + j * 30, 325, 10, C.line, 2.5);
    });
  }];
  // The words you missed come round again until they stick.
  A['design-diary-duolingo'] = [10, function (p, c, C) {
    var loop = curve(function (t) { return [430 - sin(t * PI) * 0 - t * 270, 130 + sin(t * PI) * 190]; }, 0, 1, 50); line([[40, 130], [600, 130]], C.line, 2); dashed(c, [7, 8], function () { line(loop, C.accent, 2.5); });
    rect(410, 74, 40, 112, C.paper, C.ink, 9, 2.5);
    function word(x, y, w, col) { rect(x - w / 2, y - 17, w, 34, col, C.paper, 17, 3); }
    for (var i = 0; i < 7; i++) { var u = (p + i / 7) % 1, w = 48 + rnd(i) * 26; if (i % 3 !== 1) { word(40 + u * 560, 130, w, C.ink); if (u > .7 && u < .97) check(40 + u * 560, 100, 8, C.ink, 3); } else { var v = u * 1.75; if (v < .7) word(40 + v * 557, 130, w, C.ink); else if (v < 1.2) { var q = at(loop, (v - .7) / .5); word(q[0], q[1], w, C.accent); } else { var z = (v - 1.2) / .55; word(160 + z * 440, 130, w, C.accent); if (z > .62) check(160 + z * 440, 100, 8, C.accent, 3); } } }
  }];
  // Written once on the tablet, there on the phone and the laptop.
  A['design-diary-goodnotes'] = [9, function (p, c, C) {
    var u = up(p, .04, .72), g = curve(function (t) { return [t * .9 + sin(t * 13) * .07 + .05, .5 - sin(t * 13 + 1.1) * (.2 + .1 * sin(t * 5))]; }, 0, 1, 200);
    function ink(x, y, w, t, k, lw) { var s = g.map(function (q) { return [x + q[0] * w, y + q[1] * t]; }); var a = part(s, u); line(a, k, lw); return a[a.length - 1]; }
    rect(50, 62, 260, 190, C.paper, C.ink, 14, 3); rect(375, 62, 215, 134, C.paper, C.ink, 9, 3); line([[355, 206], [610, 206]], C.ink, 7); rect(445, 238, 76, 134, C.paper, C.ink, 13, 3);
    [[310, 130, 375, 130], [240, 252, 445, 320]].forEach(function (b) { var z = bez(b[0], b[1], b[2], b[3]); dashed(c, [5, 7], function () { line(z, C.line, 2); }); for (var i = 0; i < 2; i++) { var q = at(z, (p * 5 + i / 2) % 1); if (u > 0 && u < 1) dot(q[0], q[1], 4.5, C.accent); } });
    ink(390, 72, 180, 110, C.ink, 3); ink(452, 262, 58, 80, C.ink, 2.2); var q = ink(74, 72, 205, 165, C.accent, 4.5); line([[q[0], q[1]], [q[0] + 10, q[1] + 20]], C.ink, 3); line([[q[0] + 10, q[1] + 20], [q[0] + 48, q[1] + 96]], C.ink, 11);
  }];
  // You arrive somewhere calmer than where you started.
  A['design-diary-headspace'] = [10, function (p, c, C) {
    var f = function (x) { var t = clamp((x - 40) / 560), n = 1 - ease(t * 1.25); return [x, 200 + (sin(x * .55) * 46 + sin(x * .91) * 38 + sin(x * .23) * 22) * n + sin((x - 40) / 62 + 1) * 34 * ease(t * 1.2)]; }, g = curve(f, 40, 600, 420), u = up(p, .04, .84);
    line(g, C.line, 2); var a = part(g, u); line(a, C.ink, 3.5); var q = a[a.length - 1], t = clamp((q[0] - 40) / 560); for (var i = 1; i < 4; i++) fade(t * .8, function () { ring(q[0], q[1], 17 + i * 13 * t, C.accent, 1.5); }); dot(q[0], q[1], 9 + 9 * t, C.accent);
  }];

  // ======== Published papers
  // 145 small signals line up, then settle on one of three labels.
  A['paper-detox'] = [10, function (p, c, C) {
    var g = up(p, .04, .42), v = up(p, .5, .68), i, x, y, r;
    [170, 320, 470].forEach(function (q, k) { line(part(bez(q, 262, q, 322), v), k === 1 ? C.accent : C.line, 2); rect(q - 58, 322, 116, 40, k === 1 && v > .9 ? C.accent : C.paper, k === 1 && v > .9 ? C.accent : C.ink, 20, 2.5); });
    for (i = 0; i < 145; i++) {
      if (i < 4) { x = 56; y = 62 + i * 56; r = 9; } else if (i < 8) { x = 104; y = 62 + (i - 4) * 56; r = 9; } else { x = 160 + ((i - 8) % 20) * 22; y = 62 + floor((i - 8) / 20) * 28; r = 7; }
      var u = ease(g * 1.5 - rnd(i + 11) * .5); dot(lerp(40 + rnd(i) * 560, x, u), lerp(30 + rnd(i + 77) * 250, y, u), r, i < 4 ? C.accent : i < 8 ? C.faint : C.ink);
    }
  }];

  var out = {
    // Used inside the Detox article: up from one harsh word to a broader idea, and a gentler word.
    'detox-ladder': [9, function (p, c, C) {
      var top = [320, 92], mid = [[170, 212], [320, 212], [470, 212]], low = [320, 336], gentle = [530, 92], a = up(p, .06, .24), b = up(p, .28, .5), d = up(p, .56, .74), i;
      mid.forEach(function (m, k) { line([low, m, top], C.line, 2); line(part([low, m], a), C.ink, k === 1 ? 4 : 2); });
      line(part([mid[1], top], b), C.ink, 4); line([top, gentle], C.line, 2); line([top, [110, 92]], C.line, 2); line(part([top, gentle], d), C.accent, 4);
      mid.forEach(function (m, k) { rect(m[0] - 48, m[1] - 19, 96, 38, a > .95 ? C.ink : C.paper, C.ink, 9, 2.5); if (a > .95) rect(m[0] - 26, m[1] - 4, 52, 8, C.paper, null, 4); });
      rect(top[0] - 66, top[1] - 26, 132, 52, b > .95 ? C.ink : C.paper, C.ink, 11, 2.5); if (b > .95) rect(top[0] - 38, top[1] - 5, 76, 10, C.paper, null, 5);
      rect(62, 72, 92, 40, C.paper, C.line, 20, 2.5); rect(gentle[0] - 62, 68, 124, 48, d > .95 ? C.accent : C.paper, d > .95 ? C.accent : C.line, 24, 2.5);
      rect(low[0] - 76, low[1] - 24, 152, 50, C.paper, null, 0); line(curve(function (t) { return [low[0] - 62 + t * 124, low[1] + (Math.round(t * 14) % 2 ? 15 : -15)]; }, 0, 1, 14), C.ink, 5);
      var q = d > 0 ? at([top, gentle], d) : b > 0 ? at([mid[1], top], b) : at([low, mid[1]], a); if (a > 0 && d < .95) dot(q[0], q[1], 9, C.accent);
    }]
  };
  Object.keys(A).forEach(function (k) { out[k + '-2'] = A[k]; });
  return out;
});
