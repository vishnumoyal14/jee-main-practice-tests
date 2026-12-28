/* Core: chapters, storage, test building, scoring, analysis. No DOM. */
(function (root) {
  'use strict';

  var CHAPTERS = [
    // Physics
    { id: 'units',        name: 'Units & Dimensions',        subj: 'Physics' },
    { id: 'kinematics',   name: 'Kinematics',                subj: 'Physics' },
    { id: 'nlm',          name: 'Newton\u2019s Laws of Motion', subj: 'Physics' },
    { id: 'friction',     name: 'Friction',                  subj: 'Physics' },
    { id: 'optics',       name: 'Geometrical Optics',        subj: 'Physics' },
    { id: 'electrostatics', name: 'Electrostatics',          subj: 'Physics' },
    { id: 'current',      name: 'Current Electricity',       subj: 'Physics' },
    { id: 'rotation',     name: 'Rotational Motion',         subj: 'Physics' },
    // Chemistry
    { id: 'mole',         name: 'Mole Concept',              subj: 'Chemistry' },
    { id: 'periodic',     name: 'Periodic Table',            subj: 'Chemistry' },
    { id: 'atomic',       name: 'Atomic Structure',          subj: 'Chemistry' },
    { id: 'bonding',      name: 'Chemical Bonding',          subj: 'Chemistry' },
    { id: 'coordination', name: 'Coordination Compounds',    subj: 'Chemistry' },
    { id: 'kinetics',     name: 'Chemical Kinetics',         subj: 'Chemistry' },
    // Maths
    { id: 'matrices',     name: 'Matrices',                  subj: 'Maths' },
    { id: 'determinants', name: 'Determinants',              subj: 'Maths' },
    { id: 'pc',           name: 'Permutations & Combinations', subj: 'Maths' },
    { id: 'sets',         name: 'Sets',                      subj: 'Maths' },
    { id: 'statistics',   name: 'Statistics',                subj: 'Maths' },
    { id: 'sequence',     name: 'Sequence & Series',         subj: 'Maths' },
    { id: 'quadratic',    name: 'Quadratic Equations',       subj: 'Maths' },
    { id: 'threeD',       name: 'Three Dimensional Geometry', subj: 'Maths' },
    { id: 'definite',     name: 'Definite Integration',      subj: 'Maths' },
    { id: 'vectoralgebra', name: 'Vector Algebra',           subj: 'Maths' },
    { id: 'trigratios',   name: 'Trigonometric Ratios',      subj: 'Maths' },
    { id: 'trigeq',       name: 'Trigonometric Equations',   subj: 'Maths' }
  ];

  var MARK_CORRECT = 4, MARK_WRONG = -1;
  var STORE_KEY = 'jeeTestPlatform.v2';
  var OLD_STORE_KEYS = ['jeeTestPlatform.v1'];

  // Wajah: marks kis type ki galti se gaye. wrong = galat sawal par, skip = chhode sawal par.
  var CAUSES = [
    { id: 'silly',   label: 'Galti se galat',     short: 'Galti se', wrong: true,  skip: false, fix: 'Concept theek hai. Bas calculation aur last step check karna hai.' },
    { id: 'concept', label: 'Concept nahi aata',  short: 'Concept',  wrong: true,  skip: true,  fix: 'Pehle theory sheet padho, phir usi chapter ke 10 sawal.' },
    { id: 'formula', label: 'Formula bhool gaya', short: 'Formula',  wrong: true,  skip: true,  fix: 'Formula list banao aur roz 2 minute use dekho.' },
    { id: 'time',    label: 'Time kam pada',      short: 'Time',     wrong: true,  skip: true,  fix: 'Timed drill karo, har sawal 90 second me.' },
    { id: 'risk',    label: 'Risk nahi liya',     short: 'Chhoda',   wrong: false, skip: true,  fix: 'Aata tha to attempt karo. Negative se darna zyada mehnga padta hai.' }
  ];

  function causeById(id) {
    for (var i = 0; i < CAUSES.length; i++) if (CAUSES[i].id === id) return CAUSES[i];
    return null;
  }
  function causeLabel(id) {
    if (id === 'untagged') return 'Wajah nahi batayi';
    var c = causeById(id);
    return c ? c.label : id;
  }

  function blank() {
    return { attempts: [], seen: {}, inProgress: null };
  }

  function normalise(d) {
    if (!d || typeof d !== 'object') return blank();
    if (!Array.isArray(d.attempts)) d.attempts = [];
    if (!d.seen || typeof d.seen !== 'object') d.seen = {};
    if (!('inProgress' in d)) d.inProgress = null;
    return d;
  }

  function load() {
    try {
      var raw = root.localStorage.getItem(STORE_KEY);
      if (raw) return normalise(JSON.parse(raw));
      // purana data (v1) ho to utha lo, taki history na chhoote
      for (var i = 0; i < OLD_STORE_KEYS.length; i++) {
        var old = root.localStorage.getItem(OLD_STORE_KEYS[i]);
        if (old) {
          var d = normalise(JSON.parse(old));
          try { root.localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) {}
          return d;
        }
      }
      return blank();
    } catch (e) { return blank(); }
  }

  function save(db) {
    try { root.localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch (e) {}
  }

  function chapterById(id) {
    for (var i = 0; i < CHAPTERS.length; i++) if (CHAPTERS[i].id === id) return CHAPTERS[i];
    return null;
  }

  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  // Pick questions: round-robin across chosen chapters, least-recently-seen first.
  // JEE Main me numericals ~20% hote hain, isliye mix mode me utne hi rakhte hain.
  function pickQuestions(bank, chapterIds, count, types, seen) {
    if (types.length === 2 && count >= 5) {
      var nNum = Math.max(1, Math.round(count * 0.2));
      var nums = pickQuestions(bank, chapterIds, nNum, ['num'], seen);
      var mcqs = pickQuestions(bank, chapterIds, count - nums.length, ['mcq'], seen);
      var out = mcqs.concat(nums);
      if (out.length < count) {
        // MCQ kam pad gaye to baaki numericals se bharo, warna test chhota reh jata hai
        var used = {};
        out.forEach(function (q) { used[q.id] = 1; });
        pickQuestions(bank, chapterIds, count - out.length + 6, ['num'], seen).forEach(function (q) {
          if (out.length < count && !used[q.id]) { used[q.id] = 1; out.push(q); }
        });
      }
      return shuffle(out).slice(0, count);
    }
    var pool = bank.filter(function (q) {
      return chapterIds.indexOf(q.ch) !== -1 && types.indexOf(q.type) !== -1;
    });
    if (!pool.length) return [];
    var byCh = {};
    pool.forEach(function (q) { (byCh[q.ch] = byCh[q.ch] || []).push(q); });
    Object.keys(byCh).forEach(function (k) {
      byCh[k].sort(function (a, b) { return (seen[a.id] || 0) - (seen[b.id] || 0); });
      byCh[k] = shuffle(byCh[k].slice(0, Math.max(4, byCh[k].length)));
    });
    var order = shuffle(Object.keys(byCh));
    var out2 = [], i = 0, guard = 0;
    while (out2.length < count && guard < 500) {
      var progressed = false;
      for (var k = 0; k < order.length && out2.length < count; k++) {
        var list = byCh[order[k]];
        if (i < list.length) { out2.push(list[i]); progressed = true; }
      }
      i++; guard++;
      if (!progressed) break;
    }
    return out2;
  }

  function availableCount(bank, chapterIds, types) {
    return bank.filter(function (q) {
      return chapterIds.indexOf(q.ch) !== -1 && types.indexOf(q.type) !== -1;
    }).length;
  }

  // Kitne sawal actually milenge (mix mode me numericals 20% tak).
  function planCount(bank, chapterIds, count, types) {
    if (types.length === 2 && count >= 5) {
      var nNum = Math.max(1, Math.round(count * 0.2));
      var numAvail = availableCount(bank, chapterIds, ['num']);
      var mcqAvail = availableCount(bank, chapterIds, ['mcq']);
      var nums = Math.min(nNum, numAvail);
      var mcqs = Math.min(count - nums, mcqAvail);
      var total = nums + mcqs;
      if (total < count) total += Math.min(count - total, numAvail - nums);
      return Math.min(count, total);
    }
    return Math.min(count, availableCount(bank, chapterIds, types));
  }

  function isCorrect(q, answer) {
    if (answer === null || answer === undefined || answer === '') return false;
    if (q.type === 'mcq') return Number(answer) === q.a;
    var v = Number(answer);
    if (!isFinite(v)) return false;
    var tol = q.tol === undefined ? 0.01 : q.tol;
    return Math.abs(v - q.ans) <= tol;
  }

  function scoreTest(test) {
    var correct = 0, wrong = 0, skipped = 0, marks = 0;
    var rows = test.questions.map(function (item) {
      var q = item.q, ans = item.answer;
      var attempted = !(ans === null || ans === undefined || ans === '');
      var ok = attempted && isCorrect(q, ans);
      if (!attempted) skipped++;
      else if (ok) { correct++; marks += MARK_CORRECT; }
      else { wrong++; marks += MARK_WRONG; }
      return {
        qid: q.id, ch: q.ch, type: q.type, answer: ans, sel: item.sel === undefined ? null : item.sel,
        attempted: attempted, correct: ok, timeMs: item.timeMs || 0, cause: null, auto: false
      };
    });
    var byCh = {};
    rows.forEach(function (r) {
      var c = byCh[r.ch] || (byCh[r.ch] = { ch: r.ch, total: 0, attempted: 0, correct: 0, wrong: 0, skipped: 0, marks: 0, timeMs: 0 });
      c.total++; c.timeMs += r.timeMs;
      if (!r.attempted) c.skipped++;
      else if (r.correct) { c.correct++; c.marks += MARK_CORRECT; }
      else { c.wrong++; c.marks += MARK_WRONG; }
    });
    return {
      correct: correct, wrong: wrong, skipped: skipped, marks: marks,
      max: test.questions.length * MARK_CORRECT,
      accuracy: (correct + wrong) ? Math.round((correct / (correct + wrong)) * 1000) / 10 : 0,
      rows: rows, byChapter: byCh
    };
  }

  /* ---------- analysis: marks kahan gaye ---------- */

  // Ek sawal se kitne marks gaye: sahi = 0, galat = 5 (+4 chhoot gaya, -1 laga), chhoda = 4.
  function lostOf(row) {
    var earned = row.correct ? MARK_CORRECT : (row.attempted ? MARK_WRONG : 0);
    return MARK_CORRECT - earned;
  }

  // Time dekh ke wajah ka andaaza. Ye sirf shuruaati guess hai, user badal sakta hai.
  function suggestCause(row) {
    if (!row || row.correct) return null;
    var t = row.timeMs || 0;
    if (!row.attempted) return t >= 60000 ? 'time' : 'concept';
    if (t > 0 && t <= 20000) return 'silly';
    if (t >= 180000) return 'time';
    return 'concept';
  }

  // Poora result: kis wajah se kitne marks, kis chapter me kitne.
  // marks + totalLost === max — yahi check app ke andar bhi hota hai.
  function analyse(result) {
    var rows = (result && result.rows) || [];
    var byCause = {}, byChapter = {}, totalLost = 0, tagged = 0, untagged = 0, wrongN = 0, skipN = 0;

    function bump(cause, lost) {
      if (!(lost > 0)) return;
      var k = cause || 'untagged';
      var c = byCause[k] || (byCause[k] = { cause: k, n: 0, lost: 0 });
      c.n++; c.lost += lost;
      totalLost += lost;
      if (k === 'untagged') untagged++; else tagged++;
    }

    if (rows.length) {
      rows.forEach(function (r) {
        var lost = lostOf(r);
        var ch = byChapter[r.ch] || (byChapter[r.ch] = { ch: r.ch, total: 0, correct: 0, wrong: 0, skipped: 0, lost: 0 });
        ch.total++; ch.lost += lost;
        if (r.correct) ch.correct++;
        else if (r.attempted) { ch.wrong++; wrongN++; }
        else { ch.skipped++; skipN++; }
        bump(r.cause, lost);
      });
    } else if (result && result.byChapter) {
      // NTA app wale haath se daale gaye score: rows nahi hote
      Object.keys(result.byChapter).forEach(function (k) {
        var src = result.byChapter[k];
        var lost = Math.max(0, (src.total || 0) * MARK_CORRECT - (src.marks || 0));
        byChapter[k] = {
          ch: k, total: src.total || 0, correct: src.correct || 0,
          wrong: src.wrong || 0, skipped: src.skipped || 0, lost: lost
        };
        wrongN += src.wrong || 0; skipN += src.skipped || 0;
        bump(null, lost);
      });
    }

    var marks = (result && result.marks) || 0, max = (result && result.max) || 0;
    return {
      totalLost: totalLost, byCause: byCause, byChapter: byChapter,
      tagged: tagged, untagged: untagged, wrong: wrongN, skipped: skipN,
      balanced: (marks + totalLost) === max
    };
  }

  function aggregate(db) {
    var byCh = {};
    db.attempts.forEach(function (a) {
      var bc = (a.result && a.result.byChapter) ? a.result.byChapter : {};
      Object.keys(bc).forEach(function (k) {
        var src = bc[k];
        var c = byCh[k] || (byCh[k] = { ch: k, total: 0, correct: 0, wrong: 0, skipped: 0, timeMs: 0 });
        c.total += src.total || 0;
        c.correct += src.correct || 0;
        c.wrong += src.wrong || 0;
        c.skipped += src.skipped || 0;
        c.timeMs += src.timeMs || 0;
      });
    });
    return byCh;
  }

  // Chapter-wise lifetime stats, wajah ke saath. Dashboard, drill aur next-step sab isi par chalte hain.
  function chapterStats(db) {
    var out = {};
    CHAPTERS.forEach(function (c) {
      out[c.id] = {
        ch: c.id, name: c.name, subj: c.subj, tests: 0, total: 0, correct: 0, wrong: 0,
        skipped: 0, lost: 0, timeMs: 0, lastAt: null, causes: {}, attempts: 0
      };
    });
    (db.attempts || []).forEach(function (a) {
      var rows = (a.result && a.result.rows) || [];
      var seenCh = {};
      if (rows.length) {
        rows.forEach(function (r) {
          var s = out[r.ch]; if (!s) return;
          s.total++;
          if (r.correct) s.correct++;
          else if (r.attempted) s.wrong++;
          else s.skipped++;
          s.lost += lostOf(r);
          s.timeMs += r.timeMs || 0;
          if (!r.correct) {
            var k = r.cause || 'untagged';
            var cc = s.causes[k] || (s.causes[k] = { cause: k, n: 0, lost: 0 });
            cc.n++; cc.lost += lostOf(r);
          }
          seenCh[r.ch] = 1;
        });
      } else if (a.result && a.result.byChapter) {
        Object.keys(a.result.byChapter).forEach(function (k) {
          var s = out[k]; if (!s) return;
          var src = a.result.byChapter[k];
          s.total += src.total || 0;
          s.correct += src.correct || 0;
          s.wrong += src.wrong || 0;
          s.skipped += src.skipped || 0;
          s.lost += Math.max(0, (src.total || 0) * MARK_CORRECT - (src.marks || 0));
          s.timeMs += src.timeMs || 0;
          var miss = (src.wrong || 0) + (src.skipped || 0);
          if (miss) {
            var cc2 = s.causes.untagged || (s.causes.untagged = { cause: 'untagged', n: 0, lost: 0 });
            cc2.n += miss;
            cc2.lost += (src.wrong || 0) * 5 + (src.skipped || 0) * 4;
          }
          seenCh[k] = 1;
        });
      }
      Object.keys(seenCh).forEach(function (k) {
        var s = out[k]; if (!s) return;
        s.attempts++;
        if (a.at && (!s.lastAt || a.at > s.lastAt)) s.lastAt = a.at;
      });
    });
    Object.keys(out).forEach(function (k) {
      var s = out[k];
      var att = s.correct + s.wrong;
      s.attempted = att;
      s.accuracy = att ? Math.round((s.correct / att) * 1000) / 10 : null;
      s.avgTimeMs = s.total ? Math.round(s.timeMs / s.total) : 0;
    });
    return out;
  }

  function overallCauses(db) {
    var byCause = {}, total = 0;
    (db.attempts || []).forEach(function (a) {
      if (!a.result) return;
      var an = analyse(a.result);
      total += an.totalLost;
      Object.keys(an.byCause).forEach(function (k) {
        var src = an.byCause[k];
        var c = byCause[k] || (byCause[k] = { cause: k, n: 0, lost: 0 });
        c.n += src.n; c.lost += src.lost;
      });
    });
    return { byCause: byCause, totalLost: total };
  }

  function causeCount(causes, k) {
    var c = (causes || {})[k];
    if (!c) return 0;
    return typeof c === 'number' ? c : (c.n || 0);
  }

  function topCause(causes) {
    var best = null;
    Object.keys(causes || {}).forEach(function (k) {
      if (!best || causeCount(causes, k) > causeCount(causes, best)) best = k;
    });
    return best;
  }

  function reasonFor(chName, s, cause) {
    var bucket = s.causes[cause];
    var n = bucket ? (typeof bucket === 'number' ? bucket : bucket.n) : 0;
    var lost = bucket && bucket.lost ? bucket.lost : s.lost;
    var head = n + ' sawal ';
    if (cause === 'untagged') {
      return s.wrong + ' galat, ' + s.skipped + ' chhode — ' + lost + ' marks gaye. Wajah tag nahi hui, isliye plan adhoora hai.';
    }
    var mid = {
      silly: 'galti se galat hue',
      concept: 'concept clear na hone se gaye',
      formula: 'formula bhoolne se gaye',
      time: 'time kam padne se gaye',
      risk: 'risk na lene se chhoot gaye'
    }[cause] || 'gaye';
    var tail = {
      silly: 'Concept theek hai — bas checking aur speed chahiye.',
      concept: 'Pehle theory sheet, phir isi chapter ke 10 sawal.',
      formula: 'Formula list banao, phir timed drill.',
      time: 'Isi chapter ka timed drill — har sawal 90 second.',
      risk: 'Attempt karna seekho, chhodna sabse mehnga hai.'
    }[cause] || '';
    return head + mid + ' — ' + lost + ' marks ka nuksaan. ' + tail;
  }

  // Agla kaam: sabse zyada marks jahan gaye, wajah ke saath, 2-3 chapters.
  function nextSteps(db, limit) {
    limit = limit || 3;
    var stats = chapterStats(db);
    var list = [];
    Object.keys(stats).forEach(function (k) {
      var s = stats[k];
      if (!s.total) return;
      var cause = topCause(s.causes) || 'concept';
      var score = s.lost;
      if (s.accuracy !== null && s.accuracy < 50) score += 4;
      if (s.skipped > 0) score += 2;
      list.push({ ch: k, name: s.name, lost: s.lost, accuracy: s.accuracy, cause: cause, score: score });
    });
    list.sort(function (a, b) { return b.score - a.score || a.name.localeCompare(b.name); });

    var picks = list.slice(0, limit).map(function (p) {
      return {
        ch: p.ch, name: p.name, lost: p.lost, accuracy: p.accuracy, cause: p.cause,
        reason: reasonFor(p.name, stats[p.ch], p.cause),
        action: (p.cause === 'concept' || p.cause === 'formula') ? 'theory-phir-drill' : 'drill'
      };
    });
    if (picks.length < limit) {
      CHAPTERS.forEach(function (c) {
        if (picks.length >= limit) return;
        if (stats[c.id].total) return;
        picks.push({
          ch: c.id, name: c.name, lost: 0, accuracy: null, cause: null, fresh: true,
          reason: 'Is chapter ka ek bhi sawal abhi tak test me nahi aaya. Ek drill do, tab pata chalega kahan ho.',
          action: 'drill'
        });
      });
    }
    return picks;
  }

  /* ---------- streak ---------- */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dayKey(d) {
    if (typeof d === 'string') d = new Date(d);
    if (!d || isNaN(d.getTime())) return null;
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function streak(db, now) {
    now = now || new Date();
    var days = {}, total = 0;
    (db.attempts || []).forEach(function (a) {
      var k = dayKey(a.at);
      if (k && !days[k]) { days[k] = 1; total++; }
    });
    var cur = 0;
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1); // aaj nahi diya to kal tak ki streak ginti hai
    while (days[dayKey(d)]) { cur++; d.setDate(d.getDate() - 1); }
    var today = !!days[dayKey(now)];
    return { current: cur, days: total, today: today };
  }

  root.Core = {
    CHAPTERS: CHAPTERS,
    CAUSES: CAUSES,
    MARK_CORRECT: MARK_CORRECT,
    MARK_WRONG: MARK_WRONG,
    STORE_KEY: STORE_KEY,
    load: load, save: save, blank: blank,
    chapterById: chapterById, shuffle: shuffle, causeById: causeById, causeLabel: causeLabel,
    pickQuestions: pickQuestions, availableCount: availableCount, planCount: planCount,
    isCorrect: isCorrect, scoreTest: scoreTest, aggregate: aggregate,
    lostOf: lostOf, suggestCause: suggestCause, analyse: analyse,
    chapterStats: chapterStats, overallCauses: overallCauses, nextSteps: nextSteps,
    topCause: topCause, causeCount: causeCount, streak: streak, dayKey: dayKey
  };
})(typeof window !== 'undefined' ? window : this);
