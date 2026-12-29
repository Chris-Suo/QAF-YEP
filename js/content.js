// 晚會內容。要換文字、姓名、照片、影片，改這個檔案就好。
//
// 照片：把圖檔放進 photos/，在 photo 填 'photos/檔名.jpg'。
//       photo 填數字時顯示示意用的小羊圖，不同數字是不同造型。
// 祝福語：自動顯示本人最新一則留言，留言刪除後會退回前一則。wish 是還沒有留言時顯示的文字，留空 '' 就不顯示。
//         留言用姓名對應：貴賓看 name，員工看 from，都要和 js/config.js 的 names 完全相同。合照可以填多人 ['甲', '乙']。
// 全員照片牆取景：crop 是 [人物中心的橫向位置, 直向位置, 取景寬度]，都用 0 到 1 表示佔照片的比例。
//       取景寬度越小，人物越大。換照片時把 crop 刪掉就會自動置中，不影響其他頁面。
// 影片：把影片放進 videos/，在 src 填 'videos/檔名.mp4'。
// 目前所有姓名、單位與祝福語都是假資料。

const GUESTS = [
  { org: '廣藝基金會', name: '王孟超 董事', wish: '', photo: 'photos/g1.png'},
  { org: '數位藝術基金會', name: '黃文浩 董事長', wish: '', photo: 'photos/g2.png' },
  { org: 'NEO VX', name: '李婉菁 總監', wish: '', photo: 'photos/g4.png' },
  { org: '故事工廠', name: '林佳鋒 創辦人', wish: '', photo: 'photos/g5.png' },
  { org: '森林劇落', name: '孫文凱 團長', wish: '', photo: 'photos/g6.png' },
  { org: '廣藝合唱團', name: '劉曉書 指導老師', wish: '', photo: 'photos/g7.png' },
  { org: '廣達電腦 BU4事業部開發組', name: '林根木 部經理', wish: '', photo: 'photos/g8.png' },
  { org: '廣達電腦 BU9事業部', name: '索晨華 技術經理', wish: '', photo: 'photos/g9.png' },
  { org: '廣達電腦 BU10事業部', name: '陳淑鈴 技術副理', wish: '', photo: 'photos/g10.png' }
];

const STAFF = {
  執行長: { name: '執行長', from: '楊忠衡 執行長', photo: 'photos/ceo-1.webp', crop: [0.57, 0.35, 0.86], wish: '' }, 
  A: { name: '嘉祐', from: '張嘉祐', photo: 'photos/s1-1.png', wish: '' }, B: { name: '', photo: 'photos/s1-2.png' },
  C: { name: '', photo: 'photos/s1-3.png' }, D: { name: '', photo: 'photos/s1-4.png' }, 
  E: { name: '', photo: 'photos/s1-5.png' },
  F: { name: '語辰', from: '廖語辰', photo: 'photos/s2-1.png', crop: [0.44, 0.4, 0.86], wish: '' }, 
  G: { name: '家銘', from: '許家銘', photo: 'photos/s3-1.png', wish: '' }, H: { name: '', photo: 'photos/s3-2.png' }, 
  I: { name: '', photo: 'photos/s3-3.png' }, J: { name: '', photo: 'photos/s3-4.png' }, K: { name: '', photo: 'photos/s3-5.png' },
  L: { name: '巧玲', from: '胡巧玲', photo: 'photos/s4-1.png', crop: [0.6, 0.47, 0.8], wish: '' },
  M: { name: '經育', from: '賴經育', photo: 'photos/s5-1.png', crop: [0.48, 0.53, 0.75], wish: '' }, 
  N: { name: '亭妤', from: '陳亭妤', photo:'photos/s6-1.png', crop: [0.36, 0.33, 0.72], wish: '' }, 
  O: { name: '郁萱', from: '游郁萱', photo: 'photos/s7-1.png', crop: [0.49, 0.54, 0.62], wish: '' }, 
  P: { name: '文傑', from: '鄭文傑', photo: 'photos/s8-1.png', crop: [0.7, 0.6, 0.6], wish: '' }, 
  Q: { name: '力允', from: '劉力允', photo: 'photos/s9-1.png', crop: [0.42, 0.46, 0.84], wish: '' },
  R: { name: '嘉祐', from: '張嘉祐', photo: 'photos/s1-6.png', crop: [0.43, 0.49, 0.86], wish: '' }, 
  S: { name: '宏修', from: '林宏修', photo: 'photos/s10-1.png', crop: [0.6, 0.38, 0.8], wish: '' }, 
  T: { name: '珮齊', from: '李珮齊', photo: 'photos/s11-1.png', crop: [0.51, 0.5, 0.97], wish: '' },
  U: { name: '濟慈', from: '明濟慈', photo: 'photos/s12-1.png', crop: [0.53, 0.49, 0.72], wish: '' },
  V: { name: '廷恒', from: '賴廷恒', photo: 'photos/s13-1.png', crop: [0.5, 0.42, 0.85], wish: '' },
  W: { name: '鈺芬', from: '陳鈺芬', photo: 'photos/s14-1.png', crop: [0.54, 0.33, 0.9], wish: '' },
  X: { name: '暄庭', from: '林暄庭', photo: 'photos/s15-1.png', crop: [0.5, 0.42, 0.9], wish: '' },
  Y: { name: '楊執行長 & 榕君', from: ['楊忠衡 執行長', '簡榕君'], photo: 'photos/s16-1.png', wish: '' },
  Z: { name: '家銘', from: '許家銘', photo: 'photos/s3-6.png', crop: [0.62, 0.44, 0.76], wish: '' },
  AA: { name: '夏天', from: '羅夏天', photo: 'photos/s17-1.png', crop: [0.44, 0.45, 0.84], wish: '' },
  AB: { name: '榕君', from: '簡榕君', photo: 'photos/s18-1.png', crop: [0.46, 0.39, 0.92], wish: '' },
  
};
const S = STAFF;

// 同一個人放多張照片的頁面，用 who 指定是誰，姓名和祝福語會統一放在照片下方
window.TABS = [
  { name: '留言版', pages: [{ type: 'wall' }] },

  { name: '主畫面', pages: [
    { type: 'cover', lines: ['2027廣藝', '羊羊得藝', '旺年會'],
      info: ['日期：2027.1.8（五）晚上6點', '地點：福容大飯店林口A8館'] },
    { type: 'agenda', title: '流程', items: [
      { no: '壹', small: '回顧2026精彩', big: '執行長致詞' },
      { no: '貳', small: '熱烈歡迎', big: '貴客臨門' },
      { no: '參', small: '羊羊得億', big: '刻在心裡的盼望' },
      { no: '肆', small: '熱情羊溢', big: '員工表演' },
      { no: '伍', small: '神采飛揚', big: '瞬間變富豪' }
    ] },
    { type: 'chapter', no: '壹', lines: ['精彩2026'] },
    { type: 'video', title: '精彩2026', src: '' },
    { type: 'chapter', art: 'fu', lines: ['執行長致詞'] },
    // seconds 是全部照片捲完一輪的秒數，數字越大越慢
    { type: 'marquee', title: '執行長致詞', photos: ['photos/ceo-1.webp', 'photos/ceo-2.webp', 'photos/ceo-3.webp'], seconds: 30 }
  ] },

  { name: '貴客臨門', pages: [
    { type: 'chapter', no: '貳', lines: ['熱烈歡迎', '貴客臨門'] },
    { type: 'guests', guests: [GUESTS[0]] },
    { type: 'guests', guests: [GUESTS[1]] },
    { type: 'guests', guests: [GUESTS[2], GUESTS[3]] },
    { type: 'guests', guests: [GUESTS[4], GUESTS[5]] },
    { type: 'guests', guests: [GUESTS[6], GUESTS[7], GUESTS[8]] },
    { type: 'guestgrid', title: '感謝貴賓蒞臨', guests: GUESTS, seconds: 4 },
    { type: 'show', title: '你是我的小蘋菓', sub: '貌美如花女團' }
  ] },

  { name: '心裡的盼望', pages: [
    { type: 'chapter', no: '參', lines: ['羊羊得億', '刻在心裡的盼望'] },
    { type: 'people', title: '資深員工（滿5年）', who: S.A, people: [S.A, S.B] },
    { type: 'people', title: '資深員工（滿5年）', who: S.A, people: [S.C, S.D, S.E] },
    { type: 'people', title: '資深員工（滿5年）', people: [S.F] },
    { type: 'people', title: '資深員工（滿10年）', who: S.G, people: [S.G, S.H] },
    { type: 'people', title: '資深員工（滿10年）', who: S.G, people: [S.I, S.J, S.K] },
    { type: 'people', title: '資深員工', people: [
      { ...S.A, tag: '滿5年' }, { ...S.F, tag: '滿5年' }, { ...S.G, tag: '滿10年' }] },
    { type: 'show', art: 'branch', title: '年資紅包', rain: 'envelope' },
    { type: 'video', title: '廣藝的每藝年', src: '' },
    { type: 'people', title: '年資未滿1年', people: [S.L] },
    { type: 'people', title: '年資1-3年', people: [S.M] },
    { type: 'people', title: '年資3-5年', people: [S.N, S.O] },
    { type: 'people', title: '年資3-5年', people: [S.P, S.Q] },
    { type: 'people', title: '年資5-10年', people: [S.R, S.F] },
    { type: 'people', title: '年資5-10年', people: [S.S, S.T] },
    { type: 'people', title: '年資5-10年', people: [S.U, S.V] },
    { type: 'people', title: '年資5-10年', people: [S.W, S.X] },
    { type: 'people', title: '年資10年以上', people: [S.Y] },
    { type: 'people', title: '年資10年以上', people: [S.Z] },
    { type: 'people', title: '年資10年以上', people: [S.AA] },
    { type: 'staffwall', title: '我們是廣藝人', people: [
      S.執行長, S.X, S.AB, S.U, S.V, S.W, S.R, S.O, S.T, S.N, S.F, S.M,S.P, S.S, S.Z,S.L, S.Q, S.AA
      ] }
  ] },

  { name: '員工表演', pages: [
    { type: 'chapter', no: '肆', lines: ['熱情羊溢', '員工表演'] },
    { type: 'show', title: 'Lady M' }
  ] },

  { name: '神采飛揚', pages: [
    { type: 'chapter', no: '伍', lines: ['神采飛揚', '瞬間變富豪'], rain: 'coin' },
    { type: 'chapter', art: 'drum', lines: ['搶答遊戲'] },
    { type: 'chapter', art: 'drum', lines: ['執行長加碼', '賓果遊戲'] },
    { type: 'show', title: '請您一定要帶走' },
    { type: 'chapter', art: 'drum', lines: ['您存在我的歌聲裡'] },
    { type: 'ending', words: ['羊', '羊', '得', '藝'],
      lines: ['吉羊·開泰·恭喜·發財·財源·廣進·平安·幸福', '攜手並進　再創輝煌'] }
  ] }
];

// 展示模式的假留言
window.DEMO_MESSAGES = [
  ['小羊咩咩', '祝大家羊年行大運，紅包拿到手軟！'], ['愛吃甜點的人', '今年也辛苦了，明年繼續一起努力～'],
  ['舞台燈光組', '祝廣藝場場滿座、掌聲不斷！'], ['抽獎之神', '頭獎拜託選我！'],
  ['阿福', '謝謝大家這一年的照顧，新年快樂！'], ['隔壁桌的朋友', '佛跳牆太好吃了，可以再來一碗嗎？'],
  ['Mia', '三羊開泰，平安健康最重要！'], ['準時下班俱樂部', '新的一年，準時下班，準時快樂。'],
  ['小太陽', '很開心能跟這麼棒的團隊一起工作，愛你們！'], ['咖啡不加糖', '祝大家事事順心，天天開心。'],
  ['歌王候選人', '等一下的員工表演請準備好尖叫！'], ['Leo', '羊羊得藝，越來越好！']
];
window.DEMO_INCOMING = [
  ['剛入座', '終於趕上了！祝大家新春愉快！'], ['第八桌', '第八桌在這裡，乾杯！'],
  ['追劇中', '希望明年還能看到更多好戲。'], ['福氣滿滿', '羊年吉祥，闔家平安！'],
  ['小蘋菓後援會', '女團加油，全場最美！'], ['攝影大哥', '大家笑一個，今天每個人都很好看。']
];
