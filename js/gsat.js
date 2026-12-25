(function () {
  var L = SETTINGS.links;
  function pub() { return "<a " + ext(L.ceec) + ">大考中心</a>" + L.solutions.map(function (s) { return "<a " + ext(s[1]) + ">" + s[0] + "</a>"; }).join(""); }
  page("gsat", band("學測分主題", "五年的數學 A、數學 B，照單元找題目", C.y, 1) + '<div class="sec" style="padding-bottom:30px"><div class="w"><div class="top"><p class="big">圈圈大小是當年占分。點圈圈看題目，點單元看五年的題目。</p><a class="btn" ' + ext(L.gsat) + '>開新分頁投影上課</a></div></div></div><div class="w" style="max-width:1280px"><iframe class="gf" src="' + L.gsat + '" title="學測數學歷屆試題，依單元分類"></iframe></div><div class="sec soft"><div class="w"><h2>想看原卷和詳解？</h2><div class="pub">' + pub() + '</div><p class="mut" style="margin-top:16px">詳解由各出版社提供，請到出版社網站觀看。</p></div></div>');
  SHEET.use([], function () { $(".pub").innerHTML = pub(); });
})();
