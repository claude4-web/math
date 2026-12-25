(function () {
  var T, col = [C.r, C.y, C.g, C.p];
  /* 蜂巢：一列 n 格、下一列 n−1 格，依人數自動排 */
  function hive(n) {
    var rows = [], i = 0, k = 0; while (i < T.length) { var m = k % 2 ? n - 1 : n; rows.push(T.slice(i, i + m)); i += m; k++; }
    var s = 92, w = s * Math.sqrt(3), out = "";
    rows.forEach(function (r, j) {
      r.forEach(function (t, i) {
        var x = w * (i + .5 + (j % 2 ? .5 : 0)), y = s + j * 1.5 * s, c = col[(i + j * 2 + (j % 2)) % 4], p = [];
        for (var q = 0; q < 6; q++) p.push((x + (s - 5) * Math.sin(q * Math.PI / 3)).toFixed(1) + "," + (y + (s - 5) * Math.cos(q * Math.PI / 3)).toFixed(1));
        out += '<polygon points="' + p.join(" ") + '" fill="' + c + '"/><text x="' + x.toFixed(1) + '" y="' + (y + 10) + '" text-anchor="middle" font-size="29" font-weight="900" fill="' + (c === C.y ? C.ink : "#fff") + '">' + t[0] + "</text>";
      });
    });
    return '<svg class="hive" viewBox="0 0 ' + (w * n).toFixed(0) + " " + ((rows.length - 1) * 1.5 * s + 2 * s) + '" role="img" aria-label="數學科老師：' + T.map(function (t) { return t[0]; }).join("、") + '">' + out + "</svg>";
  }
  function acc(t, l) { return "<details><summary>" + t + '<svg width="26" height="16" viewBox="0 0 26 16" fill="none" stroke="' + C.ink + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3L13 13L23 3"/></svg></summary><div class="list">' + l.map(function (x) { return "<div><span>" + x[0] + "</span><span>" + x[1] + "</span></div>"; }).join("") + "</div></details>"; }
  function n() { return window.innerWidth < 600 ? 3 : window.innerWidth < 900 ? 5 : 7; }
  function draw() {
    T = SETTINGS.teachers;
    page("about", band("關於我們", "認識文華數學科", C.ink) + '<div class="sec"><div class="w"><h2>數學科老師</h2><div id="hive">' + hive(n()) + '</div><div style="height:36px"></div>' + acc("教師到職日", T) + acc("歷任科主席", SETTINGS.chairs.map(function (c) { return [c[0] + " 學年度", c[1]]; })) + '<h2 style="margin-top:48px">聯絡我們</h2><p class="big">數學科辦公室　' + SETTINGS.phone + "</p></div></div>");
  }
  draw();
  var last = n(); window.addEventListener("resize", function () { if (n() !== last) { last = n(); document.getElementById("hive").innerHTML = hive(last); } });
  SHEET.use(["teachers", "chairs"], draw);
})();
