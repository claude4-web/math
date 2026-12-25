(function () {
  var T = today(), L = SETTINGS.links, NONE = "下學期日期公布後更新";
  /* ---- 倒數 ---- */
  function small(who) {
    var x = nextExam(SETTINGS.exams.filter(function (e) { return e.who === who; }));
    if (!x) return '<div class="l"><div><b>' + who + '</b><div class="m">' + NONE + "</div></div></div>";
    var d = "<div>" + x.e.name + "　" + span(x.e) + "</div>";
    return x.days ? '<div class="l"><div><b>' + who + "</b>" + d + '</div><div class="n">' + x.days + "<small>天</small></div></div>" : '<div class="l go"><b>' + who + '</b><div class="m">考試中，加油</div>' + d + "</div>";
  }
  function two() {
    var B = nextExam(SETTINGS.bigExams);
    return '<a class="cd" ' + go("practice") + ' style="background:var(--r);color:#fff"><h2>段考倒數</h2><div>' + small("高三") + small("高一、高二") + "</div></a>" +
      '<a class="cd" ' + go("gsat") + ' style="background:var(--y)"><svg viewBox="0 0 556 300" aria-hidden="true">' + lines(570, 330, 24, 15, 2, 140, C.ink, 1.4, .42) + "</svg>" +
      (B ? "<div><h2>" + B.e.name + "倒數</h2><div>" + span(B.e) + "</div></div>" + (B.days ? '<div class="h">' + B.days + "<small>天</small></div>" : '<div class="m" style="font-size:46px">考試中，加油</div>')
        : "<div><h2>學測倒數</h2></div><div class=\"m\" style=\"font-size:30px\">新年度日期公布後更新</div>") + "</a>";
  }
  /* ---- 占分表：和學測網頁用同一份資料，只看最近五年 ---- */
  function chart() {
    var Y = DATA.years.slice(0, 5), U = DATA.units.A;
    var rows = U.map(function (n, i) {
      var v = Y.map(function (y) { return DATA.questions.filter(function (q) { return q.s === "A" && q.y === y && q.u === i + 1; }).reduce(function (a, q) { return a + q.p; }, 0); });
      return { n: n, i: i + 1, v: v, s: v.reduce(function (a, b) { return a + b; }, 0) };
    });
    var same = rows.filter(function (r) { return r.v[0] && r.v.every(function (x) { return x === r.v[0]; }); }).sort(function (a, b) { return b.s - a.s; })[0];
    var top = rows.slice().sort(function (a, b) { return b.s - a.s; });
    var pick = (same ? [same] : []).concat(top.filter(function (r) { return r !== same; })).slice(0, 5);
    var small = window.innerWidth <= 760, k = small ? 8.2 : 11;
    return { h: same ? "數學 A 的" + same.n + "，<br>年年都考 " + same.v[0] + " 分" : "數學 A，<br>" + top[0].n + "考最多", t: '<table class="mx"><thead><tr><th></th>' + Y.map(function (y) { return "<td>" + y + "</td>"; }).join("") + '<td class="av">平均</td></tr></thead><tbody>' +
      pick.map(function (r) {
        return "<tr><th>" + r.n + "</th>" + r.v.map(function (v, j) { var d = Math.round(Math.sqrt(v) * k); return "<td>" + (v ? "<a " + ext(L.gsat + "#A-" + r.i + "-" + Y[j]) + ' style="width:' + d + "px;height:" + d + "px;font-size:" + Math.max(small ? 13 : 15, Math.round(d * .45)) + 'px" aria-label="' + r.n + "，" + Y[j] + " 年 " + v + ' 分"><span>' + v + "</span></a>" : "") + "</td>"; }).join("") + '<td class="av">' + Math.round(r.s / Y.length * 10) / 10 + "</td></tr>";
      }).join("") + "</tbody></table>" };
  }
  function ch() {
    var c = chart();
    return "<div><h2>" + c.h + '</h2><p class="big" style="margin:16px 0 24px">圈圈越大，當年占分越多。點圈圈就看到題目，上課可以直接投影。</p><a class="btn" ' + go("gsat") + ">看完整的圖</a></div>" + c.t;
  }
  function ent(id, t, s, col, fg, deg) { return "<a " + go(id) + '><svg viewBox="0 0 267 230" style="background:' + col + '" aria-hidden="true">' + lines(133 - (90 - deg) * 1.6, 240, 16, 15, 1.9, deg, fg, 1.5, .85) + "</svg><h3>" + t + "</h3><p>" + s + "</p></a>"; }
  page("home", '<div class="hero"><div class="w"><svg viewBox="-474 -552 948 492" aria-hidden="true">' + petal(0, 0, 520, 1.75, 152, C.r, 14) + petal(0, 0, 585, 2.1, 112, C.y, 14) + petal(0, 0, 585, 2.1, 68, C.g, 14) + petal(0, 0, 520, 1.75, 28, C.p, 14) +
    '</svg><h1>文華高中<br>數學科</h1><p>把數學想清楚，<br>讓解題思維看得見。</p></div></div>' +
    '<div class="soft sec"><div class="w"><div class="two" id="count">' + two() + "</div>" +
    '<div class="mid"><section class="card" id="daily" aria-label="今日一題"></section><a class="card pickc" ' + go("pick") + '><div><h2>數學怎麼選</h2><p class="big">數 A 還是數 B？做個小測驗。</p></div><svg viewBox="0 0 308 150" fill="none" stroke-width="9" stroke-linecap="round" aria-hidden="true"><path d="M18 75H50C90 75 85 32 125 32H290" stroke="#6FA8FF"/><path d="M18 75H50C90 75 85 120 125 120H290" stroke="#F0935A"/><g fill="#1B2A41" stroke="#fff" stroke-width="6"><circle cx="18" cy="75" r="11"/><circle cx="160" cy="32" r="11"/><circle cx="160" cy="120" r="11"/></g><g fill="#fff" font-size="21" font-weight="700"><text x="184" y="20">數學 A</text><text x="184" y="108">數學 B</text></g></svg><span class="btn o" style="text-align:center;border-color:#fff">幫我想想</span></a></div></div></div>' +
    '<div class="sec"><div class="w"><h2>從哪一瓣開始？</h2><div class="ent">' + ent("practice", "段考練習", "高一到高二，照單元練", C.r, "#fff", 118) + ent("gsat", "學測分主題", "五年的題目，照單元找", C.y, C.ink, 100) + ent("read", "數學閱讀", "下課十分鐘，讀一篇就好", C.g, "#fff", 82) + ent("lab", "互動實驗室", "先猜，再動手試試看", C.p, "#fff", 62) + "</div></div></div>" +
    '<div class="sec chart"><div class="w" id="ch">' + ch() + "</div></div>");

  /* ---- 今日一題 ---- */
  var box = $("#daily"), S0 = "2026-12-25", tab = "q", subj = load("subj") === "B" ? "B" : "A";
  function weekdays() { var n = 0, a = dayNo(S0), b = dayNo(T); for (var d = a + 1; d <= b; d++) { var w = (d + 4) % 7; if (w !== 0 && w !== 6) n++; } return Math.max(0, n); }
  function mod(a, n) { return ((a % n) + n) % n; }
  /* 這一題屬於哪個單元，以學測網頁的分類為準 */
  var unit = null;
  function unitOf(y, s, n) { var q = DATA.questions.filter(function (q) { return q.y === +y && q.s === s && q.n === +n; })[0]; return q ? q.u : 0; }
  var wd = weekdays(), dn = Math.max(0, dayNo(T) - dayNo(S0)), weekend = /[日六]/.test(week(T));
  function seg(items, cur, name) { return '<div class="seg" role="group" aria-label="' + name + '">' + items.map(function (x) { return '<button data-' + name + '="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  function draw() {
    box.innerHTML = '<div class="dh"><h2>今日一題</h2><div>' + (tab === "q" ? seg([["A", "數學 A"], ["B", "數學 B"]], subj, "subj") : "") + seg([["q", "學測題"], ["p", "謎題"]], tab, "tab") + '</div></div><div id="db"></div>';
    $all("[data-tab]", box).forEach(function (b) { b.onclick = function () { tab = b.getAttribute("data-tab"); draw(); }; });
    $all("[data-subj]", box).forEach(function (b) { b.onclick = function () { subj = b.getAttribute("data-subj"); save("subj", subj); draw(); }; });
    if (tab === "q") question($("#db")); else [p24, line, wall][dn % 3]($("#db"), Math.floor(dn / 3));
  }
  function question(el) {
    var q = DAILY[subj][wd % DAILY[subj].length], id = q[0], kind = q[1], ans = q[2], y = id.slice(0, 3), n = id.split("-")[1];
    unit = function () { return unitOf(y, subj, n) || q[3]; };
    var f = kind === "f", chosen = [];
    el.innerHTML = '<p class="mut">' + y + " 年學測數學 " + subj + "　第 " + n + " 題　" + { s: "單選", m: "多選", f: "選填" }[kind] + '　<span id="unit">' + DATA.units[subj][unit() - 1] + "</span>" + (weekend ? "　（週一換新題）" : "") + '</p><p class="mut swipe">題目可以左右滑動</p><div class="qimg" tabindex="0"><img src="img/q/' + id + '.png" width="1500" height="' + q[4] + '" alt="' + y + " 學測數" + subj + "第 " + n + ' 題"></div>' +
      (f ? '<div class="cells">' + ans.split("").map(function (_, i) { return "<label>" + n + "-" + (i + 1) + '<select><option value="">　</option><option value="-">−</option><option>±</option>' + "0123456789".split("").map(function (d) { return "<option>" + d + "</option>"; }).join("") + "</select></label>"; }).join("") + "</div>"
        : '<div class="opt">' + [1, 2, 3, 4, 5].map(function (i) { return '<button aria-pressed="false" data-o="' + i + '" aria-label="選項 ' + i + '">' + i + "</button>"; }).join("") + "</div>") +
      '<div class="act"><button class="btn" id="chk">對答案</button><button class="btn o" id="show" hidden>看答案</button></div><div id="res" aria-live="polite"></div>';
    $all("[data-o]", el).forEach(function (b) {
      b.onclick = function () {
        var o = b.getAttribute("data-o");
        if (kind === "s") chosen = [o]; else chosen = chosen.indexOf(o) < 0 ? chosen.concat(o) : chosen.filter(function (x) { return x !== o; });
        $all("[data-o]", el).forEach(function (c) { c.setAttribute("aria-pressed", chosen.indexOf(c.getAttribute("data-o")) >= 0); });
        $("#res").innerHTML = "";
      };
    });
    var pretty = f ? ans.split("").map(function (c, i) { return n + "-" + (i + 1) + " 填 " + (c === "-" ? "−" : c); }).join("，") : ans.split("").map(function (c) { return "(" + c + ")"; }).join("");
    function more() { return "<p><a " + ext(L.gsat + "#" + subj + "-" + unit()) + ">看這個單元五年的題目</a></p>"; }
    $("#chk").onclick = function () {
      var v = f ? $all("select", el).map(function (s) { return s.value; }) : chosen.slice().sort();
      if (!v.length || (f && v.some(function (x) { return !x; }))) { $("#res").innerHTML = '<p class="msg">' + (f ? "每一格都要填" : "先選答案") + "。</p>"; return; }
      var ok = v.join("") === ans;
      $("#res").innerHTML = ok ? '<p class="msg ok">答對了！答案是 ' + pretty + "。</p>" + more() : '<p class="msg no">還不對，再想一下。' + (kind === "m" ? "多選題要全部選對。" : "") + "</p>";
      if (!ok) $("#show").hidden = false;
    };
    $("#show").onclick = function () { $("#res").innerHTML = '<p class="msg">答案是 ' + pretty + "。</p>" + more(); };
  }
  /* ---- 24 點 ---- */
  function p24(el, k) {
    var P = PUZZLES.p24[mod(k, PUZZLES.p24.length)], st, a, op, hist, seen = false;
    function reset() { st = P.n.map(function (n) { return { n: n, d: 1, t: String(n) }; }); a = null; op = null; hist = []; }
    function g(x, y) { return y ? g(y, x % y) : Math.abs(x); }
    function calc(x, y, o) {
      var n, d;
      if (o === "+") { n = x.n * y.d + y.n * x.d; d = x.d * y.d; } else if (o === "−") { n = x.n * y.d - y.n * x.d; d = x.d * y.d; } else if (o === "×") { n = x.n * y.n; d = x.d * y.d; } else { if (!y.n) return null; n = x.n * y.d; d = x.d * y.n; }
      if (d < 0) { n = -n; d = -d; } var h = g(n, d) || 1; return { n: n / h, d: d / h };
    }
    function show(x) { return x.d === 1 ? String(x.n).replace("-", "−") : frac(String(x.n).replace("-", "−"), x.d); }
    function r() {
      var done = st.length === 1, win = done && st[0].n === 24 && st[0].d === 1;
      el.innerHTML = '<p class="big" style="margin-top:8px"><b>24 點</b>：四個數字各用一次，加減乘除，算出 24。</p><p class="mut">點一個數字、一個運算、再點另一個數字，兩個數就會合成一個。</p><div class="nums" style="margin-top:16px">' + st.map(function (x, i) { return '<button data-i="' + i + '" aria-pressed="' + (a === i) + '">' + show(x) + "</button>"; }).join("") + '</div><div class="ops">' + ["+", "−", "×", "÷"].map(function (o) { return '<button data-op="' + o + '" aria-pressed="' + (op === o) + '">' + o + "</button>"; }).join("") + '</div><div class="act" style="margin-top:20px"><button class="btn o" id="un">上一步</button><button class="btn o" id="re">重來</button><button class="btn o" id="an">看一種解法</button></div><div aria-live="polite">' + (win ? '<p class="msg ok">24！算出來了。</p>' : done ? '<p class="msg no">這次是 ' + show(st[0]) + "，再試一次。</p>" : "") + (seen ? '<p class="msg">' + P.a + " ＝ 24</p>" : "") + "</div>";
      $all("[data-i]", el).forEach(function (b) {
        b.onclick = function () {
          var i = +b.getAttribute("data-i");
          if (a === null || op === null || a === i) { a = a === i ? null : i; if (a === null) op = null; return r(); }
          var c = calc(st[a], st[i], op); if (!c) return;
          hist.push(st); st = st.filter(function (_, j) { return j !== a && j !== i; }).concat(c); a = st.length > 1 ? st.length - 1 : null; op = null; r();
        };
      });
      $all("[data-op]", el).forEach(function (b) { b.onclick = function () { if (a !== null) { op = b.getAttribute("data-op"); r(); } }; });
      $("#un").onclick = function () { if (hist.length) st = hist.pop(); a = op = null; r(); };
      $("#re").onclick = function () { reset(); r(); };
      $("#an").onclick = function () { seen = true; r(); };
    }
    reset(); r();
  }
  /* ---- 一筆畫 ---- */
  function line(el, k) {
    var P = PUZZLES.line[mod(k, PUZZLES.line.length)], path = [], used = [], said = "";
    function xy(i) { return [50 + P.v[i][0] * 100, 30 + P.v[i][1] * 80]; }
    var deg = P.v.map(function (_, i) { return P.e.filter(function (e) { return e[0] === i || e[1] === i; }).length; }), odd = deg.filter(function (d) { return d % 2; }).length;
    function r() {
      var done = used.length === P.e.length;
      el.innerHTML = '<p class="big" style="margin-top:8px"><b>一筆畫</b>：每條線剛好走一次，畫得完嗎？</p><div class="pz"><svg class="trace" viewBox="0 0 300 300">' +
        P.e.map(function (e, i) { var a = xy(e[0]), b = xy(e[1]), u = used.indexOf(i) >= 0; return '<path d="M' + a + "L" + b + '" stroke="' + (u ? C.p : "#B8C2D3") + '" stroke-width="' + (u ? 9 : 6) + '" stroke-linecap="round"/>'; }).join("") +
        P.v.map(function (_, i) { var a = xy(i), c = path[path.length - 1] === i; return '<g data-v="' + i + '" tabindex="0" role="button" aria-label="點 ' + (i + 1) + '" style="cursor:pointer"><circle cx="' + a[0] + '" cy="' + a[1] + '" r="26" fill="transparent"/><circle cx="' + a[0] + '" cy="' + a[1] + '" r="13" fill="' + (c ? C.y : "#fff") + '" stroke="' + C.ink + '" stroke-width="5"/></g>'; }).join("") +
        '</svg><div><p>從任何一個點開始，照順序點下一個點，線就會跟著走。</p><div class="act"><button class="btn o" id="un">上一步</button><button class="btn o" id="re">重來</button><button class="btn" id="no">這張畫不完</button></div><div aria-live="polite">' + (done ? '<p class="msg ok">畫完了！</p>' : "") + said + "</div></div></div>";
      $all("[data-v]", el).forEach(function (b) {
        b.onclick = b.onkeydown = function (ev) {
          if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return; if (ev.preventDefault) ev.preventDefault();
          var v = +b.getAttribute("data-v");
          if (!path.length) { path = [v]; said = ""; return r(); }
          var l = path[path.length - 1], i = -1; P.e.forEach(function (e, j) { if (used.indexOf(j) < 0 && ((e[0] === l && e[1] === v) || (e[1] === l && e[0] === v))) i = j; });
          if (i >= 0) { used.push(i); path.push(v); said = ""; r(); } else if (!used.length) { path = [v]; r(); }
        };
      });
      $("#un").onclick = function () { path.pop(); used.pop(); said = ""; r(); };
      $("#re").onclick = function () { path = []; used = []; said = ""; r(); };
      $("#no").onclick = function () {
        var why = "數一數每個點連著幾條線：有 " + odd + " 個點連著奇數條。奇數點只能當起點或終點，" + (odd > 2 ? "最多兩個，所以不可能一筆畫完。" : (odd ? "剛好兩個，所以從其中一個出發就畫得完。" : "這裡一個都沒有，所以從哪裡出發都畫得完。"));
        said = '<p class="msg ' + (odd > 2 ? 'ok">對，畫不完。' : 'no">其實畫得完。') + "</p><p>" + why + "</p><p><a " + go("read", "id=bridge") + ">讀〈七橋問題〉</a></p>"; r();
      };
    }
    r();
  }
  /* ---- 數牆 ---- */
  function wall(el, k) {
    var P = PUZZLES.wall[mod(k, PUZZLES.wall.length)], g = [], num = {}, said = "";
    P.c.forEach(function (c) { num[c[0]] = c[1]; }); for (var i = 0; i < 25; i++) g[i] = 0;
    function nb(i) { var r = Math.floor(i / 5), c = i % 5, o = []; if (r) o.push(i - 5); if (r < 4) o.push(i + 5); if (c) o.push(i - 1); if (c < 4) o.push(i + 1); return o; }
    function grp(i) { var s = [i], q = [i]; while (q.length) nb(q.pop()).forEach(function (j) { if (g[j] === g[i] && s.indexOf(j) < 0) { s.push(j); q.push(j); } }); return s; }
    function check() {
      var i, b = g.indexOf(1), n = g.filter(Boolean).length;
      for (i = 0; i < 20; i++) if (i % 5 < 4 && g[i] && g[i + 1] && g[i + 5] && g[i + 6]) return "有一塊 2×2 全黑了。";
      for (i = 0; i < 25; i++) if (!g[i]) { var s = grp(i), h = s.filter(function (j) { return num[j]; }); if (h.length > 1) return "有兩個數字連在同一塊白色裡。"; if (!h.length) return "有一塊白色沒有數字。"; if (num[h[0]] !== s.length) return "數字 " + num[h[0]] + " 那一塊，現在有 " + s.length + " 格白色。"; }
      if (b < 0 || grp(b).length !== n) return "黑色還沒有連成一整片。"; return "";
    }
    function r() {
      el.innerHTML = '<p class="big" style="margin-top:8px"><b>數牆</b>：把一些格子塗黑，蓋出一道牆。</p><div class="pz"><div class="wall">' + g.map(function (v, i) { return num[i] ? "<button disabled>" + num[i] + "</button>" : '<button data-c="' + i + '" class="' + (v ? "k" : "") + '" aria-label="第 ' + (Math.floor(i / 5) + 1) + " 列第 " + (i % 5 + 1) + " 格，" + (v ? "黑" : "白") + '"></button>'; }).join("") +
        '</div><div><ul><li>數字是那一塊白色有幾格，每塊只有一個數字。</li><li>黑色要全部連在一起。</li><li>不能有 2×2 全黑。</li></ul><div class="act"><button class="btn" id="ck">檢查</button><button class="btn o" id="re">重來</button><button class="btn o" id="an">看解答</button></div><div aria-live="polite">' + said + "</div><p><a " + go("read", "id=nuri") + ">讀〈黑白世界：數牆〉</a></p></div></div>";
      $all("[data-c]", el).forEach(function (b) { b.onclick = function () { var i = +b.getAttribute("data-c"); g[i] = 1 - g[i]; said = ""; r(); }; });
      $("#ck").onclick = function () { var m = check(); said = m ? '<p class="msg no">' + m + "</p>" : '<p class="msg ok">完成了，這是唯一的解。</p>'; r(); };
      $("#re").onclick = function () { g = g.map(function () { return 0; }); said = ""; r(); };
      $("#an").onclick = function () { g = P.a.split("").map(Number); said = ""; r(); };
    }
    r();
  }
  draw();
  /* 試算表的日期有變，只重畫兩張倒數卡片，做到一半的題目不受影響 */
  SHEET.use(["exams", "bigExams"], function () { $("#count").innerHTML = two(); });
  /* 學測網頁的資料更新了，占分表和單元名稱跟著更新；讀不到就用 gsat-data.js 的備份 */
  (function () {
    var keep = DATA, s = document.createElement("script");
    s.onload = function () {
      try { $("#ch").innerHTML = ch(); var u = $("#unit"); if (u) u.innerHTML = DATA.units[subj][unit() - 1]; }
      catch (e) { DATA = keep; $("#ch").innerHTML = ch(); }
    };
    s.src = L.gsat + "data.js?_=" + Math.floor(Date.now() / 6e5); document.head.appendChild(s);
  })();
})();
