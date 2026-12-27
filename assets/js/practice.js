/* =========================================================
   luyen-tap.html — Ôn tập từ vựng theo SRS (HSK+)
   4 chế độ: flashcard / trắc nghiệm nghĩa / nghe chọn chữ / gõ pinyin
   ========================================================= */
(function () {
  'use strict';
  var H = window.HSK, Learn = window.Learn;
  if (!H || !Learn) return;
  var esc = H.esc;

  Learn.initChrome('practice');

  var setupEl = document.getElementById('pr-setup');
  var sessionEl = document.getElementById('pr-session');
  var statsEl = document.getElementById('pr-stats');
  var streakEl = document.getElementById('pr-streak');
  if (!setupEl || !sessionEl || !statsEl) return;
  var fmt = function (n) { return Number(n || 0).toLocaleString('vi-VN'); };

  var MODES = [
    { key: 'flashcard', zh: '卡', name: 'Thẻ ghi nhớ', desc: 'Tự nhớ → lật thẻ → chọn Chưa nhớ / Nhớ / Dễ (cập nhật lịch SRS).' },
    { key: 'choice', zh: '义', name: 'Trắc nghiệm nghĩa', desc: 'Nhìn chữ Hán, chọn nghĩa tiếng Việt đúng trong 4 đáp án.' },
    { key: 'listen', zh: '听', name: 'Nghe chọn chữ', desc: 'Nghe phát âm rồi chọn chữ Hán tương ứng.' },
    { key: 'typing', zh: '拼', name: 'Gõ pinyin', desc: 'Nhìn chữ Hán + nghĩa, gõ phiên âm (không dấu cũng được).' }
  ];
  var MODE_MAP = {};
  MODES.forEach(function (m) { MODE_MAP[m.key] = m; });

  var prefs = { scope: 'all', mode: 'flashcard', limit: 20, force: false };
  var sess = null;

  /* ---------------- Queue helpers ---------------- */
  function makeQueue(scope, limit, force) {
    var q = Learn.buildQueue(scope, limit);
    if (force && q.length < limit) {
      var have = {};
      q.forEach(function (v) { have[v.key] = true; });
      var st = Learn.state();
      var extra = Learn.allVocab(scope).filter(function (v) { var r = st.srs[v.key]; return r && !have[v.key]; })
        .sort(function (a, b) { return st.srs[a.key].due - st.srs[b.key].due; });
      q = q.concat(extra.slice(0, limit - q.length));
    }
    return q;
  }
  function queueSummary() {
    var base = Learn.buildQueue(prefs.scope, prefs.limit), due = 0, fresh = 0;
    base.forEach(function (v) { if (Learn.srsRecord(v.key)) due++; else fresh++; });
    return { due: due, fresh: fresh, base: base.length, actual: makeQueue(prefs.scope, prefs.limit, prefs.force).length };
  }
  function nextDelayLabel(item, rating) {
    var r = Learn.srsRecord(item.key);
    var reps = r ? r.reps : 0, box = r ? r.box : 0;
    if (rating === 'again') return Learn.BOX_LABEL[0];
    if (rating === 'easy') return Learn.BOX_LABEL[Math.min((reps ? box : 0) + 2, 6)];
    return Learn.BOX_LABEL[Math.min((reps ? box : 0) + 1, 6)];
  }

  /* ---------------- Stats ---------------- */
  function renderStats() {
    var s = Learn.deckStats(prefs.scope);
    var cards = [
      { b: fmt(s.seen) + '<small style="font-size:.55em;font-weight:700;color:var(--muted)"> / ' + fmt(s.total) + '</small>', s: 'Từ đã học (phạm vi đang chọn)' },
      { b: fmt(s.due), s: 'Đến hạn ôn hôm nay' },
      { b: fmt(s.fresh), s: 'Từ mới chưa gặp' },
      { b: s.accuracy + '%', s: 'Độ chính xác (' + fmt(s.reviews) + ' lượt ôn)' }
    ];
    statsEl.innerHTML = cards.map(function (c, i) {
      return '<div class="stat-card' + (i < 2 ? ' accent' : '') + '"><b>' + c.b + '</b><span>' + c.s + '</span></div>';
    }).join('');
    if (streakEl) {
      var st = Learn.state();
      streakEl.textContent = 'Chuỗi ngày học: ' + (st.streak.count || 0) + ' ngày · Thành thạo (hộp 4–6): ' + fmt(s.mastered) + ' từ · Đang học: ' + fmt(s.learning) + ' từ.';
    }
  }

  /* ---------------- Setup ---------------- */
  function renderSetupShell() {
    setupEl.innerHTML = '<div class="practice-setup">' +
      '<div><h3>1 · Phạm vi từ vựng</h3><p>Chọn cấp độ muốn ôn. “Tất cả” gồm toàn bộ từ vựng trong các bài học hiện có (mỗi từ chỉ tính một lần).</p></div>' +
      '<div class="learn-filter-row" id="pr-scope" role="group" aria-label="Phạm vi từ vựng" style="margin-bottom:0"></div>' +
      '<div><h3>2 · Chế độ ôn</h3><p>Đổi chế độ để kiểm tra từ theo nhiều chiều: nghĩa, âm thanh, chính tả pinyin, hoặc tự đánh giá bằng flashcard.</p></div>' +
      '<div class="mode-tabs" id="pr-modes" role="group" aria-label="Chế độ ôn tập"></div>' +
      '<div class="practice-setup-row">' +
        '<label class="pr-opt" for="pr-limit">Số thẻ mỗi phiên ' +
          '<select id="pr-limit"><option value="10">10 thẻ</option><option value="20">20 thẻ</option><option value="30">30 thẻ</option></select></label>' +
        '<label class="pr-opt pr-check" for="pr-force"><input type="checkbox" id="pr-force"> Ôn thêm thẻ chưa đến hạn nếu thiếu thẻ</label>' +
      '</div>' +
      '<div class="ps-feedback" id="pr-queue-note" role="status"></div>' +
      '<div class="ex-actions"><button type="button" class="btn btn-primary btn-lg" id="pr-start">Bắt đầu phiên ôn →</button></div>' +
    '</div>';

    var scopeHost = document.getElementById('pr-scope');
    scopeHost.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-scope]') : null;
      if (!b) return;
      prefs.scope = b.getAttribute('data-scope');
      renderStats();
      renderSetupState();
    });
    var modeHost = document.getElementById('pr-modes');
    modeHost.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-mode]') : null;
      if (!b) return;
      prefs.mode = b.getAttribute('data-mode');
      renderSetupState();
    });
    var limitSel = document.getElementById('pr-limit');
    limitSel.value = String(prefs.limit);
    limitSel.addEventListener('change', function () {
      prefs.limit = parseInt(limitSel.value, 10) || 20;
      updateNote();
    });
    var forceBox = document.getElementById('pr-force');
    forceBox.checked = !!prefs.force;
    forceBox.addEventListener('change', function () {
      prefs.force = !!forceBox.checked;
      updateNote();
    });
    document.getElementById('pr-start').addEventListener('click', function () {
      var q = makeQueue(prefs.scope, prefs.limit, prefs.force);
      var pool = Learn.allVocab(prefs.scope);
      if (!q.length) { H.toast('Không có thẻ nào để ôn trong phạm vi này.'); return; }
      startSession(q, pool);
    });
  }

  function renderSetupState() {
    var all = Learn.allVocab('all');
    var html = '<button type="button" class="learn-chip-btn' + (prefs.scope === 'all' ? ' active' : '') + '" data-scope="all">' +
      'Tất cả (' + fmt(all.length) + ')</button>';
    Learn.GROUP_ORDER.forEach(function (g) {
      var n = Learn.allVocab(g).length;
      if (!n) return;
      var L = Learn.LEVELS[g];
      var due = Learn.deckStats(g).due;
      html += '<button type="button" class="learn-chip-btn' + (prefs.scope === g ? ' active' : '') + '" data-scope="' + g + '">' +
        esc(L.name) + ' (' + fmt(n) + ')' + (due ? ' · ' + due + ' đến hạn' : '') + '</button>';
    });
    document.getElementById('pr-scope').innerHTML = html;

    document.getElementById('pr-modes').innerHTML = MODES.map(function (m) {
      var on = prefs.mode === m.key;
      return '<button type="button" class="mode-tab' + (on ? ' active' : '') + '" data-mode="' + m.key + '" aria-pressed="' + on + '">' +
        '<b><span class="mt-zh zh" aria-hidden="true">' + m.zh + '</span>' + esc(m.name) + '</b>' +
        '<span>' + esc(m.desc) + '</span></button>';
    }).join('');
    updateNote();
  }

  function updateNote() {
    var qs = queueSummary();
    var note = document.getElementById('pr-queue-note');
    var btn = document.getElementById('pr-start');
    if (note) {
      if (!qs.actual) {
        note.className = 'ps-feedback bad';
        note.textContent = 'Hiện không có thẻ đến hạn hoặc từ mới trong phạm vi này. Hãy chọn phạm vi khác, bật “Ôn thêm thẻ chưa đến hạn”, hoặc quay lại khi thẻ đến hạn ôn.';
      } else {
        note.className = 'ps-feedback';
        var extra = qs.actual - qs.base;
        note.textContent = 'Phiên ôn sẽ gồm ' + qs.actual + ' thẻ: ' + qs.due + ' thẻ đến hạn + ' + qs.fresh + ' từ mới' +
          (extra > 0 ? ' + ' + extra + ' thẻ chưa đến hạn (gần đến hạn nhất)' : '') + '.';
      }
    }
    if (btn) btn.disabled = !qs.actual;
  }

  function showSetup() {
    sess = null;
    sessionEl.hidden = true;
    sessionEl.innerHTML = '';
    setupEl.hidden = false;
    renderStats();
    renderSetupState();
  }

  /* ---------------- Session ---------------- */
  function startSession(items, pool) {
    if (!items || !items.length) return;
    if (!pool || pool.length < 4) pool = Learn.allVocab('all');
    sess = { items: items, pool: pool, mode: prefs.mode, cursor: 0, revealed: false, right: 0, wrong: 0, results: [], q: null };
    setupEl.hidden = true;
    sessionEl.hidden = false;
    renderQuestion();
  }

  function bindQuit() {
    var q = document.getElementById('pr-quit');
    if (!q) return;
    q.addEventListener('click', function () {
      if (H.confirmDialog) {
        H.confirmDialog('Dừng phiên ôn?', 'Các thẻ bạn đã trả lời vẫn được lưu vào lịch ôn tập. Thẻ chưa làm sẽ không bị tính.', 'Dừng phiên')
          .then(function (ok) { if (ok) showSetup(); });
      } else showSetup();
    });
  }

  function nextQuestion() {
    if (!sess) return;
    sess.cursor += 1;
    sess.revealed = false;
    sess.q = null;
    renderQuestion();
  }

  function renderQuestion() {
    if (!sess) return;
    if (sess.cursor >= sess.items.length) { renderSummary(); return; }
    var item = sess.items[sess.cursor], M = MODE_MAP[sess.mode] || MODES[0];
    var total = sess.items.length;
    var top = '<div class="ps-top">' +
      '<span class="ps-count">Thẻ ' + (sess.cursor + 1) + ' / ' + total + ' · ' + esc(M.name) + '</span>' +
      (sess.mode === 'flashcard'
        ? '<span class="ps-score"></span>'
        : '<span class="ps-score" id="pr-score">Đúng ' + sess.right + ' · Sai ' + sess.wrong + '</span>') +
      '<button type="button" class="btn btn-ghost btn-sm" id="pr-quit">Dừng phiên</button>' +
    '</div>';
    if (sess.mode === 'flashcard') renderFlashcard(item, top);
    else if (sess.mode === 'choice') renderChoice(item, top, false);
    else if (sess.mode === 'listen') renderChoice(item, top, true);
    else renderTyping(item, top);
  }

  /* ---------- Flashcard ---------- */
  function renderFlashcard(item, top) {
    var rec = Learn.srsRecord(item.key);
    var chip = !rec ? 'Từ mới · chưa gặp' : ('Đã gặp ' + rec.reps + ' lần · mức ' + (Math.min(rec.box, 6) + 1) + '/7');
    var ex = item.ex || {};
    var extra = '';
    if (sess.revealed) {
      extra = '<div class="fc-py">' + Learn.tonePinyin(item.py) + '</div>' +
        '<div class="fc-vi">' + esc(item.vi) +
          (item.pos ? ' <small style="font-weight:600;font-size:.75em;color:var(--muted)">(' + esc(item.pos) + ')</small>' : '') + '</div>' +
        '<div class="fc-extra">' +
          (item.tip ? '<div class="fc-tip"><b>Mẹo:</b> ' + esc(item.tip) + '</div>' : '') +
          (ex.zh ? '<div class="fc-ex">' +
              '<div class="zh" lang="zh">' + esc(ex.zh) + '</div>' +
              (ex.py ? '<div class="fc-ex-py">' + Learn.tonePinyin(ex.py) + '</div>' : '') +
              (ex.vi ? '<div>' + esc(ex.vi) + '</div>' : '') +
            '</div>' : '') +
        '</div>';
    }
    var controls = !sess.revealed
      ? '<button type="button" class="btn btn-primary" id="fc-reveal">Lật thẻ xem đáp án</button>'
      : '<button type="button" class="btn btn-ghost" data-rate="again">Chưa nhớ <small>(' + nextDelayLabel(item, 'again') + ')</small></button>' +
        '<button type="button" class="btn btn-primary" data-rate="good">Nhớ <small>(' + nextDelayLabel(item, 'good') + ')</small></button>' +
        '<button type="button" class="btn btn-ghost" data-rate="easy">Dễ <small>(' + nextDelayLabel(item, 'easy') + ')</small></button>';

    sessionEl.innerHTML = '<div class="practice-session">' + top +
      '<div class="flashcard" id="fc-card">' +
        '<span class="fc-srs learn-chip">' + esc(chip) + '</span>' +
        '<span class="fc-audio">' + Learn.sayBtn(item.w, 'Nghe từ ' + item.w) + '</span>' +
        '<div class="fc-hanzi zh" lang="zh">' + esc(item.w) + '</div>' +
        (!sess.revealed ? '<div class="fc-hint">Bạn có nhớ cách đọc và nghĩa của từ này không? Hãy nhẩm trong đầu rồi lật thẻ.</div>' : extra) +
      '</div>' +
      '<div class="fc-controls">' + controls + '</div>' +
    '</div>';
    bindQuit();

    var card = document.getElementById('fc-card');
    var reveal = document.getElementById('fc-reveal');
    function doReveal() { if (!sess || sess.revealed) return; sess.revealed = true; renderQuestion(); }
    if (reveal) reveal.addEventListener('click', doReveal);
    if (card) card.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.say-btn')) return;
      if (!sess.revealed) doReveal();
    });
    var rateBtns = sessionEl.querySelectorAll('[data-rate]');
    Array.prototype.forEach.call(rateBtns, function (b) {
      b.addEventListener('click', function () {
        var rating = b.getAttribute('data-rate');
        Learn.updateSrs(item.key, rating);
        var ok = rating !== 'again';
        if (ok) sess.right++; else sess.wrong++;
        sess.results.push({ item: item, ok: ok, rating: rating });
        nextQuestion();
      });
    });
  }

  /* ---------- Trắc nghiệm nghĩa / Nghe chọn chữ ---------- */
  function buildOptions(item, kind) {
    var seen = {};
    seen[kind === 'vi' ? item.vi : item.w] = true;
    var opts = [{ text: kind === 'vi' ? item.vi : item.w, ok: true }];
    var pool = H.shuffle(sess.pool.filter(function (v) { return v.key !== item.key; }));
    for (var i = 0; i < pool.length && opts.length < 4; i++) {
      var txt = kind === 'vi' ? pool[i].vi : pool[i].w;
      if (!txt || seen[txt]) continue;
      seen[txt] = true;
      opts.push({ text: txt, ok: false });
    }
    return H.shuffle(opts);
  }

  function renderChoice(item, top, listen) {
    if (!sess.q) sess.q = { opts: buildOptions(item, listen ? 'zh' : 'vi'), answered: false, pick: -1 };
    var opts = sess.q.opts;
    var promptHtml;
    if (listen) {
      promptHtml = '<div class="ps-prompt ps-listen">' +
        '<div class="ex-audio">' + Learn.sayBtn(item.w, 'Nghe lại từ') + '<span>Bấm loa để nghe (có thể nghe lại)</span></div>' +
        '<div class="learn-note" style="margin:0">Nghe và chọn chữ Hán đúng.</div>' +
      '</div>';
    } else {
      promptHtml = '<div class="ps-prompt">' +
        '<div class="ps-hanzi zh" lang="zh">' + esc(item.w) + '</div>' +
        '<div class="ps-py">' + Learn.tonePinyin(item.py) + '</div>' +
      '</div>';
    }
    var optsHtml = opts.map(function (o, i) {
      return '<button type="button" class="ex-opt" data-opt="' + i + '"' + (listen ? ' lang="zh"' : '') + '>' +
        '<span class="opt-key">' + 'ABCD'[i] + '</span>' +
        '<span' + (listen ? ' class="zh" style="font-size:1.15rem"' : '') + '>' + esc(o.text) + '</span></button>';
    }).join('');
    sessionEl.innerHTML = '<div class="practice-session">' + top + promptHtml +
      '<div class="ex-options" id="pr-options">' + optsHtml + '</div>' +
      '<div id="pr-fb"></div></div>';
    bindQuit();

    var optBtns = sessionEl.querySelectorAll('[data-opt]');
    Array.prototype.forEach.call(optBtns, function (b) {
      b.addEventListener('click', function () {
        if (!sess.q || sess.q.answered) return;
        var i = parseInt(b.getAttribute('data-opt'), 10);
        answerQuiz(opts[i].ok, i);
      });
    });
    if (listen && H.TTS && H.TTS.supported) {
      setTimeout(function () { if (sess && sess.q && !sess.q.answered && sess.mode === 'listen') Learn.speak(item.w); }, 280);
    }
  }

  /* ---------- Gõ pinyin ---------- */
  function renderTyping(item, top) {
    if (!sess.q) sess.q = { answered: false };
    sessionEl.innerHTML = '<div class="practice-session">' + top +
      '<div class="ps-prompt">' +
        '<div class="ps-hanzi zh" lang="zh">' + esc(item.w) + '</div>' +
        '<div class="ps-vi">' + esc(item.vi) + (item.pos ? ' <small>(' + esc(item.pos) + ')</small>' : '') + '</div>' +
        '<div class="learn-note" style="margin:6px 0 0">Gõ pinyin của từ trên — có dấu hoặc không dấu đều được.</div>' +
      '</div>' +
      '<div class="ex-input-row">' +
        '<input type="text" class="ex-input" id="pr-input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Nhập pinyin, ví dụ: ni hao" aria-label="Nhập pinyin">' +
        '<button type="button" class="btn btn-primary" id="pr-check">Kiểm tra</button>' +
      '</div>' +
      '<div class="ex-actions" style="margin-top:0"><button type="button" class="btn btn-ghost btn-sm" id="pr-skip">Không nhớ — xem đáp án</button></div>' +
      '<div id="pr-fb"></div>' +
    '</div>';
    bindQuit();

    var input = document.getElementById('pr-input');
    var check = document.getElementById('pr-check');
    var skip = document.getElementById('pr-skip');
    function submit() {
      if (!sess.q || sess.q.answered) return;
      var val = input.value;
      if (!val || !val.trim()) { input.focus(); return; }
      answerQuiz(Learn.checkPinyin(val, item.py), -1);
    }
    if (check) check.addEventListener('click', submit);
    if (skip) skip.addEventListener('click', function () { if (!sess.q || sess.q.answered) return; answerQuiz(false, -1); });
    if (input) {
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.isComposing) {
          e.preventDefault();
          if (sess.q && sess.q.answered) { var nb = document.getElementById('pr-next'); if (nb) nb.click(); }
          else submit();
        }
      });
      try { input.focus({ preventScroll: true }); } catch (e2) { input.focus(); }
    }
  }

  function answerQuiz(ok, optIdx) {
    if (!sess || !sess.q || sess.q.answered) return;
    var item = sess.items[sess.cursor];
    sess.q.answered = true;
    sess.q.ok = ok;
    sess.q.pick = optIdx;
    if (ok) sess.right++; else sess.wrong++;
    Learn.updateSrs(item.key, ok ? 'good' : 'again', ok);
    sess.results.push({ item: item, ok: ok });

    var optBtns = sessionEl.querySelectorAll('[data-opt]');
    Array.prototype.forEach.call(optBtns, function (b, i) {
      b.disabled = true;
      var o = sess.q.opts[i];
      if (o && o.ok) b.classList.add('correct');
      else if (i === optIdx) b.classList.add('wrong');
      else b.classList.add('dim');
    });
    var input = document.getElementById('pr-input');
    if (input) { input.disabled = true; input.classList.add(ok ? 'correct' : 'wrong'); }
    var check = document.getElementById('pr-check'); if (check) check.disabled = true;
    var skip = document.getElementById('pr-skip'); if (skip) skip.disabled = true;
    var score = document.getElementById('pr-score'); if (score) score.textContent = 'Đúng ' + sess.right + ' · Sai ' + sess.wrong;

    var ex = item.ex || {};
    var extraLine = ex.zh
      ? '<span class="zh" lang="zh">' + esc(ex.zh) + '</span>' + (ex.vi ? ' <span class="muted">(' + esc(ex.vi) + ')</span>' : '')
      : (item.tip ? esc(item.tip) : '');
    var fb = document.getElementById('pr-fb');
    if (fb) {
      fb.innerHTML = '<div class="ps-feedback ' + (ok ? 'ok' : 'bad') + '" role="status">' +
          '<b>' + (ok ? '✓ Chính xác!' : '✗ Chưa đúng.') + '</b> ' +
          '<span class="zh" lang="zh" style="font-size:1.08em;font-weight:700">' + esc(item.w) + '</span> · ' +
          Learn.tonePinyin(item.py) + ' — ' + esc(item.vi) +
          (extraLine ? '<br>' + extraLine : '') +
        '</div>' +
        '<div class="ex-actions"><button type="button" class="btn btn-primary" id="pr-next">' +
          (sess.cursor === sess.items.length - 1 ? 'Xem kết quả →' : 'Thẻ tiếp →') + '</button></div>';
      var nb = document.getElementById('pr-next');
      nb.addEventListener('click', nextQuestion);
      try { nb.focus({ preventScroll: true }); } catch (e) { nb.focus(); }
    }
  }

  /* ---------- Summary ---------- */
  function renderSummary() {
    if (!sess) return;
    var total = sess.items.length;
    var missed = sess.results.filter(function (r) { return !r.ok; });
    var pct = total ? Math.round(sess.right / total * 100) : 0;
    var isFlash = sess.mode === 'flashcard';
    var title, msg, big;
    if (isFlash) {
      big = sess.right + '/' + total;
      title = 'Đã ôn xong ' + total + ' thẻ';
      msg = 'Nhớ/Dễ: ' + sess.right + ' thẻ · Chưa nhớ: ' + missed.length + ' thẻ. Thẻ “Chưa nhớ” đã được hẹn ôn lại sau 10 phút; thẻ nhớ đã được giãn lịch sang mức tiếp theo.';
    } else {
      big = pct + '%';
      title = pct >= 90 ? 'Xuất sắc!' : (pct >= 70 ? 'Làm tốt lắm!' : 'Cần ôn thêm một chút!');
      msg = 'Bạn đúng ' + sess.right + '/' + total + ' thẻ (' + pct + '%). Mỗi câu đã cập nhật lịch ôn: câu đúng giãn thời gian, câu sai hẹn ôn lại sau 10 phút.';
    }
    var list = sess.results.map(function (r) {
      return '<div class="review-item">' +
        '<span class="ri-w zh" lang="zh">' + esc(r.item.w) + '</span>' +
        '<span class="ri-vi">' + Learn.tonePinyin(r.item.py) + ' — ' + esc(r.item.vi) + '</span>' +
        (r.ok ? '<span class="ri-tag ok">Nhớ</span>' : '<span class="ri-tag no">' + (r.rating === 'again' ? 'Hẹn 10 phút' : 'Sai') + '</span>') +
      '</div>';
    }).join('');
    var actions = '';
    if (missed.length) actions += '<button type="button" class="btn btn-primary" id="pr-again">Ôn lại ' + missed.length + ' từ chưa nhớ</button>';
    actions += '<button type="button" class="btn ' + (missed.length ? 'btn-ghost' : 'btn-primary') + '" id="pr-new">Phiên mới</button>';
    actions += '<a class="btn btn-ghost" href="hoc.html#library">Học bài mới</a>';

    sessionEl.innerHTML = '<div class="practice-panel ps-result">' +
      '<div class="score-big">' + esc(big) + '</div>' +
      '<h3>' + title + '</h3>' +
      '<p>' + msg + '</p>' +
      '<div class="ex-actions" style="justify-content:center">' + actions + '</div>' +
      '<div class="review-list">' + list + '</div>' +
    '</div>';

    var again = document.getElementById('pr-again');
    if (again) again.addEventListener('click', function () {
      var pool = sess.pool;
      startSession(missed.map(function (r) { return r.item; }), pool);
    });
    var nw = document.getElementById('pr-new');
    if (nw) nw.addEventListener('click', showSetup);
  }

  /* ---------------- Boot ---------------- */
  renderSetupShell();
  renderStats();
  renderSetupState();
})();
