/* UI part 4: dashboard, chapter view, mistake tagging, next-step panel */
(function (root) {
  'use strict';
  var C = root.Core, U = root.UI, S = U.S;

  function stat(k, v) {
    return '<div class="stat"><div class="k">' + k + '</div><div class="v">' + v + '</div></div>';
  }

  function accClass(acc) {
    if (acc === null || acc === undefined) return 'acc-none';
    if (acc < 40) return 'acc-low';
    if (acc < 70) return 'acc-mid';
    return 'acc-high';
  }
  U.accClass = accClass;

  /* ---------- cause bars ---------- */
  var CAUSE_ORDER = ['silly', 'concept', 'formula', 'time', 'risk', 'untagged'];

  function causeBars(byCause, totalLost) {
    var h = '<div class="causes">';
    var any = false;
    CAUSE_ORDER.forEach(function (id) {
      var c = byCause[id];
      if (!c || !c.n) return;
      any = true;
      var pct = totalLost ? Math.round((c.lost / totalLost) * 100) : 0;
      h += '<div class="cause">' +
        '<div class="cause-top"><span>' + U.esc(C.causeLabel(id)) + '</span>' +
        '<b>' + c.n + ' sawal &middot; ' + c.lost + ' marks</b></div>' +
        '<div class="hbar ' + id + '"><i style="width:' + Math.max(3, pct) + '%"></i></div>' +
        '</div>';
    });
    if (!any) h += '<p class="small">Abhi koi wajah record nahi hui.</p>';
    return h + '</div>';
  }
  U.causeBars = causeBars;

  /* ---------- result: marks kahan gaye ---------- */
  U.analysisHTML = function (a) {
    if (!a || !a.result) return '';
    var an = C.analyse(a.result);
    var h = '<div class="card"><h2>Marks kahan gaye</h2>';
    if (!an.totalLost) {
      h += '<p class="hint">Is test me ek bhi mark nahi gaya. Sab sahi. Ab next chapter ka drill lo.</p></div>';
      return h;
    }
    h += '<p class="hint">Score + gaye marks = poore marks. Isliye neeche har mark ka hisaab hai.</p>';
    h += '<div class="losstop"><div><b>' + an.totalLost + ' marks</b> gaye</div>' +
      '<div class="small">' + an.wrong + ' galat (&minus;' + (an.wrong * 5) + ') &middot; ' +
      an.skipped + ' chhode (&minus;' + (an.skipped * 4) + ')</div></div>';
    h += causeBars(an.byCause, an.totalLost);

    var top = null;
    CAUSE_ORDER.forEach(function (id) {
      var c = an.byCause[id];
      if (c && (!top || c.lost > an.byCause[top].lost)) top = id;
    });
    if (top && top !== 'untagged') {
      var cb = C.causeById(top);
      h += '<div class="callout"><b>Sabse bada leak: ' + U.esc(C.causeLabel(top)) + '</b> &mdash; ' +
        an.byCause[top].lost + ' marks. ' + U.esc(cb ? cb.fix : '') + '</div>';
    }
    if (an.untagged) {
      h += '<div class="note" style="margin-top:10px">' + an.untagged + ' sawal ki wajah nahi batayi, isliye wo "Wajah nahi batayi" me hai. ' +
        '<button class="btn small" data-act="tagview" data-id="' + a.id + '">Wajah batao</button></div>';
    } else {
      h += '<div class="row" style="margin-top:10px"><button class="btn small ghost" data-act="tagview" data-id="' + a.id + '">Wajah badlo</button>' +
        '<span class="small">Wajah time dekh ke andaazi lagi hai. Galat lage to badal do.</span></div>';
    }
    h += '</div>';
    return h;
  };

  function accLabel(p) {
    if (p.accuracy !== null && p.accuracy !== undefined) return ' <span class="small">(' + p.accuracy + '% accuracy)</span>';
    if (p.fresh) return ' <span class="small">(naya)</span>';
    return ' <span class="small">(sab chhode)</span>';
  }

  /* ---------- result: ab kya karo ---------- */
  U.nextStepsHTML = function () {
    var picks = C.nextSteps(S.db, 3);
    var h = '<div class="card"><h2>Ab kya karo</h2><p class="hint">Tumhare hi test data se, sabse zyada marks wahan pehle jahan sabse zyada gaye.</p>';
    if (!picks.length) {
      return h + '<p class="small">Pehle ek test do, phir yahan plan aayega.</p></div>';
    }
    picks.forEach(function (p, i) {
      h += '<div class="step">' +
        '<div class="step-n">' + (i + 1) + '</div>' +
        '<div class="step-body"><div class="step-name">' + U.esc(p.name) + accLabel(p) +
        '</div><div class="step-why">' + U.esc(p.reason) + '</div>' +
        '<div class="row" style="margin-top:8px">' +
        '<button class="btn small primary" data-act="drill" data-ch="' + p.ch + '">Drill: 10 sawal</button>' +
        '<button class="btn small ghost" data-act="chapter" data-ch="' + p.ch + '">Chapter kholo</button>' +
        '</div></div></div>';
    });
    h += '<p class="footnote">Ye plan tumhare attempts se banta hai. Koi percentile ya rank ka andaaza isme nahi hai.</p></div>';
    return h;
  };

  /* ---------- dashboard ---------- */
  U.renderHome = function () {
    var db = S.db, atts = db.attempts || [];
    var stats = C.chapterStats(db);
    var st = C.streak(db);
    var oc = C.overallCauses(db);
    var picks = C.nextSteps(db, 3);
    var top = picks[0];
    var h = '';

    var todayLine = top
      ? (top.fresh ? 'Pehla kaam: ' + top.name + ' ka drill' : top.name + ' ka drill')
      : 'Pehla test do, phir yahan plan banega';
    h += '<div class="card hero">' +
      '<div class="hero-row"><div><div class="hero-k">Aaj ka kaam</div><h2>' + U.esc(todayLine) + '</h2>' +
      '<div class="hero-sub">' + (top ? '10 sawal &middot; 12 minute &middot; ek chapter' : 'Chapters chuno, timer chalta hai, phir analysis') + '</div></div>' +
      '<div class="streakpill">' + (st.current ? st.current + ' din lagatar' : 'Aaj se shuru') + '</div></div>' +
      '<div class="row" style="margin-top:14px">' +
      (top ? '<button class="btn white" data-act="drill" data-ch="' + top.ch + '">Drill shuru karo</button>' : '') +
      '<button class="btn white ghostw" data-act="newtest">Naya test banao</button>' +
      '</div></div>';

    var cor = 0, wrong = 0, best = 0, touched = 0, totalSec = 0;
    atts.forEach(function (a) {
      var r = a.result || {};
      cor += r.correct || 0; wrong += r.wrong || 0;
      totalSec += a.usedSec || 0;
      var p = r.max ? (r.marks / r.max) * 100 : 0;
      if (p > best) best = p;
    });
    Object.keys(stats).forEach(function (k) { if (stats[k].total) touched++; });
    var acc = (cor + wrong) ? Math.round((cor / (cor + wrong)) * 100) : 0;

    h += '<div class="card"><h2>Tumhara record</h2><div class="scorecard">' +
      stat('Tests', atts.length) +
      stat('Accuracy', atts.length ? acc + '%' : '\u2014') +
      stat('Best score', atts.length ? Math.round(best) + '%' : '\u2014') +
      stat('Chapters', touched + '/26') +
      stat('Study time', atts.length ? U.fmt(totalSec) : '\u2014') +
      '</div></div>';

    if (picks.length) h += U.nextStepsHTML();

    if (oc.totalLost) {
      h += '<div class="card"><h2>Marks kis wajah se ja rahe hain</h2>' +
        '<p class="hint">Sab tests mila ke. Ye batata hai galti ka type kya hai.</p>' +
        causeBars(oc.byCause, oc.totalLost) + '</div>';
    }

    if (atts.length > 1) {
      h += '<div class="card"><h2>Score trend</h2>' + U.chart(atts) + '</div>';
    }

    // chapter grid
    h += '<div class="card"><h2>Chapter wise</h2>' +
      '<p class="hint">Kisi bhi chapter par tap karo — uski accuracy dikhegi aur wahin se drill shuru hogi.</p>' +
      '<div class="legend3"><span><i class="dot low"></i>40% se neeche</span><span><i class="dot mid"></i>40&ndash;70%</span>' +
      '<span><i class="dot high"></i>70% se upar</span><span><i class="dot none"></i>abhi test nahi hua</span></div>';
    ['Physics', 'Chemistry', 'Maths'].forEach(function (subj) {
      h += '<div class="subj"><h3>' + subj + '</h3><div class="grid-ch">';
      C.CHAPTERS.filter(function (c) { return c.subj === subj; }).forEach(function (c) {
        var s = stats[c.id];
        h += '<button class="chtile ' + accClass(s.accuracy) + '" data-act="chapter" data-ch="' + c.id + '">' +
          '<span class="cname">' + U.esc(c.name) + '</span>' +
          '<span class="cacc">' + (s.accuracy === null ? 'nahi diya' : s.accuracy + '% &middot; ' + s.total + ' sawal') + '</span>' +
          '</button>';
      });
      h += '</div></div>';
    });
    h += '</div>';

    h += '<div class="card"><div class="row">' +
      '<button class="btn" data-act="view-history">Poori history</button>' +
      '<button class="btn ghost" data-act="manual">NTA app ka score add karo</button>' +
      '</div><p class="footnote">Sab kuch is tablet ke browser me save hota hai. Browser data clear karne se chala jayega, isliye History me Export button hai.</p></div>';
    return h;
  };

  /* ---------- ek chapter ---------- */
  U.renderChapter = function (id) {
    var c = C.chapterById(id);
    if (!c) { U.go('home'); return ''; }
    var s = C.chapterStats(S.db)[id];
    var bank = (root.QUESTIONS || []).filter(function (q) { return q.ch === id; });
    var h = '<div class="card">' +
      '<div class="row" style="margin-bottom:10px"><button class="btn small ghost" data-act="home">&larr; Home</button>' +
      '<span class="badge">' + c.subj + '</span></div>' +
      '<h2>' + U.esc(c.name) + '</h2>' +
      '<p class="hint">' + (s.total ? 'Abhi tak ' + s.total + ' sawal is chapter se kiye.' : 'Is chapter ka ek bhi sawal abhi tak test me nahi aaya.') + '</p>' +
      '<div class="scorecard">' +
      stat('Accuracy', s.accuracy === null ? '\u2014' : s.accuracy + '%') +
      stat('Sahi', s.correct) + stat('Galat', s.wrong) + stat('Chhode', s.skipped) +
      stat('Marks gaye', s.lost) +
      '</div>';

    h += '<div class="row" style="margin-top:14px">' +
      '<button class="btn primary" data-act="drill" data-ch="' + id + '">Drill: 10 sawal &middot; 12 min</button>' +
      '<button class="btn" data-act="drill" data-ch="' + id + '" data-n="12">Poora chapter: 12 sawal</button>' +
      '</div><p class="small" style="margin-top:8px">Timer chalta hai. Drill ka result bhi wahi history me judta hai.</p>';

    if (s.total) {
      h += '<h3 class="sect-h">Marks kis wajah se gaye</h3>' + causeBars(s.causes, s.lost);
      var top = C.topCause(s.causes);
      var cb = C.causeById(top);
      if (cb) h += '<div class="callout">' + U.esc(cb.fix) + '</div>';
    }
    h += '</div>';

    var mine = (S.db.attempts || []).filter(function (a) { return (a.chapterIds || []).indexOf(id) !== -1; }).slice(0, 6);
    if (mine.length) {
      h += '<div class="card"><h2>Is chapter ke attempts</h2><table><thead><tr><th>Kab</th><th class="n">Score</th><th class="n">Acc</th><th class="n">Time</th></tr></thead><tbody>';
      mine.forEach(function (a) {
        h += '<tr><td>' + new Date(a.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + '</td>' +
          '<td class="n">' + a.result.marks + '/' + a.result.max + '</td>' +
          '<td class="n">' + a.result.accuracy + '%</td>' +
          '<td class="n">' + U.fmt(a.usedSec || 0) + '</td></tr>';
      });
      h += '</tbody></table></div>';
    }

    h += '<div class="card"><p class="small">Is chapter me ' + bank.length + ' sawal hain (maine likhe aur solve karke check kiye). ' +
      'Drill har baar naye sawal chunega, pehle jo kam dekhe wo pehle.</p></div>';
    return h;
  };

  /* ---------- wajah tag karo ---------- */
  U.openTag = function (a) {
    S.tagAttempt = a || S.result || S.review;
    if (!S.tagAttempt || !S.tagAttempt.result || !(S.tagAttempt.result.rows || []).length) { U.go('result'); return; }
    U.go('analyse');
  };

  U.setCause = function (i, cause) {
    var a = S.tagAttempt;
    if (!a || !a.result || !a.result.rows[i]) return;
    a.result.rows[i].cause = cause;
    a.result.rows[i].auto = false;
    C.save(S.db);
    render();
  };

  U.renderAnalyse = function () {
    var a = S.tagAttempt || S.result;
    if (!a || !a.result || !(a.result.rows || []).length) { U.go('home'); return ''; }
    var rows = a.result.rows;
    var items = [];
    rows.forEach(function (r, i) { if (!r.correct) items.push({ r: r, i: i }); });
    var h = '<div class="card"><h2>Wajah batao</h2>' +
      '<p class="hint">Har galat aur chhode sawal par ek wajah chuno. Isse pata chalta hai marks kis type ki galti se gaye. ' +
      'Jo tum nahi chunte, main time dekh ke andaaza lagata hu — wo badal sakte ho.</p>';
    if (!items.length) {
      return h + '<p class="small">Is test me koi sawal galat nahi hua. Kuch tag karne ki zaroorat nahi.</p>' +
        '<div class="row" style="margin-top:12px"><button class="btn primary" data-act="doneyes">Result dekho</button></div></div>';
    }
    var bank = root.QUESTIONS || [];
    function bankQ(id) { for (var k = 0; k < bank.length; k++) if (bank[k].id === id) return bank[k]; return null; }

    items.forEach(function (it) {
      var r = it.r, q = bankQ(r.qid);
      var allowed = C.CAUSES.filter(function (c) { return r.attempted ? c.wrong : c.skip; });
      var qtext = q ? U.plain(q.q) : '';
      if (qtext.length > 130) qtext = qtext.slice(0, 130) + '\u2026';
      var your = q && r.attempted
        ? (q.type === 'mcq' ? 'ABCD'[r.answer] + '. ' + U.plain(q.o[r.answer]) : r.answer)
        : 'Nahi diya';
      var right = q ? (q.type === 'mcq' ? 'ABCD'[q.a] + '. ' + U.plain(q.o[q.a]) : q.ans) : '';
      h += '<div class="tagrow">' +
        '<div class="taghead"><b>Q' + (it.i + 1) + '</b>' +
        '<span class="badge">' + U.esc(U.chName(r.ch)) + '</span>' +
        '<span class="' + (r.attempted ? 'bad' : 'skip') + '">' + (r.attempted ? 'Galat' : 'Chhoda') + '</span>' +
        '<span class="small" style="margin-left:auto">' + U.fmt((r.timeMs || 0) / 1000) + '</span></div>' +
        '<div class="tagq">' + U.esc(qtext) + '</div>' +
        '<div class="tagans small">Tumhara: <b>' + U.esc(String(your)) + '</b> &middot; Sahi: <b class="ok">' + U.esc(String(right)) + '</b></div>' +
        '<div class="chips tagchips">' + allowed.map(function (c) {
          return '<button class="chip tagchip' + (r.cause === c.id ? ' on' : '') + '" data-act="tag" data-i="' + it.i + '" data-c="' + c.id + '">' +
            U.esc(c.label) + '</button>';
        }).join('') + '</div></div>';
    });
    h += '<div class="row" style="margin-top:6px"><button class="btn primary" data-act="doneyes">Ho gaya, analysis dekho</button>' +
      '<button class="btn ghost" data-act="doneyes">Baad me</button></div></div>';
    return h;
  };

  /* ---------- drill ---------- */
  U.startDrill = function (ch, n) {
    var c = C.chapterById(ch);
    if (!c) { U.go('home'); return; }
    n = n || 10;
    var backup = S.setup;
    S.setup = { chapters: [ch], count: n, minsPerQ: 1.2, types: ['mcq', 'num'] };
    U.startTest({ mode: 'drill' });
    S.setup = backup;
  };

  /* ---------- nav ---------- */
  U.paintNav = function () {
    var btns = document.querySelectorAll('.navbtn');
    for (var i = 0; i < btns.length; i++) {
      var v = btns[i].getAttribute('data-nav');
      var on = (v === S.view) ||
        (v === 'home' && (S.view === 'chapter' || S.view === 'analyse')) ||
        (v === 'setup' && S.view === 'instructions');
      btns[i].className = 'navbtn' + (on ? ' on' : '');
    }
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'home') { U.go('home'); }
    else if (act === 'chapter') { S.chapterId = t.getAttribute('data-ch'); U.go('chapter'); }
    else if (act === 'drill') { U.startDrill(t.getAttribute('data-ch'), Number(t.getAttribute('data-n') || 10)); }
    else if (act === 'tag') { U.setCause(Number(t.getAttribute('data-i')), t.getAttribute('data-c')); }
    else if (act === 'tagview') {
      var id = t.getAttribute('data-id');
      var a = null;
      (S.db.attempts || []).forEach(function (x) { if (x.id === id) a = x; });
      U.openTag(a || S.result);
    }
    else if (act === 'doneyes') { U.go('result'); }
  });

  render();
})(window);
