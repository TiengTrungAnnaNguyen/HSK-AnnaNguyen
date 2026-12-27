/* =========================================================
   Tiếng Trung AnnaNguyen — Learn core (HSK+ / HSK 3.0)
   Shared by hoc.html, bai-hoc.html, luyen-tap.html, phuong-phap.html.
   Depends on assets/js/core.js (window.HSK). No external deps.
   Storage key: localStorage["hsk.learn.v1"]
   ========================================================= */
(function () {
  'use strict';

  var H = window.HSK || {};
  var esc = H.esc || function (s) { return String(s == null ? '' : s); };

  /* ---------------- Level metadata (chuẩn HSK 3.0 + đề cương thi 2025-11) ----------------
     cumWords / readChars / grammar: cộng dồn theo đề cương thi HSK 3.0 (áp dụng từ 2026-07).
     handChars: chữ viết tay cộng dồn (chữ nhận đọc nhiều hơn chữ phải viết). */
  var LEVELS = {
    '1': {
      id: '1', num: 1, name: 'HSK 1', zh: '一级', stage: 'Sơ cấp', band: 'Sơ cấp 1', color: '#c0392b',
      tagline: 'Nền tảng giao tiếp',
      desc: 'Làm quen pinyin, thanh điệu và những câu giao tiếp ngắn: chào hỏi, giới thiệu, số đếm, thời gian, gia đình, mua sắm cơ bản.',
      outcome: 'Tự giới thiệu bản thân, hỏi đáp thông tin cá nhân, gọi món và mua những thứ đơn giản.',
      hours: '40–60 giờ',
      newWords: 300, cumWords: 300, readChars: 246, handChars: 100, grammar: 48,
      exam: 'Nghe 20 · Đọc 20 — 40 câu, khoảng 40 phút',
      examParts: ['Nghe 20', 'Đọc 20'],
      skills: 'Nghe · Đọc',
      writeNote: 'Chưa có phần Viết',
      speakNote: 'Chưa có bài Nói'
    },
    '2': {
      id: '2', num: 2, name: 'HSK 2', zh: '二级', stage: 'Sơ cấp', band: 'Sơ cấp 2', color: '#d35400',
      tagline: 'Xử lý tình huống quen thuộc',
      desc: 'Mở rộng vốn từ và mẫu câu cho sinh hoạt hằng ngày: so sánh, miêu tả, trải nghiệm, hỏi đường; bắt đầu viết chữ Hán trong câu.',
      outcome: 'So sánh, miêu tả người và đồ vật; kể trải nghiệm đơn giản; viết câu cơ bản có chữ Hán.',
      hours: '40–60 giờ',
      newWords: 200, cumWords: 500, readChars: 371, handChars: 100, grammar: 129,
      exam: 'Nghe 25 · Đọc 25 · Viết 10 — 60 câu, khoảng 60 phút',
      examParts: ['Nghe 25', 'Đọc 25', 'Viết 10'],
      skills: 'Nghe · Đọc · Viết',
      writeNote: 'Viết chữ Hán: chọn thành phần còn thiếu, viết chữ vào câu có pinyin',
      speakNote: 'Chưa có bài Nói'
    },
    '3': {
      id: '3', num: 3, name: 'HSK 3', zh: '三级', stage: 'Sơ cấp', band: 'Sơ cấp 3', color: '#b8860b',
      tagline: 'Hoàn thành bậc Sơ cấp',
      desc: 'Giao tiếp hiệu quả trong đời sống, học tập, công việc quen thuộc. Dùng câu phức, bổ ngữ, câu 把/被; bắt đầu có phần Nói.',
      outcome: 'Kể một câu chuyện ngắn, nêu lý do – kết quả, trình bày ý kiến đơn giản và viết đoạn ngắn.',
      hours: '80–120 giờ',
      newWords: 500, cumWords: 1000, readChars: 655, handChars: 250, grammar: 210,
      exam: 'Nghe 30 · Đọc 30 · Viết 10 — 70 câu, khoảng 83 phút + Nói riêng 15 câu (~15 phút)',
      examParts: ['Nghe 30', 'Đọc 30', 'Viết 10', 'Nói 15'],
      skills: 'Nghe · Đọc · Viết · Nói',
      writeNote: 'Đặt câu theo tranh với từ cho sẵn, viết chữ còn thiếu',
      speakNote: 'Bài Nói riêng: nghe nhắc lại, nói theo tranh, trả lời câu hỏi'
    },
    '4': {
      id: '4', num: 4, name: 'HSK 4', zh: '四级', stage: 'Trung cấp', band: 'Trung cấp 1', color: '#1f7a4d',
      tagline: 'Bày tỏ quan điểm mạch lạc',
      desc: 'Thảo luận các chủ đề xã hội, học tập, công việc; lập luận có kết nối; viết đoạn văn hoàn chỉnh.',
      outcome: 'Trình bày quan điểm có lý lẽ, đọc hiểu văn bản dài hơn và viết đoạn văn từ 80 chữ.',
      hours: '120–180 giờ',
      newWords: 1000, cumWords: 2000, readChars: 1096, handChars: 400, grammar: 286,
      exam: 'Nghe 32 · Đọc 32 · Viết 6 — 70 câu, khoảng 85 phút + Nói riêng 5 câu (~20 phút)',
      examParts: ['Nghe 32', 'Đọc 32', 'Viết 6', 'Nói 5'],
      skills: 'Nghe · Đọc · Viết · Nói',
      writeNote: '5 câu đặt câu theo tranh + 1 đoạn văn ít nhất 80 chữ',
      speakNote: 'Nghe kể lại, nói theo tranh, trả lời câu hỏi'
    },
    '5': {
      id: '5', num: 5, name: 'HSK 5', zh: '五级', stage: 'Trung cấp', band: 'Trung cấp 2', color: '#16697a',
      tagline: 'Đọc tin tức, viết có chiều sâu',
      desc: 'Đọc tin tức và văn bản dài; viết kể chuyện và nghị luận ngắn; dùng thành ngữ, phân biệt sắc thái từ gần nghĩa.',
      outcome: 'Hiểu quan điểm, lập trường trong văn bản; viết đoạn 100–200 chữ mạch lạc.',
      hours: '180–250 giờ',
      newWords: 1600, cumWords: 3600, readChars: 1527, handChars: 550, grammar: 357,
      exam: 'Nghe 35 · Đọc 35 · Viết 2 — 72 câu, khoảng 110 phút + Nói riêng 5 câu (~23 phút)',
      examParts: ['Nghe 35', 'Đọc 35', 'Viết 2', 'Nói 5'],
      skills: 'Nghe · Đọc · Viết · Nói',
      writeNote: 'Kể chuyện theo 4 tranh (≥100 chữ) + bài nghị luận (≥200 chữ)',
      speakNote: 'Nghe kể lại, nói theo tranh, trả lời câu hỏi'
    },
    '6': {
      id: '6', num: 6, name: 'HSK 6', zh: '六级', stage: 'Trung cấp', band: 'Trung cấp 3', color: '#3b4d8f',
      tagline: 'Diễn đạt trang trọng, lập luận chặt chẽ',
      desc: 'Hiểu văn bản học thuật phổ thông, văn viết trang trọng; viết ứng dụng và nghị luận dài; diễn đạt trôi chảy.',
      outcome: 'Tóm tắt văn bản dài, viết ứng dụng và bài nghị luận 300 chữ có cấu trúc rõ ràng.',
      hours: '250–350 giờ',
      newWords: 1800, cumWords: 5400, readChars: 1940, handChars: 700, grammar: 424,
      exam: 'Nghe 40 · Đọc 40 · Viết 2 — 82 câu, khoảng 125 phút + Nói riêng 5 câu (~23 phút)',
      examParts: ['Nghe 40', 'Đọc 40', 'Viết 2', 'Nói 5'],
      skills: 'Nghe · Đọc · Viết · Nói',
      writeNote: 'Viết ứng dụng (≥150 chữ) + nghị luận (≥300 chữ)',
      speakNote: 'Nghe kể lại, nói theo tranh, trả lời câu hỏi'
    },
    '79': {
      id: '79', num: 7, name: 'HSK 7–9', zh: '七至九级', stage: 'Cao cấp', band: 'Cao cấp 1–3', color: '#6b3fa0',
      tagline: 'Chuyên môn · Học thuật · Dịch thuật',
      desc: 'Một bài thi chung, xếp cấp 7 / 8 / 9 theo điểm. Đánh giá đủ 5 kỹ năng nghe – nói – đọc – viết – dịch cho công việc chuyên môn và nghiên cứu.',
      outcome: 'Đọc tài liệu học thuật, dịch Việt ↔ Trung, thuyết trình và thảo luận chuyên sâu.',
      hours: '600–900 giờ',
      newWords: 5600, cumWords: 11000, readChars: 3088, handChars: 1200, grammar: 572,
      exam: 'Nghe 40 · Đọc 40 · Viết 2 · Dịch 4 · Nói 5 — 91 câu, khoảng 200 phút (thi máy)',
      examParts: ['Nghe 40', 'Đọc 40', 'Viết 2', 'Dịch 4', 'Nói 5'],
      skills: 'Nghe · Đọc · Viết · Dịch · Nói',
      writeNote: 'Mô tả biểu đồ (≥200 chữ, 15 phút) + nghị luận (≥600 chữ, 40 phút)',
      speakNote: '5 câu: nghe nói lại, thuyết trình quan điểm',
      sub: [
        { name: 'HSK 7', zh: '七级', desc: 'Giao tiếp chuẩn mực, lưu loát trong công việc và học thuật.' },
        { name: 'HSK 8', zh: '八级', desc: 'Giao tiếp sâu sắc, uyển chuyển với chủ đề phức tạp.' },
        { name: 'HSK 9', zh: '九级', desc: 'Giao tiếp chính xác, tinh tế như người bản ngữ có học vấn.' }
      ]
    }
  };
  var GROUP_ORDER = ['1', '2', '3', '4', '5', '6', '79'];

  /* ---------------- Text helpers ---------------- */
  function groupOf(lessonOrLevel) {
    var lv = typeof lessonOrLevel === 'number' ? lessonOrLevel : (typeof lessonOrLevel === 'string' ? parseFloat(lessonOrLevel) : (lessonOrLevel && lessonOrLevel.level));
    if (lv == null || isNaN(lv)) return '1';
    return lv >= 7 ? '79' : String(lv);
  }
  function levelOfGroup(group) { return group === '79' ? 7 : parseInt(group, 10); }

  /* ---------------- Storage ---------------- */
  var KEY = 'hsk.learn.v1';
  var _cache = null;
  function blank() {
    return {
      lessons: {},      // id -> { done, score, total, ts }
      srs: {},          // word -> { box, due, reps, lapses, last }
      stats: { reviews: 0, correct: 0 },
      days: {},         // 'YYYY-MM-DD' -> { reviews, lessons }
      streak: { last: '', count: 0 },
      placement: null,  // { score, total, level, ts }
      method: {}        // checklist id -> true
    };
  }
  function normalizeState(s) {
    var b = blank();
    s = s && typeof s === 'object' ? s : {};
    return {
      lessons: s.lessons && typeof s.lessons === 'object' ? s.lessons : b.lessons,
      srs: s.srs && typeof s.srs === 'object' ? s.srs : b.srs,
      stats: Object.assign(b.stats, s.stats || {}),
      days: s.days && typeof s.days === 'object' ? s.days : b.days,
      streak: Object.assign(b.streak, s.streak || {}),
      placement: s.placement || null,
      method: s.method && typeof s.method === 'object' ? s.method : b.method
    };
  }
  function state() {
    if (_cache) return _cache;
    try {
      var raw = localStorage.getItem(KEY);
      _cache = normalizeState(raw ? JSON.parse(raw) : null);
    } catch (e) { _cache = blank(); }
    return _cache;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state())); } catch (e) { /* quota / private mode */ }
  }
  function reload() { _cache = null; return state(); }
  function reset() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    _cache = blank();
    return _cache;
  }

  /* ---------------- Dates ---------------- */
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function dayDiff(aKey, bKey) {
    var a = new Date(aKey + 'T00:00:00'), b = new Date(bKey + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  }
  function touchDay(field) {
    var st = state(), today = dayKey();
    if (st.streak.last !== today) {
      if (st.streak.last && dayDiff(st.streak.last, today) === 1) st.streak.count += 1;
      else st.streak.count = 1;
      st.streak.last = today;
    }
    if (!st.days[today]) st.days[today] = { reviews: 0, lessons: 0 };
    if (field) st.days[today][field] = (st.days[today][field] || 0) + 1;
    // Keep only last 120 days of history
    var keys = Object.keys(st.days).sort();
    while (keys.length > 120) { delete st.days[keys.shift()]; }
  }

  /* ---------------- Lessons & vocabulary ---------------- */
  function lessonsMap() { return window.HSK_LESSONS || {}; }
  function lessonList() {
    var map = lessonsMap();
    return Object.keys(map).map(function (k) { return map[k]; })
      .filter(function (l) { return l && l.id; })
      .sort(function (a, b) { return (a.level - b.level) || ((a.order || 0) - (b.order || 0)); });
  }
  function getLesson(id) { return lessonsMap()[id] || null; }
  function lessonsOfGroup(group) {
    return lessonList().filter(function (l) { return groupOf(l) === group; });
  }
  function allVocab(group) {
    var seen = {}, out = [];
    lessonList().forEach(function (l) {
      if (group && group !== 'all' && groupOf(l) !== group) return;
      (l.vocab || []).forEach(function (v) {
        if (!v || !v.w) return;
        var key = v.w;
        if (seen[key]) return;
        seen[key] = true;
        out.push({
          key: key, w: v.w, py: v.py, vi: v.vi, pos: v.pos || '', tip: v.tip || '', ex: v.ex || null,
          lessonId: l.id, lessonTitle: l.title, level: l.level, group: groupOf(l)
        });
      });
    });
    return out;
  }
  function lessonStats() {
    var list = lessonList(), v = allVocab('all'), ex = 0;
    list.forEach(function (l) { ex += (l.exercises || []).length; });
    return { lessons: list.length, words: v.length, exercises: ex };
  }
  function groupStats(group) {
    var ls = lessonsOfGroup(group), st = state();
    var done = ls.filter(function (l) { return st.lessons[l.id] && st.lessons[l.id].done; }).length;
    return { total: ls.length, done: done };
  }

  /* ---------------- Tone colouring ---------------- */
  var TONE_CHARS = {
    1: 'āēīōūǖĀĒĪŌŪǕ',
    2: 'áéíóúǘÁÉÍÓÚǗ',
    3: 'ǎěǐǒǔǚǍĚǏǑǓǙ',
    4: 'àèìòùǜÀÈÌÒÙǛ'
  };
  var TONE_LABELS = {
    0: 'Thanh nhẹ (neutral tone)',
    1: 'Thanh 1 · cao, ngang',
    2: 'Thanh 2 · đi lên',
    3: 'Thanh 3 · xuống rồi lên',
    4: 'Thanh 4 · rơi mạnh xuống'
  };
  function toneOfToken(tok) {
    for (var t = 1; t <= 4; t++) {
      for (var i = 0; i < tok.length; i++) if (TONE_CHARS[t].indexOf(tok.charAt(i)) !== -1) return t;
    }
    return 0;
  }
  /* Wrap each pinyin syllable in a tone-coloured span: <span class="py-s t2">hǎo</span>
     The whole output is also wrapped in .py so the global "ẩn pinyin" toggle hides it. */
  function tonePinyin(py, tag) {
    if (!py) return '';
    var tagName = tag || 'span';
    var parts = String(py).split(/(\s+)/);
    var inner = parts.map(function (part) {
      if (!part || /^\s+$/.test(part)) return part;
      var t = toneOfToken(part);
      return '<span class="py-s t' + t + '" title="' + esc(TONE_LABELS[t]) + '">' + esc(part) + '</span>';
    }).join('');
    return '<' + tagName + ' class="py">' + inner + '</' + tagName + '>';
  }
  /* Same colouring without the .py wrapper (for places where a separate .py wrapper already exists) */
  function toneInline(py) {
    if (!py) return '';
    return String(py).split(/(\s+)/).map(function (part) {
      if (!part || /^\s+$/.test(part)) return part;
      var t = toneOfToken(part);
      return '<span class="py-s t' + t + '" title="' + esc(TONE_LABELS[t]) + '">' + esc(part) + '</span>';
    }).join('');
  }

  /* ---------------- Answer normalisation ---------------- */
  function normPinyin(s) {
    // Lowercase, convert ü -> v, remove tone marks, spaces, punctuation & apostrophes.
    return String(s || '').toLowerCase().trim()
      .replace(/[ǖǘǚǜü]/g, 'v')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '');
  }
  function checkPinyin(input, expected) {
    var a = normPinyin(input), b = normPinyin(expected);
    if (a === b) return true;
    // Accept typing u for ü when the keyboard has no ü (e.g. "lu" for "lǜ", "nu" for "nǚ").
    return a === b.replace(/v/g, 'u');
  }
  function normZh(s) {
    return String(s || '').trim()
      .replace(/[\s\u3000]/g, '')
      .replace(/[，。！？、；：,.!?;:"'“”‘’（）()《》〈〉…—\-]/g, '');
  }
  /* Generic answer check for lesson exercises. */
  function checkAnswer(input, ex) {
    var type = ex.type;
    if (type === 'order') {
      var built = Array.isArray(input) ? input.join('') : String(input || '');
      return normZh(built) === normZh((ex.accept && ex.accept[0]) || ex.answer || (ex.tokens || []).join(''));
    }
    if (type === 'pinyin') return checkPinyin(input, ex.answer || (ex.accept && ex.accept[0]) || '');
    var accepts = ex.accept && ex.accept.length ? ex.accept : [ex.answer];
    var normFn = ex.zh ? normZh : function (s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); };
    var val = normFn(input);
    if (!val) return false;
    return accepts.some(function (a) { return normFn(a) === val; });
  }
  /* For translating a full sentence in the practice page: compare after stripping punctuation/spaces/case. */
  function looseCompare(input, expected) {
    function n(s) { return String(s || '').toLowerCase().replace(/[\s\u3000]/g, '').replace(/[，。！？、；：,.!?;:"'“”‘’（）()]/g, ''); }
    return n(input) === n(expected);
  }

  /* ---------------- SRS (spaced repetition, box 0–6) ---------------- */
  var MIN = 60000, DAY = 86400000;
  var BOX_DELAY = [10 * MIN, 1 * DAY, 3 * DAY, 7 * DAY, 15 * DAY, 30 * DAY, 60 * DAY];
  var BOX_LABEL = ['10 phút', '1 ngày', '3 ngày', '7 ngày', '15 ngày', '30 ngày', '60 ngày'];

  function srsRecord(word) { return state().srs[word] || null; }
  function isUnseen(word) { return !state().srs[word]; }
  function isDue(word, now) {
    var r = state().srs[word];
    return !!(r && r.due <= (now || Date.now()));
  }
  function deckStats(group) {
    var now = Date.now(), st = state();
    var vocab = allVocab(group || 'all');
    var seen = 0, due = 0, fresh = 0, mastered = 0, learning = 0;
    vocab.forEach(function (v) {
      var r = st.srs[v.key];
      if (!r) { fresh++; return; }
      seen++;
      if (r.box >= 4) mastered++;
      if (r.due <= now) due++; else learning++;
    });
    var totalSeen = Object.keys(st.srs).length;
    var acc = st.stats.reviews ? Math.round(st.stats.correct / st.stats.reviews * 100) : 0;
    return {
      total: vocab.length, seen: seen, due: due, fresh: fresh, mastered: mastered, learning: learning,
      totalSeen: totalSeen, accuracy: acc, reviews: st.stats.reviews, correct: st.stats.correct
    };
  }
  /* Update a word after a flashcard rating ('again' | 'good' | 'easy') or a quiz answer (correct boolean). */
  function updateSrs(word, rating, isCorrect) {
    var st = state(), now = Date.now();
    var r = st.srs[word] || { box: 0, due: now, reps: 0, lapses: 0, last: 0 };
    if (rating === 'again' || isCorrect === false) {
      r.box = 0; r.lapses = (r.lapses || 0) + 1; r.due = now + BOX_DELAY[0];
    } else if (rating === 'easy') {
      r.box = Math.min((r.reps ? r.box : 0) + 2, 6); r.due = now + BOX_DELAY[r.box];
    } else {
      // 'good' or correct quiz answer
      r.box = Math.min((r.reps ? r.box : 0) + 1, 6); r.due = now + BOX_DELAY[r.box];
    }
    r.reps = (r.reps || 0) + 1;
    r.last = now;
    st.srs[word] = r;
    st.stats.reviews += 1;
    if (!(rating === 'again' || isCorrect === false)) st.stats.correct += 1;
    touchDay('reviews');
    save();
    return r;
  }
  function previewDelay(rating, hadReps) {
    if (rating === 'again') return BOX_LABEL[0];
    if (rating === 'easy') return BOX_LABEL[Math.min(hadReps ? 2 : 2, 6)];
    return BOX_LABEL[1];
  }

  /* Pick a study queue: due cards first (oldest due first), then new cards, capped. */
  function buildQueue(group, limit) {
    var now = Date.now(), st = state(), vocab = allVocab(group || 'all');
    var due = [], fresh = [], rest = [];
    vocab.forEach(function (v) {
      var r = st.srs[v.key];
      if (!r) fresh.push(v);
      else if (r.due <= now) due.push({ v: v, due: r.due });
      else rest.push(v);
    });
    due.sort(function (a, b) { return a.due - b.due; });
    var q = due.map(function (x) { return x.v; }).concat(fresh);
    return q.slice(0, limit || 20);
  }

  /* ---------------- Progress ---------------- */
  function markDone(id, score, total) {
    var st = state(), prev = st.lessons[id];
    var pct = total ? Math.round(score / total * 100) : 0;
    if (!prev || !prev.done || pct >= (prev.total ? Math.round(prev.score / prev.total * 100) : 0)) {
      st.lessons[id] = { done: true, score: score, total: total, ts: Date.now() };
      touchDay('lessons');
      save();
    }
    return st.lessons[id];
  }
  function lessonResult(id) { return state().lessons[id] || null; }
  function overallProgress() {
    var list = lessonList(), st = state(), done = 0, wordsSeen = 0;
    list.forEach(function (l) { if (st.lessons[l.id] && st.lessons[l.id].done) done++; });
    wordsSeen = Object.keys(st.srs).length;
    return { done: done, total: list.length, wordsSeen: wordsSeen, wordsTotal: allVocab('all').length };
  }
  function recentActivity(days) {
    var st = state(), out = [], today = new Date();
    for (var i = (days || 7) - 1; i >= 0; i--) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      var k = dayKey(d);
      out.push({ key: k, label: d.getDate() + '/' + (d.getMonth() + 1), data: st.days[k] || { reviews: 0, lessons: 0 } });
    }
    return out;
  }
  function savePlacement(result) { state().placement = Object.assign({ ts: Date.now() }, result); save(); }

  /* ---------------- TTS + audio buttons ---------------- */
  var speakTimer = null;
  function speak(text, btn) {
    if (!text) return;
    var T = H.TTS;
    if (!T || !T.supported) {
      if (H.toast) H.toast('Trình duyệt này không hỗ trợ đọc tiếng Trung.');
      return;
    }
    document.querySelectorAll('.is-speaking').forEach(function (el) { el.classList.remove('is-speaking'); });
    if (btn) btn.classList.add('is-speaking');
    T.speak(text, 0.85, function (playing) {
      if (!playing) { if (btn) btn.classList.remove('is-speaking'); }
    });
    clearTimeout(speakTimer);
    speakTimer = setTimeout(function () { if (btn) btn.classList.remove('is-speaking'); }, 9000);
  }
  function sayBtn(text, label) {
    return '<button type="button" class="say-btn" data-say="' + esc(text) + '" aria-label="' + esc(label || ('Nghe phát âm: ' + text)) + '" title="Nghe phát âm">' +
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.5-4.03v8.06A4.5 4.5 0 0 0 16.5 12zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z"/></svg>' +
    '</button>';
  }
  function bindAudio() {
    if (window.__learnAudioBound) return;
    window.__learnAudioBound = true;
    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('[data-say]') : null;
      if (!btn) return;
      e.preventDefault();
      speak(btn.getAttribute('data-say'), btn);
    });
  }

  /* ---------------- Reading font size ---------------- */
  var FS_KEY = 'hsk.learn.readfs.v1';
  function getReadFs() { var v = parseFloat(localStorage.getItem(FS_KEY)); return (v >= 14 && v <= 24) ? v : 17; }
  function setReadFs(px) {
    px = Math.max(15, Math.min(22, px));
    try { localStorage.setItem(FS_KEY, String(px)); } catch (e) {}
    document.documentElement.style.setProperty('--read-fs', px + 'px');
    var lbl = document.getElementById('read-fs-label');
    if (lbl) lbl.textContent = px + 'px';
  }
  function applyReadFs() { document.documentElement.style.setProperty('--read-fs', getReadFs() + 'px'); }

  /* ---------------- Mobile bottom nav ---------------- */
  function initMobileNav(active) {
    if (document.querySelector('.learn-mobile-nav')) return;
    var items = [
      { key: 'learn', href: 'hoc.html', zh: '学', label: 'Học' },
      { key: 'practice', href: 'luyen-tap.html', zh: '练', label: 'Ôn tập' },
      { key: 'method', href: 'phuong-phap.html', zh: '法', label: 'Phương pháp' },
      { key: 'levels', href: 'index.html#levels', zh: '考', label: 'Thi thử' }
    ];
    var nav = document.createElement('nav');
    nav.className = 'learn-mobile-nav';
    nav.setAttribute('aria-label', 'Điều hướng học tập');
    nav.innerHTML = items.map(function (it) {
      return '<a href="' + it.href + '"' + (active === it.key ? ' class="active" aria-current="page"' : '') + '>' +
        '<span class="lmn-zh zh" aria-hidden="true">' + it.zh + '</span><span>' + it.label + '</span></a>';
    }).join('');
    document.body.appendChild(nav);
  }
  function initChrome(active) {
    if (H.renderHeader) H.renderHeader(active);
    if (H.renderFooter) H.renderFooter();
    bindAudio();
    initMobileNav(active);
    applyReadFs();
    document.body.classList.add('learn-body');
  }

  /* ---------------- Export ---------------- */
  window.Learn = {
    LEVELS: LEVELS, GROUP_ORDER: GROUP_ORDER,
    groupOf: groupOf, levelOfGroup: levelOfGroup,
    state: state, save: save, reload: reload, reset: reset,
    dayKey: dayKey, dayDiff: dayDiff, recentActivity: recentActivity,
    lessonList: lessonList, getLesson: getLesson, lessonsOfGroup: lessonsOfGroup,
    allVocab: allVocab, lessonStats: lessonStats, groupStats: groupStats,
    toneOfToken: toneOfToken, tonePinyin: tonePinyin, toneInline: toneInline, TONE_LABELS: TONE_LABELS,
    normPinyin: normPinyin, checkPinyin: checkPinyin, normZh: normZh, checkAnswer: checkAnswer, looseCompare: looseCompare,
    srsRecord: srsRecord, isUnseen: isUnseen, isDue: isDue, deckStats: deckStats, updateSrs: updateSrs,
    previewDelay: previewDelay, buildQueue: buildQueue, BOX_LABEL: BOX_LABEL, BOX_DELAY: BOX_DELAY,
    markDone: markDone, lessonResult: lessonResult, overallProgress: overallProgress, savePlacement: savePlacement,
    speak: speak, sayBtn: sayBtn, bindAudio: bindAudio,
    getReadFs: getReadFs, setReadFs: setReadFs, applyReadFs: applyReadFs,
    initChrome: initChrome, initMobileNav: initMobileNav,
    esc: esc
  };
})();
