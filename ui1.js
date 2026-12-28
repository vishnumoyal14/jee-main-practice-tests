/* UI part 1: setup screen + test screen */
(function (root) {
  'use strict';
  var C = root.Core;
  var Q = root.QUESTIONS || [];
  var U = root.UI = root.UI || {};

  var S = U.S = {
    db: C.load(),
    view: 'home',
    setup: { chapters: [], count: 20, minsPerQ: 2, types: ['mcq', 'num'] },
    test: null,
    result: null,
    review: null,
    timer: null
  };

  U.fmt = function (sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var mm = (m < 10 ? '0' : '') + m, ss = (s < 10 ? '0' : '') + s;
    return h ? h + ':' + mm + ':' + ss : mm + ':' + ss;
  };
  U.chName = function (id) { var c = C.chapterById(id); return c ? c.name : id; };
  U.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  // Question text me <sup>/&times; jaise HTML hote hain. Plain text chahiye to yahi use karo.
  U.plain = function (html) {
    if (html === null || html === undefined) return '';
    var d = document.createElement('div');
    d.innerHTML = String(html);
    return d.textContent || '';
  };
  U.pct = function (a, b) { return b ? Math.round((a / b) * 1000) / 10 : 0; };

  /* ---------- setup ---------- */
  U.renderSetup = function () {
    var st = S.setup, db = S.db;
    var html = '';
    if (db.inProgress) {
      html += '<div class="banner"><div><b>Ek test adhoora hai.</b> ' +
        db.inProgress.questions.length + ' questions, ' + U.fmt(Math.max(0, (db.inProgress.endsAt - Date.now()) / 1000)) + ' bacha hai.</div>' +
        '<div class="row"><button class="btn primary small" data-act="resume">Resume</button>' +
        '<button class="btn small ghost" data-act="discard">Discard</button></div></div>';
    }
    html += '<div class="card"><h2>Apna test banao</h2>' +
      '<p class="hint">Chapters chuno, sawal aur time set karo. Test usi waqt banega.</p>';

    ['Physics', 'Chemistry', 'Maths'].forEach(function (subj) {
      html += '<div class="subj"><h3>' + subj + '</h3><div class="chips">';
      C.CHAPTERS.filter(function (c) { return c.subj === subj; }).forEach(function (c) {
        var n = Q.filter(function (q) { return q.ch === c.id; }).length;
        var on = st.chapters.indexOf(c.id) !== -1;
        html += '<button class="chip' + (on ? ' on' : '') + '" data-act="toggle" data-ch="' + c.id + '">' +
          (on ? '&#10003; ' : '') + c.name + ' <span class="n">' + n + '</span></button>';
      });
      html += '</div></div>';
    });
    html += '<div class="row" style="margin-top:6px">' +
      '<button class="btn small ghost" data-act="allch">All</button>' +
      '<button class="btn small ghost" data-act="nonech">None</button>' +
      '<span class="small">' + st.chapters.length + ' chapters chune hain</span></div></div>';

    html += '<div class="card"><div class="field"><label>Sawal kitne</label><div class="seg" data-seg="count">' +
      [10, 15, 20, 30].map(function (n) {
        return '<button class="' + (st.count === n ? 'on' : '') + '" data-act="count" data-v="' + n + '">' + n + '</button>';
      }).join('') + '</div></div>';

    html += '<div class="field"><label>Har sawal ka time</label><div class="seg" data-seg="mpq">' +
      [1.5, 2, 2.5].map(function (n) {
        return '<button class="' + (st.minsPerQ === n ? 'on' : '') + '" data-act="mpq" data-v="' + n + '">' + n + ' min</button>';
      }).join('') + '</div></div>';

    var typesBoth = st.types.length === 2;
    html += '<div class="field"><label>Sawal ka type</label><div class="seg">' +
      '<button class="' + (typesBoth ? 'on' : '') + '" data-act="types" data-v="both">MCQ + Numerical</button>' +
      '<button class="' + (!typesBoth ? 'on' : '') + '" data-act="types" data-v="mcq">Sirf MCQ</button>' +
      '</div></div>';

    var willUse = C.planCount(Q, st.chapters, st.count, st.types);
    var mins = Math.round(willUse * st.minsPerQ);
    html += '<div class="note">' +
      '<b>' + willUse + ' questions</b>, <b>' + mins + ' min</b>. Numerical sawal total ke 20% tak rahenge (JEE Main jaisa pattern). ' +
      'Marking: MCQ +4 / &minus;1. Numerical +4 / &minus;1 (JEE Main 2025 se aisa hi hai). ' +
      'Agar chune hue chapters me itne sawal nahi hain, jitne hain utne aayenge.' +
      '</div>';
    html += '<div class="row" style="margin-top:14px">' +
      '<button class="btn primary" data-act="start"' + (willUse < 5 ? ' disabled' : '') + '>Test shuru karo</button>' +
      '<button class="btn ghost" data-act="view-history">Meri history</button></div>';
    if (willUse < 5) html += '<p class="small" style="margin-top:8px">Kam se kam 5 sawal chahiye. Aur chapters chuno.</p>';
    html += '<div class="row" style="margin-top:10px">' +
      '<a class="btn ghost" href="https://examprepkaro.nta.gov.in/" target="_blank" rel="noopener">NTA ka chapter test do (ExamPrepKaro) &#8599;</a>' +
      '<button class="btn ghost" data-act="manual">NTA test ka score add karo</button></div>' +
      '<p class="small" style="margin-top:6px">NTA ke app me test dene ke baad uska score yahan daal do. Wahi history, trend aur chapter-wise accuracy me judega.</p>';
    html += '<p class="footnote">Saare sawal maine khud likhe hain aur har answer khud solve karke check kiya hai. Ye PYQ nahi hain aur coaching material nahi hain. Jahan galti mile, batao, turant theek karunga.</p>';
    html += '</div>';
    return html;
  };

  U.startTest = function () {
    var st = S.setup;
    var qs = C.pickQuestions(Q, st.chapters, st.count, st.types, S.db.seen);
    if (qs.length < 5) { alert('Itne sawal nahi hain. Aur chapters chuno.'); return; }
    var dur = Math.round(qs.length * st.minsPerQ * 60);
    S.test = {
      questions: qs.map(function (q) { return { q: q, answer: null, timeMs: 0, visited: false, marked: false }; }),
      idx: 0, startedAt: Date.now(), endsAt: Date.now() + dur * 1000,
      durationSec: dur, chapterIds: st.chapters.slice(), lastTick: Date.now()
    };
    S.db.inProgress = S.test;
    C.save(S.db);
    U.go('test');
  };

  U.startTest = function (opts) {
    opts = opts || {};
    var st = S.setup;
    var qs = C.pickQuestions(Q, st.chapters, st.count, st.types, S.db.seen);
    if (qs.length < 5) { alert('Itne sawal nahi hain. Aur chapters chuno.'); return; }
    var dur = Math.round(qs.length * st.minsPerQ * 60);
    var items = qs.map(function (q) { return { q: q, sel: null, answer: null, timeMs: 0, visited: false, marked: false }; });
    var order = ['Physics', 'Chemistry', 'Mathematics'];
    var sections = [];
    order.forEach(function (sub) {
      var idx = [];
      items.forEach(function (it, i) {
        var c = C.chapterById(it.q.ch);
        var s = c && c.subj === 'Maths' ? 'Mathematics' : (c ? c.subj : '');
        if (s === sub) idx.push(i);
      });
      if (idx.length) sections.push({ subj: sub, idx: idx });
    });
    S.test = {
      questions: items, sections: sections, active: 0,
      idx: sections.length ? sections[0].idx[0] : 0,
      startedAt: Date.now(), endsAt: Date.now() + dur * 1000,
      durationSec: dur, chapterIds: st.chapters.slice(), lastTick: Date.now(),
      code: 'T-' + Math.random().toString(36).slice(2, 6).toUpperCase(),
      mode: opts.mode || 'test'
    };
    S.db.inProgress = S.test;
    C.save(S.db);
    U.go(S.test.mode === 'drill' ? 'test' : 'instructions');
  };

})(window);
