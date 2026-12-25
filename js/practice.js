/* 段考練習。每列：單元、適用科別（可空白）、PDF 的雲端硬碟編號、學測同單元（科別-單元編號） */
var PRACTICE = [
  ["高一上", [["數與式", "", "112XGqjxMsPysU0_2vfQFnbeCz2ZanLmO", ["A-1"]], ["多項式", "", "12VI4aQPOutBWr7K551Hi2lwIhADsttGj", ["A-2"]], ["直線與圓", "", "1ifXOUvcJolOSR8DVtVsMG_JloUAuClHy", ["A-3"]]]],
  ["高一下", [["數列級數、數據分析", "", "1Enzw4E0rwRGAk68PVmxAZUJN626FgxkX", ["A-5", "A-6"]], ["排列組合、機率", "", "1MgrUYV9uGvVYAlQyNpz4iKm_FR63U89c", ["A-7", "A-8"]], ["三角比", "", "1YP3ey2SIPcp07cMgCFxvwZ5bLABRUNKl", ["A-9"]]]],
  ["高二上", [["三角函數", "", "13WpaLrn6VhIuc2WuU6ohX1QgrQZbJQDB", ["A-10", "B-10"]], ["指數與對數函數", "數學 A", "1x7pBGmmniHYgNNZH44nqAdLtor3Cp2KE", ["A-4"]], ["指數與對數函數", "數學 B", "17iw6Ic0P-XR5mDcXMc2P_4t7upnbPc30", ["B-4"]], ["平面向量", "", "1PNtf-h_0nqIEh5f_XgX590sWckcPjE14", ["A-11", "B-11"]]]],
  ["高二下", [["空間向量", "數學 A", "1Y8HIL-N7QQZUbcoo1B5QCbJGQc36kX1S", ["A-12"]], ["空間中的平面與直線", "數學 A", "1i-5x3llLE_h1313SJItGVXUwxRPjQZKO", ["A-13"]], ["空間概念", "數學 B", "1EMSzrRKTt_Lfm-U7fRv7CRGmueBCIHCo", ["B-12"]], ["機率", "", "1H6eFUejWL0t29oCvp59Te6WhUdgPWTOf", ["A-8", "B-8"]]]]
];
(function () {
  var next = ["高三", "高一、高二"].map(function (w) { var x = nextExam(SETTINGS.exams.filter(function (e) { return e.who === w; })); return "<span>" + w + "　" + (x ? x.e.name + " " + span(x.e) + "　" + (x.days ? "還有 <b>" + x.days + "</b> 天" : "<b>考試中，加油</b>") : "下學期日期公布後更新") + "</span>"; }).join("");
  page("practice", band("段考練習", "找到這次的範圍，先練一份", C.r) + '<div class="sec"><div class="w"><div class="next"><h2>下一次段考</h2>' + next + "</div>" +
    PRACTICE.map(function (t) {
      return '<section class="term"><h2>' + t[0] + "</h2><div>" + t[1].map(function (u) {
        return '<div class="u"><div><b>' + u[0] + "</b>" + (u[1] ? "<em>" + u[1] + "</em>" : "") + '</div><div class="row"><a class="btn red" ' + ext("https://drive.google.com/file/d/" + u[2] + "/view") + ">練習題</a>" + u[3].map(function (g) { var ab = g.charAt(0), multi = u[3].length > 1, same = multi && u[3][0].charAt(0) === u[3][1].charAt(0); return '<a class="btn o" ' + ext(SETTINGS.links.gsat + "#" + g) + ">學測題" + (multi ? (same ? "　" + { "A-5": "數列級數", "A-6": "數據分析", "A-7": "排列組合", "A-8": "機率" }[g] : "　數 " + ab) : "") + "</a>"; }).join("") + "</div></div>";
      }).join("") + "</div></section>";
    }).join("") + '<p class="mut" style="margin-top:26px">練習題出處：教育部高中數學學科中心「定期考優良試題推介」，取自國教署普通型高中學科資源平臺。</p></div></div>');
})();
