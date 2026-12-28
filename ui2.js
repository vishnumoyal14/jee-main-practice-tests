/* UI part 2: result, review, history, events, boot */
(function (root) {
  'use strict';
  var C = root.Core, U = root.UI, S = U.S;
  var Q = root.QUESTIONS || [];
  function bankQ(id) { for (var i = 0; i < Q.length; i++) if (Q[i].id === id) return Q[i]; return null; }

  U.submitTest = function (auto) {
    var t = S.test; if (!t) return;
    U.tickTime(); U.stopTimer();
    var res = C.scoreTest(t);
    // Har galat/chhode sawal par shuruaati wajah: time dekh ke andaaza. User baad me badal sakta hai.
    res.rows.forEach(function (r) {
      if (!r.correct) { r.cause = C.suggestCause(r); r.auto = true; }
    });
    var used = Math.round((Date.now() - t.startedAt) / 1000);
    var attempt = {
      id: 'a' + Date.now(),
      at: new Date().toISOString(),
      chapterIds: t.chapterIds.slice(),
      count: t.questions.length,
      durationSec: t.durationSec,
      usedSec: Math.min(used, t.durationSec),
      auto: !!auto,
      mode: t.mode || 'test',
      result: res
    };
    S.db.attempts.unshift(attempt);
    S.db.inProgress = null;
    var now = Date.now();
    res.rows.forEach(function (r) { S.db.seen[r.qid] = now; });
    C.save(S.db);
    S.test = null;
    S.result = attempt;
    U.go('result');
  };

  U.renderResult = function () {
    var a = S.result; if (!a) { U.go('setup'); return ''; }
    var r = a.result;
    var h = '<div class="card"><h2>Result ' + (a.manual
      ? '<span class="badge manual">NTA app, haath se daala</span>'
      : (a.mode === 'drill' ? '<span class="badge drill">Chapter drill</span>' : '<span class="badge auto">is app me diya</span>')) + '</h2><p class="hint">' +
      new Date(a.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) +
      ' &middot; ' + a.chapterIds.map(U.chName).join(', ') + '</p>';
    h += '<div class="scorecard">' +
      '<div class="stat"><div class="k">Score</div><div class="v">' + r.marks + ' / ' + r.max + '</div></div>' +
      '<div class="stat"><div class="k">Correct</div><div class="v ok">' + r.correct + '</div></div>' +
      '<div class="stat"><div class="k">Wrong</div><div class="v bad">' + r.wrong + '</div></div>' +
      '<div class="stat"><div class="k">Skipped</div><div class="v skip">' + r.skipped + '</div></div>' +
      '<div class="stat"><div class="k">Accuracy</div><div class="v">' + r.accuracy + '%</div></div>' +
      '<div class="stat"><div class="k">Time used</div><div class="v">' + U.fmt(a.usedSec) + '</div></div>' +
      '</div></div>';

    h += U.analysisHTML(a);

    var an2 = C.analyse(r);
    h += '<div class="card"><h2>Chapter wise</h2><table><thead><tr><th>Chapter</th><th class="n">Qs</th><th class="n">Sahi</th><th class="n">Galat</th><th class="n">Marks</th><th class="n">Gaye</th><th class="n">Time</th></tr></thead><tbody>';
    Object.keys(r.byChapter).forEach(function (k) {
      var c = r.byChapter[k];
      var lost = an2.byChapter[k] ? an2.byChapter[k].lost : 0;
      h += '<tr><td>' + U.esc(U.chName(k)) + '</td><td class="n">' + c.total + '</td><td class="n ok">' + c.correct +
        '</td><td class="n bad">' + c.wrong + '</td><td class="n">' + c.marks + '</td><td class="n">' + lost +
        '</td><td class="n">' + U.fmt(c.timeMs / 1000) + '</td></tr>';
    });
    h += '</tbody></table></div>';

    h += U.nextStepsHTML(a);

    if (r.rows && r.rows.length) {
      h += '<div class="card"><h2>Time per question</h2><table><thead><tr><th class="n">Q</th><th>Chapter</th><th class="n">Time</th><th>Result</th></tr></thead><tbody>';
      r.rows.forEach(function (row, i) {
        h += '<tr><td class="n">' + (i + 1) + '</td><td>' + U.esc(U.chName(row.ch)) + '</td><td class="n">' + U.fmt(row.timeMs / 1000) +
          '</td><td class="' + (row.correct ? 'ok' : (row.attempted ? 'bad' : 'skip')) + '">' +
          (row.correct ? 'Sahi' : (row.attempted ? 'Galat' : 'Chhoda')) + '</td></tr>';
      });
      h += '</tbody></table></div>';
    } else {
      h += '<div class="card"><p class="small">Ye test NTA ke app me diya gaya tha, isliye per-question time aur solutions yahan nahi hain. Sirf score, chapter aur accuracy record hui hai.</p></div>';
    }

    h += '<div class="row">' +
      (a.manual ? '' : '<button class="btn primary" data-act="review" data-id="' + a.id + '">Solutions dekho</button>') +
      '<button class="btn" data-act="view-history">History</button>' +
      '<button class="btn ghost" data-act="newtest">Naya test</button></div>';
    return h;
  };

  U.renderReview = function (attemptId, filter) {
    var a = attemptId ? (S.review || S.db.attempts.filter(function (x) { return x.id === attemptId; })[0]) : S.result;
    if (!a) { U.go('setup'); return ''; }
    S.review = a;
    filter = filter || 'all';
    var rows = a.result.rows;
    var h = '<div class="card"><h2>Solutions</h2><p class="hint">' + a.chapterIds.map(U.chName).join(', ') + '</p>' +
      ((a.result.rows || []).length ? '<div class="row" style="margin-bottom:10px"><button class="btn small" data-act="tagview" data-id="' + a.id + '">Wajah badlo</button></div>' : '') +
      '<div class="tabs">' +
      [['all', 'Sab'], ['wrong', 'Galat'], ['right', 'Sahi'], ['skip', 'Chhode']].map(function (f) {
        return '<button class="' + (filter === f[0] ? 'on' : '') + '" data-act="rfilter" data-v="' + f[0] + '">' + f[1] + '</button>';
      }).join('') + '</div>';

    rows.forEach(function (row, i) {
      if (filter === 'wrong' && !(row.attempted && !row.correct)) return;
      if (filter === 'right' && !row.correct) return;
      if (filter === 'skip' && row.attempted) return;
      var q = bankQ(row.qid); if (!q) return;
      var your = q.type === 'mcq'
        ? (row.attempted ? 'ABCD'[row.answer] + '. ' + q.o[row.answer] : 'Nahi diya')
        : (row.attempted ? row.answer : 'Nahi diya');
      var right = q.type === 'mcq' ? 'ABCD'[q.a] + '. ' + q.o[q.a] : q.ans;
      h += '<div class="qrev"><div class="qhead"><span class="badge">Q ' + (i + 1) + '</span>' +
        '<span class="badge">' + U.esc(U.chName(q.ch)) + '</span>' +
        '<span class="' + (row.correct ? 'ok' : (row.attempted ? 'bad' : 'skip')) + '" style="margin-left:auto">' +
        (row.correct ? 'Sahi' : (row.attempted ? 'Galat' : 'Chhoda')) + '</span></div>' +
        '<div class="qtext">' + q.q + '</div>';
      if (q.type === 'mcq') {
        h += '<div class="opts">' + q.o.map(function (op, j) {
          var cls = j === q.a ? 'opt sel' : 'opt';
          return '<div class="' + cls + '"><span class="key">' + 'ABCD'[j] + '</span><span>' + op + '</span></div>';
        }).join('') + '</div>';
      }
      h += '<div class="ansline">Tumhara answer: <b>' + String(your) + '</b> &nbsp;&middot;&nbsp; Sahi answer: <b class="ok">' + String(right) + '</b></div>' +
        (row.correct ? '' : '<div class="small">Wajah: <b>' + U.esc(C.causeLabel(row.cause || 'untagged')) + '</b></div>') +
        '<div class="sol"><b>Solution:</b> ' + q.sol + '</div>' +
        '<div class="small" style="margin-top:6px">Time: ' + U.fmt(row.timeMs / 1000) + '</div></div>';
    });
    h += '<div class="row"><button class="btn" data-act="backresult">Result</button>' +
      '<button class="btn" data-act="view-history">History</button>' +
      '<button class="btn ghost" data-act="newtest">Naya test</button></div></div>';
    return h;
  };

  function chart(attempts) {
    var pts = attempts.slice(0, 12).reverse();
    if (pts.length < 2) return '<p class="small">Do test dene ke baad trend dikhega.</p>';
    var w = 640, hgt = 180, pad = 28;
    var xs = pts.map(function (_, i) { return pad + (i * (w - 2 * pad)) / (pts.length - 1); });
    var ys = pts.map(function (a) { var p = a.result.max ? a.result.marks / a.result.max : 0; return hgt - pad - p * (hgt - 2 * pad); });
    var path = xs.map(function (x, i) { return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + ys[i].toFixed(1); }).join(' ');
    var dots = xs.map(function (x, i) {
      var p = pts[i].result.max ? Math.round((pts[i].result.marks / pts[i].result.max) * 100) : 0;
      return '<circle cx="' + x.toFixed(1) + '" cy="' + ys[i].toFixed(1) + '" r="4" fill="#1a56db"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (ys[i] - 10).toFixed(1) + '" font-size="11" fill="#5b6478" text-anchor="middle">' + p + '%</text>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + hgt + '" style="width:100%;height:auto">' +
      '<line x1="' + pad + '" y1="' + (hgt - pad) + '" x2="' + (w - pad) + '" y2="' + (hgt - pad) + '" stroke="#dde2ec"/>' +
      '<line x1="' + pad + '" y1="' + pad + '" x2="' + (w - pad) + '" y2="' + pad + '" stroke="#f0f3f9"/>' +
      '<path d="' + path + '" fill="none" stroke="#1a56db" stroke-width="2.5"/>' + dots + '</svg>';
  }

  U.chart = chart;

  U.renderHistory = function () {
    var db = S.db, h = '';
    if (!db.attempts.length) {
      return '<div class="card"><div class="empty"><h2>Abhi koi test nahi diya</h2><p class="hint">Pehla test dene ke baad yahan score, trend aur chapter-wise kamzori dikhegi.</p>' +
        '<button class="btn primary" data-act="newtest">Test banao</button></div></div>';
    }
    var total = db.attempts.length;
    var best = 0, accSum = 0, timeSum = 0;
    db.attempts.forEach(function (a) {
      var p = a.result.max ? (a.result.marks / a.result.max) * 100 : 0;
      if (p > best) best = p;
      accSum += a.result.accuracy; timeSum += a.usedSec;
    });
    h += '<div class="card"><h2>Meri history</h2><div class="scorecard">' +
      '<div class="stat"><div class="k">Tests</div><div class="v">' + total + '</div></div>' +
      '<div class="stat"><div class="k">Best</div><div class="v">' + Math.round(best) + '%</div></div>' +
      '<div class="stat"><div class="k">Avg accuracy</div><div class="v">' + Math.round(accSum / total) + '%</div></div>' +
      '<div class="stat"><div class="k">Total time</div><div class="v">' + U.fmt(timeSum) + '</div></div>' +
      '</div><h3 style="font-size:14px;margin:14px 0 6px">Score trend</h3>' + chart(db.attempts) + '</div>';

    var agg = C.aggregate(db);
    var keys = Object.keys(agg).sort(function (a, b) {
      var ra = agg[a].correct / (agg[a].correct + agg[a].wrong || 1);
      var rb = agg[b].correct / (agg[b].correct + agg[b].wrong || 1);
      return ra - rb;
    });
    h += '<div class="card"><h2>Chapter wise (sab tests mila ke)</h2>' +
      '<p class="hint">Sabse upar wahi chapter hai jahan accuracy sabse kam hai.</p><table><thead><tr>' +
      '<th>Chapter</th><th class="n">Qs</th><th class="n">Sahi</th><th class="n">Galat</th><th class="n">Chhode</th><th class="n">Accuracy</th></tr></thead><tbody>';
    keys.forEach(function (k) {
      var c = agg[k], att = c.correct + c.wrong;
      var acc = att ? Math.round((c.correct / att) * 100) : 0;
      h += '<tr><td>' + U.esc(U.chName(k)) + '</td><td class="n">' + c.total + '</td><td class="n ok">' + c.correct +
        '</td><td class="n bad">' + c.wrong + '</td><td class="n skip">' + c.skipped + '</td><td class="n"><b>' + (att ? acc + '%' : '\u2014') + '</b></td></tr>';
    });
    h += '</tbody></table></div>';

    h += '<div class="card"><h2>Saare attempts</h2><table><thead><tr><th>Kab</th><th>Chapters</th><th class="n">Score</th><th class="n">Acc</th><th class="n">Time</th><th></th></tr></thead><tbody>';
    db.attempts.forEach(function (a) {
      h += '<tr><td>' + new Date(a.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + '</td>' +
        '<td class="small">' + (a.manual ? '<span class="badge manual">NTA</span> ' : '') + a.chapterIds.map(U.chName).join(', ') + '</td>' +
        '<td class="n">' + a.result.marks + '/' + a.result.max + '</td>' +
        '<td class="n">' + a.result.accuracy + '%</td>' +
        '<td class="n">' + U.fmt(a.usedSec) + '</td>' +
        '<td class="n"><button class="btn small ghost" data-act="review" data-id="' + a.id + '">Dekho</button></td></tr>';
    });
    h += '</tbody></table></div>';

    h += '<div class="card"><h2>Backup</h2><p class="hint">History sirf is tablet ke browser me save hoti hai. Browser data clear karne se chali jayegi. Isliye kabhi kabhi export kar lo.</p>' +
      '<div class="row"><button class="btn small" data-act="export">Export file</button>' +
      '<button class="btn small" data-act="import">Import file</button>' +
      '<button class="btn small danger" data-act="wipe">History mitado</button>' +
      '<button class="btn small ghost" data-act="newtest">Naya test</button>' +
      '<button class="btn small ghost" data-act="manual">NTA test add karo</button></div>' +
      '<input type="file" id="impfile" accept="application/json" style="display:none"></div>';
    return h;
  };

  U.renderManual = function () {
    var today = new Date().toISOString().slice(0, 10);
    var opts = '';
    ['Physics', 'Chemistry', 'Maths'].forEach(function (subj) {
      opts += '<optgroup label="' + subj + '">';
      C.CHAPTERS.filter(function (c) { return c.subj === subj; }).forEach(function (c) {
        opts += '<option value="' + c.id + '">' + c.name + '</option>';
      });
      opts += '</optgroup>';
    });
    var h = '<div class="card"><h2>NTA app ka test add karo</h2>' +
      '<p class="hint">ExamPrepKaro par chapter test dene ke baad uska score yahan daal do. Ye wahi history, score trend aur chapter-wise accuracy me judega, par "haath se daala" mark ke saath, taaki app ke test se mix na ho.</p>' +
      '<div class="field"><label>Chapter</label><select id="mch">' + opts + '</select></div>' +
      '<div class="field"><label>Date</label><input id="mdate" type="date" value="' + today + '"></div>' +
      '<div class="field"><label>Kitne sawal attempt kiye</label><input id="matt" type="number" min="1" inputmode="numeric" placeholder="25"></div>' +
      '<div class="field"><label>Sahi</label><input id="mcor" type="number" min="0" inputmode="numeric" placeholder="18"></div>' +
      '<div class="field"><label>Galat</label><input id="mwrg" type="number" min="0" inputmode="numeric" placeholder="7"></div>' +
      '<div class="field"><label>Time (minute)</label><input id="mtime" type="number" min="0" inputmode="numeric" placeholder="45"></div>' +
      '<div class="row"><button class="btn primary" data-act="savemanual">Save karo</button>' +
      '<button class="btn ghost" data-act="newtest">Cancel</button></div>' +
      '<p class="small" id="mmsg"></p>' +
      '<p class="footnote">Marks usi marking se lagenge: +4 sahi, &minus;1 galat. Percent trend me attempt kiye hue sawalon ke hisaab se dikhega.</p>' +
      '</div>';
    return h;
  };

  U.saveManual = function (ch, dateStr, att, cor, wrg, tmin) {
    var skipped = Math.max(0, att - cor - wrg);
    var marks = cor * C.MARK_CORRECT + wrg * C.MARK_WRONG;
    var bc = {};
    bc[ch] = { ch: ch, total: att, attempted: att, correct: cor, wrong: wrg, skipped: skipped, marks: marks, timeMs: Math.round(tmin * 60000) };
    var at = (dateStr || new Date().toISOString().slice(0, 10)) + 'T12:00:00';
    var attempt = {
      id: 'm' + Date.now(), at: at, manual: true, chapterIds: [ch], count: att,
      durationSec: Math.round(tmin * 60), usedSec: Math.round(tmin * 60), auto: false,
      result: {
        correct: cor, wrong: wrg, skipped: skipped, marks: marks, max: att * C.MARK_CORRECT,
        accuracy: (cor + wrg) ? Math.round((cor / (cor + wrg)) * 1000) / 10 : 0,
        rows: [], byChapter: bc
      }
    };
    S.db.attempts.push(attempt);
    S.db.attempts.sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
    C.save(S.db);
    S.result = attempt;
    U.go('result');
  };

  window.render = function () {
    var el = document.getElementById('app');
    var h = '';
    if (S.view === 'home') h = U.renderHome ? U.renderHome() : U.renderSetup();
    else if (S.view === 'chapter') h = U.renderChapter ? U.renderChapter(S.chapterId) : U.renderSetup();
    else if (S.view === 'analyse') h = U.renderAnalyse ? U.renderAnalyse() : U.renderSetup();
    else if (S.view === 'setup') h = U.renderSetup();
    else if (S.view === 'test') h = U.renderTest();
    else if (S.view === 'result') h = U.renderResult();
    else if (S.view === 'review') h = U.renderReview(null, S.rfilter);
    else if (S.view === 'history') h = U.renderHistory();
    else if (S.view === 'manual') h = U.renderManual();
    else if (S.view === 'instructions') h = U.renderInstructions();
    el.innerHTML = h;
    if (U.paintNav) U.paintNav();
    var top = document.querySelector('.topbar');
    if (top) top.style.display = (S.view === 'test') ? 'none' : '';
    var tbar = document.getElementById('timer');
    if (tbar) tbar.style.display = (S.view === 'test' && S.test) ? 'block' : 'none';
    if (S.view === 'test' && S.test) {
      var el2 = document.getElementById('timer');
      if (el2) {
        var left = Math.max(0, (S.test.endsAt - Date.now()) / 1000);
        el2.textContent = U.fmt(left);
        el2.className = 'timer' + (left < 300 ? ' low' : '');
      }
    }
  };

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act'), st = S.setup;
    if (act === 'toggle') {
      var id = t.getAttribute('data-ch'), i = st.chapters.indexOf(id);
      if (i === -1) st.chapters.push(id); else st.chapters.splice(i, 1);
      render();
    } else if (act === 'allch') { st.chapters = C.CHAPTERS.map(function (c) { return c.id; }); render(); }
    else if (act === 'nonech') { st.chapters = []; render(); }
    else if (act === 'count') { st.count = Number(t.getAttribute('data-v')); render(); }
    else if (act === 'mpq') { st.minsPerQ = Number(t.getAttribute('data-v')); render(); }
    else if (act === 'types') { st.types = t.getAttribute('data-v') === 'both' ? ['mcq', 'num'] : ['mcq']; render(); }
    else if (act === 'start') { U.startTest(); }
    else if (act === 'resume') { S.test = S.db.inProgress; S.test.lastTick = Date.now(); U.go('test'); }
    else if (act === 'discard') { S.db.inProgress = null; C.save(S.db); render(); }
    else if (act === 'opt') { U.select(Number(t.getAttribute('data-i'))); render(); }
    else if (act === 'prev') { U.prev(); }
    else if (act === 'clear') { U.clearResp(); }
    else if (act === 'savenext') { U.saveNext(); }
    else if (act === 'marknext') { U.markNext(); }
    else if (act === 'jump') { U.visit(Number(t.getAttribute('data-i'))); }
    else if (act === 'section') { U.setSection(Number(t.getAttribute('data-k'))); }
    else if (act === 'paper') { U.paperModal(); }
    else if (act === 'instr') { U.instrModal(); }
    else if (act === 'begintest') { U.go('test'); }
    else if (act === 'submit') { U.askSubmit(); }
    else if (act === 'closemodal') { var m = t.closest ? t.closest('.modal') : document.getElementById('submitmodal'); if (m) m.remove(); }
    else if (act === 'dosubmit') { var m2 = document.getElementById('submitmodal'); if (m2) m2.remove(); U.submitTest(false); }
    else if (act === 'review') { var aid = t.getAttribute('data-id'); S.review = S.db.attempts.filter(function (x) { return x.id === aid; })[0] || S.result; S.rfilter = 'all'; U.go('review'); }
    else if (act === 'rfilter') { S.rfilter = t.getAttribute('data-v'); render(); }
    else if (act === 'backresult') { U.go('result'); }
    else if (act === 'view-history') { U.go('history'); }
    else if (act === 'manual') { U.go('manual'); }
    else if (act === 'savemanual') {
      var g = function (id) { var e = document.getElementById(id); return e ? e.value : ''; };
      var ch = g('mch'), dateStr = g('mdate');
      var att = parseInt(g('matt'), 10), cor = parseInt(g('mcor'), 10), wrg = parseInt(g('mwrg'), 10);
      var tmin = parseFloat(g('mtime'));
      var msg = document.getElementById('mmsg');
      if (!ch) { if (msg) msg.textContent = 'Chapter chuno.'; return; }
      if (!(att > 0)) { if (msg) msg.textContent = 'Attempted sawal kitne the? 0 se bada number daalo.'; return; }
      if (!(cor >= 0) || !(wrg >= 0)) { if (msg) msg.textContent = 'Sahi aur galat 0 ya usse zyada hone chahiye.'; return; }
      if (cor + wrg > att) { if (msg) msg.textContent = 'Sahi + galat, attempted se zyada nahi ho sakte.'; return; }
      if (!isFinite(tmin) || tmin < 0) tmin = 0;
      U.saveManual(ch, dateStr, att, cor, wrg, tmin);
    }
    else if (act === 'newtest') { U.go('setup'); }
    else if (act === 'export') {
      var blob = new Blob([JSON.stringify(S.db, null, 1)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'jee-test-history-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
    } else if (act === 'import') { document.getElementById('impfile').click(); }
    else if (act === 'wipe') {
      if (confirm('Poori history mit jayegi. Pakka?')) { S.db = C.blank(); C.save(S.db); render(); }
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'numans') {
      var v = e.target.value.trim();
      U.select(v === '' ? null : v);
      if (S.test) {
        var b = document.querySelector('.pbtn[data-i="' + S.test.idx + '"]');
        if (b) b.className = 'pbtn ' + U.testStatus(S.test.idx) + ' cur';
      }
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'agreebox') {
      var b = document.getElementById('beginbtn');
      if (b) b.disabled = !e.target.checked;
    }
    if (e.target && e.target.id === 'impfile' && e.target.files && e.target.files[0]) {
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var d = JSON.parse(fr.result);
          if (!d.attempts) throw new Error('bad file');
          S.db = d; C.save(S.db); alert('Import ho gaya.'); render();
        } catch (err) { alert('Ye file padh nahi paya.'); }
      };
      fr.readAsText(e.target.files[0]);
    }
  });

  window.addEventListener('beforeunload', function (e) {
    if (S.view === 'test') { e.preventDefault(); e.returnValue = ''; }
  });
})(window);
