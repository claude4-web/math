/* 試算表檢查：給改試算表的老師看。只把讀到的東西列出來，不會改任何內容。 */
(function () {
  var TAB = SHEET.TAB, K = Object.keys(TAB), res = {}, left = K.length;
  page("check", band("試算表檢查", "改完試算表，來這裡看網站讀到什麼", C.ink) + '<div class="sec"><div class="w"><div id="sum" aria-live="polite"><h2>正在讀試算表</h2><p class="big">等幾秒鐘就好。</p></div><div id="tabs"></div></div></div>');
  function left2(e) { var t = dayNo(today()); return dayNo(e.to) < t ? "考完了" : dayNo(e.from) <= t ? "考試中" : "還有 " + (dayNo(e.from) - t) + " 天"; }
  function link(n, u) { return n + '　<a href="' + u + '" target="_blank" rel="noopener">' + u + "</a>"; }
  var SHOW = {
    exams: function (d) { return d.map(function (e) { return e.who + "　" + e.name + "　" + span(e) + "<b>" + left2(e) + "</b>"; }); },
    bigExams: function (d) { return d.map(function (e) { return e.name + "　" + span(e) + "<b>" + left2(e) + "</b>"; }); },
    teachers: function (d) { return [d.map(function (t) { return t[0]; }).join("、")]; },
    chairs: function (d) { return ["最新：" + d[0][0] + " 學年度　" + d[0][1]]; },
    articles: function (d) { return d.map(function (a) { return link(a.t, a.url); }); },
    practice: function (d) { return d.map(function (u) { return link(u[0] + "　" + u[1] + (u[2] ? "　" + u[2] : ""), u[3]); }); },
    links: function (d) {
      return (d.phone ? ["電話　" + d.phone] : []).concat(d.ceec ? link("大考中心", d.ceec) : [], d.solutions.map(function (s) { return link(s[0], s[1]); }), d.mathsys ? link("招聯會校系採計", d.mathsys) : [], d.school ? link("教務處選課資料", d.school) : [],
        PAGES.filter(function (p) { return d.sites[p[0]]; }).map(function (p) { return link("協作平台　" + p[1], d.sites[p[0]]); }));
    }
  };
  function draw() {
    var no = K.filter(function (k) { return !res[k] || !res[k].ok; }), bad = K.reduce(function (n, k) { return n + (res[k] && res[k].ok ? res[k].bad.length : 0); }, 0), box = $("#sum"), h, p;
    if (no.length === K.length) { h = "讀不到試算表"; p = "網站先用原本的資料，學生看到的不受影響。請確認試算表的共用設定是「知道連結的任何人」都能檢視。"; }
    else if (no.length) { h = "有分頁讀不到"; p = "「" + no.map(function (k) { return TAB[k].name; }).join("」「") + "」讀不到，網站先用原本的資料。請看看分頁是不是被刪掉，或第一列的標題不見了。"; }
    else if (bad) { h = "讀到了，有 " + bad + " 個地方要看一下"; p = "紅字的那幾筆，網站會先跳過或照著猜。改好之後按一下重新檢查。"; }
    else { h = "都讀到了"; p = "網站已經在用試算表的內容。"; }
    box.className = no.length || bad ? "bad" : "good";
    box.innerHTML = "<h2>" + h + '</h2><p class="big">' + p + '</p><button class="btn">重新檢查</button>'; $("button", box).onclick = function () { location.reload(); };
    $("#tabs").innerHTML = K.map(function (k) {
      var r = res[k], ok = r && r.ok;
      return '<section class="tab"><h3>' + TAB[k].name + "</h3><div>" + (ok ? '<p class="st g">' + (r.n ? "讀到 " + r.n + " 列" : "目前是空的") + "</p>" : '<p class="st r">讀不到，先用原本的資料</p>') +
        "<ul>" + ((r && r.bad) || []).map(function (b) { return '<li class="x">' + b + "</li>"; }).join("") + (ok && r.n ? SHOW[k](r.data) : []).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div></section>";
    }).join("");
  }
  K.forEach(function (k) { SHEET.ask(k, function (t) { res[k] = t ? SHEET.parse(k, t) : null; if (!--left) draw(); }); });
})();
