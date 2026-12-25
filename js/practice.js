/* 段考練習。題目清單在試算表「段考練習」分頁（備用資料在 settings.js）。
   這裡只記每個單元對到學測網頁的哪個單元（科別-單元編號）。
   同名的單元，數 A、數 B 要分開時，名稱後面加 A 或 B。 */
var GSAT = {
  "數與式": ["A-1"], "多項式": ["A-2"], "直線與圓": ["A-3"], "數列級數、數據分析": ["A-5", "A-6"], "排列組合、機率": ["A-7", "A-8"], "三角比": ["A-9"],
  "三角函數": ["A-10", "B-10"], "指數與對數函數A": ["A-4"], "指數與對數函數B": ["B-4"], "平面向量": ["A-11", "B-11"],
  "空間向量": ["A-12"], "空間中的平面與直線": ["A-13"], "空間概念": ["B-12"], "機率": ["A-8", "B-8"]
};
var GNAME = { "A-5": "數列級數", "A-6": "數據分析", "A-7": "排列組合", "A-8": "機率" };
(function () {
  function next(w) {
    var x = nextExam(SETTINGS.exams.filter(function (e) { return e.who === w; }));
    return "<tr><th>" + w + "</th>" + (x ? "<td>" + x.e.name + "　" + span(x.e) + "</td><td>" + nw(x.days ? "還有 <b>" + x.days + "</b> 天" : "<b>考試中，加油</b>") + "</td>" : "<td>下學期日期公布後更新</td><td></td>") + "</tr>";
  }
  function gsat(u) {
    var g = GSAT[u[1] + u[2].slice(-1)] || GSAT[u[1]] || [], one = g.length < 2, same = !one && g[0].charAt(0) === g[1].charAt(0);
    return g.map(function (c) { return '<a class="btn o" ' + ext(SETTINGS.links.gsat + "#" + c) + ">學測題" + (one ? "" : "　" + (same ? GNAME[c] : "數 " + c.charAt(0))) + "</a>"; }).join("");
  }
  function draw() {
    var T = []; SETTINGS.practice.forEach(function (u) { if (T.indexOf(u[0]) < 0) T.push(u[0]); });
    page("practice", band("段考練習", "找到這次的範圍，先練一份", C.r) + '<div class="sec"><div class="w"><div class="next"><h2>下一次段考</h2><table>' + next("高三") + next("高一、高二") + "</table></div>" +
      T.map(function (t) {
        return '<section class="term"><h2>' + t + "</h2><div>" + SETTINGS.practice.filter(function (u) { return u[0] === t; }).map(function (u) {
          return '<div class="u"><div><b>' + u[1] + "</b>" + (u[2] ? "<em>" + u[2] + "</em>" : "") + (u[4] ? '<small>出處：' + u[4] + "</small>" : "") + '</div><div class="row">' + gsat(u) + '<a class="btn red" ' + ext(u[3]) + ">練習題</a></div></div>";
        }).join("") + "</div></section>";
      }).join("") + '<p class="mut" style="margin-top:26px">' + (SETTINGS.practice.some(function (u) { return u[4]; }) ? "沒有另外標出處的" : "") + "練習題出處：教育部高中數學學科中心「定期考優良試題推介」，取自國教署普通型高中學科資源平臺。</p></div></div>");
  }
  draw(); SHEET.use(["exams", "practice"], function (k) { if (k !== "links") draw(); });
})();
