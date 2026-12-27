/* =========================================================
   bai-hoc.html — Trình học một bài (HSK+ / HSK 3.0)
   Đọc ?bai=<id>. Nạp dữ liệu từ window.HSK_LESSONS (các file
   assets/data/lessons/*.js được nhúng bằng thẻ <script>).
   ========================================================= */
(function () {
  'use strict';
  var H = window.HSK, Learn = window.Learn;
  if (!H || !Learn) return;
  var esc = H.esc;

  Learn.initChrome('learn');

  var root = document.getElementById('lesson-root');
  if (!root) return;

  var KIND_LABEL = { pronunciation: 'Nhập môn', lesson: 'Bài học', review: 'Ôn tập', skill: 'Kỹ năng' };
  var EX_TYPE = {
    choice: { label: 'Trắc nghiệm', tip: 'Chọn 1 đáp án đúng' },
    listen: { label: 'Nghe chọn đáp án', tip: 'Bấm loa để nghe, rồi chọn đáp án' },
    fill: { label: 'Điền từ', tip: 'Gõ từ còn thiếu vào chỗ trống' },
    pinyin: { label: 'Gõ pinyin', tip: 'Gõ phiên âm, có dấu hoặc không dấu' },
    order: { label: 'Sắp xếp câu', tip: 'Bấm các từ theo đúng thứ tự' }
  };

  var lessonId = H.qs('bai') || '1-0';
  var lesson = Learn.getLesson(lessonId);
  if (!lesson) { renderNotFound(lessonId); return; }

  var allList = Learn.lessonList();
  var listIdx = -1;
  for (var k = 0; k < allList.length; k++) { if (allList[k].id === lesson.id) { listIdx = k; break; } }
  var listPrev = listIdx > 0 ? allList[listIdx - 1] : null;
  var listNext = listIdx >= 0 && listIdx < allList.length - 1 ? allList[listIdx + 1] : null;
  var group = Learn.groupOf(lesson);
  var level = Learn.LEVELS[group] || Learn.LEVELS['1'];

  document.title = 'Bài ' + lesson.id + ': ' + lesson.title + ' — Học HSK+ | Tiếng Trung AnnaNguyen';

  /* ---------------- Small builders ---------------- */
  function block(id, no, title, sub, inner) {
    return '<section class="lesson-block" id="' + id + '">' +
      '<h2><span class="blk-no zh" aria-hidden="true">' + no + '</span>' + esc(title) + '</h2>' +
      (sub ? '<div class="blk-sub">' + esc(sub) + '</div>' : '') +
      inner +
    '</section>';
  }
  function navHref(id) { return 'bai-hoc.html?bai=' + encodeURIComponent(id); }

  function headHtml() {
    var nV = (lesson.vocab || []).length, nG = (lesson.grammar || []).length, nE = (lesson.exercises || []).length;
    return '<nav class="lesson-crumb" aria-label="Đường dẫn">' +
        '<a href="index.html">Trang chủ</a><span aria-hidden="true">/</span>' +
        '<a href="hoc.html">Học HSK+</a><span aria-hidden="true">/</span>' +
        '<a href="hoc.html#library">' + esc(level.name) + '</a><span aria-hidden="true">/</span>' +
        '<span aria-current="page">Bài ' + esc(lesson.id) + '</span>' +
      '</nav>' +
      '<div class="lesson-head">' +
        '<div class="lh-meta">' +
          '<span class="learn-chip brand"><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:' + level.color + '"></span>' + esc(level.name) + ' · ' + esc(level.band) + '</span>' +
          '<span class="learn-chip gold">' + esc(KIND_LABEL[lesson.kind] || lesson.kind) + '</span>' +
          '<span class="learn-chip">⏱ ' + (lesson.minutes || 45) + ' phút</span>' +
          '<span class="learn-chip">' + nV + ' từ · ' + nG + ' ngữ pháp · ' + nE + ' bài tập</span>' +
        '</div>' +
        '<h1>' + esc(lesson.title) + '</h1>' +
        '<div class="lh-zh zh" lang="zh">' + esc(lesson.zh) + '</div>' +
        '<p class="lh-goal">' + esc(lesson.goal) + '</p>' +
        ((lesson.objectives && lesson.objectives.length)
          ? '<div class="lesson-objectives"><h3>Sau bài này bạn sẽ</h3><ul>' +
              lesson.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
            '</ul></div>'
          : '') +
      '</div>';
  }

  function toolsHtml() {
    return '<div class="lesson-tools">' +
        '<div class="fs-controls" role="group" aria-label="Cỡ chữ phần đọc">' +
          '<button type="button" data-fs="-1" aria-label="Giảm cỡ chữ">A−</button>' +
          '<span id="read-fs-label" aria-live="polite">17px</span>' +
          '<button type="button" data-fs="1" aria-label="Tăng cỡ chữ">A+</button>' +
        '</div>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="btn-print">In bài</button>' +
        '<span class="spacer"></span>' +
        '<span class="learn-note">Bấm loa để nghe phát âm · nút <strong>拼音</strong> trên đầu trang để ẩn/hiện pinyin</span>' +
      '</div>';
  }

  /* ---------------- Content blocks ---------------- */
  function guideBlock() {
    if (!lesson.guide || !lesson.guide.length) return '';
    var inner = lesson.guide.map(function (g) {
      return '<h3>' + esc(g.h) + '</h3>' + g.p;
    }).join('');
    return block('guide', '解', 'Hướng dẫn & lý thuyết', 'Đọc kỹ phần này trước khi học từ vựng và làm bài tập.', '<div class="learn-prose">' + inner + '</div>');
  }

  function memoryBlock() {
    if (!lesson.memory || !lesson.memory.length) return '';
    return block('memory', '记', 'Mẹo nhớ nhanh', 'Hình ảnh, câu chuyện và chiết tự giúp nhớ lâu hơn định nghĩa khô khan.', '<div class="memory-box"><ul class="memory-list">' +
      lesson.memory.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>');
  }

  function vocabCard(v) {
    var ex = v.ex || {};
    return '<div class="vocab-card">' +
      '<div class="vc-head">' +
        '<div class="vc-word">' +
          '<div class="vc-w zh" lang="zh">' + esc(v.w) + '</div>' +
          '<div class="vc-py">' + Learn.tonePinyin(v.py) + '</div>' +
        '</div>' +
        Learn.sayBtn(v.w, 'Nghe từ ' + v.w) +
      '</div>' +
      '<div class="vc-vi">' + esc(v.vi) + (v.pos ? ' <span class="vc-pos">' + esc(v.pos) + '</span>' : '') + '</div>' +
      (v.tip ? '<div class="vc-tip"><b>Mẹo:</b> ' + esc(v.tip) + '</div>' : '') +
      (ex.zh ? '<div class="vc-ex">' +
          '<div class="vc-ex-row"><span class="ex-zh zh" lang="zh">' + esc(ex.zh) + '</span>' + Learn.sayBtn(ex.zh, 'Nghe ví dụ') + '</div>' +
          (ex.py ? '<div class="ex-py">' + Learn.tonePinyin(ex.py) + '</div>' : '') +
          (ex.vi ? '<div class="ex-vi">' + esc(ex.vi) + '</div>' : '') +
        '</div>' : '') +
    '</div>';
  }

  function vocabBlock() {
    if (!lesson.vocab || !lesson.vocab.length) return '';
    return block('vocab', '词', 'Từ vựng trọng tâm', 'Bấm loa để nghe từng từ và câu ví dụ. Pinyin tô màu theo thanh điệu; gạt nút 拼音 để tự kiểm tra.',
      '<div class="vocab-grid">' + lesson.vocab.map(vocabCard).join('') + '</div>');
  }

  function grammarBlock() {
    if (!lesson.grammar || !lesson.grammar.length) return '';
    var inner = lesson.grammar.map(function (g, i) {
      var exs = (g.examples || []).map(function (ex) {
        return '<div class="g-ex">' +
          '<div class="g-ex-body">' +
            '<div class="g-zh zh" lang="zh">' + esc(ex.zh) + '</div>' +
            (ex.py ? '<div class="g-py">' + Learn.tonePinyin(ex.py) + '</div>' : '') +
            (ex.vi ? '<div class="g-vi">' + esc(ex.vi) + '</div>' : '') +
          '</div>' + Learn.sayBtn(ex.zh, 'Nghe ví dụ') + '</div>';
      }).join('');
      return '<div class="grammar-card">' +
        '<h3><span class="g-no">Mẫu ' + (i + 1) + '</span>' + esc(g.title) + '</h3>' +
        '<div class="grammar-pattern">' + esc(g.pattern) + '</div>' +
        '<div class="grammar-explain">' + g.explain + '</div>' +
        (exs ? '<div class="g-examples">' + exs + '</div>' : '') +
        (g.mistake ? '<div class="g-mistake"><b>Lỗi hay gặp:</b> ' + esc(g.mistake) + '</div>' : '') +
      '</div>';
    }).join('');
    return block('grammar', '法', 'Ngữ pháp trọng tâm', 'Mỗi mẫu gồm công thức, cách dùng, ví dụ có phát âm và lỗi người Việt hay gặp.', inner);
  }

  function dialogueBlock() {
    var d = lesson.dialogue;
    if (!d || !d.lines || !d.lines.length) return '';
    var speakers = [];
    d.lines.forEach(function (ln) { if (speakers.indexOf(ln.who) === -1) speakers.push(ln.who); });
    var lines = d.lines.map(function (ln) {
      var si = speakers.indexOf(ln.who);
      var mark = si === 0 ? 'A' : (si === 1 ? 'B' : String(si + 1));
      return '<div class="dlg-line' + (si === 1 ? ' b' : '') + '">' +
        '<div class="dlg-who zh" aria-hidden="true">' + mark + '</div>' +
        '<div class="dlg-bubble">' +
          '<div class="dlg-top">' +
            '<span class="dlg-who-name">' + esc(ln.who) + '</span>' +
            '<span class="dlg-zh zh" lang="zh">' + esc(ln.zh) + '</span>' +
            Learn.sayBtn(ln.zh, 'Nghe câu hội thoại') +
          '</div>' +
          (ln.py ? '<div class="dlg-py">' + Learn.tonePinyin(ln.py) + '</div>' : '') +
          (ln.vi ? '<div class="dlg-vi">' + esc(ln.vi) + '</div>' : '') +
        '</div>' +
      '</div>';
    }).join('');
    return block('dialogue', '话', 'Hội thoại mẫu', d.title || 'Đọc to theo vai để quen ngữ cảnh.',
      (d.context ? '<div class="dialogue-context">' + esc(d.context) + '</div>' : '') +
      '<div class="dialogue">' + lines + '</div>');
  }

  function exercisesBlock() {
    var exs = lesson.exercises || [];
    return block('exercises', '练', 'Luyện tập', exs.length
      ? exs.length + ' câu · chấm điểm ngay sau mỗi câu · đạt từ 70% để đánh dấu hoàn thành bài.'
      : 'Bài này chưa có bài tập.', '<div id="ex-area"></div>');
  }

  function tocHtml() {
    var items = [
      { id: 'guide', label: 'Hướng dẫn', on: lesson.guide && lesson.guide.length },
      { id: 'memory', label: 'Mẹo nhớ', on: lesson.memory && lesson.memory.length },
      { id: 'vocab', label: 'Từ vựng', on: lesson.vocab && lesson.vocab.length },
      { id: 'grammar', label: 'Ngữ pháp', on: lesson.grammar && lesson.grammar.length },
      { id: 'dialogue', label: 'Hội thoại', on: lesson.dialogue && lesson.dialogue.lines && lesson.dialogue.lines.length },
      { id: 'exercises', label: 'Luyện tập', on: true }
    ].filter(function (x) { return x.on; });
    return '<nav class="lesson-toc" aria-label="Mục lục bài học">' + items.map(function (x) {
      return '<a href="#' + x.id + '">' + esc(x.label) + '</a>';
    }).join('') + '</nav>';
  }

  function navHtml() {
    var out = '<nav class="lesson-nav" aria-label="Bài trước và bài tiếp">';
    out += listPrev
      ? '<a class="prev" href="' + navHref(listPrev.id) + '"><small>← Bài trước · ' + esc(listPrev.id) + '</small>' + esc(listPrev.title) + '</a>'
      : '<a class="prev" href="hoc.html#roadmap"><small>Bắt đầu lộ trình</small>Xem lộ trình HSK 3.0</a>';
    out += listNext
      ? '<a class="next" href="' + navHref(listNext.id) + '"><small>Bài tiếp · ' + esc(listNext.id) + ' →</small>' + esc(listNext.title) + '</a>'
      : '<a class="next" href="hoc.html#library"><small>Hoàn tất lộ trình rút gọn</small>Về thư viện bài học →</a>';
    out += '</nav>';
    return out;
  }

  function bannerHtml() {
    var res = Learn.lessonResult(lesson.id);
    if (res && res.done) {
      var pct = res.total ? Math.round(res.score / res.total * 100) : 0;
      return '<div class="lesson-done-banner">' +
        '<span>✓ Bạn đã hoàn thành bài này — điểm cao nhất ' + res.score + '/' + res.total + ' (' + pct + '%)</span>' +
        '<a class="btn btn-ghost btn-sm" href="#exercises">Làm lại để nâng điểm</a></div>';
    }
    return '<div class="lesson-done-banner" style="background:var(--surface-2);border-color:var(--line);color:var(--ink-soft);font-weight:600">' +
      '<span>Chưa hoàn thành · Làm hết bài tập và đạt từ 70% để đánh dấu hoàn thành.</span>' +
      '<a class="btn btn-primary btn-sm" href="#exercises">Làm bài tập</a></div>';
  }
  function updateBanner() {
    var host = document.getElementById('done-banner-host');
    if (host) host.innerHTML = bannerHtml();
  }

  /* ---------------- Render shell ---------------- */
  root.innerHTML =
    '<div class="lesson-top">' +
      headHtml() +
      '<div id="done-banner-host">' + bannerHtml() + '</div>' +
      toolsHtml() +
      tocHtml() +
    '</div>' +
    '<div class="lesson-layout">' +
      guideBlock() + memoryBlock() + vocabBlock() + grammarBlock() + dialogueBlock() + exercisesBlock() +
    '</div>' +
    navHtml();

  Learn.setReadFs(Learn.getReadFs());

  root.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var fs = t.closest('[data-fs]');
    if (fs) {
      Learn.setReadFs(Learn.getReadFs() + parseInt(fs.getAttribute('data-fs'), 10));
      return;
    }
    if (t.closest('#btn-print')) { window.print(); }
  });

  /* =========================================================
     Exercise runner
     ========================================================= */
  var exs = lesson.exercises || [];
  var exArea = document.getElementById('ex-area');
  var runner = {
    first: {},      // idx -> true/false (lượt đầu)
    fixed: {},      // idx -> true (đã sửa được khi làm lại câu sai)
    marked: false,
    sess: null
  };

  function pctOf(n, total) { return total ? Math.round(n / total * 100) : 0; }

  function answerText(ex) {
    if (ex.type === 'choice' || ex.type === 'listen') {
      return (ex.options && ex.options[ex.answer] != null) ? ex.options[ex.answer] : '';
    }
    if (ex.type === 'order') return (ex.accept && ex.accept[0]) || ex.tokens.join('');
    return ex.answer || (ex.accept && ex.accept[0]) || '';
  }

  function renderIntro() {
    if (!exArea) return;
    if (!exs.length) { exArea.innerHTML = '<div class="learn-empty">Bài này chưa có bài tập.</div>'; return; }
    var types = [];
    exs.forEach(function (ex) { if (types.indexOf(ex.type) === -1) types.push(ex.type); });
    exArea.innerHTML = '<div class="practice-setup">' +
      '<div><h3>' + exs.length + ' câu luyện tập</h3>' +
      '<p>Gồm các dạng: ' + types.map(function (t) { return (EX_TYPE[t] || { label: t }).label; }).join(', ') +
      '. Câu sai sẽ được giải thích và có thể làm lại; điểm cao nhất được lưu trên máy bạn.</p></div>' +
      '<div class="ex-actions"><button type="button" class="btn btn-primary" id="ex-start">Bắt đầu làm bài →</button></div>' +
    '</div>';
    var start = document.getElementById('ex-start');
    if (start) start.addEventListener('click', function () {
      runner.first = {}; runner.fixed = {}; runner.marked = false;
      runner.sess = { indices: exs.map(function (_, i) { return i; }), cursor: 0, isRetry: false, results: {}, answered: false, bank: null, built: null };
      renderQuestion();
    });
  }

  function progressHead(sess) {
    var total = sess.indices.length, num = sess.cursor + 1;
    var pct = Math.round(sess.cursor / total * 100);
    return '<div>' +
      '<div class="ex-progress-row"><span>' + (sess.isRetry ? 'Làm lại câu sai · ' : '') + 'Câu ' + num + ' / ' + total + '</span>' +
      '<span id="ex-run-score"></span></div>' +
      '<div class="ex-progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
    '</div>';
  }

  function feedbackHtml(ok, ex) {
    var ans = answerText(ex);
    return '<div class="ex-feedback ' + (ok ? 'ok' : 'bad') + '" role="status">' +
      '<b>' + (ok ? '✓ Chính xác!' : '✗ Chưa đúng.') + '</b>' +
      (!ok ? 'Đáp án đúng: <span class="fb-ans zh" lang="zh">' + esc(ans) + '</span><br>' : '') +
      (ex.type === 'listen' && ex.audio ? '<span>Câu nghe: <strong class="zh" lang="zh">' + esc(ex.audio) + '</strong></span><br>' : '') +
      (ex.explain ? esc(ex.explain) : '') +
    '</div>';
  }

  function showAfter(sess) {
    var after = document.getElementById('ex-after');
    if (!after) return;
    var last = sess.cursor === sess.indices.length - 1;
    after.innerHTML = '<div class="ex-actions"><button type="button" class="btn btn-primary" id="ex-next">' +
      (last ? 'Xem kết quả →' : 'Câu tiếp →') + '</button></div>';
    var btn = document.getElementById('ex-next');
    btn.addEventListener('click', function () {
      sess.cursor += 1;
      sess.answered = false; sess.bank = null; sess.built = null;
      renderQuestion();
    });
    try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); }
  }

  function updateRunScore(sess) {
    var el = document.getElementById('ex-run-score');
    if (!el) return;
    var right = 0, done = 0;
    sess.indices.forEach(function (idx) {
      if (sess.results.hasOwnProperty(idx)) { done++; if (sess.results[idx]) right++; }
    });
    el.textContent = done ? 'Đúng ' + right + '/' + done : '';
  }

  function renderQuestion() {
    var sess = runner.sess;
    if (!sess) return;
    if (sess.cursor >= sess.indices.length) { finishSession(); return; }
    var idx = sess.indices[sess.cursor];
    var ex = exs[idx];
    var T = EX_TYPE[ex.type] || { label: ex.type, tip: '' };
    sess.answered = false;
    // giữ lại kết quả câu hiện tại nếu đã có (chỉ xảy ra khi đi lùi — hiện không dùng) 
    delete sess.results[idx];

    var body = '';
    if (ex.type === 'listen') {
      body += '<div class="ex-audio">' + Learn.sayBtn(ex.audio, 'Nghe audio tiếng Trung') +
        '<span>Bấm loa để nghe (nghe lại tùy ý)</span></div>';
    }
    if (ex.type === 'pinyin' && ex.show) {
      body += '<div class="ex-show zh" lang="zh">' + esc(ex.show) + '</div>';
    }
    body += '<div class="ex-q"' + (ex.type === 'pinyin' && ex.show ? ' style="margin-top:6px"' : '') + '>' + esc(ex.q) + '</div>';

    var kind = 'choice';
    if (ex.type === 'choice' || ex.type === 'listen') {
      kind = 'choice';
      body += '<div class="ex-options" id="ex-options">' + ex.options.map(function (o, i) {
        return '<button type="button" class="ex-opt" data-i="' + i + '"><span class="opt-key">' + 'ABCDEFGH'[i] + '</span><span>' + esc(o) + '</span></button>';
      }).join('') + '</div>';
    } else if (ex.type === 'fill' || ex.type === 'pinyin') {
      kind = 'input';
      var isZh = ex.type === 'fill' && (/[\u4e00-\u9fff]/.test(String(ex.answer || '')) || ex.zh);
      var ph = ex.type === 'pinyin' ? 'Gõ pinyin, ví dụ: ni hao' : (isZh ? 'Nhập chữ Hán…' : 'Nhập từ cần điền…');
      body += '<div class="ex-input-row">' +
          '<input type="text" class="ex-input' + (isZh ? ' zh-input' : '') + '" id="ex-input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + ph + '" aria-label="Câu trả lời của bạn">' +
          '<button type="button" class="btn btn-primary" id="ex-check">Kiểm tra</button>' +
        '</div>' +
        (ex.hint ? '<div class="ex-hint">Gợi ý: ' + esc(ex.hint) + '</div>' : '') +
        (ex.type === 'pinyin' ? '<div class="ex-hint">Chấp nhận có dấu hoặc không dấu (ví dụ: xièxie hoặc xiexie).</div>' : '');
    } else if (ex.type === 'order') {
      kind = 'order';
      if (!sess.bank) {
        sess.bank = H.shuffle(ex.tokens.map(function (t, i) { return { t: t, id: i }; }));
        sess.built = [];
      }
      body += '<div class="ex-built" id="ex-built" aria-live="polite"></div>' +
        '<div class="ex-tokens" id="ex-tokens" role="group" aria-label="Các từ để sắp xếp"></div>' +
        '<div class="ex-actions" style="margin-top:4px">' +
          '<button type="button" class="btn btn-ghost" id="ex-clear">Xóa hết</button>' +
          '<button type="button" class="btn btn-primary" id="ex-check" disabled>Kiểm tra</button>' +
        '</div>';
    }
    body += '<div id="ex-fb"></div><div id="ex-after"></div>';

    exArea.innerHTML = '<div class="ex-wrap">' +
      progressHead(sess) +
      '<div class="ex-card">' +
        '<div class="ex-type"><span class="learn-chip brand">' + esc(T.label) + '</span>' +
          (T.tip ? '<span class="learn-chip">' + esc(T.tip) + '</span>' : '') + '</div>' +
        body +
      '</div>' +
    '</div>';
    updateRunScore(sess);

    function finishQuestion(ok) {
      sess.answered = true;
      sess.results[idx] = ok;
      updateRunScore(sess);
      var fb = document.getElementById('ex-fb');
      if (fb) fb.innerHTML = feedbackHtml(ok, ex);
      showAfter(sess);
    }

    if (kind === 'choice') {
      var optHost = document.getElementById('ex-options');
      var optBtns = optHost.querySelectorAll('.ex-opt');
      Array.prototype.forEach.call(optBtns, function (btn) {
        btn.addEventListener('click', function () {
          if (sess.answered) return;
          var pick = parseInt(btn.getAttribute('data-i'), 10);
          var ok = pick === ex.answer;
          Array.prototype.forEach.call(optBtns, function (b, i) {
            b.disabled = true;
            if (i === ex.answer && ok) b.classList.add('correct');
            if (i === ex.answer && !ok) b.classList.add('correct');
            if (i === pick && !ok) b.classList.add('wrong');
            if (i !== pick && i !== ex.answer) b.classList.add('dim');
          });
          finishQuestion(ok);
        });
      });
    } else if (kind === 'input') {
      var input = document.getElementById('ex-input');
      var checkBtn = document.getElementById('ex-check');
      function submitInput() {
        if (sess.answered) return;
        var val = input.value;
        if (!val || !String(val).trim()) { input.focus(); return; }
        var ok = Learn.checkAnswer(val, ex);
        input.disabled = true;
        input.classList.add(ok ? 'correct' : 'wrong');
        if (checkBtn) checkBtn.disabled = true;
        finishQuestion(ok);
      }
      if (checkBtn) checkBtn.addEventListener('click', submitInput);
      if (input) {
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && !e.isComposing) {
            e.preventDefault();
            if (!sess.answered) submitInput();
            else { var nx = document.getElementById('ex-next'); if (nx) nx.click(); }
          }
        });
        try { input.focus({ preventScroll: true }); } catch (e2) { input.focus(); }
      }
    } else if (kind === 'order') {
      var builtHost = document.getElementById('ex-built');
      var tokenHost = document.getElementById('ex-tokens');
      var clearBtn = document.getElementById('ex-clear');
      var checkBtn2 = document.getElementById('ex-check');

      function paintOrder() {
        builtHost.innerHTML = sess.built.length
          ? sess.built.map(function (id, pos) {
              return '<button type="button" class="ex-built-token" data-pos="' + pos + '" title="Bấm để bỏ từ này"' + (sess.answered ? ' disabled' : '') + '>' + esc(ex.tokens[id]) + '</button>';
            }).join('')
          : '<span class="placeholder">Bấm các từ bên dưới theo đúng thứ tự câu…</span>';
        tokenHost.innerHTML = sess.bank.map(function (tk) {
          var used = sess.built.indexOf(tk.id) !== -1;
          return '<button type="button" class="ex-token" data-id="' + tk.id + '"' + (used || sess.answered ? ' disabled' : '') + '>' + esc(tk.t) + '</button>';
        }).join('');
        if (checkBtn2) checkBtn2.disabled = sess.answered || sess.built.length !== ex.tokens.length;
        if (clearBtn) clearBtn.disabled = sess.answered || !sess.built.length;
      }
      tokenHost.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.ex-token') : null;
        if (!b || b.disabled || sess.answered) return;
        var id = parseInt(b.getAttribute('data-id'), 10);
        if (sess.built.indexOf(id) === -1) sess.built.push(id);
        paintOrder();
      });
      builtHost.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.ex-built-token') : null;
        if (!b || sess.answered) return;
        var pos = parseInt(b.getAttribute('data-pos'), 10);
        sess.built.splice(pos, 1);
        paintOrder();
      });
      if (clearBtn) clearBtn.addEventListener('click', function () {
        if (sess.answered) return;
        sess.built = [];
        paintOrder();
      });
      if (checkBtn2) checkBtn2.addEventListener('click', function () {
        if (sess.answered || sess.built.length !== ex.tokens.length) return;
        var seq = sess.built.map(function (id) { return ex.tokens[id]; });
        var ok = Learn.checkAnswer(seq, ex);
        paintOrder(); // disable all tokens
        finishQuestion(ok);
      });
      paintOrder();
    }
  }

  function evaluateCompletion() {
    var N = exs.length, right = 0;
    for (var i = 0; i < N; i++) { if (runner.first[i] || runner.fixed[i]) right++; }
    var pct = pctOf(right, N);
    if (pct >= 70) {
      runner.marked = true;
      Learn.markDone(lesson.id, right, N);
      updateBanner();
    }
    return { right: right, pct: pct };
  }

  function finishSession() {
    var sess = runner.sess;
    if (!sess) return;
    if (!sess.isRetry) {
      runner.first = sess.results;
    } else {
      Object.keys(sess.results).forEach(function (key) { if (sess.results[key]) runner.fixed[key] = true; });
    }
    evaluateCompletion();
    renderResult();
  }

  function renderResult() {
    if (!exArea) return;
    var N = exs.length;
    var firstScore = 0, fixedCount = 0;
    var wrong = [];
    for (var i = 0; i < N; i++) {
      if (runner.first[i]) firstScore++;
      else if (runner.fixed[i]) fixedCount++;
      else wrong.push(i);
    }
    var eff = firstScore + fixedCount;
    var pct = pctOf(eff, N);
    var pass = pct >= 70;
    var res = Learn.lessonResult(lesson.id);
    var title = pct === 100 ? 'Hoàn hảo! 100% 🎉' : (pct >= 90 ? 'Xuất sắc! 🎉' : (pass ? 'Tốt lắm — đã hoàn thành bài!' : 'Chưa đạt 70% — thử lại nhé!'));
    var msg = pass
      ? 'Bạn đúng ' + eff + '/' + N + ' câu' +
        (fixedCount ? ' (lượt đầu ' + firstScore + '/' + N + ', sửa thêm ' + fixedCount + ' câu khi làm lại)' : '') +
        '. Bài đã được đánh dấu hoàn thành và tiến độ được lưu trên máy bạn.' +
        (res && res.done && res.score > eff ? ' Điểm cao nhất đã lưu trước đó: ' + res.score + '/' + res.total + '.' : '')
      : 'Bạn đúng ' + eff + '/' + N + ' câu — cần đạt từ 70% (' + Math.ceil(N * 0.7) + '/' + N + ' câu) để đánh dấu hoàn thành. Xem lại phần lý thuyết rồi thử lại; không giới hạn số lần.';

    var actions = '';
    if (wrong.length) actions += '<button type="button" class="btn btn-primary" id="ex-retry-wrong">Làm lại ' + wrong.length + ' câu sai</button>';
    if (wrong.length) actions += '<button type="button" class="btn btn-ghost" id="ex-retry-all">Làm lại tất cả</button>';
    else actions += '<button type="button" class="btn btn-ghost" id="ex-retry-all">Làm lại tất cả</button>';
    if (listNext) {
      actions += '<a class="btn ' + (wrong.length ? 'btn-ghost' : 'btn-primary') + '" href="' + navHref(listNext.id) + '">Bài tiếp: ' + esc(listNext.id) + ' ' + esc(listNext.title) + ' →</a>';
    }
    actions += '<a class="btn btn-ghost" href="hoc.html#library">Về thư viện</a>';

    exArea.innerHTML = '<div class="ex-card ex-result">' +
      '<div class="res-score">' + eff + '/' + N + '</div>' +
      '<div class="res-title">' + title + '</div>' +
      '<p>' + msg + '</p>' +
      '<div class="ex-actions">' + actions + '</div>' +
      '<p class="learn-note" style="margin-top:12px">' + (pass ? '✓ Đã ghi nhận hoàn thành bài ' + esc(lesson.id) + '.' : 'Chưa ghi nhận hoàn thành — hãy làm lại để đạt 70%.') + '</p>' +
    '</div>';

    var rw = document.getElementById('ex-retry-wrong');
    if (rw) rw.addEventListener('click', function () {
      runner.sess = { indices: wrong.slice(), cursor: 0, isRetry: true, results: {}, answered: false, bank: null, built: null };
      renderQuestion();
      var top = document.getElementById('exercises');
      if (top && top.scrollIntoView) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    var ra = document.getElementById('ex-retry-all');
    if (ra) ra.addEventListener('click', function () {
      runner.first = {}; runner.fixed = {}; runner.marked = false;
      runner.sess = { indices: exs.map(function (_, i) { return i; }), cursor: 0, isRetry: false, results: {}, answered: false, bank: null, built: null };
      renderQuestion();
      var top = document.getElementById('exercises');
      if (top && top.scrollIntoView) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------------- Not found ---------------- */
  function renderNotFound(bad) {
    var ids = Learn.lessonList().map(function (l) { return l.id; });
    root.innerHTML = '<div class="learn-empty" style="margin-top:36px">' +
      '<h1 style="font-size:1.45rem;margin-bottom:8px">Không tìm thấy bài học “' + esc(bad) + '”</h1>' +
      '<p>Mã bài học không tồn tại hoặc đã thay đổi. Các bài hiện có: ' + esc(ids.join(', ')) + '.</p>' +
      '<p style="margin-top:14px"><a class="btn btn-primary" href="hoc.html#library">Về thư viện bài học →</a></p>' +
    '</div>';
    document.title = 'Không tìm thấy bài học — Học HSK+';
  }

  /* ---------------- Start ---------------- */
  renderIntro();
})();
