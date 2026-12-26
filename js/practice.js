/* 段考練習。題目清單在試算表「段考練習」分頁（備用資料在 settings.js）。
   每個單元一列，固定三個按鈕：學測題、線上測驗、練習題。沒有的那一格留空，上下才會對齊。
   同一個學期有分數 A、數 B 時，網站會自己分成兩區；「適用」空白的單元兩區都放。
   這裡只記每個單元是學測網頁的第幾個單元（數 A、數 B 的編號相同）。 */
var GSAT = {
  "數與式": 1, "多項式": 2, "直線與圓": 3, "指數與對數函數": 4, "數列級數": 5, "數據分析": 6, "排列組合": 7, "機率": 8, "三角比": 9,
  "三角函數": 10, "平面向量": 11, "空間向量": 12, "空間概念": 12, "空間中的平面與直線": 13, "矩陣": 14
};
(function () {
  var NO = '<i class="no"></i>';
  function next(w) {
    var x = nextExam(SETTINGS.exams.filter(function (e) { return e.who === w; }));
    return "<tr><th>" + w + "</th>" + (x ? "<td>" + x.e.name + "　" + span(x.e) + "</td><td>" + nw(x.days ? "還有 <b>" + x.days + "</b> 天" : "<b>考試中，加油</b>") + "</td>" : "<td>下學期日期公布後更新</td><td></td>") + "</tr>";
  }
  /* 科別：「數學A」「數學 A」當成同一個 */
  function sub(u) { return (u[2] || "").replace(/\s/g, "").replace(/([\u4e00-\u9fff])([A-Za-z])/, "$1 $2"); }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  /* 分區：[學期, 科別, 這一區的單元] */
  function parts() {
    var P = SETTINGS.practice, out = [];
    uniq(P.map(function (u) { return u[0]; })).forEach(function (t) {
      var L = P.filter(function (u) { return u[0] === t; }), S = uniq(L.map(sub)).filter(Boolean);
      (S.length ? S : [""]).forEach(function (s) { out.push([t, s, L.filter(function (u) { return !sub(u) || sub(u) === s; })]); });
    });
    return out;
  }
  function btn(cls, u, name, unit) { return u ? '<a class="btn ' + cls + '" ' + ext(u) + ' aria-label="' + name + "：" + unit + '">' + name + "</a>" : NO; }
  function row(u, s, tag) {
    var n = u[1].split("、").map(function (x) { return GSAT[x]; }).filter(Boolean)[0];
    return '<div class="u"><div><b>' + u[1] + "</b>" + (tag && u[6] ? "<small>" + u[6] + "</small>" : "") + (u[4] ? "<small>出處：" + u[4] + "</small>" : "") + '</div><div class="row">' +
      btn("o", n && SETTINGS.links.gsat + "#" + (/B/.test(s) ? "B-" : "A-") + n, "學測題", u[1]) + btn("o", u[5], "線上測驗", u[1]) + btn("red", u[3], "練習題", u[1]) + "</div></div>";
  }
  function part(p) {
    var tags = uniq(p[2].map(function (u) { return u[6] || ""; })), one = tags.length === 1;
    return '<section class="term"><h2>' + p[0] + (p[1] ? "<b>" + p[1] + "</b>" : "") + (one && tags[0] ? "<em>" + tags[0] + "</em>" : "") + "</h2><div>" +
      p[2].map(function (u) { return row(u, p[1], !one); }).join("") + "</div></section>";
  }
  function draw() {
    page("practice", band("段考練習", "找到這次的範圍，先練一份", C.r) + '<div class="sec"><div class="w"><div class="next"><h2>下一次段考</h2><table>' + next("高三") + next("高一、高二") + "</table></div>" +
      '<p class="tip">' + nw("練習題的答案就在題目下面。") + nw("想先自己做，點「線上測驗」。") + "</p>" + parts().map(part).join("") +
      '<p class="mut src">' + (SETTINGS.practice.some(function (u) { return u[4]; }) ? "沒有另外標出處的" : "") + "練習題出處：教育部高中數學學科中心，取自國教署<a " + ext("https://ghresource.k12ea.gov.tw/nss/p/Mathematics") + ">普通型高中學科資源平臺</a>，以<a " +
      ext("https://creativecommons.org/licenses/by-nc-sa/3.0/tw/") + ">創用 CC 姓名標示－非商業性－相同方式分享</a>授權。線上測驗由均一教育平台提供。</p></div></div>");
  }
  draw(); SHEET.use(["exams", "practice"], function (k) { if (k !== "links") draw(); });
})();
