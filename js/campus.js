/* 互動實驗室：校園裡的向量
   一格是一個單位，原點在正門，向右、向上為正。地點和路口都放在格子點上，所以向量都是整數。
   PLACES：代號、名稱、格子坐標、名稱寫在上面(-1)或下面(1)
   ROADS：走得過去的路，每一條是一串格子點；路線是大方向，不是實際量的。
   換底圖：img/campus.webp，左上角是 (-12, 24.5)，右下角是 (16, -2)。 */
(function () {
  var el = $("#campus .body"); if (!el) return;
  var PLACES = [["gate", "正門", 0, 0, 1], ["chun", "淳正樓", 1, 3, 1], ["shu", "恕人樓", 5, 6, -1], ["min", "敏學樓", 8, 5, -1], ["shan", "善群樓", 11, 4, 1], ["zhong", "忠孝樓", 0, 6, -1], ["he", "和平樓", -5, 1, 1], ["xin", "信義樓", -7, 5, -1], ["ren", "仁愛樓", -4, 8, -1], ["xiu", "修業樓", 11, 12, -1], ["jin", "進德樓", -4, 12, -1], ["court", "籃球場", 3, 12, -1], ["track", "田徑場", 1, 19, -1], ["wen", "文苑", 11, 19, -1], ["hua", "華苑", -6, 19, -1]];
  var ROADS = [
    [[-9, 0], [-5, 0], [0, 0], [2, 1], [4, 0], [8, 0], [9, 0], [13, 2], [14, 3], [14, 9], [14, 16]], [[-9, 0], [-9, 5], [-9, 9], [-8, 16]],
    [[-9, 9], [-4, 9], [-2, 9], [3, 9], [8, 9], [9, 9], [12, 9], [14, 9]], [[-8, 16], [-6, 16], [-2, 16], [1, 16], [9, 16], [11, 16], [14, 16]],
    [[0, 0], [1, 3], [2, 6], [3, 9], [3, 12]], [[4, 0], [4, 1], [6, 5], [8, 9]], [[2, 1], [4, 1]], [[8, 0], [8, 1], [10, 5], [12, 9]],
    [[-5, 0], [-5, 1]], [[-9, 5], [-7, 5]], [[2, 6], [0, 6]], [[2, 6], [5, 6]], [[6, 5], [8, 5]], [[10, 5], [11, 4]], [[-4, 9], [-4, 8]],
    [[-2, 9], [-2, 12], [-4, 12]], [[-2, 12], [-2, 16]], [[9, 9], [9, 12], [11, 12]], [[9, 12], [9, 16]], [[1, 16], [1, 19]], [[11, 16], [11, 19]], [[-6, 16], [-6, 19]]
  ];
  var F = 'font-family="Barlow,\'Noto Sans TC\',\'PingFang TC\',\'Noto Sans CJK TC\',\'Microsoft JhengHei\',sans-serif"';
  var a = 0, b = -1, open = false, walk = false, swapped = false;
  function X(i) { return 264 + 22 * i; }
  function Y(j) { return 539 - 22 * j; }
  function len(v) { return Math.sqrt(v[0] * v[0] + v[1] * v[1]); }
  function n(k) { return k < 0 ? "−" + -k : "" + k; }
  function vec(v) { return nw("(" + n(v[0]) + ", " + n(v[1]) + ")"); }
  function P(i) { return [PLACES[i][2], PLACES[i][3]]; }

  /* 最短的路；長度差不多時，選轉彎少的（每轉一次彎多算 0.4 格）。同方向的相鄰兩段併成一段 */
  var G = {};
  ROADS.forEach(function (r) { for (var i = 1; i < r.length; i++) { var p = r[i - 1], q = r[i], v = [q[0] - p[0], q[1] - p[1]], d = len(v), g = Math.atan2(v[1], v[0]).toFixed(3), h = Math.atan2(-v[1], -v[0]).toFixed(3); (G[p] = G[p] || []).push([q, d, g]); (G[q] = G[q] || []).push([p, d, h]); } });
  function route(s, t) {
    var D = {}, from = {}, done = {}, end = null; D[s + "|"] = 0;
    while (end === null) {
      var u = null; for (var k in D) if (!done[k] && (u === null || D[k] < D[u])) u = k;
      done[u] = 1; var at = u.split("|"); if (at[0] === "" + t) { end = u; break; }
      G[at[0]].forEach(function (e) { var w = e[0] + "|" + e[2], d = D[u] + e[1] + (at[1] && at[1] !== e[2] ? .4 : 0); if (!(w in D) || d < D[w] - 1e-9) { D[w] = d; from[w] = u; } });
    }
    var c = [], x = end; while (x) { c.unshift(x.split("|")[0].split(",").map(Number)); x = from[x]; }
    var legs = [];
    for (var i = 1; i < c.length; i++) {
      var v = [c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]], z = legs[legs.length - 1];
      if (z && z[0] * v[1] === z[1] * v[0] && z[0] * v[0] + z[1] * v[1] > 0) { z[0] += v[0]; z[1] += v[1]; } else legs.push(v);
    }
    return legs;
  }

  function arrow(p, q, col, w, edge, cut) {
    var x = X(p[0]), y = Y(p[1]), dx = X(q[0]) - x, dy = Y(q[1]) - y, l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l, h = Math.min(w * 3.2, l * .6), ex = X(q[0]) - ux * cut, ey = Y(q[1]) - uy * cut;
    var line = "M" + x + " " + y + "L" + (ex - ux * h * .8).toFixed(1) + " " + (ey - uy * h * .8).toFixed(1);
    var head = "M" + ex.toFixed(1) + " " + ey.toFixed(1) + "L" + (ex - ux * h - uy * h * .55).toFixed(1) + " " + (ey - uy * h + ux * h * .55).toFixed(1) + "L" + (ex - ux * h + uy * h * .55).toFixed(1) + " " + (ey - uy * h - ux * h * .55).toFixed(1) + "Z";
    return ['<path d="' + line + '" stroke="' + edge + '" stroke-width="' + (w + 5) + '" stroke-linecap="round"/><path d="' + head + '" fill="' + edge + '" stroke="' + edge + '" stroke-width="5" stroke-linejoin="round"/>', '<path d="' + line + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + head + '" fill="' + col + '"/>'];
  }
  var grid = "", five = "", num = "", i;
  for (i = -10; i <= 14; i++) grid += "M" + X(i) + " " + Y(-1) + "V" + Y(23);
  for (i = -1; i <= 23; i++) grid += "M" + X(-10) + " " + Y(i) + "H" + X(14);
  [-10, -5, 0, 5, 10].forEach(function (k) { five += "M" + X(k) + " " + Y(-1) + "V" + Y(23); if (k) num += '<text x="' + X(k) + '" y="' + (Y(-1) + 15) + '" text-anchor="middle">' + n(k) + "</text>"; });
  [0, 5, 10, 15, 20].forEach(function (k) { five += "M" + X(-10) + " " + Y(k) + "H" + X(14); num += '<text x="' + (X(-10) - 6) + '" y="' + (Y(k) + 5) + '" text-anchor="end">' + k + "</text>"; });

  el.innerHTML = '<div class="lg"><svg class="cm" viewBox="0 0 616 583" ' + F + ' font-weight="900"><image href="img/campus.webp" width="616" height="583"/><path d="' + grid + '" stroke="' + C.ink + '" stroke-width="1" opacity=".17"/><path d="' + five + '" stroke="' + C.ink + '" stroke-width="1.5" opacity=".28"/><path d="M' + X(-10) + " " + Y(0) + "H" + X(14) + "M" + X(0) + " " + Y(-1) + "V" + Y(23) + '" stroke="' + C.ink + '" stroke-width="2" opacity=".5"/><g font-size="14" fill="' + C.ink + '" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">' + num + '</g><g id="cl" fill="none"></g><g id="cp" text-anchor="middle"></g></svg><div id="cr"></div></div>' +
    '<div class="v3"><a class="v3i" ' + ext("campus3d.html") + ' aria-label="打開 3D 校園"><img src="img/campus3d.webp" alt="文華高中 3D 校園模型"></a><div><h3>想轉一轉學校嗎？</h3><p class="big">這是同一座校園的 3D 模型，可以旋轉、放大，也可以點一棟樓，看它在哪裡。</p><div class="row"><a class="btn vo" ' + ext("campus3d.html") + '>打開 3D 校園</a></div><p class="mut cn">校舍的外觀是示意。</p></div></div>';
  var svg = $(".cm", el), side = $("#cr", el);

  function map() {
    var k = svg.getBoundingClientRect().width / 616 || 1, fs = Math.max(17, 12.5 / k), s = "", e = Math.min(1.7, Math.max(1, .8 / k));
    if (b >= 0) {
      var p = P(a), q = P(b), d = arrow(p, q, C.p, 6 * e, "#fff", 9 * e);
      if (open && p[0] !== q[0] && p[1] !== q[1]) s += '<path d="M' + X(p[0]) + " " + Y(p[1]) + "H" + X(q[0]) + "V" + Y(q[1]) + '" stroke="' + C.p + '" stroke-width="' + 3 * e + '" stroke-dasharray="' + 7 * e + " " + 6 * e + '"/>';
      if (walk) { var c = p, L = route(p, q).map(function (v) { var t = [c[0] + v[0], c[1] + v[1]], r = arrow(c, t, C.y, 5 * e, C.ink, 0); c = t; return r; }); s += L.map(function (r) { return r[0]; }).join("") + L.map(function (r) { return r[1]; }).join(""); }
      s += d[0] + d[1];
    }
    $("#cl", el).innerHTML = s;
    $("#cp", el).innerHTML = PLACES.map(function (o, i) {
      var on = i === a || i === b, x = X(o[2]), y = Y(o[3]), r = (on ? 10 : 6.5) * e;
      /* 箭頭朝哪邊來，名稱就寫另一邊，不要被線蓋住 */
      var up = o[4]; if (b >= 0 && on) { var t = P(b)[1] - P(a)[1]; if (t) up = (i === b ? t : -t) > 0 ? -1 : 1; }
      return '<g data-i="' + i + '" tabindex="0" role="button" aria-label="' + o[1] + '"' + (on ? ' aria-pressed="true"' : "") + '><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (i === a ? C.r : i === b ? C.ink : "#fff") + '" stroke="' + (on ? "#fff" : C.ink) + '" stroke-width="' + 3 * e + '"/><text x="' + x + '" y="' + (up < 0 ? y - r - 6 : y + r + fs * .98).toFixed(1) + '" font-size="' + (on ? fs * 1.15 : fs).toFixed(1) + '" fill="' + C.ink + '" stroke="#fff" stroke-width="' + (fs * .3).toFixed(1) + '" stroke-linejoin="round" paint-order="stroke">' + o[1] + "</text></g>";
    }).join("");
  }
  function row(t, v) { return '<div class="tm"><span>' + t + "</span><b>" + v + "</b></div>"; }
  function sq(k) { return (k < 0 ? "(" + n(k) + ")" : k) + "<sup>2</sup>"; }
  function step(v) { return [v[0] ? "向" + (v[0] > 0 ? "右 " : "左 ") + Math.abs(v[0]) + " 格" : "左右不動", v[1] ? "向" + (v[1] > 0 ? "上 " : "下 ") + Math.abs(v[1]) + " 格" : "上下不動"].join("，") + "。"; }
  function panel() {
    var h = '<p class="big">先點出發的地方，再點要去的地方。</p>', say, act = "", more = "", V = "？", D = "？", W = "？";
    if (a < 0) say = "要從哪裡出發？";
    else if (b < 0) say = "從「" + PLACES[a][1] + "」出發，要去哪裡？";
    else {
      var p = P(a), q = P(b), v = [q[0] - p[0], q[1] - p[1]], d = len(v).toFixed(1);
      say = "從" + PLACES[a][1] + "到" + PLACES[b][1] + "。<br>" + (open ? (swapped ? "方向相反，" : "") + step(v) : "左右、上下各走幾格？先數數看。");
      if (open) {
        V = vec(v); D = '<small class="fm"><svg viewBox="0 0 14 28" preserveAspectRatio="none" aria-label="根號"><path d="M1 17l3 -2l4 12L13.2 1H14" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><i>' + sq(v[0]) + "＋" + sq(v[1]) + "</i>&nbsp;≈</small>" + d + "<small>格</small>";
        if (walk) {
          var L = route(p, q), w = L.reduce(function (s, x) { return s + len(x); }, 0).toFixed(1), g = (w - d).toFixed(1); W = w + "<small>格</small>";
          more = L.length < 2 ? "<p>這條路剛好是直的，和直線一樣長。</p>" : "<p>走路轉了 " + (L.length - 1) + " 次彎，多走 " + g + ' 格。可是把每一段的向量加起來，還是同一個向量：</p><p class="eq">' + L.map(vec).join("＋") + "＝" + vec(v) + "</p>";
        }
        act = (walk ? "" : '<button class="btn v" data-c="walk">看走路的路線</button>') + '<button class="btn vo" data-c="swap">反過來走</button>';
      } else act = '<button class="btn v" data-c="open">看答案</button>';
    }
    side.innerHTML = h + '<p class="say" aria-live="polite">' + say + "</p>" + row("向量", '<span style="color:' + C.p + '">' + V + "</span>") + row("直線距離", D) + row("走路的長度", W) + '<div class="row cb">' + act + "</div>" + more + '<p class="mut cn">一格的大小和走路的路線都是示意，不是實際測量。</p>';
    $all("[data-c]", side).forEach(function (o) { o.onclick = function () {
      var c = o.getAttribute("data-c"); if (c === "open") open = true; else if (c === "walk") walk = true; else { var t = a; a = b; b = t; swapped = !swapped; } draw();
    }; });
  }
  function draw() { map(); panel(); }
  function pick(i) {
    if (b >= 0 || a < 0) { a = i; b = -1; } else if (i !== a) b = i; else return;
    open = walk = swapped = false; draw();
  }
  /* 點在附近就算，手機上比較好點 */
  svg.addEventListener("click", function (e) {
    var k = svg.getBoundingClientRect(), x = (e.clientX - k.left) / k.width * 616, y = (e.clientY - k.top) / k.height * 583, m = -1, z = 1e9;
    PLACES.forEach(function (o, i) { var d = Math.pow(X(o[2]) - x, 2) + Math.pow(Y(o[3]) + 8 * o[4] - y, 2); if (d < z) { z = d; m = i; } });
    if (z < 1800) pick(m);
  });
  svg.addEventListener("keydown", function (e) { var g = e.target.closest("[data-i]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); var i = +g.getAttribute("data-i"); pick(i); var t = $('[data-i="' + i + '"]', svg); if (t) t.focus(); } });
  var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(map, 120); });
  draw();
  window.CAMPUS_LAB = { places: PLACES, route: route };
})();
