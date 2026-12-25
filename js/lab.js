(function () {
  var only = param("only"), D = [["doors", "三門問題：換，還是不換？", "三扇門，一個獎品。先選一扇。", "doors"], ["guard", "救生員走哪條路最快？", "最快的路，不一定是最短的路。", "fermat"], ["bee", "蜂巢為什麼是六邊形？", "同樣大小的房間，誰用的牆最少？", "bee"], ["campus", "校園裡的向量：繞路走，結果一樣嗎？", "先數格子，再看答案。", ""]];
  var F = 'font-family="Barlow,\'Noto Sans TC\',\'PingFang TC\',\'Noto Sans CJK TC\',sans-serif"';
  page("lab", (only ? "" : band("互動實驗室", "先猜，再動手試試看", C.p)) + D.filter(function (d) { return !only || d[0] === only; }).map(function (d) {
    return '<section class="lab" id="' + d[0] + '"><div class="w"><div class="lh"><div><h2>' + d[1] + '</h2><p class="big">' + d[2] + '</p></div><div class="row">' + (only || d[3] ? '<a class="btn vo" ' + (only ? go("lab") : go("read", "id=" + d[3])) + ">" + (only ? "回實驗室" : "讀文章") + "</a>" : "") + (only ? "" : '<a class="btn vo" ' + ext("lab.html?e=1&only=" + d[0]) + ">放大投影</a>") + '</div></div><div class="body"></div></div></section>';
  }).join(""));
  if (only) document.body.className = "only";
  if (!only && location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 50); }

  /* ---- 三門 ---- */
  var el = $("#doors .body");
  if (el) (function () {
    var st, my, win = [0, 0], cnt = [0, 0], sim = null;
    function rnd() { return Math.floor(Math.random() * 3); }
    function fresh() { st = { prize: rnd(), pick: -1, open: -1, end: -1 }; }
    function svg() {
      return '<svg viewBox="0 0 620 330" ' + F + ' font-weight="900" text-anchor="middle"><path d="M0 291H620" stroke="' + C.ink + '" stroke-width="4"/>' + [0, 1, 2].map(function (i) {
        var x = 30 + i * 200, op = i === st.open || st.end >= 0, pz = op && i === st.prize, sel = i === (st.end >= 0 ? st.end : st.pick);
        return '<g data-d="' + i + '"' + (st.pick < 0 ? ' class="door" tabindex="0" role="button" aria-label="選 ' + (i + 1) + ' 號門"' : "") + ">" + (op ? '<rect x="' + x + '" y="40" width="150" height="250" fill="' + C.ink + '"/><path d="M' + x + ' 40l-30 -20v290l30 -20z" fill="#A99DD3"/>' + (pz ? '<path d="M' + (x + 75) + " 108l14 30 33 4 -24 23 6 33 -29 -16 -29 16 6 -33 -24 -23 33 -4z\" fill=\"" + C.y + '"/><text x="' + (x + 75) + '" y="238" font-size="24" fill="#fff">獎品</text>' : '<text x="' + (x + 75) + '" y="176" font-size="24" fill="#fff">沒有獎品</text>')
          : '<rect x="' + x + '" y="40" width="150" height="250" fill="' + C.p + '"/><text x="' + (x + 75) + '" y="190" font-size="84" fill="#fff">' + (i + 1) + '</text><circle cx="' + (x + 130) + '" cy="172" r="7" fill="' + C.y + '"/>') +
          (sel ? '<rect x="' + (x - 8) + '" y="32" width="166" height="258" fill="none" stroke="' + C.y + '" stroke-width="7"/><text x="' + (x + 75) + '" y="20" font-size="20" fill="' + C.ink + '">你選的門</text>' : "") + "</g>";
      }).join("") + "</svg>";
    }
    function draw() {
      var o = st.pick < 0 ? -1 : [0, 1, 2].filter(function (i) { return i !== st.pick && i !== st.open; })[0], say, act;
      if (st.pick < 0) { say = "點一扇門。"; act = ""; }
      else if (st.end < 0) { say = "主持人知道獎品在哪裡。他打開 " + (st.open + 1) + " 號門，沒有獎品。<br>你要換到 " + (o + 1) + " 號門嗎？"; act = '<button class="btn v" data-a="1">換</button><button class="btn vo" data-a="0">不換</button>'; }
      else { say = (st.end === st.prize ? "贏了！" : "這次沒有。") + "<br>" + (st.end === st.pick ? "你沒有換門。" : "你換了門。"); act = '<button class="btn v" data-n="1">再玩一次</button>'; }
      el.innerHTML = '<div class="lg"><div>' + svg() + '</div><div><p class="say" aria-live="polite">' + say + '</p><div class="row" style="min-height:62px">' + act + "</div>" + (cnt[0] + cnt[1] ? '<p>你換門 ' + cnt[1] + " 次，贏 " + win[1] + " 次；不換 " + cnt[0] + " 次，贏 " + win[0] + " 次。</p>" : "") +
        '<div class="sim"><button class="btn vo" data-s="1">讓電腦各玩 1000 次</button>' + ["每次都換", "每次都不換"].map(function (t, i) { return '<div class="bl"><span>' + t + "</span><span>" + (sim ? "贏 " + sim[i] + " 次" : "？") + '</span></div><div class="bar"><i style="width:' + (sim ? sim[i] / 10 : 0) + "%;background:" + (i ? "#A99DD3" : C.p) + '"></i></div>'; }).join("") + "</div></div></div>";
      if (st.pick < 0) $all("[data-d]", el).forEach(function (g) {
        g.onclick = g.onkeydown = function (e) { if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return; st.pick = +g.getAttribute("data-d"); var c = [0, 1, 2].filter(function (i) { return i !== st.pick && i !== st.prize; }); st.open = c[Math.floor(Math.random() * c.length)]; draw(); };
      });
      $all("[data-a]", el).forEach(function (b) { b.onclick = function () { var s = +b.getAttribute("data-a"); st.end = s ? o : st.pick; cnt[s]++; if (st.end === st.prize) win[s]++; draw(); }; });
      var n = $("[data-n]", el); if (n) n.onclick = function () { fresh(); draw(); };
      $("[data-s]", el).onclick = function () {
        /* 真的照規則玩：選門、主持人開空門、換或不換 */
        var r = [0, 0]; for (var t = 0; t < 2; t++) for (var i = 0; i < 1000; i++) { var p = rnd(), k = rnd(), c = [0, 1, 2].filter(function (x) { return x !== p && x !== k; }), op = c[Math.floor(Math.random() * c.length)], f = t ? k : 3 - k - op; if (f === p) r[t]++; }
        sim = [0, 0]; draw(); sim = r; $all(".bar i", el).forEach(function (x, i) { setTimeout(function () { x.style.width = r[i] / 10 + "%"; }, 30); }); $all(".bl span:last-child", el).forEach(function (x, i) { x.textContent = "贏 " + r[i] + " 次"; });
      };
    }
    fresh(); draw();
  })();

  /* ---- 救生員 ---- */
  var gd = $("#guard .body");
  if (gd) (function () {
    var a = 20, b = 30, d = 60, v = 7, u = 2, x = 24, best = false, moved = false, W = 235;
    function X(m) { return 50 + m * 7; }
    function t(m) { return Math.sqrt(a * a + m * m) / v + Math.sqrt(b * b + (d - m) * (d - m)) / u; }
    var bx = 0; for (var i = 0; i <= 600; i++) if (t(i / 10) < t(bx)) bx = i / 10;
    var line = d * a / (a + b);
    gd.innerHTML = '<div class="lg"><div><svg class="sea" viewBox="0 0 620 400" ' + F + ' font-size="20" font-weight="700"><rect width="620" height="235" fill="#CFE0F5"/><rect y="235" width="620" height="165" fill="#F7E9B5"/><path d="M0 60q20 -10 40 0t40 0M150 120q20 -10 40 0t40 0M60 180q20 -10 40 0t40 0M530 170q20 -10 40 0t40 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M50 375L' + X(line) + ' 235L470 25" fill="none" stroke="#7F8CA3" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round"/><path id="gb" fill="none" stroke="' + C.y + '" stroke-width="7" stroke-linejoin="round"/><path id="gp" fill="none" stroke="' + C.p + '" stroke-width="5" stroke-linejoin="round"/><g id="gh"><circle r="15" fill="#fff" stroke="' + C.p + '" stroke-width="7"/><path d="M-24 -8l-12 8l12 8zM24 -8l12 8l-12 8z" fill="' + C.p + '"/></g><circle cx="50" cy="375" r="12" fill="' + C.r + '"/><text x="72" y="383" fill="' + C.ink + '">救生員</text><circle cx="470" cy="25" r="12" fill="' + C.ink + '"/><text x="492" y="33" fill="' + C.ink + '">求救的人</text></svg><input type="range" min="0" max="60" step="0.5" value="24" aria-label="下水的位置"></div><div><p class="big">沙灘上每秒跑 ' + v + " 公尺，水裡每秒只能游 " + u + ' 公尺。拖曳下水的位置，找出最快的路。</p><div class="tm"><span>直線衝過去</span><b>' + t(line).toFixed(1) + '<small>秒</small></b></div><div class="tm"><span>你的路線</span><b id="gt" style="color:' + C.p + '"></b></div><p class="say" id="gs" style="margin:16px 0 10px" aria-live="polite"></p><button class="btn vo" id="gm">看最快的路線</button></div></div>';
    var s = $(".sea"), r = $("input", gd);
    function P(m) { return "M50 375L" + X(m) + " 235L470 25"; }
    function draw() {
      $("#gp").setAttribute("d", P(x)); $("#gh").setAttribute("transform", "translate(" + X(x) + ",235)"); $("#gb").setAttribute("d", best ? P(bx) : "");
      var n = t(x), g = n - t(bx); $("#gt").innerHTML = n.toFixed(1) + "<small>秒</small>"; r.value = x;
      $("#gs").innerHTML = !moved && !best ? "先猜猜看，要往左還是往右？" : g < .05 ? "這就是最快的路。沙灘多跑一點，水裡少游一點。" : best ? "黃色是最快的路，要 " + t(bx).toFixed(1) + " 秒。" : g < .4 ? "很接近了。" : "還可以更快。";
    }
    function to(e) { var k = s.getBoundingClientRect(); x = Math.round(Math.min(60, Math.max(0, ((e.clientX - k.left) / k.width * 620 - 50) / 7)) * 2) / 2; moved = true; draw(); }
    var on = false;
    s.addEventListener("pointerdown", function (e) { on = true; try { s.setPointerCapture(e.pointerId); } catch (z) {} to(e); });
    s.addEventListener("pointermove", function (e) { if (on) to(e); });
    ["pointerup", "pointercancel"].forEach(function (k) { s.addEventListener(k, function () { on = false; }); });
    r.oninput = function () { x = +r.value; moved = true; draw(); };
    $("#gm").onclick = function () { best = true; draw(); };
    draw();
  })();

  /* ---- 蜂巢 ---- */
  var be = $("#bee .body");
  if (be) (function () {
    var A = 1600, W = 260, H = 180, got = -1;
    function poly(p, on) { return '<path d="M' + p.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("L") + 'Z" fill="' + (on ? C.p : "#fff") + '" stroke="' + (on ? C.p : "#8C7CC2") + '" stroke-width="2"/>'; }
    function wrap(f) { var c = []; f(function (p, x, y) { c.push([p, Math.pow(x - 130, 2) + Math.pow(y - 90, 2)]); }); c.sort(function (a, b) { return b[1] - a[1]; }); return c.map(function (q, i) { return poly(q[0], i === c.length - 1); }).join(""); }
    var a = Math.sqrt(4 * A / Math.sqrt(3)), h = a * Math.sqrt(3) / 2, s = Math.sqrt(2 * A / (3 * Math.sqrt(3))), w = s * Math.sqrt(3), r = Math.sqrt(A / Math.PI), i, j;
    var tri = wrap(function (f) { for (j = -1; j < 5; j++) for (i = -2; i < 8; i++) { var x = i * a + (j & 1 ? a / 2 : 0), y = j * h + 12; f([[x, y + h], [x + a, y + h], [x + a / 2, y]], x + a / 2, y + 2 * h / 3); f([[x + a / 2, y], [x + 1.5 * a, y], [x + a, y + h]], x + a, y + h / 3); } });
    var sq = wrap(function (f) { for (j = -1; j < 6; j++) for (i = -1; i < 8; i++) { var x = i * 40 - 10, y = j * 40 - 10; f([[x, y], [x + 40, y], [x + 40, y + 40], [x, y + 40]], x + 20, y + 20); } });
    var hex = wrap(function (f) { for (j = -1; j < 7; j++) for (i = -1; i < 8; i++) { var x = i * w + (j & 1 ? w / 2 : 0), y = j * 1.5 * s - 4, p = []; for (var k = 0; k < 6; k++) p.push([x + s * Math.sin(k * Math.PI / 3), y + s * Math.cos(k * Math.PI / 3)]); f(p, x, y); } });
    var cs = []; for (j = -1; j < 6; j++) for (i = -1; i < 8; i++) { var cx = i * 2 * r + (j & 1 ? r : 0), cy = j * r * Math.sqrt(3) + 8; cs.push([cx, cy, Math.pow(cx - 130, 2) + Math.pow(cy - 90, 2)]); }
    cs.sort(function (p, q) { return q[2] - p[2]; });
    var cir = '<rect width="260" height="180" fill="' + C.y + '"/>' + cs.map(function (q, k) { var on = k === cs.length - 1; return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + (r - .8).toFixed(1) + '" fill="' + (on ? C.p : "#fff") + '" stroke="' + (on ? C.p : "#8C7CC2") + '" stroke-width="2"/>'; }).join("");
    var N = [["三角形", tri, 3], ["正方形", sq, 4], ["六邊形", hex, 6], ["圓形", cir, 0]];
    function per(n) { return n ? 2 * Math.sqrt(100 * n * Math.tan(Math.PI / n)) : 2 * Math.sqrt(Math.PI * 100); }
    var msg = ["三角形的周長最長，用的牆最多。", "比三角形省，但還有更省的。", "對。能鋪滿平面的這三種裡，六邊形的牆最少。", "圓形的周長確實最短，可是排起來有縫隙（黃色的地方）。蜜蜂要鋪滿，所以不能用。"];
    function draw() {
      be.innerHTML = '<p class="big" style="margin-bottom:18px">每一格的面積都一樣，都是 100 平方公分。猜猜看，哪一種的周長最短，又能排得沒有縫隙？點一個。</p><div class="tiles">' + N.map(function (n, k) { return '<button data-k="' + k + '" aria-pressed="' + (k === got) + '"><svg viewBox="0 0 260 180" aria-hidden="true">' + n[1] + "</svg><div><span>" + n[0] + "</span><b>" + (got < 0 ? "？" : per(n[2]).toFixed(1) + "<small>公分</small>") + "</b></div></button>"; }).join("") + '</div><p class="say" style="margin-top:20px;min-height:40px" aria-live="polite">' + (got < 0 ? "" : msg[got]) + "</p>";
      $all("[data-k]", be).forEach(function (b) { b.onclick = function () { got = +b.getAttribute("data-k"); draw(); }; });
    }
    draw();
  })();
  SHEET.use([]);
})();
