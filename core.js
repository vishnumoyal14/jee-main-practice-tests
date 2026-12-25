/* Core: chapters, storage, test building, scoring. No DOM. */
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
  var STORE_KEY = 'jeeTestPlatform.v1';

  function blank() {
    return { attempts: [], seen: {}, inProgress: null };
  }

  function load() {
    try {
      var raw = root.localStorage.getItem(STORE_KEY);
      if (!raw) return blank();
      var d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return blank();
      if (!Array.isArray(d.attempts)) d.attempts = [];
      if (!d.seen || typeof d.seen !== 'object') d.seen = {};
      if (!('inProgress' in d)) d.inProgress = null;
      return d;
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
    var out = [], i = 0, guard = 0;
    while (out.length < count && guard < 500) {
      var progressed = false;
      for (var k = 0; k < order.length && out.length < count; k++) {
        var list = byCh[order[k]];
        if (i < list.length) { out.push(list[i]); progressed = true; }
      }
      i++; guard++;
      if (!progressed) break;
    }
    return out;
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
      return { qid: q.id, ch: q.ch, type: q.type, answer: ans, attempted: attempted, correct: ok, timeMs: item.timeMs || 0 };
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

  root.Core = {
    CHAPTERS: CHAPTERS,
    MARK_CORRECT: MARK_CORRECT,
    MARK_WRONG: MARK_WRONG,
    STORE_KEY: STORE_KEY,
    load: load, save: save, blank: blank,
    chapterById: chapterById, shuffle: shuffle,
    pickQuestions: pickQuestions, availableCount: availableCount, planCount: planCount,
    isCorrect: isCorrect, scoreTest: scoreTest, aggregate: aggregate
  };
})(typeof window !== 'undefined' ? window : this);
