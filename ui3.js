/* UI part 3: NTA-style CBT screen, instructions page, submit summary */
(function (root) {
  'use strict';
  var C = root.Core, U = root.UI, S = U.S;

  var CANDIDATE = 'Vishnu Moyal';

  U.fmtHMS = function (sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return h + ':' + p(m) + ':' + p(s);
  };

  U.sectionOf = function (i) {
    var t = S.test;
    for (var k = 0; k < t.sections.length; k++) if (t.sections[k].idx.indexOf(i) !== -1) return k;
    return 0;
  };
  U.posInSection = function (i) {
    var k = U.sectionOf(i);
    return S.test.sections[k].idx.indexOf(i) + 1;
  };
  U.testStatus = function (i) {
    var it = S.test.questions[i];
    if (it.marked && it.answer !== null) return 'markans';
    if (it.marked) return 'mark';
    if (it.answer !== null) return 'ans';
    if (it.visited) return 'notans';
    return 'notvis';
  };
  U.sectionCounts = function (k) {
    var c = { ans: 0, notans: 0, notvis: 0, mark: 0, markans: 0 };
    S.test.sections[k].idx.forEach(function (i) { c[U.testStatus(i)]++; });
    return c;
  };
  U.paperCounts = function () {
    var c = { ans: 0, notans: 0, notvis: 0, mark: 0, markans: 0 };
    S.test.questions.forEach(function (_, i) { c[U.testStatus(i)]++; });
    return c;
  };

  /* ---------- instructions ---------- */
  U.renderInstructions = function () {
    var t = S.test; if (!t) { U.go('setup'); return ''; }
    var secs = t.sections.map(function (s) { return s.subj + ' (' + s.idx.length + ')'; }).join(', ');
    var h = '<div class="card"><h2>Instructions</h2>' +
      '<p class="hint">' + CANDIDATE + ' &middot; Test ID ' + t.code + ' &middot; ' + t.questions.length + ' questions &middot; ' + Math.round(t.durationSec / 60) + ' minutes</p>' +
      '<p class="small" style="margin-bottom:10px">Sections: ' + secs + '</p>' +
      '<ol class="rules">' +
      '<li>Timer top right me chalega. Time khatam hote hi paper khud submit ho jayega.</li>' +
      '<li>Option chunne se answer save nahi hota. Save karne ke liye <b>Save &amp; Next</b> dabana zaroori hai.</li>' +
      '<li><b>Clear Response</b> chuna hua answer hata deta hai. <b>Mark for Review &amp; Next</b> question ko review ke liye mark karta hai aur next par le jata hai.</li>' +
      '<li>Palette me question number dabane se sirf wahan pahunchenge, answer save nahi hoga.</li>' +
      '<li>Marking: MCQ +4 / &minus;1. Numerical +4 / &minus;1. Blank chhodne par 0.</li>' +
      '<li>Palette ke rang: hara = answered, orange = dekha par answer nahi, grey = nahi dekha, purple = marked, purple with green tick = answered aur marked.</li>' +
      '<li>Section tab se subject badal sakte hain. Last question par Save &amp; Next dabane se agla section khul jayega.</li>' +
      '<li>Top right me <b>Question Paper</b> se poora paper dekh sakte hain.</li>' +
      '</ol>' +
      '<label class="agree"><input type="checkbox" id="agreebox"> <span>Maine saari instructions padh li hain aur main test dena chahta hu.</span></label>' +
      '<div class="row" style="margin-top:14px"><button class="btn primary" data-act="begintest" disabled id="beginbtn">Test shuru karo</button>' +
      '<button class="btn ghost" data-act="newtest">Cancel</button></div></div>';
    return h;
  };

  /* ---------- test screen ---------- */
  U.renderTest = function () {
    var t = S.test;
    if (!t) { U.go('setup'); return ''; }
    var k = U.sectionOf(t.idx), sec = t.sections[k];
    var it = t.questions[t.idx], q = it.q;
    var pos = U.posInSection(t.idx);
    var c = U.sectionCounts(k);

    var h = '<div class="cbt">';
    /* header */
    h += '<div class="cbt-head">' +
      '<div class="cand"><b>' + CANDIDATE + '</b><span>Roll No. ' + t.code + '</span></div>' +
      '<div class="sectabs">' + t.sections.map(function (s, i) {
        return '<button class="sectab' + (i === k ? ' on' : '') + '" data-act="section" data-k="' + i + '">' + s.subj + '</button>';
      }).join('') + '</div>' +
      '<div class="headright">' +
      '<button class="btn tiny ghost" data-act="paper">Question Paper</button>' +
      '<button class="btn tiny ghost" data-act="instr">Instructions</button>' +
      '<div class="timer" id="timer">' + U.fmtHMS(Math.max(0, (t.endsAt - Date.now()) / 1000)) + '</div>' +
      '</div></div>';

    h += '<div class="cbt-body">';
    /* question panel */
    h += '<div class="qpanel">' +
      '<div class="qbar"><span class="qno">Question No. ' + pos + '</span>' +
      '<span class="marks">+4 / &minus;1</span>' +
      '<span class="badge">' + U.esc(U.chName(q.ch)) + '</span>' +
      (q.type === 'num' ? '<span class="badge num">Numerical</span>' : '<span class="badge">MCQ</span>') +
      '</div>' +
      '<div class="qtext">' + q.q + '</div>';
    if (q.type === 'mcq') {
      h += '<div class="opts">' + q.o.map(function (op, i) {
        return '<button class="opt' + (it.sel === i ? ' sel' : '') + '" data-act="opt" data-i="' + i + '">' +
          '<span class="key">' + 'ABCD'[i] + '</span><span>' + op + '</span></button>';
      }).join('') + '</div>';
    } else {
      h += '<div class="numwrap"><input id="numans" type="text" inputmode="decimal" placeholder="Answer" value="' +
        (it.sel === null ? '' : it.sel) + '"><span class="small">Number likho. JEE me integer aata hai.</span></div>';
    }
    h += '<div class="savehint">Answer save karne ke liye <b>Save &amp; Next</b> dabao. Sirf option chunne se answer save nahi hota.</div>';
    h += '</div>';

    /* side panel */
    h += '<div class="side">' +
      '<div class="legend2">' +
      '<div><i class="sw ans"></i>Answered <b>' + c.ans + '</b></div>' +
      '<div><i class="sw notans"></i>Not Answered <b>' + c.notans + '</b></div>' +
      '<div><i class="sw notvis"></i>Not Visited <b>' + c.notvis + '</b></div>' +
      '<div><i class="sw mark"></i>Marked for Review <b>' + c.mark + '</b></div>' +
      '<div><i class="sw markans"></i>Answered &amp; Marked <b>' + c.markans + '</b></div>' +
      '</div>' +
      '<div class="palhead">' + sec.subj + ' &middot; ' + sec.idx.length + ' questions</div>' +
      '<div class="pgrid">' + sec.idx.map(function (gi, j) {
        return '<button class="pbtn ' + U.testStatus(gi) + (gi === t.idx ? ' cur' : '') + '" data-act="jump" data-i="' + gi + '">' + (j + 1) + '</button>';
      }).join('') + '</div>' +
      '<button class="btn primary submitbtn" data-act="submit">Submit</button>' +
      '</div></div>';

    /* footer action bar */
    h += '<div class="cbt-foot">' +
      '<button class="btn primary" data-act="savenext">Save &amp; Next</button>' +
      '<button class="btn" data-act="clear">Clear Response</button>' +
      '<span class="spacer"></span>' +
      '<button class="btn" data-act="marknext">Mark for Review &amp; Next</button>' +
      '<button class="btn" data-act="prev">Previous</button>' +
      '</div></div>';
    return h;
  };

  /* ---------- navigation ---------- */
  U.go = function (view) {
    S.view = view;
    if (view === 'test' && S.test) S.test.questions[S.test.idx].visited = true;
    if (view !== 'test') U.stopTimer();
    render();
    if (view === 'test') startTimer();
    window.scrollTo(0, 0);
  };

  function startTimer() {
    U.stopTimer();
    S.test.lastTick = Date.now();
    S.timer = setInterval(function () {
      var t = S.test; if (!t) return;
      U.tickTime();
      var left = Math.max(0, (t.endsAt - Date.now()) / 1000);
      var el = document.getElementById('timer');
      if (el) { el.textContent = U.fmtHMS(left); el.className = 'timer' + (left < 300 ? ' low' : ''); }
      if (left <= 0) { U.stopTimer(); U.submitTest(true); }
    }, 1000);
  }
  U.stopTimer = function () { if (S.timer) { clearInterval(S.timer); S.timer = null; } };

  U.tickTime = function () {
    var t = S.test; if (!t) return;
    var now = Date.now();
    t.questions[t.idx].timeMs += Math.min(5000, now - t.lastTick);
    t.lastTick = now;
  };

  U.visit = function (i) {
    var t = S.test; U.tickTime();
    t.idx = i; t.questions[i].visited = true;
    C.save(S.db);
    render();
  };

  function nextIndex() {
    var t = S.test, k = U.sectionOf(t.idx), sec = t.sections[k];
    var p = sec.idx.indexOf(t.idx);
    if (p < sec.idx.length - 1) return sec.idx[p + 1];
    if (k < t.sections.length - 1) return t.sections[k + 1].idx[0];
    return -1;
  }

  U.saveNext = function () {
    var t = S.test, it = t.questions[t.idx];
    it.answer = it.sel;
    var n = nextIndex();
    if (n === -1) { U.askSubmit(); return; }
    U.visit(n);
  };

  U.markNext = function () {
    var t = S.test, it = t.questions[t.idx];
    if (it.sel !== null) it.answer = it.sel;
    it.marked = true;
    var n = nextIndex();
    if (n === -1) { render(); return; }
    U.visit(n);
  };

  U.clearResp = function () {
    var it = S.test.questions[S.test.idx];
    it.sel = null; it.answer = null;
    C.save(S.db); render();
  };

  U.prev = function () {
    var t = S.test, k = U.sectionOf(t.idx), sec = t.sections[k];
    var p = sec.idx.indexOf(t.idx);
    if (p > 0) U.visit(sec.idx[p - 1]);
  };

  U.setSection = function (k) {
    var t = S.test;
    if (k < 0 || k >= t.sections.length) return;
    t.active = k;
    U.visit(t.sections[k].idx[0]);
  };

  U.select = function (v) {
    var it = S.test.questions[S.test.idx];
    it.sel = v; it.visited = true;
    C.save(S.db);
  };

  /* ---------- submit summary ---------- */
  U.askSubmit = function () {
    var t = S.test, c = U.paperCounts();
    var box = document.createElement('div');
    box.className = 'modal'; box.id = 'submitmodal';
    box.innerHTML = '<div class="box"><h3>Submit karna hai?</h3>' +
      '<div class="mlist">' +
      '<div>Answered: <b class="ok">' + c.ans + '</b></div>' +
      '<div>Not answered: <b class="bad">' + c.notans + '</b></div>' +
      '<div>Marked for review: <b style="color:#6B41AE">' + c.mark + '</b></div>' +
      '<div>Answered &amp; marked: <b style="color:#6B41AE">' + c.markans + '</b></div>' +
      '<div>Not visited: <b class="skip">' + c.notvis + '</b></div>' +
      '<div class="small" style="margin-top:6px">Jo answers Save &amp; Next se save nahi hue, wo count nahi honge.</div>' +
      '</div><div class="row"><button class="btn" data-act="closemodal">No, wapas</button>' +
      '<button class="btn primary" data-act="dosubmit">Yes, submit</button></div></div>';
    document.body.appendChild(box);
  };

  U.paperModal = function () {
    var t = S.test;
    var html = '<div class="modal" id="papermodal"><div class="box wide"><h3>Question Paper</h3>' +
      '<p class="small">Poora paper, section ke hisaab se. Yahan se answer nahi badal sakte.</p><div class="paperlist">';
    t.sections.forEach(function (sec) {
      html += '<h4>' + sec.subj + '</h4>';
      sec.idx.forEach(function (gi, j) {
        var q = t.questions[gi].q;
        html += '<div class="paperrow"><b>' + (j + 1) + '.</b> <span class="badge">' + U.esc(U.chName(q.ch)) + '</span> ' +
          U.esc(U.plain(q.q).slice(0, 110)) + (U.plain(q.q).length > 110 ? '&hellip;' : '') + '</div>';
      });
    });
    html += '</div><div class="row"><button class="btn" data-act="closemodal">Band karo</button></div></div></div>';
    var d = document.createElement('div');
    d.innerHTML = html;
    document.body.appendChild(d.firstChild);
  };

  U.instrModal = function () {
    var h = U.renderInstructions();
    var d = document.createElement('div');
    d.innerHTML = '<div class="modal" id="instrmodal"><div class="box wide">' + h + '</div></div>';
    var node = d.firstChild;
    node.querySelector('[data-act="begintest"]').outerHTML = '<button class="btn" data-act="closemodal">Band karo</button>';
    node.querySelector('[data-act="newtest"]').outerHTML = '';
    document.body.appendChild(node);
  };
})(window);
