/* ============================================================
   平常要改內容，請改 Google 試算表「數學科網站後台」，不用動這個檔案。
   這裡是備用資料：試算表讀不到的時候，網站就用這裡的。
   日期寫成 "2027-01-22"。
   ============================================================ */
var SETTINGS = {

  /* 試算表的編號（網址 /d/ 後面那一段）。換一份試算表就改這裡，分頁編號在 sheet.js。 */
  sheet: "1Jl-f0zT6jZ-X492j7MyVzOUJnYCCoafpmn_wGYIBKz8",

  /* 段考。who 只能寫「高三」或「高一、高二」。全部考完、還沒有新日期時，首頁會顯示「下學期日期公布後更新」。 */
  exams: [
    { who: "高三",       name: "期末考", from: "2026-12-30", to: "2026-12-31" },
    { who: "高一、高二", name: "期末考", from: "2027-01-18", to: "2027-01-20" }
  ],

  /* 大考。過了就自動換下一個。 */
  bigExams: [
    { name: "116 學測",     from: "2027-01-22", to: "2027-01-24" },
    { name: "116 分科測驗", from: "2027-07-10", to: "2027-07-11" }
  ],

  /* 老師名單。名字中間用 ○。 */
  teachers: [
    ["王○儀","1995/8/1"],["邱○星","2002/8/1"],["許○易","2004/8/1"],["林○賢","2005/8/1"],
    ["黃○禾","2005/8/1"],["羅○玉","2006/8/1"],["李○安","2008/8/1"],["劉○惠","2008/8/1"],
    ["陳○賢","2010/8/1"],["陳○岳","2011/8/1"],["林○誠","2011/8/1"],["楊○甄","2012/8/1"],
    ["歐○玉","2013/8/1"],["陳○琪","2015/8/1"],["楊○雯","2018/8/1"],["盧○任","2020/8/1"],
    ["何○翰","2025/8/1"],["蔡○良","2026/8/1"],["黃○哲","2026/8/1"],["藍○文","2026/8/1"]
  ],

  /* 歷任科主席 */
  chairs: [
    [115,"盧○任"],[114,"歐○玉"],[113,"陳○香"],[112,"陳○賢"],[111,"陳○賢"],[110,"陳○岳"],
    [109,"楊○甄"],[108,"林○誠"],[107,"陳○君"],[106,"李○安"],[105,"羅○玉"],[104,"林○賢"],
    [103,"黃○禾"],[102,"邱○星"],[101,"許○易"],[100,"洪○月"],[99,"王○儀"],[98,"張○燦"],
    [97,"王○君"],[96,"石○成"],[95,"姚○語"],[94,"姚○語"],[93,"劉○銘"],[92,"涂○源"],
    [91,"涂○源"],[90,"涂○源"],[89,"李○維"],[88,"莊○桂"],[87,"林○榮"],[86,"姚○語"],
    [85,"林○宏"],[84,"翁○武"],[83,"許○生"],[82,"陳○玲"],[81,"吳○吉"],[80,"呂○川"],
    [79,"陳○傑"],[78,"涂○源"]
  ],

  /* 段考練習：學期、單元、適用科別（空白就是數 A、數 B 都放）、練習題網址、出處（空白就是學科中心）、線上測驗網址、標示 */
  practice: [
    ["高一上", "數與式", "", "https://drive.google.com/file/d/1ex-YXsp3G-6oXEj1q3jOYwqiN9vsupz2/view", "", "https://www.junyiacademy.org/exam/c433d9289baa40ac944a67e044cb80c9?parent-topic-id=j-m10-exam", "115 年新題"],
    ["高一上", "多項式", "", "https://drive.google.com/file/d/1AWHhQPdXfoDt_R614d0cbWjxTBkKlAfm/view", "", "https://www.junyiacademy.org/exam/3dbf289edd78427abbd81f36ea194ea5?parent-topic-id=j-m10-exam", "115 年新題"],
    ["高一上", "直線與圓", "", "https://drive.google.com/file/d/1Mflyior1JrpYsgvmkza_XLjTLCObDaYW/view", "", "https://www.junyiacademy.org/exam/209c1910fe0a4b75aaee41e3b0b61927?parent-topic-id=j-m10-exam", "115 年新題"],
    ["高一下", "數列級數", "", "https://drive.google.com/file/d/1Enzw4E0rwRGAk68PVmxAZUJN626FgxkX/view", "", "https://www.junyiacademy.org/topics/j-m10a-c04-lca", ""],
    ["高一下", "數據分析", "", "https://drive.google.com/file/d/1Enzw4E0rwRGAk68PVmxAZUJN626FgxkX/view", "", "https://www.junyiacademy.org/topics/j-m10a-c05-lca", ""],
    ["高一下", "排列組合", "", "https://drive.google.com/file/d/1MgrUYV9uGvVYAlQyNpz4iKm_FR63U89c/view", "", "https://www.junyiacademy.org/topics/j-m10a-c06-lca", ""],
    ["高一下", "機率", "", "https://drive.google.com/file/d/1MgrUYV9uGvVYAlQyNpz4iKm_FR63U89c/view", "", "https://www.junyiacademy.org/topics/j-m10a-c06-lca", ""],
    ["高一下", "三角比", "", "https://drive.google.com/file/d/1YP3ey2SIPcp07cMgCFxvwZ5bLABRUNKl/view", "", "https://www.junyiacademy.org/topics/j-m10a-c07-lca", ""],
    ["高二上", "三角函數", "數學 A", "https://drive.google.com/file/d/1sWrVKLCeSOJWDrelqEzSdRKtx0i5g22x/view", "", "https://www.junyiacademy.org/exam/56ba9a9bd880408e823374190c635f47?parent-topic-id=j-m11-exam", "115 年新題"],
    ["高二上", "指數與對數函數", "數學 A", "https://drive.google.com/file/d/13Jd5uNZMAVskuIy749GhL4kkb1rKzD-X/view", "", "https://www.junyiacademy.org/exam/014d41952fd74c39bcb100bbbc21c744?parent-topic-id=j-m11-exam", "115 年新題"],
    ["高二上", "平面向量", "數學 A", "https://drive.google.com/file/d/1pZUakB6z8d3ehlwpaZD9WNdjcgRQ7P1G/view", "", "https://www.junyiacademy.org/exam/2bc56df70c2e45efb16f8048c92ade4b?parent-topic-id=j-m11-exam", "115 年新題"],
    ["高二上", "三角函數", "數學 B", "https://drive.google.com/file/d/1K3lSGs_AXapuETR5686_Oqxsjv81n8oa/view", "", "https://www.junyiacademy.org/exam/28b0fd5c38c342f080ce59f56303deca?parent-topic-id=j-m11-exam", "115 年新題"],
    ["高二上", "指數與對數函數", "數學 B", "https://drive.google.com/file/d/1wrE72FsVlO19YnVwbU3JSy3WO38PApDW/view", "", "https://www.junyiacademy.org/exam/8cd2f677d8654e088210f4d1159df12d?parent-topic-id=j-m11-exam", "115 年新題"],
    ["高二上", "平面向量", "數學 B", "https://drive.google.com/file/d/1TKQcX3KKWPSiOzEEYM4P0tkwnHNBSRvr/view", "", "https://www.junyiacademy.org/exam/13f59e4540094e5594f89f5d3e8b1c88?parent-topic-id=j-m11-exam", "115 年新題"],
    ["高二下", "空間向量", "數學 A", "https://drive.google.com/file/d/1Y8HIL-N7QQZUbcoo1B5QCbJGQc36kX1S/view", "", "https://www.junyiacademy.org/exam/6b6107e3486c419bbfa8ddf143ed347e?parent-topic-id=j-m11-exam", ""],
    ["高二下", "空間中的平面與直線", "數學 A", "https://drive.google.com/file/d/1i-5x3llLE_h1313SJItGVXUwxRPjQZKO/view", "", "https://www.junyiacademy.org/exam/0361914f60da4d80aee255ff69c96037?parent-topic-id=j-m11-exam", ""],
    ["高二下", "空間概念", "數學 B", "https://drive.google.com/file/d/1EMSzrRKTt_Lfm-U7fRv7CRGmueBCIHCo/view", "", "", ""],
    ["高二下", "機率", "", "https://drive.google.com/file/d/1H6eFUejWL0t29oCvp59Te6WhUdgPWTOf/view", "", "https://www.junyiacademy.org/exam/df9d957f397243dc9cfe1e9dbd281c88?parent-topic-id=j-m11-exam", ""]
  ],

  /* 推薦的外站文章：{ t 標題, s 一句介紹, url 網址, g 分類 } */
  articles: [],

  phone: "(04) 2312-4000 轉 223",

  /* 連結 */
  links: {
    gsat:    "https://claude4-web.github.io/gsat/",
    mathsys: "https://srecruit.moe.edu.tw/mathsys/",
    school:  "https://web.whsh.tc.edu.tw/ischool/publish_page/1001/",
    ceec:    "https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634",
    solutions: [
      ["三民", "https://elearning.sanmin.com.tw/Learn/PreviousTest/Math"],
      ["南一", "https://trans.nani.com.tw/NaniWeb/journal.jsp?group=senior&series=258"],
      ["翰林", "https://www.ehanlin.com.tw/event/pre-exam/download/index.html#GSAT"],
      ["全華", "https://www.chwa.com.tw/NewCIV/CHWA108/index.asp#/monthly_hi?ItemNo=0"]
    ]
  }
};
