/* اختبر نفسك — الاقتصاد الجزئي */
window.CHAPTERS=[{"id": "a1", "num": 1, "label": "ماهية الوقت وأهميته وكيفية قياسه", "part": "time", "book": "اقتصاديات إدارة الوقت", "short": "الوقت"}, {"id": "a2", "num": 2, "label": "ماهية إدارة الوقت وأهميتها", "part": "time", "book": "اقتصاديات إدارة الوقت", "short": "الوقت"}, {"id": "a3", "num": 3, "label": "اقتصاديات الوقت: المفهوم والحكم والخصائص", "part": "time", "book": "اقتصاديات إدارة الوقت", "short": "الوقت"}, {"id": "a4", "num": 4, "label": "النماذج والنظريات والتطورات الحديثة", "part": "time", "book": "اقتصاديات إدارة الوقت", "short": "الوقت"}, {"id": "a5", "num": 5, "label": "نظام الإنتاج في الوقت المحدد JIT", "part": "time", "book": "اقتصاديات إدارة الوقت", "short": "الوقت"}, {"id": "a6", "num": 6, "label": "مستلزمات استثمار الوقت", "part": "time", "book": "اقتصاديات إدارة الوقت", "short": "الوقت"}, {"id": "a7", "num": 7, "label": "فقر الوقت وفقر الاقتصاد", "part": "time", "book": "اقتصاديات إدارة الوقت", "short": "الوقت"}, {"id": "b1", "num": 1, "label": "مفاهيم أساسية", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}, {"id": "b2", "num": 2, "label": "الطلب والعرض والتوازن", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}, {"id": "b3", "num": 3, "label": "المرونة", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}, {"id": "b4", "num": 4, "label": "تحليل سلوك المستهلك", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}, {"id": "b5", "num": 5, "label": "نظرية الإنتاج", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}, {"id": "b6", "num": 6, "label": "نظرية تكاليف الإنتاج", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}, {"id": "b7", "num": 7, "label": "الإيرادات وتوازن المنتج وأشكال السوق", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}, {"id": "b8", "num": 8, "label": "المنافسة الكاملة", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}, {"id": "b9", "num": 9, "label": "الاحتكار التام", "part": "micro", "book": "الاقتصاد الجزئي", "short": "الجزئي"}];
/* رسم بياني مشترك: كل النصوص جوه الإطار، والتسميات مش فوق الخطوط ولا فوق بعضها. */
window.FIG = (function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(v) { return String(v).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  var INK = '#2a2118', GRN = '#1f6b4f', RED = '#b0563c', GLD = '#c9a227', GRID = '#e3dccb', PAPER = '#fffdf4';
  var W = 330, H = 252, L = 46, R = 314, T = 32, B = 214;

  var _mctx = null, _mcache = {};
  function tw(t, fs) {
    var k = (fs || 10.5) + '|' + t;
    if (_mcache[k] != null) return _mcache[k];
    var w = 0;
    try {
      if (!_mctx) {
        var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('style', 'position:fixed;left:0;top:0;width:10px;height:10px;overflow:visible;opacity:0;pointer-events:none');
        try { s.style.fontFamily = window.getComputedStyle(document.body).fontFamily; } catch (e) {}
        var tx = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        s.appendChild(tx);
        document.body.appendChild(s);
        _mctx = tx;
      }
      _mctx.setAttribute('font-size', String(fs || 10.5));
      _mctx.textContent = t;
      var bb = _mctx.getBBox();
      w = bb && bb.width ? bb.width : 0;
    } catch (e) { w = 0; }
    if (!(w > 0)) w = t.length * (fs || 10.5) * 0.54;
    _mcache[k] = w;
    return w;
  }

  function boxOf(x, y, w, fs, anc) {
    var x1 = anc === 'start' ? x : (anc === 'end' ? x - w : x - w / 2);
    return { x1: x1, y1: y - 0.8 * fs, x2: x1 + w, y2: y + 0.25 * fs };
  }
  function anchorOf(b, fs, anc) {
    var x = anc === 'start' ? b.x1 : (anc === 'end' ? b.x2 : (b.x1 + b.x2) / 2);
    return { x: x, y: b.y1 + 0.8 * fs };
  }
  function ovl(a, b) {
    var ox = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1);
    var oy = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
    return (ox > 0 && oy > 0) ? ox * oy : 0;
  }
  function segRect(sx1, sy1, sx2, sy2, b) {
    if (Math.max(sx1, sx2) < b.x1 || Math.min(sx1, sx2) > b.x2 || Math.max(sy1, sy2) < b.y1 || Math.min(sy1, sy2) > b.y2) return false;
    if ((sx1 >= b.x1 && sx1 <= b.x2 && sy1 >= b.y1 && sy1 <= b.y2) || (sx2 >= b.x1 && sx2 <= b.x2 && sy2 >= b.y1 && sy2 <= b.y2)) return true;
    function cross(ax, ay, bx, by) { return (bx - ax) * (sy1 - ay) - (by - ay) * (sx1 - ax); }
    function inter(ax, ay, bx, by) {
      var d1 = cross(ax, ay, bx, by), d2 = (bx - ax) * (sy2 - ay) - (by - ay) * (sx2 - ax);
      var d3 = (sx2 - sx1) * (ay - sy1) - (sy2 - sy1) * (ax - sx1), d4 = (sx2 - sx1) * (by - sy1) - (sy2 - sy1) * (bx - sx1);
      return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0));
    }
    return inter(b.x1, b.y1, b.x2, b.y1) || inter(b.x2, b.y1, b.x2, b.y2) || inter(b.x2, b.y2, b.x1, b.y2) || inter(b.x1, b.y2, b.x1, b.y1);
  }

  var _figN = 0;
  function svg(cfg) {
    var xmax = cfg.xmax, ymax = cfg.ymax, gx = cfg.gx || 2, gy = cfg.gy || 2;
    var guard = 0;
    while ((R - L) * gx / xmax < 20 && guard++ < 6) gx = gx * 2;
    guard = 0;
    while ((B - T) * gy / ymax < 15 && guard++ < 6) gy = gy * 2;
    function X(x) { return L + (x / xmax) * (R - L); }
    function Y(y) { return B - (y / ymax) * (B - T); }

    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (cfg.alt || 'رسم بياني') + '" style="direction:ltr">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="' + PAPER + '"/>';
    for (var x = gx; x <= xmax; x += gx) s += '<line x1="' + X(x) + '" y1="' + B + '" x2="' + X(x) + '" y2="' + T + '" stroke="' + GRID + '" stroke-width="1"/>';
    for (var y = gy; y <= ymax; y += gy) s += '<line x1="' + L + '" y1="' + Y(y) + '" x2="' + R + '" y2="' + Y(y) + '" stroke="' + GRID + '" stroke-width="1"/>';
    s += '<line x1="' + L + '" y1="' + B + '" x2="' + R + '" y2="' + B + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<line x1="' + L + '" y1="' + B + '" x2="' + L + '" y2="' + T + '" stroke="' + INK + '" stroke-width="2"/>';
    for (var t = gx; t <= xmax; t += gx) s += '<text x="' + X(t) + '" y="' + (B + 14) + '" font-size="10" fill="' + INK + '" text-anchor="middle">' + ar(t) + '</text>';
    for (var u = gy; u <= ymax; u += gy) s += '<text x="' + (L - 6) + '" y="' + (Y(u) + 3) + '" font-size="10" fill="' + INK + '" text-anchor="end">' + ar(u) + '</text>';

    var xl = cfg.xlabel || 'الكمية', yl = cfg.ylabel || 'السعر';
    s += '<text x="' + R + '" y="' + (B + 30) + '" font-size="10.5" fill="' + GRN + '" text-anchor="end">' + xl + '</text>';

    var boxes = [];
    function keep(b) { boxes.push({ x1: b.x1 - 3, y1: b.y1 - 3, x2: b.x2 + 3, y2: b.y2 + 3 }); }
    keep(boxOf(R, B + 30, tw(xl, 10.5), 10.5, 'end'));

    var segs = [];
    var cid = 'pc' + (++_figN);
    s += '<defs><clipPath id="' + cid + '"><rect x="' + L + '" y="' + T + '" width="' + (R - L) + '" height="' + (B - T) + '"/></clipPath></defs>';
    s += '<g clip-path="url(#' + cid + ')">';
    (cfg.lines || []).forEach(function (ln) {
      var sp = ln.pts.map(function (p) { return [X(p[0]), Y(p[1])]; });
      for (var i = 0; i + 1 < sp.length; i++) segs.push([sp[i][0], sp[i][1], sp[i + 1][0], sp[i + 1][1]]);
      var d = sp.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
      s += '<path d="' + d + '" fill="none" stroke="' + (ln.color || INK) + '" stroke-width="2.4"' + (ln.dash ? ' stroke-dasharray="6 4"' : '') + '/>';
    });

    s += '</g>';

    var dots = [];
    (cfg.marks || []).forEach(function (m) { dots.push([X(m.x), Y(m.y)]); });

    function cost(b, ax, ay, fs) {
      var c = 0;
      if (b.x1 < L + 1 || b.x2 > R - 1 || b.y1 < T + 1 || b.y2 > B - 1) c += 4000;
      var bi = { x1: b.x1 - 2.5, y1: b.y1 - 2.5, x2: b.x2 + 2.5, y2: b.y2 + 2.5 };
      for (var i = 0; i < segs.length; i++) if (segRect(segs[i][0], segs[i][1], segs[i][2], segs[i][3], bi)) c += 300;
      for (var j = 0; j < boxes.length; j++) c += ovl(b, boxes[j]) * 3;
      for (var k = 0; k < dots.length; k++) {
        if (dots[k][0] > bi.x1 && dots[k][0] < bi.x2 && dots[k][1] > bi.y1 && dots[k][1] < bi.y2) c += 200;
      }
      var dx = (b.x1 + b.x2) / 2 - ax, dy = (b.y1 + b.y2) / 2 - ay;
      c += Math.sqrt(dx * dx + dy * dy) * 0.6;
      return c;
    }

    var RING = [[9, -6], [-9, -6], [9, 12], [-9, 12], [0, -11], [0, 14], [14, -14], [-14, -14], [14, 18], [-14, 18],
      [24, -4], [-24, -4], [24, 14], [-24, 14], [0, -22], [0, 24], [34, -12], [-34, -12], [34, 20], [-34, 20]];
    var ANCS = ['start', 'end', 'middle'];

    function place(txt, ax, ay, fs, weight, color, prefer) {
      var w = tw(txt, fs);
      var best = null;
      var anchors = [];
      if (prefer && prefer.length) { for (var pi = 0; pi < prefer.length; pi++) anchors.push(prefer[pi]); }
      else anchors.push([ax, ay]);
      var i, j, k;
      for (i = 0; i < anchors.length; i++) {
        var cx = anchors[i][0], cy = anchors[i][1];
        for (j = 0; j < RING.length; j++) {
          for (k = 0; k < ANCS.length; k++) {
            var b = boxOf(cx + RING[j][0], cy + RING[j][1], w, fs, ANCS[k]);
            var c = cost(b, cx, cy, fs) + i * 6;
            if (!best || c < best.c) best = { c: c, b: b, anc: ANCS[k] };
          }
        }
      }
      if (best.c > 0) {
        for (var gxx = L + 3; gxx < R - w - 3; gxx += 11) {
          for (var gyy = T + 9; gyy < B - 4; gyy += 10) {
            var b2 = boxOf(gxx, gyy, w, fs, 'start');
            var c2 = cost(b2, ax, ay, fs) + 4;
            if (c2 < best.c) best = { c: c2, b: b2, anc: 'start' };
          }
        }
      }
      var a = anchorOf(best.b, fs, best.anc);
      keep(best.b);
      s += '<text x="' + a.x.toFixed(1) + '" y="' + a.y.toFixed(1) + '" font-size="' + fs + '"' + (weight ? ' font-weight="' + weight + '"' : '') +
        ' fill="' + (color || INK) + '" text-anchor="' + best.anc + '" paint-order="stroke" stroke="' + PAPER + '" stroke-width="3">' + txt + '</text>';
      return best;
    }

    var ylAnchors = [];
    for (var ya = 0; ya < 7; ya++) ylAnchors.push([L + 6, T + 12 + ya * 16]);
    place(yl, L + 6, T + 12, 10.5, 0, GRN, ylAnchors);

    (cfg.lines || []).forEach(function (ln, li) {
      if (!ln.label) return;
      var pts = ln.pts, f = (typeof ln.lf === 'number') ? ln.lf : 0.58;
      var fr = [f, Math.min(0.92, f + 0.18), Math.max(0.08, f - 0.2), 0.9, 0.15, 0.75, 0.4];
      var anchors = fr.map(function (v) {
        var idx = Math.max(0, Math.min(pts.length - 1, Math.round(v * (pts.length - 1))));
        return [X(pts[idx][0]), Y(pts[idx][1])];
      });
      place(ln.label, anchors[0][0], anchors[0][1], 10.5, 700, ln.color || INK, anchors);
    });

    (cfg.marks || []).forEach(function (m) {
      var mx = X(m.x), my = Y(m.y);
      s += '<circle cx="' + mx + '" cy="' + my + '" r="4" fill="' + (m.color || GLD) + '" stroke="' + INK + '" stroke-width="1"/>';
      if (m.label) place(m.label, mx, my, 10.5, 0, INK, null);
    });

    s += '</svg>';
    return s;
  }
  return { svg: svg, ar: ar };
})();

/* مولّد المسائل — كل فكرة بتتولّد بأرقام جديدة في كل مرة (b1–b4).
   كل سؤال بيطلع مع تفسير الصح + سبب لكل اختيار غلط. */
window.GEN = (function () {
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(v) { return String(v).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function rd(v) { return Math.round(v * 100) / 100; }
  function fmt(v) { var x = rd(v); return ar(String(x).replace('.', '٫').replace('-', '−')); }
  function money(v) { return fmt(v) + ' جنيه'; }
  function rnd(seed) { var a = seed | 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function R(seed) {
    var f = rnd(seed);
    return {
      int: function (a, b) { return a + Math.floor(f() * (b - a + 1)); },
      pick: function (a) { return a[Math.floor(f() * a.length)]; },
      shuf: function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(f() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    };
  }
  function buildText(stem, correct, wrongs, why, r, extra) {
    var items = [{ t: correct, ok: 1 }];
    (wrongs || []).forEach(function (w) { if (w && w.t && w.t !== correct) items.push({ t: w.t, why: w.why || '' }); });
    var seen = {}, list = [];
    items.forEach(function (it) { var k = String(it.t); if (seen[k]) return; seen[k] = 1; list.push(it); });
    r.shuf(list);
    var o = [], w = [], a = -1;
    list.forEach(function (it, i) { o.push(it.t); w.push(it.ok ? '' : (it.why || '')); if (it.ok) a = i; });
    var q = { q: stem, o: o, a: a, why: why, w: w };
    if (extra) for (var k in extra) q[k] = extra[k];
    return q;
  }
  function buildNum(stem, correct, cands, why, r, extra) {
    correct = rd(correct);
    var seen = {}, list = [{ v: correct, ok: 1 }];
    seen[correct] = 1;
    (cands || []).forEach(function (c) {
      if (c == null) return;
      var v = rd(c.v != null ? c.v : c);
      if (!isFinite(v) || seen[v]) return;
      seen[v] = 1; list.push({ v: v, why: c.why || '' });
    });
    var guard = 0;
    while (list.length < 4 && guard++ < 12) {
      var v2 = rd(correct + guard * (correct >= 0 ? 1 : -1) * Math.max(1, Math.abs(correct) * 0.2));
      if (!seen[v2]) { seen[v2] = 1; list.push({ v: v2, why: 'ده ناتج خطأ حسابي في خطوات الحل.' }); }
    }
    r.shuf(list);
    var o = [], w = [], a = -1;
    list.forEach(function (it, i) { o.push(fmt(it.v)); w.push(it.ok ? '' : (it.why || '')); if (it.ok) a = i; });
    var q = { q: stem, o: o, a: a, why: why, w: w };
    if (extra) for (var k in extra) q[k] = extra[k];
    return q;
  }
  var ideas = [];
  function add(id, ch, name, d, hint, make) { ideas.push({ id: id, ch: ch, idea: name, d: d, hint: hint, make: make }); }

  /* ---------- b1 ---------- */
  add('b1-opp', 'b1', 'تكلفة الفرصة البديلة', 2, 'تكلفة الفرصة البديلة = قيمة أفضل بديل تم التضحية به.', function (r) {
    var A = r.int(6, 40) * 5000, B = A - r.int(1, 6) * 5000; if (A === 2 * B) B = B - 5000; if (B < 5000) B = 5000;
    var q = 'أمام شركة مشروعان: الأول يحقق ربحًا صافيًا ' + money(A) + '، والثاني يحقق ' + money(B) + '. لو نفّذت الشركة المشروع الأول، فما تكلفة الفرصة البديلة لقرارها؟';
    return buildNum(q, B, [
      { v: A, why: 'ده الربح اللي حققته فعلًا، مش البديل اللي ضحّيت بيه.' },
      { v: A + B, why: 'جمعت الربحين، وتكلفة الفرصة هي البديل الواحد المضحى به.' },
      { v: A - B, why: 'الفرق بين الربحين مش تكلفة الفرصة.' }
    ], 'تكلفة الفرصة البديلة = قيمة أفضل بديل تم التضحية به، وهو المشروع الثاني بربح ' + money(B) + '.', r, { d: 2 });
  });

  add('b1-ppf', 'b1', 'تكلفة الفرصة البديلة على منحنى الإمكانيات', 3, 'تكلفة الفرصة البديلة للوحدة = إجمالي التضحية ÷ عدد الوحدات.', function (r) {
    var per = r.int(2, 14), units = per + r.int(3, 20), sac = per * units;
    var q = 'للانتقال على منحنى إمكانيات الإنتاج من نقطة لأخرى، لازم التضحية بـ' + ar(sac) + ' وحدة من السلعة (ب) مقابل زيادة ' + ar(units) + ' وحدات من السلعة (أ). ما تكلفة الفرصة البديلة للوحدة الواحدة من (أ)؟';
    return buildNum(q, per, [
      { v: sac, why: 'ده إجمالي التضحية مش نصيب الوحدة الواحدة.' },
      { v: units, why: 'ده عدد الوحدات المكتسبة مش التضحية.' },
      { v: sac * units, why: 'ضربت بدل ما تقسم.' }
    ], 'التكلفة للوحدة = ' + ar(sac) + ' ÷ ' + ar(units) + ' = ' + ar(per) + ' وحدة من (ب).', r, { d: 3 });
  });

  /* ---------- b2 ---------- */
  add('b2-qd', 'b2', 'الكمية المطلوبة عند سعر معين', 2, 'نعوّض في دالة الطلب: كط = أ − ب × السعر.', function (r) {
    var b = r.int(2, 5), P0 = r.int(7, 12), Q0 = r.int(40, 80), a = Q0 + b * P0;
    var P = r.int(2, P0 - 2), ans = a - b * P;
    var q = 'إذا كانت دالة الطلب: كط = ' + ar(a) + ' − ' + ar(b) + ' س، فما الكمية المطلوبة عند سعر ' + ar(P) + ' جنيه؟';
    return buildNum(q, ans, [
      { v: a - P, why: 'نسيت تضرب الميل (' + ar(b) + ') في السعر.' },
      { v: a + b * P, why: 'جمعت بدل ما تطرح، والعلاقة بين السعر والكمية عكسية.' },
      { v: Q0, why: 'دي الكمية عند سعر ' + ar(P0) + ' مش عند ' + ar(P) + '.' }
    ], 'كط = ' + ar(a) + ' − (' + ar(b) + ' × ' + ar(P) + ') = ' + ar(a) + ' − ' + ar(b * P) + ' = ' + ar(ans) + ' وحدة.', r, { d: 2 });
  });

  add('b2-qs', 'b2', 'الكمية المعروضة عند سعر معين', 2, 'نعوّض في دالة العرض: كع = ج + د × السعر.', function (r) {
    var d = r.int(2, 5), c = r.int(0, 20), P = r.int(3, 12), ans = c + d * P;
    var q = 'إذا كانت دالة العرض: كع = ' + ar(c) + ' + ' + ar(d) + ' س، فما الكمية المعروضة عند سعر ' + ar(P) + ' جنيه؟';
    return buildNum(q, ans, [
      { v: c - d * P, why: 'العلاقة طردية في العرض، فالطرح غلط.' },
      { v: c + P, why: 'نسيت تضرب الميل (' + ar(d) + ') في السعر.' },
      { v: d * P, why: 'نسيت تضيف الحد الثابت (' + ar(c) + ').' }
    ], 'كع = ' + ar(c) + ' + (' + ar(d) + ' × ' + ar(P) + ') = ' + ar(ans) + ' وحدة.', r, { d: 2 });
  });

  add('b2-eqp', 'b2', 'سعر التوازن', 3, 'عند التوازن: كط = كع، فنساوي الدالتين ونحل لإيجاد السعر.', function (r) {
    var b = r.int(2, 4), d = r.int(1, 3), P = r.int(5, 12), Q = r.int(Math.max(50, d * P + 25), 95);
    var a = Q + b * P, c = Q - d * P;
    var q = 'دالة الطلب: كط = ' + ar(a) + ' − ' + ar(b) + ' س، ودالة العرض: كع = ' + ar(c) + ' + ' + ar(d) + ' س. ما سعر التوازن؟';
    return buildNum(q, P, [
      { v: (a - c) / (b - d), why: 'استخدمت إشارة غلط في المقام؛ لازم نجمع الميلين (ب + د).' },
      { v: a / b, why: 'ده السعر اللي بيخلي الكمية المطلوبة صفر، مش سعر التوازن.' },
      { v: P + 2, why: 'خطأ حسابي في حل المعادلة.' }
    ], 'نساوي: ' + ar(a) + ' − ' + ar(b) + ' س = ' + ar(c) + ' + ' + ar(d) + ' س ⇒ ' + ar(b + d) + ' س = ' + ar(a - c) + ' ⇒ س = ' + ar(P) + ' جنيه.', r, { d: 3 });
  });

  add('b2-eqq', 'b2', 'كمية التوازن', 3, 'بعد إيجاد سعر التوازن نعوّض في أي من الدالتين.', function (r) {
    var b = r.int(2, 4), d = r.int(1, 3), P = r.int(5, 12), Q = r.int(Math.max(50, d * P + 25), 95);
    var a = Q + b * P, c = Q - d * P;
    var q = 'دالة الطلب: كط = ' + ar(a) + ' − ' + ar(b) + ' س، ودالة العرض: كع = ' + ar(c) + ' + ' + ar(d) + ' س. ما كمية التوازن؟';
    return buildNum(q, Q, [
      { v: a - b * (P + 1), why: 'عوّضت بسعر أعلى من سعر التوازن.' },
      { v: c + d * (P - 1), why: 'عوّضت بسعر أقل من سعر التوازن.' },
      { v: a, why: 'ده الحد الثابت في دالة الطلب، مش كمية التوازن.' }
    ], 'سعر التوازن = ' + ar(P) + ' جنيه، والتعويض في دالة الطلب: ' + ar(a) + ' − (' + ar(b) + ' × ' + ar(P) + ') = ' + ar(Q) + ' وحدة.', r, { d: 3 });
  });

  add('b2-surplus', 'b2', 'فائض العرض عند سعر أدنى', 3, 'الفائض = الكمية المعروضة − الكمية المطلوبة عند السعر المحدد.', function (r) {
    var b = r.int(2, 4), d = r.int(1, 3), P = r.int(5, 10), Q = r.int(Math.max(50, d * P + 30), 95);
    var a = Q + b * P, c = Q - d * P, P1 = P + 2;
    var qs = c + d * P1, qd = a - b * P1, ans = qs - qd;
    var q = 'دالة الطلب: كط = ' + ar(a) + ' − ' + ar(b) + ' س، ودالة العرض: كع = ' + ar(c) + ' + ' + ar(d) + ' س. لو حددت الحكومة سعرًا أدنى ' + ar(P1) + ' جنيه، فما حجم فائض العرض في السوق؟';
    return buildNum(q, ans, [
      { v: qd - qs, why: 'ده عجز مش فائض، والإشارة مقلوبة.' },
      { v: P1 - P, why: 'ده فرق السعر مش فرق الكميات.' },
      { v: b * (P1 - P), why: 'حسبت نصيب جانب الطلب بس.' }
    ], 'عند سعر ' + ar(P1) + ': كع = ' + ar(qs) + ' وكط = ' + ar(qd) + '، فالفائض = ' + ar(qs) + ' − ' + ar(qd) + ' = ' + ar(ans) + ' وحدة.', r, { d: 3 });
  });

  add('b2-shortage', 'b2', 'العجز عند سعر أعلى (سقف سعري)', 3, 'العجز = الكمية المطلوبة − الكمية المعروضة عند السعر المحدد.', function (r) {
    var b = r.int(2, 4), d = r.int(1, 3), P = r.int(6, 12), Q = r.int(Math.max(50, d * P + 30), 95);
    var a = Q + b * P, c = Q - d * P, P1 = P - 2;
    var qd = a - b * P1, qs = c + d * P1, ans = qd - qs;
    var q = 'دالة الطلب: كط = ' + ar(a) + ' − ' + ar(b) + ' س، ودالة العرض: كع = ' + ar(c) + ' + ' + ar(d) + ' س. لو حددت الحكومة سعرًا أقصى ' + ar(P1) + ' جنيه، فما حجم العجز في السوق؟';
    return buildNum(q, ans, [
      { v: qs - qd, why: 'ده فائض مش عجز، والإشارة مقلوبة.' },
      { v: P - P1, why: 'ده فرق السعر مش فرق الكميات.' },
      { v: b * (P - P1), why: 'حسبت نصيب جانب الطلب بس.' }
    ], 'عند سعر ' + ar(P1) + ': كط = ' + ar(qd) + ' وكع = ' + ar(qs) + '، فالعجز = ' + ar(qd) + ' − ' + ar(qs) + ' = ' + ar(ans) + ' وحدة.', r, { d: 3 });
  });

  /* ---------- b3 ---------- */
  add('b3-ed', 'b3', 'معامل مرونة الطلب السعرية', 2, 'المرونة = نسبة التغير في الكمية ÷ نسبة التغير في السعر.', function (r) {
    var dp = r.pick([10, 20, 25]), dq = r.pick([5, 8, 10, 12, 15, 20, 30]); if (dq === dp) dq = dq + 5; var ans = dq / dp;
    var q = 'انخفض سعر سلعة بنسبة ' + ar(dp) + '٪ فزادت الكمية المطلوبة بنسبة ' + ar(dq) + '٪. ما معامل مرونة الطلب السعرية (بالقيمة المطلقة)؟';
    return buildNum(q, ans, [
      { v: dp / dq, why: 'ده مقلوب النسبة: قسم السعر على الكمية.' },
      { v: dq + dp, why: 'جمع النسبتين مش قانون المرونة.' },
      { v: dq / 100, why: 'قسمت على ١٠٠ بدل نسبة تغير السعر.' }
    ], 'المرونة = ' + ar(dq) + '٪ ÷ ' + ar(dp) + '٪ = ' + fmt(ans) + '.', r, { d: 2 });
  });

  add('b3-edtype', 'b3', 'نوع الطلب من قيمة المرونة', 1, 'أكبر من ١ مرن، وأقل من ١ غير مرن، ويساوي ١ متكافئ.', function (r) {
    var dp = r.pick([10, 20, 25]), dq = r.pick([5, 8, 10, 12, 15, 20, 30]); if (dq === dp) dq = dq + 5; var e = dq / dp;
    var kind = e > 1 ? 'طلب مرن' : (e === 1 ? 'طلب متكافئ المرونة' : 'طلب غير مرن');
    var q = 'إذا انخفض سعر سلعة ' + ar(dp) + '٪ وزادت الكمية المطلوبة ' + ar(dq) + '٪، فما نوع الطلب على السلعة؟';
    var w = [
      { t: 'طلب مرن', why: 'المرونة هنا ' + fmt(e) + ' وهي أقل من واحد.' },
      { t: 'طلب غير مرن', why: 'المرونة هنا ' + fmt(e) + ' وهي أكبر من واحد.' },
      { t: 'طلب متكافئ المرونة', why: 'التكافؤ لما المرونة تساوي واحد بالظبط.' },
      { t: 'طلب عديم المرونة', why: 'عديم المرونة لما الكمية متتغيرش خالص.' }
    ];
    return buildText(q, kind, w, 'المرونة = ' + ar(dq) + ' ÷ ' + ar(dp) + ' = ' + fmt(e) + '، ' + (e > 1 ? 'أكبر من واحد يعني مرن.' : e === 1 ? 'يساوي واحد يعني متكافئ.' : 'أقل من واحد يعني غير مرن.'), r, { d: 1 });
  });

  add('b3-arc', 'b3', 'مرونة القوس (نقطة الوسط)', 3, 'مرونة القوس بتستخدم متوسط الكمية ومتوسط السعر في المقام.', function (r) {
    var P1 = r.int(4, 8), P2 = P1 + r.pick([2, 4]), Q1 = r.int(20, 40), Q2 = Q1 + r.int(5, 15);
    var arc = ((Q2 - Q1) / ((Q1 + Q2) / 2)) / ((P2 - P1) / ((P1 + P2) / 2)); if (Math.abs(arc - 1) < 0.06) { Q2 = Q2 + 6; arc = ((Q2 - Q1) / ((Q1 + Q2) / 2)) / ((P2 - P1) / ((P1 + P2) / 2)); }
    var point = ((Q2 - Q1) / Q1) / ((P2 - P1) / P1);
    var q = 'انتقل سعر سلعة من ' + ar(P1) + ' إلى ' + ar(P2) + ' جنيه، والكمية المطلوبة من ' + ar(Q1) + ' إلى ' + ar(Q2) + ' وحدة. ما مرونة القوس (نقطة الوسط)؟';
    return buildNum(q, arc, [
      { v: point, why: 'دي المرونة النقطية من نقطة البداية، مش مرونة القوس.' },
      { v: 1 / arc, why: 'ده مقلوب المرونة.' },
      { v: (Q2 - Q1) / (P2 - P1), why: 'ده ميل المنحنى مش المرونة.' }
    ], 'مرونة القوس = (Δك ÷ متوسط ك) ÷ (Δس ÷ متوسط س) = ' + fmt(arc) + '.', r, { d: 3 });
  });

  add('b3-yed', 'b3', 'مرونة الدخل', 2, 'مرونة الدخل = نسبة تغير الكمية ÷ نسبة تغير الدخل.', function (r) {
    var dy = r.pick([10, 20, 25]), dq = r.pick([5, 10, 15, 25, 30]); if (dq === dy) dq = dq + 5; var ans = dq / dy;
    var q = 'زاد دخل المستهلك ' + ar(dy) + '٪ فزادت الكمية المطلوبة من سلعة ' + ar(dq) + '٪. ما مرونة الدخل للسلعة؟';
    return buildNum(q, ans, [
      { v: dy / dq, why: 'قلبت النسبة: قسم الدخل على الكمية.' },
      { v: dq - dy, why: 'الفرق بين النسبتين مش مرونة.' },
      { v: dq / 100, why: 'قسمت على ١٠٠ بدل نسبة تغير الدخل.' }
    ], 'مرونة الدخل = ' + ar(dq) + '٪ ÷ ' + ar(dy) + '٪ = ' + fmt(ans) + '.', r, { d: 2 });
  });

  add('b3-ytype', 'b3', 'نوع السلعة من مرونة الدخل', 2, 'أكبر من ١ كمالية، بين صفر وواحد ضرورية، سالبة رديئة.', function (r) {
    var dy = r.pick([10, 20, 25]), dq = r.pick([5, 8, 12, 15, 25, 30]); if (dq === dy) dq = dq + 5; var e = dq / dy;
    var kind = e > 1 ? 'سلعة كمالية' : (e > 0 ? 'سلعة ضرورية' : 'سلعة رديئة');
    var q = 'زاد دخل المستهلك ' + ar(dy) + '٪ فزادت الكمية المطلوبة من سلعة ' + ar(dq) + '٪. ما نوع السلعة؟';
    var w = [
      { t: 'سلعة كمالية', why: 'مرونة الدخل هنا ' + fmt(e) + ' وهي أقل من واحد.' },
      { t: 'سلعة ضرورية', why: 'مرونة الدخل هنا ' + fmt(e) + ' وهي أكبر من واحد.' },
      { t: 'سلعة رديئة', why: 'الرديئة مرونة دخلها سالبة، وهنا موجبة.' },
      { t: 'سلعة حرة', why: 'الحرة متاحة بلا ثمن، وده مش موضوع مرونة الدخل.' }
    ];
    return buildText(q, kind, w, 'مرونة الدخل = ' + ar(dq) + ' ÷ ' + ar(dy) + ' = ' + fmt(e) + '، ' + (e > 1 ? 'أكبر من واحد فكمالية.' : 'بين صفر وواحد فضرورية.'), r, { d: 2 });
  });

  add('b3-xed', 'b3', 'المرونة التقاطعية', 2, 'موجبة = بديلة، سالبة = مكملة، صفر = مستقلة.', function (r) {
    var dp = r.pick([10, 20, 25]), dq = r.pick([10, 15, 20, 30]); if (dq === dp) dq = dq + 5; var sign = r.pick([1, -1]);
    var ans = sign * dq / dp;
    var q = 'ارتفع سعر السلعة (ب) ' + ar(dp) + '٪ ف' + (sign > 0 ? 'زادت' : 'قلّت') + ' الكمية المطلوبة من السلعة (أ) ' + ar(dq) + '٪. ما المرونة التقاطعية بين السلعتين؟';
    return buildNum(q, ans, [
      { v: -sign * dq / dp, why: 'الإشارة غلط: الكمية ' + (sign > 0 ? 'زادت' : 'قلّت') + ' مع ارتفاع سعر الأخرى.' },
      { v: dp / dq, why: 'قلبت النسبة.' },
      { v: sign * dp / dq, why: 'قلبت النسبة مع الإشارة.' }
    ], 'المرونة التقاطعية = نسبة تغير كمية (أ) ÷ نسبة تغير سعر (ب) = ' + fmt(ans) + '.', r, { d: 2 });
  });

  add('b3-xkind', 'b3', 'نوع العلاقة من المرونة التقاطعية', 2, 'موجبة بديلة، سالبة مكملة، صفر مستقلة.', function (r) {
    var dp = r.pick([10, 20, 25]), dq = r.pick([10, 15, 20, 30]); if (dq === dp) dq = dq + 5; var sign = r.pick([1, -1]);
    var kind = sign > 0 ? 'سلعتان بديلتان' : 'سلعتان مكملتان';
    var q = 'ارتفع سعر السلعة (ب) ' + ar(dp) + '٪ ف' + (sign > 0 ? 'زادت' : 'قلّت') + ' الكمية المطلوبة من السلعة (أ) ' + ar(dq) + '٪. ما العلاقة بين السلعتين؟';
    var w = [
      { t: 'سلعتان بديلتان', why: 'البديلة مرونتها التقاطعية موجبة.' },
      { t: 'سلعتان مكملتان', why: 'المكملة مرونتها التقاطعية سالبة.' },
      { t: 'سلعتان مستقلتان', why: 'المستقلة مرونتها التقاطعية صفر.' },
      { t: 'سلعة واحدة', why: 'ده مش احتمال في المرونة التقاطعية.' }
    ];
    return buildText(q, kind, w, 'المرونة التقاطعية ' + (sign > 0 ? 'موجبة، فالسلعتان بديلتان (زي الشاي والقهوة).' : 'سالبة، فالسلعتان مكملتان (زي السيارة والبنزين).'), r, { d: 2 });
  });

  add('b3-sed', 'b3', 'مرونة العرض السعرية', 2, 'مرونة العرض = نسبة تغير الكمية المعروضة ÷ نسبة تغير السعر، وإشارتها موجبة.', function (r) {
    var dp = r.pick([10, 15, 20, 25]), dq = r.pick([10, 20, 30, 45]); if (dq === dp) dq = dq + 5; var ans = dq / dp;
    var q = 'زاد سعر سلعة ' + ar(dp) + '٪ فزادت الكمية المعروضة ' + ar(dq) + '٪. ما معامل مرونة العرض؟';
    return buildNum(q, ans, [
      { v: -dq / dp, why: 'مرونة العرض موجبة لأن العلاقة طردية.' },
      { v: dp / dq, why: 'قلبت النسبة.' },
      { v: dq / 100, why: 'قسمت على ١٠٠ بدل نسبة تغير السعر.' }
    ], 'مرونة العرض = ' + ar(dq) + '٪ ÷ ' + ar(dp) + '٪ = ' + fmt(ans) + '.', r, { d: 2 });
  });

  add('b3-rev', 'b3', 'تغير الإيراد الكلي مع تغير السعر', 3, 'الإيراد الكلي = السعر × الكمية، ونقارن قبل وبعد.', function (r) {
    var P1 = r.int(8, 15), Q1 = r.int(20, 60), P2 = P1 + r.int(2, 5), b = r.int(2, 5);
    var Q2 = Math.max(2, Q1 - b * (P2 - P1));
    var tr1 = P1 * Q1, tr2 = P2 * Q2, chg = tr2 - tr1;
    var q = 'عند سعر ' + ar(P1) + ' جنيه كانت الكمية المطلوبة ' + ar(Q1) + ' وحدة، وعند رفع السعر إلى ' + ar(P2) + ' جنيه أصبحت الكمية ' + ar(Q2) + ' وحدة. ما مقدار التغير في الإيراد الكلي؟';
    return buildNum(q, chg, [
      { v: -chg, why: 'الإشارة مقلوبة: الإيراد ' + (chg < 0 ? 'قل' : 'زاد') + '.' },
      { v: tr2, why: 'ده الإيراد بعد التغير مش مقدار التغير.' },
      { v: P2 - P1, why: 'ده فرق السعر مش فرق الإيراد.' }
    ], 'الإيراد قبل = ' + ar(P1) + ' × ' + ar(Q1) + ' = ' + ar(tr1) + '، وبعد = ' + ar(P2) + ' × ' + ar(Q2) + ' = ' + ar(tr2) + '، فالتغير = ' + (chg >= 0 ? '+' : '−') + ar(Math.abs(chg)) + ' جنيه.', r, { d: 3 });
  });

  add('b3-line', 'b3', 'المرونة على منحنى طلب مستقيم', 3, 'المرونة = (١ ÷ الميل) × (السعر ÷ الكمية).', function (r) {
    var b = r.int(2, 5), P0 = r.int(8, 14), Q0 = r.int(40, 80), a = Q0 + b * P0, P = Math.round((a / b) * r.pick([0.35, 0.45, 0.55, 0.65]));
    var Q = a - b * P, ans = (1 / b) * (P / Q);
    var q = 'دالة الطلب: كط = ' + ar(a) + ' − ' + ar(b) + ' س. ما مرونة الطلب عند سعر ' + ar(P) + ' جنيه (بالقيمة المطلقة)؟';
    return buildNum(q, ans, [
      { v: b * (P / Q), why: 'استخدمت الميل بدل مقلوبه؛ المرونة = (١ ÷ الميل) × (السعر ÷ الكمية).' },
      { v: (1 / b) * (Q / P), why: 'قلبت نسبة السعر للكمية.' },
      { v: b, why: 'ده الميل نفسه، والمرونة بتتغير على المنحنى.' }
    ], 'عند سعر ' + ar(P) + ' الكمية = ' + ar(Q) + '، والمرونة = (١ ÷ ' + ar(b) + ') × (' + ar(P) + ' ÷ ' + ar(Q) + ') = ' + fmt(ans) + '.', r, { d: 3 });
  });

  /* ---------- b4 ---------- */
  add('b4-mu', 'b4', 'المنفعة الحدية من جدول المنفعة الكلية', 2, 'المنفعة الحدية = الفرق بين المنفعة الكلية للوحدة واللي قبلها.', function (r) {
    var t1 = r.int(10, 20), d1 = r.int(8, 15), d2 = Math.max(2, d1 - r.int(1, 4)), d3 = Math.max(1, d2 - r.int(1, 3));
    var tu = [t1, t1 + d1, t1 + d1 + d2, t1 + d1 + d2 + d3];
    var k = r.int(2, 4), mu = tu[k - 1] - tu[k - 2];
    var rows = tu.map(function (v, i) { return 'الوحدة ' + ar(i + 1) + ': ' + ar(v); }).join(' — ');
    var q = 'جدول المنفعة الكلية: ' + rows + '. ما المنفعة الحدية للوحدة ' + ar(k) + '؟';
    return buildNum(q, mu, [
      { v: tu[k - 1], why: 'ده المنفعة الكلية للوحدة ' + ar(k) + ' مش الحدية.' },
      { v: tu[k - 1] + tu[k - 2], why: 'جمعت بدل ما تطرح.' },
      { v: Math.round(tu[k - 1] / k), why: 'قسمت المنفعة الكلية على عدد الوحدات، وده متوسط مش حدي.' }
    ], 'المنفعة الحدية = ' + ar(tu[k - 1]) + ' − ' + ar(tu[k - 2]) + ' = ' + ar(mu) + '.', r, { d: 2 });
  });

  add('b4-tumax', 'b4', 'الكمية التي تعظّم المنفعة الكلية', 3, 'المنفعة الكلية بتوصل لأقصاها لما المنفعة الحدية = صفر.', function (r) {
    var b = r.int(1, 3), Q = r.int(4, 10), a = 2 * b * Q;
    var q = 'إذا كانت دالة المنفعة الكلية: مك = ' + ar(a) + ' ك − ' + ar(b) + ' ك²، فما الكمية التي تعظّم المنفعة الكلية؟';
    return buildNum(q, Q, [
      { v: a / b, why: 'قسمت على الميل بدل ٢ × الميل.' },
      { v: a, why: 'ده معامل الحد الأول مش الكمية.' },
      { v: 2 * b, why: 'ده مشتق الدالة مش الكمية اللي بتصفّره.' }
    ], 'المنفعة الحدية = ' + ar(a) + ' − ' + ar(2 * b) + ' ك، وبنصفّرها: ك = ' + ar(a) + ' ÷ ' + ar(2 * b) + ' = ' + ar(Q) + ' وحدة.', r, { d: 3 });
  });

  add('b4-eq', 'b4', 'توازن المستهلك بين سلعتين', 2, 'التوازن لما (المنفعة الحدية ÷ السعر) تتساوى للسلعتين.', function (r) {
    var mux = r.int(20, 60), px = r.int(2, 6), muy = r.int(20, 60), py = r.int(2, 6);
    if (Math.abs(mux / px - muy / py) < 0.2) muy = muy + 10;
    var rx = mux / px, ry = muy / py;
    var more = rx > ry ? 'يزيد شراء السلعة (أ) ويقلل (ب)' : 'يزيد شراء السلعة (ب) ويقلل (أ)';
    var q = 'المنفعة الحدية للسلعة (أ) = ' + ar(mux) + ' وسعرها ' + ar(px) + ' جنيه، والمنفعة الحدية للسلعة (ب) = ' + ar(muy) + ' وسعرها ' + ar(py) + ' جنيه. ما التصرف الرشيد للمستهلك؟';
    var w = [
      { t: 'يزيد شراء السلعة (أ) ويقلل (ب)', why: 'المنفعة الحدية لكل جنيه في (أ) أقل من (ب).' },
      { t: 'يزيد شراء السلعة (ب) ويقلل (أ)', why: 'المنفعة الحدية لكل جنيه في (ب) أقل من (أ).' },
      { t: 'يترك السلعتين', why: 'الترك مش تصرف رشيد وهو محتاج السلعتين.' },
      { t: 'لا يغيّر شيئًا لأنه في حالة توازن', why: 'التوازن لما النسبتين تتساوى، وهنا مش متساويتين.' }
    ];
    return buildText(q, more, w, 'المنفعة الحدية لكل جنيه: (أ) = ' + ar(mux) + ' ÷ ' + ar(px) + ' = ' + fmt(rx) + '، و(ب) = ' + ar(muy) + ' ÷ ' + ar(py) + ' = ' + fmt(ry) + '. المستهلك بيوجّه الجنيه للسلعة اللي بيدي أعلى منفعة لكل جنيه.', r, { d: 2 });
  });

  return { ideas: ideas, R: R, fmt: fmt, ar: ar, money: money, buildNum: buildNum, buildText: buildText };
})();

/* مولّد المسائل — b5–b9 (إنتاج، تكاليف، إيرادات، منافسة كاملة، احتكار). */
(function () {
  'use strict';
  var G = window.GEN, ar = G.ar, fmt = G.fmt, money = G.money, R = G.R;
  var buildNum = G.buildNum, buildText = G.buildText, ideas = G.ideas;
  function add(id, ch, name, d, hint, make) { ideas.push({ id: id, ch: ch, idea: name, d: d, hint: hint, make: make }); }

  /* ---------- b5 ---------- */
  function tpTable(r) {
    var ap = r.int(6, 30);
    return { t1: ap + 6, t2: 2 * ap + 6, t3: 3 * ap + 3, t4: 4 * ap, ap: ap };
  }
  function tpText(t) { return 'العامل ١: ' + ar(t.t1) + ' — العامل ٢: ' + ar(t.t2) + ' — العامل ٣: ' + ar(t.t3) + ' — العامل ٤: ' + ar(t.t4); }

  add('b5-ap', 'b5', 'الناتج المتوسط', 2, 'الناتج المتوسط = الناتج الكلي ÷ عدد العمال.', function (r) {
    var t = tpTable(r);
    var q = 'جدول الناتج الكلي: ' + tpText(t) + '. ما الناتج المتوسط عند استخدام ٤ عمال؟';
    return buildNum(q, t.t4 / 4, [
      { v: t.t4, why: 'ده الناتج الكلي مش المتوسط.' },
      { v: t.t4 - t.t3, why: 'ده الناتج الحدي للعامل الرابع.' },
      { v: t.t4 / 3, why: 'قسمت على ٣ بدل ٤.' }
    ], 'الناتج المتوسط = ' + ar(t.t4) + ' ÷ ٤ = ' + fmt(t.t4 / 4) + ' وحدة للعامل.', r, { d: 2 });
  });

  add('b5-mp', 'b5', 'الناتج الحدي', 2, 'الناتج الحدي = التغير في الناتج الكلي ÷ التغير في عدد العمال.', function (r) {
    var t = tpTable(r), k = r.int(2, 4);
    var prev = [0, t.t1, t.t2, t.t3][k - 1], cur = [t.t1, t.t2, t.t3, t.t4][k - 1];
    var q = 'جدول الناتج الكلي: ' + tpText(t) + '. ما الناتج الحدي للعامل ' + ar(k) + '؟';
    return buildNum(q, cur - prev, [
      { v: cur, why: 'ده الناتج الكلي مش الحدي.' },
      { v: Math.round(cur / k), why: 'ده الناتج المتوسط مش الحدي.' },
      { v: prev, why: 'ده ناتج العامل اللي قبله.' }
    ], 'الناتج الحدي = ' + ar(cur) + ' − ' + ar(prev) + ' = ' + ar(cur - prev) + ' وحدة.', r, { d: 2 });
  });

  add('b5-dim', 'b5', 'بداية تناقص الغلة', 3, 'تناقص الغلة يبدأ عند العامل اللي بعده الناتج الحدي يقل عن اللي قبله.', function (r) {
    var t = tpTable(r);
    var mps = [t.t1, t.t2 - t.t1, t.t3 - t.t2, t.t4 - t.t3];
    var k = 0;
    for (var i = 1; i < mps.length; i++) { if (mps[i] < mps[i - 1]) { k = i + 1; break; } }
    if (!k) { t.t4 = t.t4 - 2; mps[3] = t.t4 - t.t3; k = mps[3] < mps[2] ? 4 : 0; }
    var q = 'جدول الناتج الكلي: ' + tpText(t) + '. عند أي عامل يبدأ قانون تناقص الغلة؟';
    var w = [];
    ['الثاني', 'الثالث', 'الرابع'].forEach(function (nm, ix) {
      var wno = ix + 2;
      if (wno === k) return;
      w.push({ t: 'العامل ' + nm, why: wno < k ? 'الناتج الحدي عند العامل ' + nm + ' لسه أعلى من اللي قبله.' : 'تناقص الغلة بيبدأ قبل العامل ' + nm + ' في الجدول ده.' });
    });
    w.push({ t: 'لا يبدأ في هذا الجدول', why: 'الناتج الحدي بيقل بعد حد معين، وده واضح من أرقام الجدول.' });
    return buildText(q, 'العامل ' + (k === 2 ? 'الثاني' : k === 3 ? 'الثالث' : 'الرابع'), w,
      'الناتج الحدي لكل عامل: ' + ar(mps[0]) + ' ثم ' + ar(mps[1]) + ' ثم ' + ar(mps[2]) + ' ثم ' + ar(mps[3]) + '. التناقص بيبدأ من العامل ' + ar(k) + '.', r, { d: 3 });
  });

  /* ---------- b6 ---------- */
  add('b6-ac', 'b6', 'التكاليف المتوسطة الكلية', 2, 'التكلفة المتوسطة = التكلفة الكلية ÷ الكمية.', function (r) {
    var fc = r.int(6, 20) * 100, v = r.int(3, 9), qn = r.int(20, 60), vc = v * qn, tc = fc + vc;
    var q = 'منشأة تكاليفها الثابتة ' + money(fc) + '، وتكاليفها المتغيرة للوحدة ' + money(v) + '، وأنتجت ' + ar(qn) + ' وحدة. ما التكاليف المتوسطة الكلية؟';
    return buildNum(q, tc / qn, [
      { v: v, why: 'ده التكلفة المتغيرة للوحدة مش المتوسط الكلي.' },
      { v: fc / qn, why: 'ده المتوسط الثابت لوحده.' },
      { v: tc, why: 'ده إجمالي التكاليف مش المتوسط.' }
    ], 'التكلفة الكلية = ' + ar(fc) + ' + (' + ar(v) + ' × ' + ar(qn) + ') = ' + ar(tc) + '، والمتوسط = ' + ar(tc) + ' ÷ ' + ar(qn) + ' = ' + fmt(tc / qn) + ' جنيه.', r, { d: 2 });
  });

  add('b6-avc', 'b6', 'التكاليف المتوسطة المتغيرة', 2, 'التكلفة المتوسطة المتغيرة = التكاليف المتغيرة ÷ الكمية.', function (r) {
    var v = r.int(3, 9), qn = r.int(20, 60), vc = v * qn, fc = r.int(6, 20) * 100;
    var q = 'تكاليف منشأة متغيرة قدرها ' + money(vc) + ' عند إنتاج ' + ar(qn) + ' وحدة، وتكاليفها الثابتة ' + money(fc) + '. ما التكاليف المتوسطة المتغيرة؟';
    return buildNum(q, v, [
      { v: (vc + fc) / qn, why: 'ده المتوسط الكلي بعد إضافة الثابتة.' },
      { v: fc / qn, why: 'ده المتوسط الثابت.' },
      { v: vc, why: 'ده إجمالي المتغيرة مش المتوسط.' }
    ], 'المتوسط المتغير = ' + ar(vc) + ' ÷ ' + ar(qn) + ' = ' + ar(v) + ' جنيه للوحدة.', r, { d: 2 });
  });

  add('b6-mctab', 'b6', 'التكاليف الحدية من جدول', 2, 'التكلفة الحدية = التغير في التكاليف الكلية ÷ التغير في الكمية.', function (r) {
    var q1 = r.int(20, 50), dq = r.int(4, 10), q2 = q1 + dq, tc1 = r.int(40, 90) * 10, mc = r.int(4, 15), tc2 = tc1 + mc * dq;
    var q = 'زادت التكاليف الكلية من ' + money(tc1) + ' إلى ' + money(tc2) + ' عند زيادة الإنتاج من ' + ar(q1) + ' إلى ' + ar(q2) + ' وحدة. ما التكاليف الحدية للوحدة؟';
    return buildNum(q, mc, [
      { v: tc2 - tc1, why: 'ده إجمالي الزيادة مش نصيب الوحدة.' },
      { v: tc2 / q2, why: 'ده التكلفة المتوسطة عند الإنتاج الجديد.' },
      { v: dq, why: 'ده عدد الوحدات الزائدة مش التكلفة.' }
    ], 'الحدية = (' + ar(tc2) + ' − ' + ar(tc1) + ') ÷ ' + ar(dq) + ' = ' + ar(mc) + ' جنيه للوحدة.', r, { d: 2 });
  });

  add('b6-mcfun', 'b6', 'التكاليف الحدية من دالة التكاليف', 3, 'الحدية هي مشتقة التكاليف الكلية بالنسبة للكمية.', function (r) {
    var a = r.int(4, 10) * 10, b = r.int(3, 8), c = r.int(1, 3), qn = r.int(3, 8);
    var q = 'إذا كانت دالة التكاليف الكلية: ك = ' + ar(a) + ' + ' + ar(b) + ' كـ + ' + ar(c) + ' كـ²، فما التكاليف الحدية عند إنتاج ' + ar(qn) + ' وحدات؟';
    return buildNum(q, b + 2 * c * qn, [
      { v: b + c * qn, why: 'نسيت معامل ٢ في مشتقة الحد التربيعي.' },
      { v: a + b * qn + c * qn * qn, why: 'ده إجمالي التكاليف مش الحدية.' },
      { v: b, why: 'ده الحد الثابت في الحدية، من غير أثر الكمية.' }
    ], 'التكاليف الحدية = ' + ar(b) + ' + ' + ar(2 * c) + ' كـ. عند كـ = ' + ar(qn) + ': ' + ar(b) + ' + ' + ar(2 * c * qn) + ' = ' + ar(b + 2 * c * qn) + ' جنيه.', r, { d: 3 });
  });

  /* ---------- b7 ---------- */
  add('b7-tr', 'b7', 'الإيراد الكلي والمتوسط', 1, 'الإيراد الكلي = السعر × الكمية، والمتوسط = الإيراد الكلي ÷ الكمية = السعر.', function (r) {
    var P = r.int(6, 20), qn = r.int(20, 90);
    var q = 'باعت منشأة ' + ar(qn) + ' وحدة بسعر ' + money(P) + ' للوحدة. ما الإيراد الكلي؟';
    return buildNum(q, P * qn, [
      { v: qn, why: 'ده عدد الوحدات مش الإيراد.' },
      { v: P + qn, why: 'جمعت السعر مع الكمية.' },
      { v: Math.round(P * qn / 2), why: 'قسمت على ٢ من غير سبب.' }
    ], 'الإيراد الكلي = ' + ar(P) + ' × ' + ar(qn) + ' = ' + ar(P * qn) + ' جنيه.', r, { d: 1 });
  });

  add('b7-mrfun', 'b7', 'الإيراد الحدي من دالة الطلب', 3, 'لو الطلب: س = أ − ب ك، فالإيراد الحدي = أ − ٢ ب ك.', function (r) {
    var b = r.int(1, 4), qn = r.int(2, 8), a = r.int(40, 90);
    var q = 'دالة الطلب على سلعة: س = ' + ar(a) + ' − ' + ar(b) + ' ك. ما الإيراد الحدي عند كمية ' + ar(qn) + ' وحدة؟';
    return buildNum(q, a - 2 * b * qn, [
      { v: a - b * qn, why: 'ده السعر عند الكمية دي، مش الإيراد الحدي.' },
      { v: (a - b * qn) * qn, why: 'ده الإيراد الكلي.' },
      { v: a, why: 'ده الحد الثابت من غير أثر الكمية.' }
    ], 'الإيراد الكلي = ' + ar(a) + ' ك − ' + ar(b) + ' ك²، والحدي = ' + ar(a) + ' − ' + ar(2 * b) + ' ك = ' + ar(a - 2 * b * qn) + ' جنيه.', r, { d: 3 });
  });

  /* ---------- b8 ---------- */
  add('b8-optq', 'b8', 'الكمية المعظِّمة للربح في المنافسة الكاملة', 3, 'في المنافسة الكاملة: السعر = التكلفة الحدية.', function (r) {
    var c = r.int(10, 30), d = r.int(2, 5), qn = r.int(5, 15), P = c + d * qn;
    var q = 'منشأة في سوق منافسة كاملة، السعر السائد ' + money(P) + '، ودالة التكاليف الحدية: تح = ' + ar(c) + ' + ' + ar(d) + ' كـ. ما الكمية التي تعظّم ربحها؟';
    return buildNum(q, qn, [
      { v: P, why: 'ده السعر مش الكمية.' },
      { v: Math.round((P - c) / (2 * d)), why: 'قسمت على ضعف الميل.' },
      { v: c, why: 'ده الحد الثابت في التكلفة الحدية.' }
    ], 'شرط التعظيم: السعر = التكلفة الحدية ⇒ ' + ar(P) + ' = ' + ar(c) + ' + ' + ar(d) + ' كـ ⇒ كـ = ' + ar(qn) + ' وحدة.', r, { d: 3 });
  });

  add('b8-profit', 'b8', 'الربح أو الخسارة عند حجم معين', 2, 'الربح = (السعر − التكلفة المتوسطة) × الكمية.', function (r) {
    var ac = r.int(6, 14), qn = r.int(20, 90), diff = r.pick([-3, -2, -1, 1, 2, 3, 4]), P = ac + diff;
    var q = 'تبيع منشأة ' + ar(qn) + ' وحدة بسعر ' + money(P) + ' للوحدة، والتكلفة المتوسطة ' + money(ac) + '. ما الربح أو الخسارة؟';
    var ans = (P - ac) * qn;
    return buildNum(q, ans, [
      { v: -ans, why: 'الإشارة مقلوبة.' },
      { v: P - ac, why: 'ده ربح الوحدة الواحدة مش الكلي.' },
      { v: P * qn, why: 'ده الإيراد الكلي مش الربح.' }
    ], 'الربح = (' + ar(P) + ' − ' + ar(ac) + ') × ' + ar(qn) + ' = ' + (ans >= 0 ? '+' : '−') + ar(Math.abs(ans)) + ' جنيه ' + (ans >= 0 ? '(ربح).' : '(خسارة).'), r, { d: 2 });
  });

  add('b8-be', 'b8', 'كمية التعادل', 3, 'التعادل لما الإيراد الكلي يغطي التكاليف الكلية: الكمية = الثابتة ÷ (السعر − المتغيرة للوحدة).', function (r) {
    var v = r.int(4, 10), margin = r.int(2, 6), P = v + margin, qn = r.int(10, 40), fc = margin * qn;
    var q = 'تكاليف منشأة الثابتة ' + money(fc) + '، والتكلفة المتغيرة للوحدة ' + money(v) + '، وتبيع بسعر ' + money(P) + '. ما كمية التعادل؟';
    return buildNum(q, qn, [
      { v: Math.round(fc / P), why: 'قسمت الثابتة على السعر من غير خصم التكلفة المتغيرة.' },
      { v: fc, why: 'ده إجمالي التكاليف الثابتة مش الكمية.' },
      { v: margin, why: 'ده هامش المساهمة للوحدة.' }
    ], 'هامش المساهمة = ' + ar(P) + ' − ' + ar(v) + ' = ' + ar(margin) + '، وكمية التعادل = ' + ar(fc) + ' ÷ ' + ar(margin) + ' = ' + ar(qn) + ' وحدة.', r, { d: 3 });
  });

  add('b8-shut', 'b8', 'قرار الاستمرار أو الإغلاق', 3, 'الاستمرار أفضل لو السعر يغطي التكاليف المتوسطة المتغيرة.', function (r) {
    var avc = r.int(5, 12), ac = avc + r.int(2, 6), P = avc + r.pick([-1, 1, 2]);
    var go = P >= avc;
    var q = 'منشأة في منافسة كاملة: السعر ' + money(P) + '، التكلفة المتوسطة المتغيرة ' + money(avc) + '، والتكلفة المتوسطة الكلية ' + money(ac) + '. ما القرار الصحيح في المدى القصير؟';
    var w = [
      { t: 'تستمر في الإنتاج لأن السعر يغطي التكاليف المتوسطة المتغيرة', why: 'الاستمرار مش صح لما السعر يقل عن المتوسط المتغير.' },
      { t: 'توقف الإنتاج لأن السعر أقل من التكاليف المتوسطة المتغيرة', why: 'السعر هنا يغطي المتوسط المتغير، فالتوقف بيزوّد الخسارة.' },
      { t: 'تستمر دائمًا لأن التكاليف الثابتة تُدفع في كل الأحوال', why: 'التكاليف الثابتة بتتدفع في الحالتين، لكن التوقف أفضل لو السعر ما بيغطيش المتوسط المتغير.' },
      { t: 'تخرج من السوق في المدى القصير فورًا', why: 'الخروج قرار مدى طويل مش قصير.' }
    ];
    return buildText(q, go ? 'تستمر في الإنتاج لأن السعر يغطي التكاليف المتوسطة المتغيرة' : 'توقف الإنتاج لأن السعر أقل من التكاليف المتوسطة المتغيرة', w,
      'المقارنة بين السعر (' + ar(P) + ') والمتوسط المتغير (' + ar(avc) + '): ' + (go ? 'السعر يغطي المتغير، فالاستمرار يقلل الخسارة.' : 'السعر أقل من المتغير، فالتوقف يقلل الخسارة.'), r, { d: 3 });
  });

  /* ---------- b9 ---------- */
  add('b9-monoq', 'b9', 'كمية توازن المحتكر', 3, 'المحتكر يعظّم الربح عند تساوي الإيراد الحدي مع التكلفة الحدية.', function (r) {
    var a = r.int(60, 120), b = r.int(2, 6), c = r.int(10, 40), qn = Math.round((a - c) / (2 * b));
    if (qn < 3) qn = 4;
    c = a - 2 * b * qn;
    var q = 'محتكر يواجه دالة الطلب: س = ' + ar(a) + ' − ' + ar(b) + ' ك، وتكلفته الحدية ثابتة عند ' + money(c) + '. ما الكمية التي تعظّم ربحه؟';
    return buildNum(q, qn, [
      { v: Math.round((a - c) / b), why: 'حسبت الكمية عند تساوي السعر مع التكلفة الحدية، وده مش شرط المحتكر.' },
      { v: a - c, why: 'ده فرق الحد الثابت والتكلفة.' },
      { v: Math.round(a / b), why: 'ده السعر اللي بيخلي الطلب صفر.' }
    ], 'الإيراد الحدي = ' + ar(a) + ' − ' + ar(2 * b) + ' ك. نساويه بالتكلفة الحدية ' + ar(c) + ' ⇒ ك = ' + ar(qn) + ' وحدة.', r, { d: 3 });
  });

  add('b9-monop', 'b9', 'سعر المحتكر', 3, 'المحتكر بيحدد الكمية عند تح = تحح، وبعدين يقرأ السعر من منحنى الطلب.', function (r) {
    var a = r.int(60, 120), b = r.int(2, 6), c = r.int(10, 40), qn = Math.round((a - c) / (2 * b));
    if (qn < 3) qn = 4;
    c = a - 2 * b * qn;
    var P = a - b * qn;
    var q = 'محتكر يواجه دالة الطلب: س = ' + ar(a) + ' − ' + ar(b) + ' ك، وتكلفته الحدية ثابتة عند ' + money(c) + '. ما السعر الذي يتقاضاه المحتكر؟';
    return buildNum(q, P, [
      { v: c, why: 'ده السعر اللي بيطلع من تساوي السعر مع التكلفة الحدية (زي المنافسة الكاملة).' },
      { v: a, why: 'ده السعر عند كمية صفر.' },
      { v: a - b * (qn + 2), why: 'ده السعر عند كمية أكبر بوحدتين، وده مش كمية التوازن.' }
    ], 'الكمية = ' + ar(qn) + ' وحدة، والسعر من منحنى الطلب: ' + ar(a) + ' − (' + ar(b) + ' × ' + ar(qn) + ') = ' + ar(P) + ' جنيه.', r, { d: 3 });
  });

  add('b9-monoprofit', 'b9', 'ربح المحتكر', 3, 'ربح المحتكر = (السعر − التكلفة المتوسطة) × الكمية.', function (r) {
    var a = r.int(80, 140), b = r.int(2, 5), c = r.int(10, 30), qn = Math.round((a - c) / (2 * b));
    if (qn < 3) qn = 4;
    c = a - 2 * b * qn;
    var P = a - b * qn, ac = c - r.int(2, 6), profit = (P - ac) * qn;
    var q = 'محتكر: السعر الذي يتقاضاه ' + money(P) + '، والتكلفة المتوسطة عند كمية التوازن ' + money(ac) + '، والكمية ' + ar(qn) + ' وحدة. ما ربحه؟';
    return buildNum(q, profit, [
      { v: P - ac, why: 'ده ربح الوحدة الواحدة.' },
      { v: P * qn, why: 'ده الإيراد الكلي مش الربح.' },
      { v: (P - ac) * qn / 2, why: 'قسمت على ٢ من غير سبب.' }
    ], 'الربح = (' + ar(P) + ' − ' + ar(ac) + ') × ' + ar(qn) + ' = ' + ar(profit) + ' جنيه.', r, { d: 3 });
  });

  G.ideas = ideas;
})();

/* مولّد أسئلة الرسم البياني — كل رسم بيتولّد بأرقام جديدة، والسؤال بيتقرأ من الرسم نفسه. */
(function () {
  'use strict';
  var G = window.GEN, ar = G.ar, fmt = G.fmt, buildNum = G.buildNum, buildText = G.buildText, ideas = G.ideas;
  function add(id, ch, name, d, hint, make) { ideas.push({ id: id, ch: ch, idea: name, d: d, hint: hint, kind: 'fig', make: make }); }
  var INK = '#2a2118', GRN = '#1f6b4f', RED = '#b0563c', GLD = '#c9a227', GRID = '#e3dccb';

  var svg = window.FIG.svg;

  /* 1) توازن الطلب والعرض — نقرأ السعر والكمية */
  add('fig-eq', 'b2', 'قراءة نقطة التوازن من الرسم', 2, 'نقطة التوازن هي تقاطع منحنى الطلب مع منحنى العرض.', function (r) {
    var b = 2, d = 2, P = r.int(3, 8), Q = r.int(Math.max(2 * P + 2, 6), 18);
    var a = Q + b * P, c = Q - d * P, ymax = 10, xmax = Math.ceil((Math.max(a, c + d * ymax) + 2) / 2) * 2;
    var f = svg({ xmax: xmax, ymax: ymax, alt: 'منحنى طلب نازل ومنحنى عرض صاعد بيتقاطعوا', lines: [
      { pts: [[a, 0], [0, a / b]], color: RED, label: 'الطلب' },
      { pts: [[c, 0], [c + d * ymax, ymax]], color: GRN, label: 'العرض' }
    ], marks: [{ x: Q, y: P, label: 'التوازن' }] });
    var q = 'من الرسم البياني: ما كمية التوازن؟';
    return buildNum(q, Q, [
      { v: P, why: 'ده سعر التوازن، والسؤال بيطلب الكمية كمان.' },
      { v: Q + 2, why: 'قرأت النقطة على المحور الأفقي غلط.' },
      { v: a, why: 'ده الحد اللي بيقطع عنده منحنى الطلب المحور الأفقي، مش كمية التوازن.' }
    ], 'نقطة التقاطع عند كمية ' + ar(Q) + ' وحدة وسعر ' + ar(P) + ' جنيه، فكمية التوازن = ' + ar(Q) + '.', r, { d: 2, k: 'fig', fig: f, figAlt: 'تقاطع الطلب والعرض', ask: 'كمية' });
  });

  /* 2) سعر أدنى — فائض عرض */
  add('fig-floor', 'b2', 'أثر سعر أدنى على السوق', 3, 'السعر الأعلى من سعر التوازن بيخلق فائض عرض.', function (r) {
    var b = 2, d = 2, P = r.int(3, 6), Q = r.int(Math.max(2 * P + 4, 8), 16);
    var a = Q + b * P, c = Q - d * P, Pf = P + 2, ymax = 10;
    var xmax = Math.ceil((Math.max(a, c + d * ymax) + 2) / 2) * 2;
    var f = svg({ xmax: xmax, ymax: ymax, alt: 'منحنى طلب وعرض مع خط سعر أدنى أعلى من التوازن', lines: [
      { pts: [[a, 0], [0, a / b]], color: RED, label: 'الطلب' },
      { pts: [[c, 0], [c + d * ymax, ymax]], color: GRN, label: 'العرض' },
      { pts: [[0, Pf], [xmax, Pf]], color: GLD, dash: 1, label: 'السعر' }
    ], marks: [{ x: Q, y: P }] });
    var q = 'الرسم يوضح سوقًا حددت فيه الحكومة سعرًا أدنى (الخط المنقّط) أعلى من سعر التوازن. ماذا يحدث في السوق؟';
    var w = [
      { t: 'فائض عرض', why: 'السعر الأدنى فوق التوازن بيخلي الكمية المعروضة أكبر من المطلوبة.' },
      { t: 'عجز طلب', why: 'العجز بيظهر لو السعر أقل من التوازن مش أعلى.' },
      { t: 'توازن كما هو', why: 'السعر اتغير، فالتوازن بيتأثر.' },
      { t: 'اختفاء العرض من السوق', why: 'العرض بيزيد مش بيختفي.' }
    ];
    return buildText(q, 'فائض عرض', w, 'عند سعر أعلى من التوازن: الكمية المعروضة أكبر من الكمية المطلوبة، فيظهر فائض عرض.', r, { d: 3, k: 'fig', fig: f, figAlt: 'سعر أدنى أعلى من التوازن' });
  });

  /* 3) انتقال منحنى الطلب */
  add('fig-shift', 'b2', 'انتقال منحنى الطلب وأثره على التوازن', 2, 'انتقال الطلب لليمين بيرفع السعر والكمية.', function (r) {
    var b = 2, d = 2, P = r.int(3, 6), Q = r.int(6, 14), a = Q + b * P, c = Q - d * P, a2 = a + 4;
    var ymax = 10, xmax = Math.ceil((Math.max(a2, c + d * ymax) + 2) / 2) * 2;
    var P2 = Math.round((a2 - c) / (b + d)), Q2 = a2 - b * P2;
    var f = svg({ xmax: xmax, ymax: ymax, alt: 'منحنى طلب أول ومنحنى طلب تاني منقول لليمين مع منحنى عرض', lines: [
      { pts: [[a, 0], [0, a / b]], color: RED, dash: 1, label: 'الطلب ١' },
      { pts: [[a2, 0], [0, a2 / b]], color: RED, label: 'الطلب ٢' },
      { pts: [[c, 0], [c + d * ymax, ymax]], color: GRN, label: 'العرض' }
    ], marks: [{ x: Q, y: P }, { x: Q2, y: P2 }] });
    var q = 'انتقل منحنى الطلب من موضعه الأول (الطلب ١) إلى موضعه الثاني (الطلب ٢) مع ثبات منحنى العرض. ماذا حدث لسعر التوازن وكمية التوازن؟';
    var w = [
      { t: 'السعر والكمية زادوا', why: 'انتقال الطلب لليمين بيرفع نقطة التقاطع لسعر وكمية أعلى.' },
      { t: 'السعر زاد والكمية قلت', why: 'الكمية بتزيد مش بتقل مع زيادة الطلب.' },
      { t: 'السعر قل والكمية زادت', why: 'السعر بيرتفع مش بينخفض.' },
      { t: 'السعر والكمية قلوا', why: 'ده بيحصل لو الطلب قل مش زاد.' }
    ];
    return buildText(q, 'السعر والكمية زادوا', w, 'الطلب زاد (انتقال لليمين) مع ثبات العرض: نقطة التوازن الجديدة أعلى سعرًا وأكبر كمية.', r, { d: 2, k: 'fig', fig: f, figAlt: 'انتقال منحنى الطلب لليمين' });
  });

  /* 4) مقارنة المرونة بين منحنيين */
  add('fig-elastic', 'b3', 'أي المنحنيين أكثر مرونة', 2, 'المنحنى الأقل انحدارًا هو الأكثر مرونة عند نفس النقطة.', function (r) {
    var Q0 = r.int(8, 14), P0 = r.int(4, 7), ymax = 10, xmax = 24;
    var steep = [[Q0 + 2, 0], [Q0 - 2, ymax]];
    var flat = [[xmax - 2, 0], [0, ymax - 1]];
    var f = svg({ xmax: xmax, ymax: ymax, alt: 'منحنيان للطلب يتقاطعان: أحدهما شديد الانحدار والآخر قليل الانحدار', lines: [
      { pts: steep, color: RED, label: 'الطلب ١' },
      { pts: flat, color: GRN, label: 'الطلب ٢' }
    ], marks: [{ x: Q0, y: P0 }] });
    var q = 'الرسم يوضح منحنيَي طلب يتقاطعان في نفس النقطة. أي المنحنيين أكثر مرونة عند هذه النقطة؟';
    var w = [
      { t: 'المنحنى (ط٢) لأنه أقل انحدارًا', why: 'الانحدار الأقل معناه استجابة أكبر للكمية، أي مرونة أعلى.' },
      { t: 'المنحنى (ط١) لأنه أكثر انحدارًا', why: 'الانحدار الشديد معناه استجابة أقل، أي مرونة أقل.' },
      { t: 'متساويان لأن نقطة التقاطع واحدة', why: 'الميل مختلف، فالنسبة (١÷الميل)×(السعر÷الكمية) مختلفة.' },
      { t: 'لا يمكن الحكم من الرسم', why: 'الشكل بيوضح الفرق في الانحدار، وهو أساس المقارنة.' }
    ];
    return buildText(q, 'المنحنى (ط٢) لأنه أقل انحدارًا', w, 'المرونة = (١ ÷ الميل) × (السعر ÷ الكمية). عند نفس النقطة، الميل الأقل بيدي مرونة أكبر.', r, { d: 2, k: 'fig', fig: f, figAlt: 'مقارنة انحدار منحنيي الطلب' });
  });

  /* 5) منحنيات التكاليف — تحديد المنحنى الحدي */
  add('fig-costs', 'b6', 'تمييز منحنى التكلفة الحدية', 3, 'التكلفة الحدية بتقطع المتوسطة الكلية والمتوسطة المتغيرة عند أدنى نقطة لكل منهما.', function (r) {
    var FC = r.int(6, 12), v = r.int(2, 4), w2 = r.int(1, 2), xmax = 20, ymax = 30;
    function ac(q) { return FC / q + v + w2 * q; }
    function avc(q) { return v + w2 * q; }
    function mc(q) { return v + 2 * w2 * q; }
    function pts(fn, from) { var out = []; for (var q = from; q <= xmax; q += 0.5) out.push([q, fn(q)]); return out; }
    var f = svg({ xmax: xmax, ymax: ymax, alt: 'ثلاثة منحنيات تكاليف: متوسطة كلية ومتوسطة متغيرة وحدية', lines: [
      { pts: pts(ac, 1), color: RED, label: '١' },
      { pts: pts(avc, 1), color: GRN, label: '٢' },
      { pts: pts(mc, 1), color: INK, label: '٣' }
    ] });
    var q = 'في الرسم ثلاثة منحنيات تكاليف مرقّمة (١، ٢، ٣). أي منحنى يمثل التكلفة الحدية؟';
    var w = [
      { t: 'المنحنى (٣)', why: 'الحدي هو اللي بيقطع المتوسطين عند أدنى نقطة لكل منهما، وده شكل (٣).' },
      { t: 'المنحنى (١)', why: '(١) هو التكلفة المتوسطة الكلية لأنه الأعلى وبيتناقص ثم يتزايد.' },
      { t: 'المنحنى (٢)', why: '(٢) هو التكلفة المتوسطة المتغيرة لأنه دائمًا أقل من الكلية.' },
      { t: 'لا يمكن تحديده', why: 'شكل المنحنيات وتقاطعاتها بتحدد كل واحد بوضوح.' }
    ];
    return buildText(q, 'المنحنى (٣)', w, 'منحنى التكلفة الحدية بيقطع منحنى التكلفة المتوسطة المتغيرة ومنحنى التكلفة المتوسطة الكلية عند أدنى نقطة في كل منهما.', r, { d: 3, k: 'fig', fig: f, figAlt: 'منحنيات التكاليف الثلاثة' });
  });

  /* 6) منحنى الإيراد الكلي — أقصى إيراد */
  add('fig-tr', 'b7', 'أقصى إيراد كلي من الرسم', 3, 'الإيراد الكلي بيوصل لأقصاه لما الإيراد الحدي = صفر.', function (r) {
    var b = 1, Q = r.int(4, 10), a = 2 * b * Q, xmax = 2 * Q + 4;
    var ymax = Math.ceil((a * Q / 2) / 5) * 5;
    function tr(q) { return a * q - b * q * q; }
    var out = []; for (var q = 0; q <= xmax; q += 0.5) out.push([q, tr(q)]);
    var f = svg({ xmax: xmax, ymax: ymax, gx: 2, gy: Math.max(5, Math.round(ymax / 5)), alt: 'منحنى إيراد كلي على شكل قوس', lines: [{ pts: out, color: GRN, label: 'الإيراد الكلي' }], marks: [{ x: Q, y: tr(Q) }], ylabel: 'الإيراد الكلي' });
    var q = 'منحنى الإيراد الكلي في الرسم. عند أي كمية يصل الإيراد الكلي إلى أقصاه؟';
    return buildNum(q, Q, [
      { v: 2 * Q, why: 'ده المكان اللي بيرجع فيه الإيراد لصفر.' },
      { v: Math.round(Q / 2), why: 'ده أقل من الكمية اللي عندها القمة.' },
      { v: Q + 2, why: 'بعد القمة الإيراد بيقل مش بيزيد.' }
    ], 'قمة المنحنى عند كمية ' + ar(Q) + ' وحدة، وعندها الإيراد الحدي = صفر.', r, { d: 3, k: 'fig', fig: f, figAlt: 'منحنى الإيراد الكلي' });
  });

  /* 7) منافسة كاملة — الطلب الأفقي والكمية المعظِّمة */
  add('fig-pc', 'b8', 'الكمية المعظِّمة في المنافسة الكاملة', 3, 'في المنافسة الكاملة: السعر = التكلفة الحدية.', function (r) {
    var c = r.int(2, 6), d = 1, Q = r.int(6, 14), P = c + d * Q, xmax = 24, ymax = Math.max(20, P + 6);
    function mc(q) { return c + d * q; }
    var out = []; for (var q = 0; q <= xmax; q += 0.5) out.push([q, mc(q)]);
    var f = svg({ xmax: xmax, ymax: ymax, gx: 2, gy: Math.max(2, Math.round(ymax / 6)), alt: 'خط طلب أفقي لمنشأة في منافسة كاملة مع منحنى تكلفة حدية صاعد', lines: [
      { pts: [[0, P], [xmax, P]], color: GLD, label: 'السعر' },
      { pts: out, color: INK, label: 'التكلفة الحدية' }
    ], marks: [{ x: Q, y: P }] });
    var q = 'منشأة في منافسة كاملة: الخط الأفقي هو السعر السائد، والمنحنى الصاعد هو التكلفة الحدية. ما الكمية التي تعظّم ربحها؟';
    return buildNum(q, Q, [
      { v: P, why: 'ده السعر مش الكمية.' },
      { v: Q + 2, why: 'عند كمية أكبر تكون التكلفة الحدية أعلى من السعر.' },
      { v: Math.round(Q / 2), why: 'عند كمية أقل تكون التكلفة الحدية أقل من السعر، وفيه ربح ممكن زيادته.' }
    ], 'المنشأة بتنتج لحد ما التكلفة الحدية تساوي السعر: الكمية = ' + ar(Q) + ' وحدة.', r, { d: 3, k: 'fig', fig: f, figAlt: 'طلب أفقي وتكلفة حدية صاعدة' });
  });

  /* 8) احتكار — الإيراد الحدي تحت الطلب */
  add('fig-mono', 'b9', 'كمية توازن المحتكر من الرسم', 3, 'المحتكر ينتج عند تقاطع الإيراد الحدي مع التكلفة الحدية.', function (r) {
    var b = 1, a = r.int(24, 40), c = r.int(4, 10), Q = Math.round((a - c) / (2 * b));
    if (Q < 3) Q = 3;
    c = a - 2 * b * Q;
    var xmax = a, ymax = a;
    var P = a - b * Q;
    var f = svg({ xmax: xmax, ymax: ymax, gx: Math.max(4, Math.round(xmax / 6)), gy: Math.max(4, Math.round(ymax / 6)), alt: 'منحنى طلب نازل ومنحنى إيراد حدي أشد انحدارًا وخط تكلفة حدية أفقي', lines: [
      { pts: [[0, a], [a, 0]], color: RED, label: 'الطلب' },
      { pts: [[0, a], [a / 2, 0]], color: INK, dash: 1, label: 'الإيراد الحدي' },
      { pts: [[0, c], [xmax, c]], color: GRN, label: 'التكلفة الحدية' }
    ], marks: [{ x: Q, y: c }] });
    var q = 'محتكر: منحنى الطلب نازل، وخط الإيراد الحدي المنقّط أشد انحدارًا، وخط التكلفة الحدية الأفقي. ما الكمية التي تعظّم ربحه؟';
    return buildNum(q, Q, [
      { v: Math.round((a - c) / b), why: 'ده عند تساوي السعر مع التكلفة الحدية، وده مش شرط المحتكر.' },
      { v: Q + 2, why: 'عند كمية أكبر يكون الإيراد الحدي أقل من التكلفة الحدية.' },
      { v: c, why: 'ده مستوى التكلفة الحدية مش الكمية.' }
    ], 'المحتكر ينتج عند تقاطع الإيراد الحدي مع التكلفة الحدية: الكمية = ' + ar(Q) + ' وحدة، وبعدها يقرأ السعر من منحنى الطلب = ' + ar(P) + ' جنيه.', r, { d: 3, k: 'fig', fig: f, figAlt: 'منحنيات المحتكر' });
  });

  G.ideas = ideas;
})();

/* مولّد أسئلة الرسم البياني — تكملة: منحنى الإمكانيات، خط الميزانية، منحنى الناتج الكلي. */
(function () {
  'use strict';
  var G = window.GEN, ar = G.ar, fmt = G.fmt, buildNum = G.buildNum, ideas = G.ideas;
  function add(id, ch, name, d, hint, make) { ideas.push({ id: id, ch: ch, idea: name, d: d, hint: hint, kind: 'fig', make: make }); }
  var INK = '#2a2118', GRN = '#1f6b4f', RED = '#b0563c', GLD = '#c9a227', GRID = '#e3dccb';

  var svg = window.FIG.svg;

  /* 1) منحنى إمكانيات الإنتاج — تكلفة الفرصة البديلة بين نقطتين */
  add('fig-ppf', 'b1', 'تكلفة الفرصة البديلة من منحنى الإمكانيات', 3, 'تكلفة الفرصة للوحدة = التضحية في السلعة الثانية ÷ الزيادة في السلعة الأولى.', function (r) {
    var u = r.pick([2, 4]), s = r.int(2, 4), A1 = r.pick([4, 6, 8]);
    var A2 = A1 + u, B1 = 8 + s * u + r.pick([0, 2]), B2 = B1 - s * u;
    if (B2 < 2) { B1 = 6 + s * u; B2 = B1 - s * u; }
    var Y0 = B1 + 4, X0 = A2 + 4;
    var xmax = X0 + 4, ymax = Y0 + 4, g = Math.max(2, Math.round(Math.max(xmax, ymax) / 6));
    var f = svg({ xmax: xmax, ymax: ymax, gx: g, gy: g, alt: 'منحنى إمكانيات إنتاج مقعّر عليه نقطتان معلّمتان',
      xlabel: 'السلعة الأولى', ylabel: 'السلعة الثانية',
      lines: [{ pts: [[0, Y0], [A1, B1], [A2, B2], [X0, 0]], color: INK, label: 'منحنى الإمكانيات' }],
      marks: [{ x: A1, y: B1, label: '١' }, { x: A2, y: B2, label: '٢' }] });
    var q = 'منحنى إمكانيات الإنتاج: المحور الأفقي السلعة الأولى والرأسي السلعة الثانية. النقطة (١) عند ' + ar(A1) + ' من السلعة الأولى و' + ar(B1) + ' من السلعة الثانية، والنقطة (٢) عند ' + ar(A2) + ' من السلعة الأولى و' + ar(B2) + ' من السلعة الثانية. ما تكلفة الفرصة البديلة للوحدة الواحدة من السلعة الأولى بين النقطتين؟';
    return buildNum(q, s, [
      { v: u, why: 'ده عدد الوحدات اللي زادت من السلعة الأولى مش التضحية.' },
      { v: s * u, why: 'ده إجمالي التضحية في السلعة الثانية، والمطلوب للوحدة الواحدة.' },
      { v: s + 1, why: 'قراءة خاطئة لميل الجزء بين النقطتين.' }
    ], 'التضحية في السلعة الثانية = ' + ar(B1 - B2) + ' وحدة مقابل زيادة ' + ar(u) + ' وحدة من السلعة الأولى، فتكلفة الفرصة للوحدة = ' + ar(B1 - B2) + ' ÷ ' + ar(u) + ' = ' + ar(s) + ' وحدة من السلعة الثانية.', r, { d: 3, k: 'fig', fig: f, figAlt: 'منحنى إمكانيات الإنتاج' });
  });

  /* 2) خط الميزانية ونقطة التماس مع منحنى السواء */
  add('fig-budget', 'b4', 'الحل الأمثل للمستهلك من الرسم', 3, 'نقطة التماس بين خط الميزانية ومنحنى السواء بتحدد الكميات.', function (r) {
    var px = r.pick([2, 4]), py = r.pick([2, 3, 6]), Qx = r.pick([6, 9, 12]);
    if (px === py) py = 3;
    var Qy = Math.round(Qx * px / py);
    if (Qy < 3 || Qy > 18) { Qx = 9; Qy = Math.round(9 * px / py); }
    var I = px * Qx + py * Qy, Xint = Math.round(I / px), Yint = Math.round(I / py);
    var C = Qx * Qy, xmax = Xint + 2, ymax = Yint + 2;
    var pts = [];
    for (var x = Math.max(1, C / Yint - 1); x <= Xint; x += Math.max(0.5, Xint / 24)) {
      var y = C / x;
      if (y <= ymax) pts.push([Math.round(x * 100) / 100, Math.round(y * 100) / 100]);
    }
    var g = Math.max(2, Math.round(Math.max(xmax, ymax) / 6));
    var f = svg({ xmax: xmax, ymax: ymax, gx: g, gy: g, alt: 'خط ميزانية نازل ومنحنى سواء مقعّر يتقابلان في نقطة تماس',
      xlabel: 'السلعة الأولى', ylabel: 'السلعة الثانية',
      lines: [
        { pts: [[0, Yint], [Xint, 0]], color: RED, label: 'خط الميزانية' },
        { pts: pts, color: GRN, label: 'منحنى السواء' }
      ], marks: [{ x: Qx, y: Qy, label: '١' }] });
    var q = 'الرسم: خط الميزانية ومنحنى السواء، والنقطة (١) هي نقطة التماس. سعر السلعة الأولى = ' + ar(px) + ' جنيه وسعر السلعة الثانية = ' + ar(py) + ' جنيه والدخل = ' + ar(I) + ' جنيه. ما الكمية التي يشتريها المستهلك من السلعة الأولى عند التوازن؟';
    return buildNum(q, Qx, [
      { v: Xint, why: 'ده أكبر عدد ممكن من السلعة الأولى لو صرف الدخل كله عليها، مش اختيار التوازن.' },
      { v: Qy, why: 'ده الكمية من السلعة الثانية عند نفس النقطة.' },
      { v: Yint, why: 'ده تقاطع خط الميزانية مع المحور الرأسي.' }
    ], 'عند التماس: الكمية المطلوبة من السلعة الأولى = ' + ar(Qx) + ' وحدة ومن السلعة الثانية = ' + ar(Qy) + ' وحدة، والمصروف = ' + ar(px) + '×' + ar(Qx) + ' + ' + ar(py) + '×' + ar(Qy) + ' = ' + ar(I) + ' جنيه = الدخل كله.', r, { d: 3, k: 'fig', fig: f, figAlt: 'خط الميزانية ومنحنى السواء' });
  });

  /* 3) منحنى الناتج الكلي — الناتج الحدي */
  add('fig-tp', 'b5', 'الناتج الحدي من منحنى الناتج الكلي', 2, 'الناتج الحدي = الفرق بين الناتج الكلي بعد وقبل إضافة العامل.', function (r) {
    var i1 = r.pick([8, 10]), i2 = r.pick([10, 12]), i3 = r.pick([4, 6]), i4 = r.pick([2, 4]);
    var tp = [0, i1, i1 + i2, i1 + i2 + i3, i1 + i2 + i3 + i4];
    var maxT = tp[4], ymax = Math.ceil((maxT + 6) / 4) * 4, xmax = 8, gy = Math.max(2, Math.round(ymax / 6));
    var pts = tp.map(function (v, i) { return [i, v]; });
    var f = svg({ xmax: xmax, ymax: ymax, gx: 1, gy: gy, alt: 'منحنى ناتج كلي صاعد بمعدل متزايد ثم متناقص مع نقطتين معلّمتين',
      xlabel: 'عدد العمال', ylabel: 'الناتج الكلي',
      lines: [{ pts: pts, color: INK, label: 'الناتج الكلي' }],
      marks: [{ x: 3, y: tp[3], label: ar(tp[3]) }, { x: 4, y: tp[4], label: ar(tp[4]) }] });
    var q = 'من الرسم: المحور الأفقي عدد العمال والرأسي الناتج الكلي. النقطتان المعلّمتان عند العامل الثالث والرابع. ما الناتج الحدي للعامل الرابع؟';
    return buildNum(q, tp[4] - tp[3], [
      { v: i3, why: 'ده الناتج الحدي للعامل الثالث مش الرابع.' },
      { v: tp[4], why: 'ده الناتج الكلي عند العامل الرابع مش الحدية.' },
      { v: i2, why: 'ده أكبر ناتج حدي ظهر عند العامل التاني.' }
    ], 'الناتج الحدي للعامل الرابع = الناتج الكلي بعد إضافته (' + ar(tp[4]) + ') − الناتج الكلي قبله (' + ar(tp[3]) + ') = ' + ar(tp[4] - tp[3]) + ' وحدة.', r, { d: 2, k: 'fig', fig: f, figAlt: 'منحنى الناتج الكلي' });
  });

  G.ideas = ideas;
})();

/* المنطق: بنك الأسئلة الجديد + مولّد الأسئلة، حفظ التقدم، الإحصاءات، الأخطاء، تاريخ الامتحانات. */
window.CORE = (function () {
  'use strict';
  var KEY = 'micro-selftest-v1';
  var CHAPTERS = window.CHAPTERS || [];
  var QB = (window.QB || []).slice();
  var G = window.GEN;
  var IDEAS = (G && G.ideas) ? G.ideas : [];
  QB.forEach(function (q, i) { q.id = 't' + i; q.src = 'new'; q.kind = 'theory'; });

  function blank() {
    return {
      v: 1, served: {}, seq: 0, sigv: 0,
      stats: { ch: {}, idea: {} },
      mistakes: {}, history: [], run: null,
      cfg: { mode: 'chapter', ch: 'b1', chapters: null, count: 10, types: { theory: 1, calc: 1, fig: 1 }, diff: 0 }
    };
  }
  var S = (function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var o = JSON.parse(raw), b = blank();
      for (var k in b) if (!(k in o)) o[k] = b[k];
      return o;
    } catch (e) { return blank(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

  function chOf(id) { for (var i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].id === id) return CHAPTERS[i]; return null; }
  function chLabel(id) { var c = chOf(id); return c ? c.label : id; }
  function chN(id) { var c = chOf(id); return c ? c.num : 99; }
  function chBook(id) { var c = chOf(id); return c ? c.book : ''; }
  function chFull(id) { var c = chOf(id); return c ? (c.book + ' — فصل ' + c.num + ': ' + c.label) : id; }
  function chTag(id) { var c = chOf(id); return c ? ('فصل ' + c.num + ' — ' + c.short) : id; }
  function ideasFor(ch, kind, diff) { return IDEAS.filter(function (x) { return x.ch === ch && (!kind || (x.kind || 'calc') === kind) && (!diff || (x.d || 2) === diff); }); }
  function chaptersOf(mode, cfg) {
    if (mode === 'all') return CHAPTERS.map(function (c) { return c.id; });
    if (mode === 'custom') return (cfg.chapters && cfg.chapters.length) ? cfg.chapters.slice() : CHAPTERS.map(function (c) { return c.id; });
    return [cfg.ch];
  }
  function passDiff(q, diff) { return !diff || q.d === diff; }
  function applyPerm(q, idx) {
    var o = (q.o || ['صح', 'خطأ']).slice(), w = q.w ? q.w.slice() : null;
    if (!idx || idx.length !== o.length) return q;
    var no = [], nw = w ? [] : null, na = -1;
    idx.forEach(function (orig, i) {
      no.push(o[orig]);
      if (nw) nw.push(w[orig] || '');
      if (orig === q.a) na = i;
    });
    var c = {};
    for (var k in q) c[k] = q[k];
    c.o = no;
    if (nw) c.w = nw;
    c.a = na;
    c.pm = idx.slice();
    return c;
  }
  function shuffleOpts(q) {
    var o = q.o || ['صح', 'خطأ'];
    var idx = o.map(function (_, i) { return i; });
    return applyPerm(q, shuffled(idx));
  }

  function shuffled(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function seed() { S.seq = (S.seq + 1) % 100000; return (Date.now() % 100000) * 131 + S.seq * 7 + Math.floor(Math.random() * 97); }

  function makeGenSeeded(idea, sd) {
    var q = idea.make(G.R(sd));
    q.id = 'g-' + idea.id + '-' + sd;
    q.ch = idea.ch; q.idea = idea.idea; q.src = 'gen';
    q.kind = (idea.kind || 'calc');
    q.k = q.kind === 'fig' ? 'fig' : 'calc';
    q.d = q.d || idea.d || 2;
    q.hint = q.hint || idea.hint || '';
    q.sd = sd;
    return q;
  }
  function makeGen(idea) { return makeGenSeeded(idea, seed()); }

  function theoryPool(chs, types, diff) {
    if (!types.theory) return [];
    return QB.filter(function (q) {
      return chs.indexOf(q.ch) >= 0 && passDiff(q, diff) && !S.served[q.id];
    });
  }

  function sigOf(q) {
    var o = (q.o || ['صح', 'خطأ']).map(String).sort().join('~');
    var fig = String(q.fig || '').replace(/pc[0-9]+/g, 'pc');
    return String(q.q).replace(/\s+/g, ' ').trim() + '|' + o + '|' + fig;
  }
  function sigHash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function sigKey(q) { return sigHash(sigOf(q)); }

  /* بصمات كل الأسئلة المولّدة في تاريخه كله. بتتحسب مرة واحدة وتتحفظ مع الحالة،
     فالتكلفة مش بتتكرر مع كل امتحان. */
  var SIGV = 2;
  var IDEA_BY = {};
  IDEAS.forEach(function (x) { IDEA_BY[x.ch + '|' + x.idea] = x; });

  function recSigKeys(rec) {
    var out = [];
    if (rec.list && rec.list.length) {
      rec.list.forEach(function (q) { out.push(q && q.src === 'gen' ? sigKey(q) : ''); });
      return out;
    }
    (rec.items || []).forEach(function (it) {
      if (!it || it.src !== 'gen') { out.push(''); return; }
      var idea = IDEA_BY[it.ch + '|' + it.idea];
      out.push(idea ? sigKey(makeGenSeeded(idea, it.sd || 1)) : '');
    });
    return out;
  }
  function sigsDone() { return S.sigv === SIGV; }
  function migrateSigs(budget) {
    if (sigsDone()) return true;
    var t0 = Date.now(), done = true, i = 0;
    for (; i < S.history.length; i++) {
      var rec = S.history[i];
      if (rec && rec.sigv !== SIGV) { rec.sigs = recSigKeys(rec); rec.sigv = SIGV; }
      if (budget && Date.now() - t0 >= budget && i + 1 < S.history.length) { done = false; break; }
    }
    if (done) S.sigv = SIGV;
    save();
    return done;
  }
  function allSigs() {
    if (!sigsDone()) migrateSigs(0);
    var out = {};
    S.history.forEach(function (rec) {
      var sg = rec && rec.sigs;
      if (!sg) return;
      for (var i = 0; i < sg.length; i++) if (sg[i]) out[sg[i]] = 1;
    });
    return out;
  }

  function buildExam(cfg) {
    var chs = chaptersOf(cfg.mode, cfg);
    var N = cfg.count || 10;
    var types = cfg.types || { theory: 1, calc: 1, fig: 1 };
    var diff = cfg.diff || 0;
    var figIdeas = [], calcIdeas = [];
    chs.forEach(function (ch) {
      if (types.fig) figIdeas = figIdeas.concat(ideasFor(ch, 'fig', diff));
      if (types.calc) calcIdeas = calcIdeas.concat(ideasFor(ch, 'calc', diff));
    });
    figIdeas = shuffled(figIdeas); calcIdeas = shuffled(calcIdeas);
    var pool = shuffled(theoryPool(chs, types, diff));
    var list = [], used = {}, usedSig = allSigs();

    function takeGen(idea, tries) {
      for (var t = 0; t < (tries || 6); t++) {
        var q = makeGen(idea);
        if (used[q.id]) continue;
        var s = sigKey(q);
        if (usedSig[s]) continue;
        usedSig[s] = 1;
        used[q.id] = 1;
        return q;
      }
      return null;
    }
    function fillFrom(ideasArr, want) {
      var got = 0, guard = 0, limit = want * 12 + 24;
      while (got < want && guard++ < limit) {
        var progressed = false;
        for (var i = 0; i < ideasArr.length && got < want; i++) {
          var q = takeGen(ideasArr[i], 6);
          if (q) { list.push(q); got++; progressed = true; }
        }
        if (!progressed) break;
      }
      return got;
    }

    var wantFig = figIdeas.length ? Math.max(1, Math.round(N * 0.2)) : 0;
    var wantCalc = calcIdeas.length ? Math.max(1, Math.round(N * 0.35)) : 0;
    if (!types.theory) { wantFig = figIdeas.length ? Math.round(N * 0.35) : 0; wantCalc = N - wantFig; }
    var wantTheory = Math.max(0, N - wantFig - wantCalc);

    var takeT = Math.min(wantTheory, pool.length);
    for (var i = 0; i < takeT; i++) { list.push(pool[i]); used[pool[i].id] = 1; }
    fillFrom(figIdeas, Math.min(wantFig, Math.max(0, N - list.length)));
    fillFrom(calcIdeas, Math.min(wantCalc, Math.max(0, N - list.length)));
    var ti = takeT;
    while (list.length < N && ti < pool.length) { var qt = pool[ti++]; if (!used[qt.id]) { list.push(qt); used[qt.id] = 1; } }
    var allIdeas = shuffled(figIdeas.concat(calcIdeas));
    if (list.length < N && allIdeas.length) fillFrom(allIdeas, N - list.length);
    shuffled(list);
    var note = '';
    if (wantTheory > 0 && pool.length === 0) note = 'الأسئلة النظرية الجديدة خلصت في النطاق ده، فبقية الامتحانات مسائل ورسم بياني بأرقام جديدة. من الإعدادات تقدر تبدأ دورة جديدة من بنك النظري.';
    else if (list.length < N) note = 'مفيش أسئلة جديدة كفاية في النطاق ده من غير تكرار؛ المتاح ' + list.length + ' من ' + N + '.';
    return { list: list.slice(0, N).map(shuffleOpts), note: note };
  }

  function startExam(cfg) {
    var ex = buildExam(cfg);
    if (!ex.list.length) return null;
    ex.list.forEach(function (q) { if (q.src === 'new') S.served[q.id] = 1; });
    S.run = {
      id: 'r' + Date.now(), at: Date.now(), mode: cfg.mode,
      chapters: chaptersOf(cfg.mode, cfg), cfg: JSON.parse(JSON.stringify(cfg)),
      list: ex.list, res: ex.list.map(function () { return null; }), i: 0, note: ex.note
    };
    save();
    return S.run;
  }

  function bumpStats(q, ok) {
    var c = S.stats.ch[q.ch] || (S.stats.ch[q.ch] = { n: 0, r: 0 });
    c.n++; if (ok) c.r++;
    var key = q.ch + '|' + q.idea;
    var it = S.stats.idea[key] || (S.stats.idea[key] = { n: 0, r: 0, ch: q.ch, label: q.idea });
    it.n++; if (ok) it.r++;
  }

  function answer(i, chosen) {
    var R = S.run;
    if (!R || !R.list[i] || R.res[i]) return R && R.res[i];
    var q = R.list[i];
    var ok = chosen === q.a;
    R.res[i] = { p: chosen, k: ok };
    if (q.src === 'new') S.served[q.id] = 1;
    bumpStats(q, ok);
    if (!ok) {
      var prev = S.mistakes[q.id];
      S.mistakes[q.id] = {
        qid: q.id, ch: q.ch, idea: q.idea, k: q.k, q: q.q, o: q.o, a: q.a, why: q.why, w: q.w,
        fig: q.fig || '', figAlt: q.figAlt || '', chosen: chosen, at: Date.now(), times: prev ? prev.times + 1 : 1
      };
    } else if (R.practice) {
      for (var mk in S.mistakes) {
        if (S.mistakes[mk].ch === q.ch && S.mistakes[mk].idea === q.idea) delete S.mistakes[mk];
      }
    }
    save();
    return R.res[i];
  }

  function finishExam() {
    var R = S.run;
    if (!R) return null;
    var right = 0, answered = 0;
    R.res.forEach(function (x) { if (x) { answered++; if (x.k) right++; } });
    var rec = {
      id: R.id, at: R.at, mode: R.mode, chapters: R.chapters,
      count: R.list.length, answered: answered, right: right,
      items: R.list.map(function (q) { return { id: q.id, src: q.src, ch: q.ch, idea: q.idea, sd: q.sd || 0, pm: q.pm || null }; }),
      sigs: R.list.map(function (q) { return q.src === 'gen' ? sigKey(q) : ''; }),
      sigv: SIGV,
      res: R.res.map(function (r) { return r ? { p: r.p, k: r.k } : null; })
    };
    S.history.unshift(rec);
    S.run = null; save();
    return rec;
  }
  function clearRun() { S.run = null; save(); }

  function hydrate(rec) {
    if (!rec) return { list: [], res: [] };
    if (rec.list) return { list: rec.list, res: rec.res || [] };
    var list = [], res = [];
    (rec.items || []).forEach(function (it, i) {
      var q = null;
      if (it.src === 'new') {
        for (var k = 0; k < QB.length; k++) if (QB[k].id === it.id) { q = QB[k]; break; }
      } else {
        var idea = null;
        IDEAS.forEach(function (x) { if (!idea && x.ch === it.ch && x.idea === it.idea) idea = x; });
        if (idea) q = makeGenSeeded(idea, it.sd || 1);
      }
      if (q) {
        if (it.pm) q = applyPerm(q, it.pm);
        list.push(q);
        res.push((rec.res && rec.res[i]) || null);
      }
    });
    return { list: list, res: res };
  }

  function practiceIdea(ch, ideaName) {
    var idea = null;
    IDEAS.forEach(function (x) { if (!idea && x.ch === ch && x.idea === ideaName) idea = x; });
    if (!idea) {
      var fresh = QB.filter(function (q) { return q.ch === ch && q.idea === ideaName && !S.served[q.id]; });
      if (!fresh.length) fresh = QB.filter(function (q) { return q.ch === ch && q.idea === ideaName; });
      if (!fresh.length) return null;
      var tlist = shuffled(fresh).slice(0, 4);
      return { id: 'p' + Date.now(), at: Date.now(), mode: 'practice', chapters: [ch], count: tlist.length, list: tlist.map(shuffleOpts), res: tlist.map(function () { return null; }), i: 0, note: 'أسئلة على نفس الفكرة من بنك النظري.', practice: { ch: ch, idea: ideaName } };
    }
    var list = [], usedP = allSigs();
    for (var i = 0; i < 4; i++) {
      var pq = null;
      for (var t = 0; t < 10; t++) {
        var cand = makeGen(idea);
        var cs = sigKey(cand);
        if (usedP[cs]) continue;
        usedP[cs] = 1; pq = cand; break;
      }
      list.push(pq || makeGen(idea));
    }
    return { id: 'p' + Date.now(), at: Date.now(), mode: 'practice', chapters: [ch], count: 4, list: list.map(shuffleOpts), res: [null, null, null, null], i: 0, note: '٤ أسئلة على نفس الفكرة بأرقام مختلفة.', practice: { ch: ch, idea: ideaName } };
  }

  function chapterStats() {
    var out = [];
    CHAPTERS.forEach(function (c) {
      var s = S.stats.ch[c.id];
      out.push({ id: c.id, num: c.num, book: c.book, short: c.short, label: c.label, part: c.part, n: s ? s.n : 0, r: s ? s.r : 0, p: (s && s.n) ? Math.round(100 * s.r / s.n) : null });
    });
    return out;
  }
  function ideaStats() {
    var out = [];
    for (var k in S.stats.idea) {
      var v = S.stats.idea[k];
      out.push({ key: k, ch: v.ch, label: v.label, n: v.n, r: v.r, p: v.n ? Math.round(100 * v.r / v.n) : null });
    }
    out.sort(function (a, b) { return (a.p === null ? 999 : a.p) - (b.p === null ? 999 : b.p); });
    return out;
  }
  function totals() {
    var n = 0, r = 0;
    for (var k in S.stats.ch) { n += S.stats.ch[k].n; r += S.stats.ch[k].r; }
    return { n: n, r: r, p: n ? Math.round(100 * r / n) : 0, exams: S.history.length, mistakes: Object.keys(S.mistakes).length };
  }
  function resetTheoryCycle() { S.served = {}; save(); }
  function practiceCount(ch, ideaName) {
    var gen = null;
    IDEAS.forEach(function (x) { if (!gen && x.ch === ch && x.idea === ideaName) gen = x; });
    if (gen) return 4;
    var fresh = QB.filter(function (q) { return q.ch === ch && q.idea === ideaName && !S.served[q.id]; });
    if (!fresh.length) fresh = QB.filter(function (q) { return q.ch === ch && q.idea === ideaName; });
    return Math.min(4, fresh.length);
  }

  /* بناء بصمات التاريخ القديم في الخلفية بعد ما الصفحة تظهر، من غير ما يبان أي بطء. */
  (function warmSigs() {
    if (sigsDone()) return;
    setTimeout(function tick() {
      if (migrateSigs(12)) return;
      setTimeout(tick, 80);
    }, 250);
  })();

  return {
    S: S, save: save, CHAPTERS: CHAPTERS, IDEAS: IDEAS, QB: QB,
    chLabel: chLabel, chN: chN, chBook: chBook, chFull: chFull, chTag: chTag, ideasFor: ideasFor, chaptersOf: chaptersOf,
    buildExam: buildExam, startExam: startExam, answer: answer, finishExam: finishExam,
    clearRun: clearRun, hydrate: hydrate, practiceIdea: practiceIdea, chapterStats: chapterStats,
    ideaStats: ideaStats, totals: totals, resetTheoryCycle: resetTheoryCycle, makeGen: makeGen, makeGenSeeded: makeGenSeeded, shuffleOpts: shuffleOpts, practiceCount: practiceCount
  };
})();

/* الواجهة: الشاشات والأحداث. */
(function () {
  'use strict';
  var C = window.CORE, S = C.S;
  var app = document.getElementById('app');
  var btnBack = document.getElementById('btnBack'), btnReport = document.getElementById('btnReport');
  var view = 'home', arg = null, hintOpen = false;

  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else if (k === 'onclick') e.addEventListener('click', attrs[k]);
      else if (attrs[k] === true) e.setAttribute(k, '');
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c == null || c === false) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function clear() { app.innerHTML = ''; }
  function add(x) { if (x) app.appendChild(x); }
  function go(v, a) { view = v; arg = a || null; hintOpen = false; render(); try { window.scrollTo(0, 0); } catch (e) { } }
  function pctStr(p) { return (p == null) ? '—' : p + '٪'; }
  function statusOf(p, n) {
    if (n === 0 || p == null) return { t: 'لسه ما اختبرتش', c: 'n', bar: 'n' };
    if (p >= 85) return { t: 'ممتاز', c: 'g', bar: 'g' };
    if (p >= 70) return { t: 'جيد', c: 'g', bar: 'g' };
    if (p >= 50) return { t: 'متوسط', c: 'y', bar: 'y' };
    return { t: 'محتاج مراجعة', c: 'r', bar: 'r' };
  }
  function typeLabel(q) { return q.kind === 'fig' ? 'رسم بياني' : (q.kind === 'calc' ? 'مسألة' : 'نظري'); }
  function typeClass(q) { return q.kind === 'fig' ? 't-fig' : (q.kind === 'calc' ? 't-calc' : 't-theory'); }
  function dLabel(d) { return d === 1 ? 'سهل' : (d === 3 ? 'صعب' : 'متوسط'); }
  function dClass(d) { return 'd' + (d || 2); }
  function dateStr(ts) {
    var d = new Date(ts);
    function p2(x) { return (x < 10 ? '0' : '') + x; }
    return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + ' — ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
  }
  function scopeLabel(run) {
    if (run.mode === 'all') return 'امتحان شامل على المنهج كله';
    if (run.mode === 'practice') return 'تدريب على فكرة: ' + (run.practice ? run.practice.idea : '');
    if (run.chapters.length === 1) return 'امتحان فصل: ' + C.chFull(run.chapters[0]);
    return 'امتحان على ' + run.chapters.length + ' فصول';
  }

  /* ---------- home ---------- */
  function chapterSelect() {
    var sel = h('select', { id: 'chSel', style: 'width:100%;font:inherit;font-size:14px;padding:9px;border:2px solid var(--edge);border-radius:12px;background:var(--paper);color:var(--ink)' });
    var parts = { micro: 'الاقتصاد الجزئي', time: 'اقتصاديات إدارة الوقت' };
    var groups = {};
    C.CHAPTERS.forEach(function (c) {
      if (!groups[c.part]) {
        groups[c.part] = h('optgroup', { label: parts[c.part] || c.part });
        sel.appendChild(groups[c.part]);
      }
      var o = h('option', { value: c.id, text: 'فصل ' + c.num + ': ' + c.label });
      if (S.cfg.ch === c.id) o.selected = true;
      groups[c.part].appendChild(o);
    });
    sel.addEventListener('change', function () { S.cfg.ch = sel.value; C.save(); });
    return sel;
  }
  function home() {
    var t = C.totals();
    add(h('section', { class: 'hero' }, [
      h('h2', { text: 'جاهز تختبر نفسك؟' }),
      h('p', { text: 'أسئلة جديدة من الكتاب: نظري ورسم بياني ومسائل، وكل فكرة بأربع أسئلة بأرقام مختلفة. كل إجابة بتتشرح: الصح ليه صح، والغلط ليه غلط.' }),
      h('div', { class: 'statrow' }, [
        h('div', { class: 'stat' }, [h('b', { text: String(t.n) }), h('span', { text: 'سؤال محلول' })]),
        h('div', { class: 'stat' }, [h('b', { text: t.n ? t.p + '٪' : '—' }), h('span', { text: 'نسبة الإجابات الصح' })]),
        h('div', { class: 'stat' }, [h('b', { text: String(t.exams) }), h('span', { text: 'امتحان خلصته' })])
      ])
    ]));

    if (S.run) {
      var R = S.run, done = R.res.filter(Boolean).length;
      add(h('section', { class: 'card resumecard' }, [
        h('h3', { text: 'فيه امتحان مفتوح' }),
        h('p', { class: 'muted', text: scopeLabel(R) + ' — جاوبت ' + done + ' من ' + R.list.length }),
        h('div', { class: 'btnrow' }, [
          h('button', { class: 'btn small', text: 'كمّل من حيث وقفت', onclick: function () { go('exam'); } }),
          h('button', { class: 'btn light small', text: 'ابدأ من جديد', onclick: function () { C.clearRun(); go('home'); } })
        ])
      ]));
    }

    add(h('section', { class: 'card' }, [
      h('h2', { text: 'ابدأ امتحان' }),
      h('div', { class: 'field' }, [
        h('label', { text: 'عدد الأسئلة' }),
        h('div', { class: 'chips' }, [10, 15, 20, 30, 50].map(function (n) {
          return h('button', { class: 'chip', type: 'button', 'aria-pressed': S.cfg.count === n ? 'true' : 'false', text: String(n), onclick: function () { S.cfg.count = n; C.save(); go('home'); } });
        }))
      ]),
      h('div', { class: 'field' }, [
        h('label', { text: 'نوع الأسئلة' }),
        h('div', { class: 'chips' }, [['theory', 'نظري'], ['calc', 'مسائل'], ['fig', 'رسم بياني']].map(function (p) {
          return h('button', {
            class: 'chip', type: 'button', 'aria-pressed': S.cfg.types[p[0]] ? 'true' : 'false', text: p[1],
            onclick: function () {
              var on = 0; for (var k in S.cfg.types) if (S.cfg.types[k]) on++;
              if (S.cfg.types[p[0]] && on === 1) return;
              S.cfg.types[p[0]] = S.cfg.types[p[0]] ? 0 : 1; C.save(); go('home');
            }
          });
        }))
      ]),
      h('div', { class: 'field' }, [
        h('label', { text: 'الصعوبة' }),
        h('div', { class: 'chips' }, [[0, 'الكل'], [1, 'سهل'], [2, 'متوسط'], [3, 'صعب']].map(function (p) {
          return h('button', { class: 'chip', type: 'button', 'aria-pressed': (S.cfg.diff || 0) === p[0] ? 'true' : 'false', text: p[1], onclick: function () { S.cfg.diff = p[0]; C.save(); go('home'); } });
        }))
      ]),
      h('div', { class: 'field' }, [h('label', { text: 'الفصل' }), chapterSelect()]),
      h('button', { class: 'btn', text: 'امتحان على الفصل ده', onclick: function () { start('chapter'); } }),
      h('button', { class: 'btn gold', text: 'امتحان شامل على كل الفصول', onclick: function () { start('all'); } }),
      h('p', { class: 'muted small', text: 'الامتحانات الشاملة بتخلط الفصول كلها، والأسئلة الجديدة مش بتتكرر: كل سؤال بيتقدم مرة واحدة في أي امتحان.' })
    ]));

    add(h('section', { class: 'card' }, [
      h('h2', { text: 'متابعة' }),
      h('button', { class: 'btn light', text: 'تقريري الشامل: النقط اللي لازم تتذاكر', onclick: function () { go('report'); } }),
      h('button', { class: 'btn light', text: 'أخطائي (' + Object.keys(S.mistakes).length + ')', onclick: function () { go('mistakes'); } }),
      h('button', { class: 'btn light', text: 'الامتحانات اللي خلصتها (' + S.history.length + ')', onclick: function () { go('history'); } })
    ]));
  }

  function start(mode) {
    var cfg = {};
    for (var k in S.cfg) cfg[k] = S.cfg[k];
    cfg.mode = mode || 'chapter';
    var run = C.startExam(cfg);
    if (!run && cfg.diff) {
      var c2 = JSON.parse(JSON.stringify(cfg));
      c2.diff = 0;
      run = C.startExam(c2);
      if (run) toast('مفيش أسئلة كفاية بالمستوى ده، جبنالك من كل المستويات.');
    }
    if (!run) { toast('مفيش أسئلة متاحة بالإعدادات دي. غيّر النوع أو الصعوبة.'); return; }
    go('exam');
  }

  /* ---------- exam ---------- */
  function exam() {
    var R = S.run;
    if (!R) { go('home'); return; }
    var i = R.i || 0, q = R.list[i], res = R.res[i];
    var done = R.res.filter(Boolean).length;
    add(h('div', { class: 'exambar' }, [
      h('div', { class: 'progress' }, [h('i', { style: 'width:' + Math.round(100 * done / R.list.length) + '%' })]),
      h('span', { text: (i + 1) + ' / ' + R.list.length })
    ]));
    add(h('p', { class: 'muted small', text: scopeLabel(R) }));
    if (R.note && done === 0) add(h('div', { class: 'hintbox', text: R.note }));

    add(h('section', { class: 'card' }, [
      h('div', { class: 'qmeta' }, [
        h('span', { class: 'tag ' + typeClass(q), text: typeLabel(q) }),
        h('span', { class: 'tag ' + dClass(q.d), text: dLabel(q.d) }),
        h('span', { class: 'tag', text: C.chTag(q.ch) })
      ]),
      h('p', { class: 'qtext', text: q.q }),
      q.fig ? h('div', { class: 'figbox', html: q.fig }) : null,
      q.fig && q.figAlt ? h('p', { class: 'muted small', text: q.figAlt }) : null,
      optionsBlock(q, res),
      feedbackBlock(q, res),
      hintBlock(q, res),
      h('div', { class: 'btnrow', style: 'margin-top:6px' }, [
        h('button', { class: 'btn light small', text: '→ السابق', disabled: i === 0, onclick: function () { R.i = Math.max(0, i - 1); C.save(); go('exam'); } }),
        h('button', { class: 'btn small', text: 'التالي ←', disabled: i >= R.list.length - 1, onclick: function () { R.i = Math.min(R.list.length - 1, i + 1); C.save(); go('exam'); } })
      ])
    ]));

    // question grid
    var grid = h('div', { class: 'grid-q' });
    R.list.forEach(function (qq, ix) {
      var r = R.res[ix];
      grid.appendChild(h('button', {
        class: (r ? (r.k ? 'ok' : 'no') : '') + (ix === i ? ' cur' : ''), type: 'button', text: String(ix + 1),
        onclick: function () { R.i = ix; C.save(); go('exam'); }
      }));
    });
    add(h('section', { class: 'card' }, [
      h('h3', { text: 'تنقّل بين الأسئلة' }), grid,
      h('button', { class: 'btn gold', text: done === R.list.length ? 'خلّص الامتحان وشوف النتيجة' : 'خلّص الامتحان (' + done + ' من ' + R.list.length + ' متجاوب)', onclick: finish })
    ]));
  }

  function optionsBlock(q, res) {
    var box = h('div', { class: 'opts' });
    var letters = ['أ', 'ب', 'ج', 'د'];
    (q.o || ['صح', 'خطأ']).forEach(function (opt, ix) {
      var cls = 'opt';
      if (res) {
        if (ix === q.a) cls += ' ok';
        else if (ix === res.p) cls += ' no';
      }
      var b = h('button', { class: cls, type: 'button', disabled: !!res }, [
        h('i', { text: letters[ix] || '' }),
        h('span', { text: opt })
      ]);
      if (!res) b.addEventListener('click', function () { C.answer(S.run.i, ix); go('exam'); });
      box.appendChild(b);
    });
    return box;
  }

  function feedbackBlock(q, res) {
    if (!res) return null;
    var ok = res.k;
    var kids = [h('h4', { text: ok ? '✔ إجابة صح' : '✘ إجابة غلط' })];
    if (!ok) {
      var chosen = (q.o || ['صح', 'خطأ'])[res.p];
      var right = (q.o || ['صح', 'خطأ'])[q.a];
      kids.push(h('p', {}, [h('b', { text: 'اللي اخترته: ' }), document.createTextNode(chosen)]));
      kids.push(h('p', {}, [h('b', { text: 'الصح: ' }), document.createTextNode(right)]));
    }
    kids.push(h('p', { text: q.why || '' }));
    if (!ok && q.w && q.w[res.p]) kids.push(h('div', { class: 'whyline' }, [h('b', { text: 'ليه اختيارك غلط: ' }), document.createTextNode(q.w[res.p])]));
    if (!ok && q.w) {
      var other = [];
      (q.o || []).forEach(function (o, ix) { if (ix !== q.a && ix !== res.p && q.w[ix]) other.push(o + ' — ' + q.w[ix]); });
      if (other.length) kids.push(h('div', { class: 'whyline' }, [h('b', { text: 'وليه الباقي غلط: ' }), document.createTextNode(other.join(' • '))]));
    }
    return h('div', { class: 'fb ' + (ok ? 'ok' : 'no') }, kids);
  }

  function hintBlock(q, res) {
    if (res) return null;
    if (!hintOpen) return h('button', { class: 'btn light small', text: '💡 تلميح', onclick: function () { hintOpen = true; go('exam'); } });
    var t = q.hint || (q.kind === 'fig' ? 'اقرأ القيم من الرسم: المحور الأفقي للكمية والرأسي للسعر.' : 'راجع قانون الفكرة دي في الكتاب قبل ما تجاوب.');
    return h('div', { class: 'hintbox', text: 'تلميح: ' + t });
  }

  function finish() {
    var R = S.run;
    if (!R) { go('home'); return; }
    var practice = !!R.practice;
    var right = R.res.filter(function (x) { return x && x.k; }).length;
    var answered = R.res.filter(Boolean).length;
    var rec = practice ? null : C.finishExam();
    if (practice) C.clearRun();
    go('result', { right: right, answered: answered, total: R.list.length, practice: practice, chapters: R.chapters, list: R.list, res: R.res, rec: rec });
  }

  /* ---------- result ---------- */
  function result() {
    var d = arg || {};
    var p = d.total ? Math.round(100 * d.right / d.total) : 0;
    add(h('section', { class: 'card' }, [
      h('h2', { text: d.practice ? 'نتيجة التدريب' : 'نتيجة الامتحان' }),
      h('div', { class: 'statrow' }, [
        h('div', { class: 'stat' }, [h('b', { text: d.right + ' / ' + d.total }), h('span', { text: 'إجابات صح' })]),
        h('div', { class: 'stat' }, [h('b', { text: p + '٪' }), h('span', { text: 'النسبة' })]),
        h('div', { class: 'stat' }, [h('b', { text: String(d.total - d.answered) }), h('span', { text: 'سؤال فاضي' })])
      ]),
      h('p', { class: 'muted', text: p >= 85 ? 'مستوى ممتاز. كمّل على الفصول اللي فيها أخطاء.' : p >= 60 ? 'كويس، بس فيه نقط محتاجة مراجعة. شوف تقريرك.' : 'الامتحان ده بيقول إن فيه فصول محتاجة مراجعة من الكتاب. تقريرك هيوريك هي إيه بالظبط.' })
    ]));
    // per chapter in this exam
    var per = {};
    d.list.forEach(function (q, ix) {
      var r = d.res[ix];
      var o = per[q.ch] || (per[q.ch] = { n: 0, r: 0 });
      o.n++; if (r && r.k) o.r++;
    });
    var rows = Object.keys(per).map(function (ch) {
      var o = per[ch], pc = Math.round(100 * o.r / o.n), st = statusOf(pc, o.n);
      return h('div', { class: 'rowline' }, [
        h('div', { class: 'nm', text: C.chFull(ch) }),
        h('span', { class: 'small', text: o.r + '/' + o.n }),
        h('span', { class: 'pill ' + st.c, text: pc + '٪' })
      ]);
    });
    add(h('section', { class: 'card' }, [h('h2', { text: 'المستوى في كل فصل' })].concat(rows)));
    add(h('section', { class: 'card' }, [
      h('button', { class: 'btn', text: 'تقريري الشامل', onclick: function () { go('report'); } }),
      h('button', { class: 'btn light', text: 'راجع إجاباتي سؤال سؤال', onclick: function () { go('review', { list: d.list, res: d.res, title: 'مراجعة إجابات الامتحان' }); } }),
      h('button', { class: 'btn light', text: 'امتحان جديد', onclick: function () { go('home'); } })
    ]));
  }

  /* ---------- review ---------- */
  function review() {
    var d = arg || {};
    add(h('section', { class: 'card' }, [h('h2', { text: d.title || 'مراجعة' })]));
    d.list.forEach(function (q, ix) {
      var r = d.res[ix];
      var kids = [
        h('div', { class: 'qmeta' }, [
          h('span', { class: 'tag ' + typeClass(q), text: typeLabel(q) }),
          h('span', { class: 'tag', text: C.chTag(q.ch) }),
          h('span', { class: 'tag ' + (r ? (r.k ? 'd1' : 'd3') : 'd2'), text: r ? (r.k ? 'صح' : 'غلط') : 'فاضي' })
        ]),
        h('p', { class: 'qtext', text: q.q }),
        q.fig ? h('div', { class: 'figbox', html: q.fig }) : null
      ];
      if (r) {
        kids.push(h('p', {}, [h('b', { text: 'إجابتك: ' }), document.createTextNode((q.o || ['صح', 'خطأ'])[r.p])]));
        kids.push(h('p', {}, [h('b', { text: 'الصح: ' }), document.createTextNode((q.o || ['صح', 'خطأ'])[q.a])]));
      } else {
        kids.push(h('p', {}, [h('b', { text: 'الصح: ' }), document.createTextNode((q.o || ['صح', 'خطأ'])[q.a])]));
      }
      kids.push(h('p', { text: q.why || '' }));
      if (r && !r.k && q.w && q.w[r.p]) kids.push(h('div', { class: 'whyline', text: 'ليه إجابتك غلط: ' + q.w[r.p] }));
      add(h('section', { class: 'card' }, kids));
    });
  }

  /* ---------- report ---------- */
  function report() {
    var t = C.totals(), chs = C.chapterStats(), ideas = C.ideaStats();
    add(h('section', { class: 'card' }, [
      h('h2', { text: 'تقريري الشامل' }),
      h('p', { class: 'muted', text: 'مبني على كل الأسئلة اللي جاوبتها على الجهاز ده.' }),
      h('div', { class: 'statrow' }, [
        h('div', { class: 'stat' }, [h('b', { text: String(t.n) }), h('span', { text: 'سؤال محلول' })]),
        h('div', { class: 'stat' }, [h('b', { text: t.n ? t.p + '٪' : '—' }), h('span', { text: 'النسبة العامة' })]),
        h('div', { class: 'stat' }, [h('b', { text: String(t.mistakes) }), h('span', { text: 'خطأ مفتوح' })])
      ])
    ]));

    if (!t.n) {
      add(h('section', { class: 'card' }, [
        h('div', { class: 'empty', text: 'لسه ما جاوبتش أسئلة. ابدأ امتحان وهنا هيظهر مستواك في كل فصل، والنقط اللي لازم تتذاكر.' }),
        h('button', { class: 'btn', text: 'ابدأ امتحان', onclick: function () { go('home'); } })
      ]));
      return;
    }

    // weak ideas first
    var weakIdeas = ideas.filter(function (x) { return x.n >= 1 && x.p < 60; }).slice(0, 8);
    var strongIdeas = ideas.filter(function (x) { return x.n >= 2 && x.p >= 80; }).slice(-8).reverse();

    add(h('section', { class: 'card' }, [
      h('h2', { text: 'النقط اللي لازم تتذاكر' }),
      weakIdeas.length ? h('p', { class: 'muted', text: 'دي أفكار جاوبت فيها أقل من ٦٠٪. اضغط على أي فكرة تاخد ٤ أسئلة عليها بأرقام مختلفة.' }) : h('p', { class: 'muted', text: 'مفيش فكرة تحت ٦٠٪ لحد الآن. كمّل امتحانات أكتر عشان الصورة تكتمل.' })
    ].concat(weakIdeas.map(function (x) {
      return h('div', { class: 'rowline' }, [
        h('div', { class: 'nm' }, [
          h('div', { text: x.label }),
          h('div', { class: 'small muted', text: C.chFull(x.ch) })
        ]),
        h('span', { class: 'pill r', text: pctStr(x.p) }),
        h('button', { class: 'btn small light', text: (C.practiceCount(x.ch, x.label) || 4) + ' أسئلة', onclick: function () { practice(x.ch, x.label); } })
      ]);
    }))));

    var weakChs = chs.filter(function (c) { return c.n > 0 && c.p < 60; });
    if (weakChs.length) {
      add(h('section', { class: 'card' }, [h('h2', { text: 'فصول محتاجة مراجعة من الكتاب' })].concat(weakChs.map(function (c) {
        return h('div', { class: 'rowline' }, [
          h('div', { class: 'nm' }, [h('div', { text: 'فصل ' + c.num + ': ' + c.label }), h('div', { class: 'small muted', text: c.book })]),
          h('span', { class: 'pill r', text: c.p + '٪' }),
          h('button', { class: 'btn small light', text: 'امتحان الفصل', onclick: function () { S.cfg.ch = c.id; C.save(); start('chapter'); } })
        ]);
      }))));
    }

    add(h('section', { class: 'card' }, [
      h('h2', { text: 'أنت كويس في' }),
      strongIdeas.length ? null : h('p', { class: 'muted', text: 'لسه محتاجين شوية إجابات أكتر عشان نحدد نقط القوة.' })
    ].concat(strongIdeas.map(function (x) {
      return h('div', { class: 'rowline' }, [
        h('div', { class: 'nm', text: x.label }),
        h('span', { class: 'pill g', text: pctStr(x.p) })
      ]);
    }))));

    var rows = chs.map(function (c) {
      var st = statusOf(c.p, c.n);
      return h('div', { class: 'rowline' }, [
        h('div', { class: 'nm' }, [h('div', { text: 'فصل ' + c.num + ': ' + c.label }), h('div', { class: 'small muted', text: c.book })]),
        h('span', { class: 'small', text: c.n ? (c.r + '/' + c.n) : '' }),
        h('div', { class: 'bar' }, [h('i', { class: st.bar, style: 'width:' + (c.p || 0) + '%' })]),
        h('span', { class: 'pill ' + st.c, text: pctStr(c.p) })
      ]);
    });
    add(h('section', { class: 'card' }, [h('h2', { text: 'المستوى في كل فصل' })].concat(rows)));
    add(h('section', { class: 'card' }, [
      h('button', { class: 'btn light', text: 'أخطائي المفتوحة (' + t.mistakes + ')', onclick: function () { go('mistakes'); } }),
      h('button', { class: 'btn light', text: 'الامتحانات اللي خلصتها', onclick: function () { go('history'); } }),
      h('button', { class: 'btn light', text: 'ابدأ دورة جديدة من بنك النظري', onclick: function () { confirmBox('ده هيرجّع الأسئلة النظرية اللي اتقدمت قبل كده لمخزون الأسئلة. الإحصاءات والأخطاء مش هتتمسح.', function () { C.resetTheoryCycle(); toast('اتعملت دورة جديدة.'); go('home'); }); } })
    ]));
  }

  function practice(ch, idea) {
    var run = C.practiceIdea(ch, idea);
    if (!run) { toast('مفيش أسئلة على الفكرة دي.'); return; }
    S.run = run; C.save(); go('exam');
  }

  /* ---------- mistakes ---------- */
  function mistakes() {
    var keys = Object.keys(S.mistakes);
    add(h('section', { class: 'card' }, [
      h('h2', { text: 'أخطائي' }),
      h('p', { class: 'muted', text: keys.length ? 'كل سؤال غلطت فيه محفوظ هنا مع تفسيره. لما تجاوب صح على نفس الفكرة في تدريب، الخطأ بيتشال.' : 'مفيش أخطاء محفوظة.' })
    ]));
    if (!keys.length) {
      add(h('section', { class: 'card' }, [h('div', { class: 'empty', text: 'تمام، مفيش أخطاء مفتوحة.' })]));
      return;
    }
    keys.sort(function (a, b) { return S.mistakes[b].at - S.mistakes[a].at; });
    keys.forEach(function (k) {
      var m = S.mistakes[k];
      add(h('section', { class: 'card' }, [
        h('div', { class: 'qmeta' }, [
          h('span', { class: 'tag', text: C.chTag(m.ch) }),
          h('span', { class: 'tag', text: m.idea }),
          h('span', { class: 'tag d3', text: 'مرة ' + m.times })
        ]),
        h('p', { class: 'qtext', text: m.q }),
        m.fig ? h('div', { class: 'figbox', html: m.fig }) : null,
        h('p', {}, [h('b', { text: 'إجابتك: ' }), document.createTextNode((m.o || ['صح', 'خطأ'])[m.chosen])]),
        h('p', {}, [h('b', { text: 'الصح: ' }), document.createTextNode((m.o || ['صح', 'خطأ'])[m.a])]),
        h('p', { text: m.why }),
        m.w && m.w[m.chosen] ? h('div', { class: 'whyline', text: 'ليه إجابتك غلط: ' + m.w[m.chosen] }) : null,
        h('button', { class: 'btn light small', text: '٤ أسئلة على الفكرة دي', onclick: function () { practice(m.ch, m.idea); } })
      ]));
    });
  }

  /* ---------- history ---------- */
  function history() {
    add(h('section', { class: 'card' }, [h('h2', { text: 'الامتحانات اللي خلصتها' })]));
    if (!S.history.length) { add(h('section', { class: 'card' }, [h('div', { class: 'empty', text: 'لسه ما خلصتش امتحان.' })])); return; }
    S.history.forEach(function (rec, ix) {
      var p = rec.count ? Math.round(100 * rec.right / rec.count) : 0;
      var st = statusOf(p, rec.count);
      add(h('section', { class: 'card' }, [
        h('div', { class: 'rowline' }, [
          h('div', { class: 'nm' }, [
            h('div', { text: rec.mode === 'all' ? 'امتحان شامل' : (rec.chapters.length === 1 ? C.chFull(rec.chapters[0]) : rec.chapters.length + ' فصول') }),
            h('div', { class: 'small muted', text: dateStr(rec.at) + ' — ' + rec.right + '/' + rec.count })
          ]),
          h('span', { class: 'pill ' + st.c, text: p + '٪' }),
          h('button', { class: 'btn small light', text: 'مراجعة', onclick: function () { var hd = C.hydrate(rec); go('review', { list: hd.list, res: hd.res, title: 'مراجعة امتحان ' + dateStr(rec.at) }); } })
        ])
      ]));
    });
  }

  /* ---------- misc ui ---------- */
  function toast(msg) {
    var d = h('div', { class: 'toast', text: msg });
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 2600);
  }
  function confirmBox(msg, onOk) {
    var ov = h('div', { class: 'ov' }, [
      h('div', { class: 'box' }, [
        h('p', { text: msg }),
        h('div', { class: 'btnrow' }, [
          h('button', { class: 'btn small', text: 'تمام', onclick: function () { ov.remove(); onOk(); } }),
          h('button', { class: 'btn light small', text: 'إلغاء', onclick: function () { ov.remove(); } })
        ])
      ])
    ]);
    document.body.appendChild(ov);
  }

  function render() {
    clear();
    if (btnBack) btnBack.hidden = (view === 'home');
    if (view === 'home') home();
    else if (view === 'exam') exam();
    else if (view === 'result') result();
    else if (view === 'review') review();
    else if (view === 'report') report();
    else if (view === 'mistakes') mistakes();
    else if (view === 'history') history();
  }

  if (btnBack) btnBack.addEventListener('click', function () {
    if (view === 'exam' && S.run) { C.save(); go('home'); }
    else go('home');
  });
  if (btnReport) btnReport.addEventListener('click', function () { go('report'); });

  window.addEventListener('beforeunload', function () { if (S.run) C.save(); });
  render();
})();
