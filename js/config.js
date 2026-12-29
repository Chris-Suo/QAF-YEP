// 網站設定。改完存檔、重新整理網頁即可生效。
window.SITE_CONFIG = {
  // 貼上 Firebase 主控台「專案設定 > 您的應用程式」裡的 firebaseConfig。
  // 保持 null 時為展示模式：留言牆使用假留言，不會連線。
  firebase: {
    apiKey: "AIzaSyBmNtAq9Izg6Rrbi1EwiDCepvYSjN5LDWg",

    authDomain: "qaf-yep.firebaseapp.com",

    projectId: "qaf-yep",

    storageBucket: "qaf-yep.firebasestorage.app",

    messagingSenderId: "17290396995",

    appId: "1:17290396995:web:595650a591dde441061bf6",

    measurementId: "G-1Z32L56KH7",
  },

  // Firestore 集合名稱，要和 firestore.rules 一致。
  collection: "messages",

  // 手機留言頁的完整網址。留空時自動使用同一個網站的 message.html。
  messageUrl: "https://chris-suo.github.io/QAF-YEP/message.html",

  // 手機留言頁的姓名選單，照這裡的順序顯示。每個姓名（含職稱）不能超過 maxName 個字。
  names: [
    "楊忠衡 執行長",
    "王孟超 董事",
    "黃文浩 董事長",
    "王柏偉 副總監",
    "李婉菁 總監",
    "林佳鋒 創辦人",
    "孫文凱 團長",
    "劉曉書 指導老師",
    "林根木 部經理",
    "索晨華 技術經理",
    "陳淑鈴 技術副理",

    "李珮齊",
    "明濟慈",
    "林宏修",
    "林暄庭",
    "胡巧玲",
    "張嘉祐",
    "許家銘",
    "陳亭妤",
    "陳鈺芬",
    "游郁萱",
    "廖語辰",
    "劉力允",
    "鄭文傑",
    "賴廷恒",
    "賴經育",
    "簡榕君",
    "羅夏天",
  ],

  // 姓名與留言的字數上限，要和 firestore.rules 一致。
  maxName: 12,
  maxText: 80,

  // 留言牆最多顯示最新幾則、捲動速度（每秒像素）、新留言放大的秒數。
  maxMessages: 200,
  scrollSpeed: 45,
  spotlightSeconds: 4,
};
