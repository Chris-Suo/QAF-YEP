// 留言來源。有 Firebase 設定時即時監聽 Firestore，沒有時使用假留言。
// onChange 會收到 { added: [{id, name, text}], removed: [id], initial: 是否為第一批 }
window.MessageStore = {
  isDemo: !window.SITE_CONFIG.firebase,

  all: [],                      // 全部留言，舊到新

  listen(onChange) {
    const update = change => {
      this.all = this.all.filter(m => !change.removed.includes(m.id)).concat(change.added);
      onChange(change);
      dispatchEvent(new Event('messages'));
    };
    if (this.isDemo) this.listenDemo(update);
    else this.listenFirestore(update);
  },

  // 某人最新一則留言的內容，沒有留言時是 undefined
  latest(name) {
    return this.all.findLast(m => m.name === name)?.text;
  },

  listenFirestore(onChange) {
    const cfg = window.SITE_CONFIG;
    const db = FB.getFirestore(FB.initializeApp(cfg.firebase));
    if (cfg.emulator) FB.connectFirestoreEmulator(db, ...cfg.emulator);
    // 讀取全部留言：每個人的祝福語可能是很早以前的留言。留言牆自己會只保留最新的 maxMessages 則
    const q = FB.query(FB.collection(db, cfg.collection), FB.orderBy('createdAt', 'desc'));
    let ready = false;
    let newest = 0;

    FB.onSnapshot(q, { includeMetadataChanges: true }, snap => {
      const added = [], older = [], removed = [];
      let latest = newest;
      for (const c of snap.docChanges()) {
        if (c.type === 'removed') removed.push(c.doc.id);
        if (c.type !== 'added') continue;
        const d = c.doc.data();
        const at = d.createdAt.toMillis();
        latest = Math.max(latest, at);
        // 斷線重連後補進的舊留言不需要放大亮相
        (at > newest ? added : older).push({ id: c.doc.id, name: d.name, text: d.text });
      }
      newest = latest;
      added.reverse();
      if (removed.length || older.length) onChange({ added: older, removed, initial: true });
      if (added.length) onChange({ added, removed: [], initial: !ready });
      if (!snap.metadata.fromCache) ready = true;
    }, err => console.error('留言監聽失敗', err));
  },

  listenDemo(onChange) {
    let n = 0;
    const make = ([name, text]) => ({ id: 'demo' + n++, name, text });
    onChange({ added: window.DEMO_MESSAGES.map(make), removed: [], initial: true });

    let i = 0;
    setInterval(() => {
      onChange({ added: [make(window.DEMO_INCOMING[i++ % window.DEMO_INCOMING.length])], removed: [], initial: false });
    }, 14000);

    // 同一台電腦另開 message.html 送出的留言
    window.addEventListener('storage', e => {
      if (e.key !== 'demo-message' || !e.newValue) return;
      const m = JSON.parse(e.newValue);
      onChange({ added: [make([m.name, m.text])], removed: [], initial: false });
    });
  }
};
