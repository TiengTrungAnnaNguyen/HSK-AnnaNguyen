/* =========================================================
   hoc.html — Học HSK+ (trang chủ học phần)
   Menu chọn mục, lộ trình HSK 3.0, thư viện bài học,
   kiểm tra trình độ: ngân hàng 48 câu (2 đề A/B), mỗi lượt 24 câu / 7 dạng câu.
   ========================================================= */
(function () {
  'use strict';
  var H = window.HSK, Learn = window.Learn;
  if (!H || !Learn) return;
  var esc = H.esc;

  Learn.initChrome('learn');

  var KIND_LABEL = { pronunciation: 'Nhập môn', lesson: 'Bài học', review: 'Ôn tập', skill: 'Kỹ năng' };
  var LEVELS = Learn.LEVELS;
  var fmt = function (n) { return Number(n || 0).toLocaleString('vi-VN'); };
  function setText(id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; }

  /* ---------------- Hero ---------------- */
  var greet = document.getElementById('hero-greet-py');
  if (greet) greet.innerHTML = Learn.tonePinyin('Nǐ hǎo!');
  var st = Learn.lessonStats(), ov = Learn.overallProgress();
  setText('stat-lessons', fmt(st.lessons));
  setText('stat-words', fmt(st.words));
  setText('stat-exercises', fmt(st.exercises));
  setText('stat-done', ov.total ? Math.round(ov.done / ov.total * 100) + '%' : '0%');

  /* =========================================================
     KIỂM TRA TRÌNH ĐỘ — ngân hàng 48 câu = 2 đề A/B
     Mỗi đề 24 câu: 6 câu mỗi dải, đủ 7 dạng câu.
     ========================================================= */
  var BANDS = [
    { key: '1', label: 'HSK 1–2' },
    { key: '2', label: 'HSK 3–4' },
    { key: '3', label: 'HSK 5–6' },
    { key: '79', label: 'HSK 7–9' }
  ];
  var PL_TYPE_LABEL = {
    choice: 'Trắc nghiệm',
    multi: 'Chọn nhiều đáp án',
    fill: 'Điền từ',
    pinyin: 'Gõ pinyin',
    order: 'Sắp xếp câu',
    reading: 'Đọc hiểu'
  };

  var PQ_A = [
    /* ---------- Dải 1 · HSK 1–2 ---------- */
    { band: '1', lv: 1, type: 'choice', q: '“早上好！” có nghĩa là gì?',
      options: ['Chào buổi sáng!', 'Chào buổi tối!', 'Tạm biệt!', 'Xin lỗi!'], answer: 0,
      explain: '早上 (zǎoshang) = buổi sáng; 好 (hǎo) = tốt, khỏe → 早上好 = chào buổi sáng.' },
    { band: '1', lv: 1, type: 'pinyin', q: 'Gõ phiên âm pinyin của <span class="zh">谢谢</span> (không bắt buộc dấu thanh).',
      answer: 'xièxie', hint: 'Âm tiết thứ nhất thanh 4, âm tiết thứ hai đọc nhẹ.',
      explain: '谢谢 đọc là xièxie: 谢 xiè (thanh 4) + xie (thanh nhẹ).' },
    { band: '1', lv: 1, type: 'fill', q: 'Điền chữ Hán còn thiếu: 我___一名学生。 (Tôi là một học sinh.)',
      answer: '是', hint: 'Động từ “là” trong tiếng Trung.',
      explain: 'Câu “A 是 B”: 我是一名学生 = tôi là một học sinh.' },
    { band: '1', lv: 2, type: 'order', q: 'Sắp xếp các từ thành câu “Tôi thích uống trà.”',
      tokens: ['喝', '我', '茶', '喜欢'], answer: '我喜欢喝茶',
      explain: 'Trật tự: chủ ngữ + 喜欢 (thích) + động từ 喝 (uống) + tân ngữ 茶 (trà).' },
    { band: '1', lv: 2, type: 'multi', q: 'Chọn tất cả các từ liên quan đến <strong>thời tiết</strong>.',
      options: ['<span class="zh">天气</span>', '<span class="zh">下雨</span>', '<span class="zh">晴天</span>', '<span class="zh">图书馆</span>', '<span class="zh">苹果</span>'],
      answers: [0, 1, 2],
      explain: '天气 (thời tiết), 下雨 (mưa), 晴天 (trời nắng) thuộc chủ đề thời tiết. 图书馆 = thư viện; 苹果 = quả táo.' },
    { band: '1', lv: 2, type: 'reading', q: 'Gia đình bạn nhỏ có mấy người và bố bạn ấy làm nghề gì?',
      passage: { zh: '我叫小明，今年十二岁。我家有四口人：爸爸、妈妈、姐姐和我。爸爸是医生，妈妈是老师。周末我们常常一起去公园。' },
      options: ['Bốn người, bố là bác sĩ.', 'Ba người, bố là giáo viên.', 'Năm người, bố là bác sĩ.', 'Bốn người, bố là giáo viên.'], answer: 0,
      explain: '我家有四口人 = nhà tôi có bốn người; 爸爸是医生 = bố là bác sĩ.' },

    /* ---------- Dải 2 · HSK 3–4 ---------- */
    { band: '2', lv: 3, type: 'choice', q: 'Câu nào đúng với “Tôi đã đặt quyển sách lên bàn rồi.”?',
      options: ['<span class="zh">我把书放在桌子上了。</span>', '<span class="zh">我把书放了在桌子上。</span>', '<span class="zh">书把桌子放在上了。</span>', '<span class="zh">我把在桌子上放了书。</span>'], answer: 0,
      explain: 'Câu 把: Chủ ngữ + 把 + đồ vật + động từ + 在 + nơi chốn + 了 → 我把书放在桌子上了。' },
    { band: '2', lv: 3, type: 'pinyin', q: 'Gõ phiên âm pinyin của <span class="zh">银行</span> (ngân hàng).',
      answer: 'yínháng', hint: 'Chú ý 行 đọc biến âm là háng trong từ này.',
      explain: '银行 = yínháng: 银 yín (thanh 2) + 行 háng (thanh 2). Không đọc xíng trong từ này.' },
    { band: '2', lv: 3, type: 'fill', q: 'Điền chữ Hán còn thiếu: 他每天早上六点___床。 (Anh ấy mỗi sáng 6 giờ thức dậy.)',
      answer: '起', hint: 'Từ ghép 起床 (thức dậy).',
      explain: '起床 qǐchuáng = thức dậy; câu đã có 床 nên chỗ trống là 起.' },
    { band: '2', lv: 3, type: 'order', q: 'Sắp xếp các từ thành câu hỏi đường hoàn chỉnh.',
      tokens: ['请问', '怎么', '走', '火车站', '去', '？'], answer: '请问去火车站怎么走？',
      explain: 'Mẫu hỏi đường: 请问 + địa điểm + 怎么走？= Xin hỏi đến … đi thế nào?' },
    { band: '2', lv: 3, type: 'multi', q: 'Chọn tất cả các từ chỉ phương tiện giao thông.',
      options: ['<span class="zh">飞机</span>', '<span class="zh">地铁</span>', '<span class="zh">自行车</span>', '<span class="zh">超市</span>', '<span class="zh">筷子</span>'],
      answers: [0, 1, 2],
      explain: '飞机 = máy bay; 地铁 = tàu điện ngầm; 自行车 = xe đạp. 超市 = siêu thị; 筷子 = đũa.' },
    { band: '2', lv: 4, type: 'reading', q: 'Người viết đã thay đổi thế nào sau khi đi chơi cầu lông?',
      passage: { zh: '我以前不喜欢运动，觉得跑步又累又无聊。去年朋友邀请我一起打羽毛球，我试着去了几次，慢慢发现和朋友们一起运动很有意思。现在我每周锻炼三次，不但身体更好了，心情也比以前愉快。' },
      options: ['Thấy vận động cùng bạn bè thú vị, sức khỏe và tâm trạng đều tốt hơn.', 'Vẫn ghét mọi môn thể thao và chỉ ở nhà.', 'Bắt đầu chạy bộ ba lần mỗi ngày.', 'Bỏ luôn môn cầu lông vì quá mệt.'], answer: 0,
      explain: '慢慢发现和朋友们一起运动很有意思…不但身体更好了，心情也比以前愉快 = dần thấy vận động cùng bạn bè thú vị, sức khỏe tốt hơn, tâm trạng cũng vui hơn.' },

    /* ---------- Dải 3 · HSK 5–6 ---------- */
    { band: '3', lv: 5, type: 'choice', q: 'Thành ngữ nào phù hợp nhất? “Anh ấy đi làm bằng xe đạp, vừa tiết kiệm tiền xe, vừa rèn luyện sức khỏe, thật là ___.”',
      options: ['<span class="zh">一举两得</span>', '<span class="zh">半途而废</span>', '<span class="zh">亡羊补牢</span>', '<span class="zh">井底之蛙</span>'], answer: 0,
      explain: '一举两得 = một việc được hai lợi. 半途而废 = bỏ dở giữa chừng; 亡羊补牢 = mất rồi mới sửa; 井底之蛙 = ếch ngồi đáy giếng.' },
    { band: '3', lv: 5, type: 'pinyin', q: 'Gõ phiên âm pinyin của <span class="zh">提供</span> (cung cấp).',
      answer: 'tígōng', hint: '提 tí (thanh 2) + 供 gōng (thanh 1); dễ nhầm thành tígòng.',
      explain: '提供 = tígōng: 提 tí (thanh 2) + 供 gōng (thanh 1).' },
    { band: '3', lv: 5, type: 'fill', q: 'Điền chữ Hán còn thiếu để hoàn thành thành ngữ “半途而___” (bỏ dở giữa chừng).',
      answer: '废', hint: 'Nghĩa là “bỏ đi”, “phế bỏ”.',
      explain: '半途而废 bàntú’érfèi = làm nửa chừng rồi bỏ dở.' },
    { band: '3', lv: 5, type: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh.',
      tokens: ['才', '只有', '取得', '坚持', '成功', '能'], answer: '只有坚持才能取得成功',
      explain: 'Cấu trúc 只有…才(能)… = chỉ có… mới (có thể)…: 只有坚持才能取得成功 = chỉ có kiên trì mới có thể đạt được thành công.' },
    { band: '3', lv: 6, type: 'multi', kind: 'error', label: 'Phát hiện lỗi ngữ pháp', q: 'Chọn tất cả các câu <strong>đúng ngữ pháp</strong>.',
      options: [
        '<span class="zh">只有不断学习，才能跟上时代的发展。</span>',
        '<span class="zh">通过这次活动，使我们增强了团队合作意识。</span>',
        '<span class="zh">他虽然没有经验，但是做事非常认真。</span>',
        '<span class="zh">为了防止类似问题不再发生，公司完善了管理制度。</span>',
        '<span class="zh">这本书的内容非常丰富，让人爱不释手得很。</span>'
      ], answers: [0, 2],
      explain: 'A đúng (只有…才能…); C đúng (虽然…但是…). B sai vì “通过…使…” thiếu chủ ngữ; D sai vì “防止…不再” ngược nghĩa; E sai vì 爱不释手 không đi với bổ ngữ 得很.' },
    { band: '3', lv: 6, type: 'reading', q: 'Lời khuyên của thầy giáo trong đoạn văn là gì?',
      passage: { zh: '许多人习惯于在手机上“碎片化阅读”：每天看很多文章、短视频，却很难静下心来读完一本书。信息看似获取了不少，真正留下的思考却很有限。一位老师建议，与其漫无目的地刷屏，不如每天固定半小时读一本完整的书，并随手记下自己的疑问和感受。这样读书，速度也许慢一些，但理解会更深，记忆也更久。' },
      options: ['Mỗi ngày dành một khoảng thời gian cố định để đọc trọn một cuốn sách và ghi lại câu hỏi, cảm nhận.', 'Mỗi ngày xem càng nhiều video ngắn càng tốt.', 'Từ bỏ hoàn toàn việc đọc trên điện thoại.', 'Chỉ đọc những bài thật ngắn để tiết kiệm thời gian.'], answer: 0,
      explain: '与其漫无目的地刷屏，不如每天固定半小时读一本完整的书，并随手记下自己的疑问和感受.' },

    /* ---------- Dải 4 · HSK 7–9 ---------- */
    { band: '79', lv: 7, type: 'choice', q: 'Chọn từ phù hợp nhất: “他的发言虽然简短，却___了问题的关键。”',
      options: ['<span class="zh">切中</span>', '<span class="zh">击中</span>', '<span class="zh">打击</span>', '<span class="zh">冲刺</span>'], answer: 0,
      explain: '切中 = chạm đúng, trúng (vấn đề, yếu điểm): 切中问题的关键. 击中 thường dùng nghĩa đen (bắn trúng); 打击 = đả kích; 冲刺 = nước rút.' },
    { band: '79', lv: 8, type: 'pinyin', q: 'Gõ phiên âm pinyin của thành ngữ <span class="zh">潜移默化</span> (ảnh hưởng thấm nhuần dần dần; không bắt buộc dấu thanh).',
      answer: 'qiányímòhuà', hint: '潜 qián · 移 yí · 默 mò · 化 huà.',
      explain: '潜移默化 = qiányímòhuà: 潜 qián (thanh 2) + 移 yí (thanh 2) + 默 mò (thanh 4) + 化 huà (thanh 4).' },
    { band: '79', lv: 8, type: 'fill', q: 'Điền chữ Hán còn thiếu trong thành ngữ “___水穿石” (nước nhỏ giọt lâu ngày cũng xuyên thủng đá — ví dụ cho sự kiên trì).',
      answer: '滴', hint: 'Động từ “nhỏ giọt”.',
      explain: '滴水穿石 dīshuǐchuānshí = nước nhỏ giọt mãi cũng xuyên đá; nghĩa bóng: kiên trì lâu dài sẽ thành công.' },
    { band: '79', lv: 8, type: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh.',
      tokens: ['成长', '不是', '从错误中', '真正的', '犯错', '学习', '避免', '而是'], answer: '真正的成长不是避免犯错而是从错误中学习',
      explain: 'Cấu trúc 不是…而是… = không phải… mà là…: 真正的成长不是避免犯错，而是从错误中学习.' },
    { band: '79', lv: 9, type: 'multi', q: 'Chọn tất cả các thành ngữ thường dùng để <strong>phê phán</strong> hoặc mang sắc thái tiêu cực.',
      options: ['<span class="zh">画蛇添足</span>', '<span class="zh">雪中送炭</span>', '<span class="zh">半途而废</span>', '<span class="zh">竭泽而渔</span>', '<span class="zh">锦上添花</span>'],
      answers: [0, 2, 3],
      explain: '画蛇添足 = làm thừa phản tác dụng; 半途而废 = bỏ dở giữa chừng; 竭泽而渔 = đánh bắt tận diệt, không nghĩ lâu dài. 雪中送炭 (giúp lúc hoạn nạn) và 锦上添花 (làm đẹp thêm) mang sắc thái tích cực.' },
    { band: '79', lv: 9, type: 'reading', q: 'Theo đoạn văn, người biết tư duy nên sử dụng phép loại suy như thế nào?',
      passage: { zh: '在人类认识世界的过程中，类比常常是一把双刃剑。它让我们借助熟悉的事物理解陌生的问题，使复杂的道理变得可感可知；然而，类比也可能在不知不觉中把并不相同的两件事物等同起来，让人误以为找到了解释，实际上却掩盖了差异。因此，善于思考的人在使用类比时，既会追问“它们在哪里相似”，也会警惕“它们在哪里不同”。' },
      options: ['Vừa tận dụng điểm tương đồng để hiểu vấn đề, vừa cảnh giác với những khác biệt có thể bị bỏ qua.', 'Tránh hoàn toàn mọi phép loại suy vì chúng luôn sai lệch.', 'Chỉ dùng loại suy khi hai sự vật hoàn toàn giống nhau.', 'Dùng loại suy để thay thế mọi bằng chứng thực nghiệm.'], answer: 0,
      explain: '既会追问“它们在哪里相似”，也会警惕“它们在哪里不同” = vừa hỏi chúng giống ở đâu, vừa cảnh giác chúng khác ở đâu.' }
  ];

  /* ---------- Đề B · 24 câu mới, cùng 4 dải và 7 dạng câu ---------- */
  var PQ_B = [
    /* ---------- Dải 1 · HSK 1–2 ---------- */
    { band: '1', lv: 1, type: 'choice', q: '“请问，银行在哪儿？” — Người nói muốn hỏi điều gì?',
      options: ['Hỏi đường đến ngân hàng.', 'Hỏi giờ ngân hàng mở cửa.', 'Hỏi lãi suất tiết kiệm.', 'Hỏi tên nhân viên ngân hàng.'], answer: 0,
      explain: '请问 = xin hỏi; 银行 = ngân hàng; 在哪儿 = ở đâu → hỏi vị trí/đường đến ngân hàng.' },
    { band: '1', lv: 1, type: 'pinyin', q: 'Gõ phiên âm pinyin của <span class="zh">火车</span> (tàu hỏa; không bắt buộc dấu thanh).',
      answer: 'huǒchē', hint: '火 huǒ (thanh 3) + 车 chē (thanh 1).',
      explain: '火车 = huǒchē: 火 huǒ (thanh 3) + 车 chē (thanh 1), nghĩa là tàu hỏa.' },
    { band: '1', lv: 2, type: 'fill', q: 'Điền chữ Hán còn thiếu: 妈妈___经做好饭了。 (Mẹ đã nấu cơm xong rồi.)',
      answer: '已', hint: 'Từ ghép 已经 (đã… rồi).',
      explain: '已经 yǐjīng = đã… rồi; câu đã có 经 nên chỗ trống là 已: 妈妈已经做好饭了.' },
    { band: '1', lv: 2, type: 'order', q: 'Sắp xếp các từ thành câu hỏi hoàn chỉnh: “Hôm qua bạn đã đi đâu?”',
      tokens: ['你', '昨天', '去', '哪儿', '了', '？'], answer: '你昨天去哪儿了？',
      explain: 'Trật tự: chủ ngữ + thời gian + động từ + nghi vấn từ + 了: 你昨天去哪儿了？' },
    { band: '1', lv: 2, type: 'multi', q: 'Chọn tất cả các từ chỉ <strong>đồ ăn / thức uống</strong>.',
      options: ['<span class="zh">米饭</span>', '<span class="zh">面条</span>', '<span class="zh">苹果</span>', '<span class="zh">桌子</span>', '<span class="zh">衣服</span>'],
      answers: [0, 1, 2],
      explain: '米饭 = cơm; 面条 = mì; 苹果 = quả táo. 桌子 = cái bàn; 衣服 = quần áo.' },
    { band: '1', lv: 2, type: 'reading', q: 'Chị và người viết đã đi đâu vào Chủ nhật và mua được gì?',
      passage: { zh: '星期天，我和姐姐去书店买书。姐姐买了一本汉语词典，我买了两本漫画书。下午我们还在书店旁边的饭馆吃了面条。' },
      options: ['Đến hiệu sách: chị mua một cuốn từ điển tiếng Trung, người viết mua hai cuốn truyện tranh.', 'Đến thư viện: chị mượn một cuốn từ điển tiếng Trung.', 'Đến hiệu sách: chị mua hai cuốn truyện tranh.', 'Đi ăn mì rồi về nhà luôn, không mua gì.'], answer: 0,
      explain: '去书店买书 = đến hiệu sách mua sách; 姐姐买了一本汉语词典，我买了两本漫画书 = chị mua một cuốn từ điển tiếng Trung, tôi mua hai cuốn truyện tranh.' },

    /* ---------- Dải 2 · HSK 3–4 ---------- */
    { band: '2', lv: 3, type: 'choice', q: 'Chọn từ phù hợp nhất: “虽然今天很冷，___我们还是去公园散步了。”',
      options: ['<span class="zh">但是</span>', '<span class="zh">因为</span>', '<span class="zh">所以</span>', '<span class="zh">不但</span>'], answer: 0,
      explain: 'Cấu trúc nhượng bộ 虽然…但是… = tuy… nhưng…: 虽然今天很冷，但是… (tuy hôm nay rất lạnh nhưng…).' },
    { band: '2', lv: 3, type: 'pinyin', q: 'Gõ phiên âm pinyin của <span class="zh">附近</span> (gần đây; không bắt buộc dấu thanh).',
      answer: 'fùjìn', hint: '附 fù (thanh 4) + 近 jìn (thanh 4).',
      explain: '附近 = fùjìn: 附 fù (thanh 4) + 近 jìn (thanh 4), nghĩa là gần đây, lân cận.' },
    { band: '2', lv: 3, type: 'fill', q: 'Điền chữ Hán còn thiếu: 我对中国历史很感___。 (Tôi rất hứng thú với lịch sử Trung Quốc.)',
      answer: '兴趣', hint: 'Cấu trúc 对…感兴趣.',
      explain: '对…感兴趣 = có hứng thú với…: 我对中国历史很感兴趣. 兴趣 xìngqù = hứng thú.' },
    { band: '2', lv: 3, type: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh: “Anh ấy đã làm xong bài tập rồi.”',
      tokens: ['他', '把', '作业', '写完了', '已经'], answer: '他已经把作业写完了',
      explain: 'Câu 把: chủ ngữ + 已经 + 把 + tân ngữ + động từ + kết quả + 了 → 他已经把作业写完了.' },
    { band: '2', lv: 4, type: 'multi', label: 'Phát hiện lỗi ngữ pháp', q: 'Chọn tất cả các câu <strong>đúng ngữ pháp</strong>.',
      options: [
        '<span class="zh">她已经学了三年汉语。</span>',
        '<span class="zh">通过这次活动，使我认识了很多新朋友。</span>',
        '<span class="zh">这本书很有意思，我想再看一遍。</span>',
        '<span class="zh">大约有三十个人左右参加了会议。</span>',
        '<span class="zh">他一边听音乐，一边做作业。</span>'
      ], answers: [0, 2, 4],
      explain: 'A, C, E đúng. B sai vì “通过…使…” thiếu chủ ngữ; D sai vì “大约…左右” trùng lặp ý xấp xỉ. E dùng 一边…一边… đúng để chỉ hai hành động cùng lúc.' },
    { band: '2', lv: 4, type: 'reading', q: 'Sáng hôm đó họ đến núi bằng cách nào và mất bao lâu mới lên tới đỉnh?',
      passage: { zh: '上个周末，我和同学小王一起去爬香山。我们早上八点在校门口集合，坐了一个小时的公交车才到。山不算高，但是路不太好走。我们一边聊天一边爬，两个小时后到了山顶。山顶的风景很美，我们拍了很多照片。' },
      options: ['Đi xe buýt một tiếng, sau đó leo hai tiếng mới tới đỉnh.', 'Đi tàu điện ngầm nửa tiếng, leo một tiếng là tới đỉnh.', 'Đi bộ từ trường đến núi mất hai tiếng.', 'Đi xe buýt nửa tiếng, leo ba tiếng mới tới đỉnh.'], answer: 0,
      explain: '坐了一个小时的公交车 = đi xe buýt một tiếng; 两个小时后到了山顶 = hai tiếng sau thì đến đỉnh.' },

    /* ---------- Dải 3 · HSK 5–6 ---------- */
    { band: '3', lv: 5, type: 'choice', q: 'Chọn thành ngữ phù hợp nhất: “他说话总是___，让人摸不着头脑。”',
      options: ['<span class="zh">含糊其辞</span>', '<span class="zh">一清二楚</span>', '<span class="zh">开门见山</span>', '<span class="zh">直截了当</span>'], answer: 0,
      explain: '含糊其辞 = nói mập mờ, không rõ ràng (khiến người khác “摸不着头脑” = không hiểu gì). 一清二楚 = rõ ràng; 开门见山 = vào thẳng vấn đề; 直截了当 = thẳng thắn, dứt khoát.' },
    { band: '3', lv: 5, type: 'pinyin', q: 'Gõ phiên âm pinyin của <span class="zh">矛盾</span> (mâu thuẫn; không bắt buộc dấu thanh).',
      answer: 'máodùn', hint: '矛 máo (thanh 2) + 盾 dùn (thanh 4).',
      explain: '矛盾 = máodùn: 矛 máo (thanh 2) + 盾 dùn (thanh 4), nghĩa là mâu thuẫn.' },
    { band: '3', lv: 5, type: 'fill', q: 'Điền chữ Hán còn thiếu trong thành ngữ “画蛇添___” (vẽ rắn thêm chân — làm thừa, phản tác dụng).',
      answer: '足', hint: 'Nghĩa là “bàn chân”.',
      explain: '画蛇添足 huàshétiānzú = vẽ rắn thêm chân; nghĩa bóng: làm việc thừa thãi nên phản tác dụng.' },
    { band: '3', lv: 5, type: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh: “Thà ra ngoài đi dạo còn hơn ở nhà ngồi không.”',
      tokens: ['与其', '不如', '在家', '待着', '出去', '走走'], answer: '与其在家待着不如出去走走',
      explain: '与其 A 不如 B = thà B còn hơn A: 与其在家待着，不如出去走走 = thà ra ngoài đi dạo còn hơn ở nhà ngồi không.' },
    { band: '3', lv: 6, type: 'multi', label: 'Phát hiện lỗi ngữ pháp', q: 'Chọn tất cả các câu <strong>đúng ngữ pháp</strong>.',
      options: [
        '<span class="zh">随着生活水平的提高，人们越来越重视健康。</span>',
        '<span class="zh">为了防止类似事故不再发生，必须加强管理。</span>',
        '<span class="zh">他不仅会说汉语，而且会说英语。</span>',
        '<span class="zh">这次会议大约有五十人左右参加。</span>',
        '<span class="zh">在老师的帮助下，使我的汉语进步很快。</span>'
      ], answers: [0, 2],
      explain: 'A, C đúng. B sai vì “防止…不再” ngược nghĩa; D sai vì “大约…左右” trùng lặp; E sai vì “在…下，使…” làm mất chủ ngữ.' },
    { band: '3', lv: 6, type: 'reading', q: 'Theo đoạn văn, xe đạp chia sẻ có lợi ích gì và đang gặp vấn đề nào?',
      passage: { zh: '现在，越来越多的年轻人选择骑共享单车上班。对他们来说，骑车不仅方便、便宜，还能锻炼身体，减少交通拥堵。不过，也有人担心单车的管理问题：有的车乱停乱放，有的车坏了却没人修理。专家建议，企业应当及时维修车辆，城市也应当规划更多的停车区域，让共享单车真正方便大家。' },
      options: ['Tiện lợi, rẻ, rèn sức khỏe, giảm ùn tắc; nhưng có xe đỗ bừa bãi, xe hỏng không ai sửa.', 'Nhanh hơn tàu điện ngầm; nhưng giá quá đắt.', 'Chỉ giúp bảo vệ môi trường; không có vấn đề gì.', 'Miễn phí cho tất cả mọi người; nhưng thiếu xe để đi.'], answer: 0,
      explain: '方便、便宜，还能锻炼身体，减少交通拥堵; 有的车乱停乱放，有的车坏了却没人修理.' },

    /* ---------- Dải 4 · HSK 7–9 ---------- */
    { band: '79', lv: 7, type: 'choice', q: 'Chọn từ phù hợp nhất: “他的观点虽然新颖，但论据不够充分，难以___。”',
      options: ['<span class="zh">自圆其说</span>', '<span class="zh">自相矛盾</span>', '<span class="zh">无懈可击</span>', '<span class="zh">顺理成章</span>'], answer: 0,
      explain: '自圆其说 = làm cho lập luận của mình kín kẽ, tự biện hộ cho mình. 自相矛盾 = tự mâu thuẫn; 无懈可击 = không có sơ hở; 顺理成章 = thuận lý thành chương.' },
    { band: '79', lv: 8, type: 'pinyin', q: 'Gõ phiên âm pinyin của thành ngữ <span class="zh">殊途同归</span> (đường khác nhau nhưng cùng về một đích; không bắt buộc dấu thanh).',
      answer: 'shūtútóngguī', hint: '殊 shū · 途 tú · 同 tóng · 归 guī.',
      explain: '殊途同归 = shūtútóngguī: 殊 shū (thanh 1) + 途 tú (thanh 2) + 同 tóng (thanh 2) + 归 guī (thanh 1) — đi đường khác nhau nhưng cùng đến một đích.' },
    { band: '79', lv: 8, type: 'fill', q: 'Điền chữ Hán còn thiếu trong thành ngữ “___木求鱼” (trèo cây bắt cá — làm sai cách nên không đạt được mục đích).',
      answer: '缘', hint: 'Nghĩa là “men theo, trèo lên”.',
      explain: '缘木求鱼 yuánmùqiúyú = trèo cây bắt cá; nghĩa bóng: phương pháp sai thì không thể đạt mục tiêu.' },
    { band: '79', lv: 8, type: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh: “Đổi mới thật sự không phải là chuyện một sớm một chiều, mà là kết quả của tích lũy lâu dài.”',
      tokens: ['真正的', '不是', '一蹴而就的', '创新', '而是', '长期积累的结果'], answer: '真正的创新不是一蹴而就的而是长期积累的结果',
      explain: 'Cấu trúc 不是…而是… = không phải… mà là…: 真正的创新不是一蹴而就的，而是长期积累的结果. 一蹴而就 = một sớm một chiều; 长期积累 = tích lũy lâu dài.' },
    { band: '79', lv: 9, type: 'multi', label: 'Phát hiện lỗi ngữ pháp', q: 'Chọn tất cả các câu <strong>đúng ngữ pháp</strong>.',
      options: [
        '<span class="zh">即使在最困难的时候，他也从未放弃过自己的理想。</span>',
        '<span class="zh">随着互联网的普及，使人们获取信息变得更加方便。</span>',
        '<span class="zh">这项政策不仅有利于经济发展，而且有助于社会公平。</span>',
        '<span class="zh">他的演讲之所以打动人心，是因为他讲述的都是亲身经历。</span>',
        '<span class="zh">为了防止类似错误不再发生，我们应当认真总结经验。</span>'
      ], answers: [0, 2, 3],
      explain: 'A, C, D đúng. B sai vì “随着…使…” thiếu chủ ngữ; E sai vì “防止…不再” ngược nghĩa (phải là 防止类似错误再次发生).' },
    { band: '79', lv: 9, type: 'reading', q: 'Theo đoạn văn, điều gì giúp tri thức trở thành năng lực phán đoán?',
      passage: { zh: '在信息繁杂的时代，辨别力比记忆力更重要。面对一条吸引人的消息，不妨先问三个问题：消息的来源可靠吗？它是否提供了足够的证据？有没有不同的声音？独立思考并不意味着怀疑一切，而是不轻易把别人的结论当作自己的答案。只有经过自己的检验，知识才会真正变成判断力。' },
      options: ['Tự mình kiểm chứng, không vội coi kết luận của người khác là đáp án của mình.', 'Ghi nhớ thật nhiều tin tức mỗi ngày.', 'Tin ngay vào những tin tức hấp dẫn nhất.', 'Không bao giờ đặt câu hỏi về nguồn tin.'], answer: 0,
      explain: '不轻易把别人的结论当作自己的答案。只有经过自己的检验，知识才会真正变成判断力 = không vội coi kết luận của người khác là đáp án của mình; chỉ sau khi tự kiểm chứng, tri thức mới thật sự trở thành năng lực phán đoán.' }
  ];

  var PL_FORMS = { A: PQ_A, B: PQ_B };
  var PL_TOTAL = 24;
  var PQ = PQ_A.slice(); /* đề đang làm (24 câu) */
  var plForm = null;
  function pickForm(prev) {
    var keys = Object.keys(PL_FORMS);
    var k = keys[Math.floor(Math.random() * keys.length)];
    if (prev && keys.length > 1 && k === prev) k = keys[0] === prev ? keys[1] : keys[0];
    PQ = PL_FORMS[k].slice();
    return k;
  }

  var RESULT = {
    '1': { title: 'Nên bắt đầu từ HSK 1', msg: 'Bạn đang ở vùng xuất phát — hãy học chắc pinyin, thanh điệu và những câu chào hỏi, giới thiệu cơ bản trước khi lên HSK 2.' },
    '2': { title: 'Gợi ý: HSK 2', msg: 'Bạn đã có nền tảng HSK 1. Củng cố cách so sánh, kể trải nghiệm và bắt đầu viết câu hoàn chỉnh.' },
    '3': { title: 'Gợi ý: HSK 3', msg: 'Bạn xử lý tốt câu 把 và câu ghép cơ bản — sẵn sàng cho giai đoạn HSK 3 với câu phức, bổ ngữ và đoạn văn ngắn.' },
    '4': { title: 'Gợi ý: HSK 4', msg: 'Bạn nắm được các kết nối và cấu trúc trọng tâm — HSK 4 là lúc lập luận nhiều tầng và viết đoạn nghị luận 80 chữ.' },
    '5': { title: 'Gợi ý: HSK 5', msg: 'Bạn hiểu thành ngữ và sắc thái từ — tiếp tục đọc tin tức, phân biệt từ gần nghĩa và viết đoạn 200 chữ.' },
    '6': { title: 'Gợi ý: HSK 6', msg: 'Bạn làm tốt cả câu học thuật — HSK 6 cần luyện viết ứng dụng và nghị luận 300 chữ; HSK 7–9 còn đòi hỏi dịch thuật và viết luận dài.' },
    '79': { title: 'Gợi ý: HSK 7–9', msg: 'Nền tảng ngôn ngữ và tư duy của bạn rất vững. Hãy luyện thêm dịch thuật, diễn ngôn học thuật và viết luận chuyên sâu để chuẩn bị cho kỳ thi HSK 7–9.' }
  };

  function milestoneOf(item) {
    if (item.lv >= 7) return 'HSK 7–9';
    var L = LEVELS[String(item.lv)];
    return L ? L.name : ('HSK ' + item.lv);
  }
  function typeLabelOf(item) { return item.label || PL_TYPE_LABEL[item.type] || item.type; }
  function bandLabelOf(key) {
    for (var i = 0; i < BANDS.length; i++) if (BANDS[i].key === key) return BANDS[i].label;
    return key;
  }
  function plain(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(); }
  function suggestLevel(score) {
    if (score <= 4) return '1';
    if (score <= 8) return '2';
    if (score <= 11) return '3';
    if (score <= 14) return '4';
    if (score <= 17) return '5';
    if (score <= 20) return '6';
    return '79';
  }
  function answerHtml(item) {
    if (item.type === 'choice' || item.type === 'reading') return item.options[item.answer];
    if (item.type === 'multi') {
      return item.answers.map(function (i) { return item.options[i]; }).join(' <span class="muted">·</span> ');
    }
    if (item.type === 'fill') return '<span class="zh">' + esc(item.answer) + '</span>';
    return esc(item.answer);
  }
  function checkFill(item, val) {
    var norm = Learn.normZh(val);
    if (!norm) return false;
    var accepts = [item.answer].concat(item.accept || []);
    return accepts.some(function (a) { return Learn.normZh(a) === norm; });
  }
  function checkPinyinInput(item, val) {
    if (!String(val || '').trim()) return false;
    var accepts = [item.answer].concat(item.accept || []);
    return accepts.some(function (a) { return Learn.checkPinyin(val, a); });
  }

  var box = document.getElementById('placement-box');
  var pl = { idx: 0, answers: [], phase: 'idle' };

  function placementIntro() {
    if (!box) return;
    pl.phase = 'intro';
    var prev = Learn.state().placement;
    var prevHtml = '';
    if (prev && prev.level && LEVELS[prev.level]) {
      prevHtml = '<p class="learn-note" style="margin:0">Lần trước bạn được gợi ý <strong>' + esc(LEVELS[prev.level].name) + '</strong> (' +
        prev.score + '/' + prev.total + ' câu' + (prev.total !== PQ.length ? ' — bài kiểm tra cũ' : '') + '). Có thể làm lại bất cứ lúc nào.</p>';
    }
    var chips = ['Trắc nghiệm', 'Gõ pinyin', 'Điền từ', 'Sắp xếp câu', 'Chọn nhiều đáp án', 'Phát hiện lỗi ngữ pháp', 'Đọc hiểu'].map(function (t) {
      return '<span class="learn-chip">' + esc(t) + '</span>';
    }).join('');
    box.innerHTML =
      '<div class="practice-setup">' +
        '<div><h3>Bài kiểm tra trình độ · ' + PQ.length + ' câu · 7 dạng câu</h3>' +
        '<p>Ngân hàng 48 câu chia làm 2 đề A/B; mỗi lượt làm một đề 24 câu, chia 4 dải từ HSK 1–2 đến HSK 7–9: trắc nghiệm, gõ pinyin, điền từ, sắp xếp câu, chọn nhiều đáp án, phát hiện lỗi ngữ pháp và đọc hiểu. Mỗi câu có giải thích ngay sau khi kiểm tra. Không tính giờ, không ảnh hưởng điểm thi thử.</p></div>' +
        '<div class="pl-type-chips">' + chips + '</div>' +
        prevHtml +
        '<div class="ex-actions">' +
          '<button type="button" class="btn btn-primary" id="pl-start">Bắt đầu kiểm tra →</button>' +
          '<a class="btn btn-ghost" href="#roadmap">Xem lộ trình trước</a>' +
        '</div>' +
      '</div>';
    var start = document.getElementById('pl-start');
    if (start) start.addEventListener('click', function () {
      plForm = pickForm(plForm);
      pl.idx = 0; pl.answers = []; pl.phase = 'quiz';
      renderPlacementQuestion();
    });
  }

  function renderPlacementQuestion() {
    if (!box) return;
    var item = PQ[pl.idx];
    if (!item) { finishPlacement(); return; }
    pl.phase = 'quiz';
    var bodyHtml = '';
    if (item.type === 'choice' || item.type === 'reading') {
      bodyHtml = '<div class="pl-options" id="pl-opts">' +
        item.options.map(function (o, i) {
          return '<button type="button" class="pl-opt" data-i="' + i + '">' + o + '</button>';
        }).join('') + '</div>';
    } else if (item.type === 'multi') {
      bodyHtml = '<div class="pl-options multi" id="pl-opts" role="group" aria-label="Chọn nhiều đáp án">' +
        item.options.map(function (o, i) {
          return '<button type="button" class="pl-opt multi-opt" data-i="' + i + '" aria-pressed="false">' +
            '<span class="pl-box" aria-hidden="true">✓</span><span class="pl-opt-text">' + o + '</span></button>';
        }).join('') + '</div>' +
        '<div class="ex-actions"><button type="button" class="btn btn-primary" id="pl-check" disabled>Kiểm tra đáp án</button>' +
        '<span class="learn-note">Có thể chọn nhiều đáp án.</span></div>';
    } else if (item.type === 'fill' || item.type === 'pinyin') {
      var isPy = item.type === 'pinyin';
      bodyHtml = '<div class="pl-input-row">' +
        '<input type="text" class="ex-input' + (isPy ? '' : ' zh-input') + '" id="pl-input" autocomplete="off" autocapitalize="off" spellcheck="false" ' +
          'placeholder="' + (isPy ? 'Nhập pinyin, ví dụ: ni hao' : 'Nhập chữ Hán…') + '" aria-label="Câu trả lời">' +
        '<button type="button" class="btn btn-primary" id="pl-check">Kiểm tra</button>' +
        '</div>' +
        '<div class="ex-hint">' + (isPy ? 'Không bắt buộc dấu thanh; có thể gõ u thay cho ü. Nhấn Enter để kiểm tra.' : 'Nhập chữ Hán còn thiếu. Nhấn Enter để kiểm tra.') + '</div>' +
        (item.hint ? '<div class="ex-hint">Gợi ý: ' + esc(item.hint) + '</div>' : '');
    } else if (item.type === 'order') {
      bodyHtml = '<div class="pl-token-label">Các từ:</div>' +
        '<div class="ex-tokens" id="pl-tokens">' +
          item.tokens.map(function (t, i) {
            return '<button type="button" class="ex-token" data-ti="' + i + '">' + esc(t) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="pl-token-label">Câu của bạn:</div>' +
        '<div class="ex-built" id="pl-built" aria-live="polite"></div>' +
        '<div class="ex-actions">' +
          '<button type="button" class="btn btn-primary" id="pl-check" disabled>Kiểm tra</button>' +
          '<button type="button" class="btn btn-ghost" id="pl-clear" disabled>Xóa hết</button>' +
        '</div>' +
        '<div class="ex-hint">Bấm từng từ để ghép câu; bấm lại từ trong câu để bỏ ra. Nhấn Enter trên nút từ để chọn.</div>';
    }

    box.innerHTML =
      '<div class="placement-head">' +
        '<span class="learn-chip brand">Câu ' + (pl.idx + 1) + ' / ' + PQ.length + '</span>' +
        '<span class="learn-chip">' + esc(typeLabelOf(item)) + '</span>' +
        '<span class="learn-chip gold">Mốc: ' + esc(milestoneOf(item)) + '</span>' +
      '</div>' +
      '<div class="placement-bar" aria-hidden="true"><i style="width:' + Math.round(pl.idx / PQ.length * 100) + '%"></i></div>' +
      (item.passage ? '<div class="pl-passage"><div class="pl-passage-label">Đoạn văn</div><div class="zh">' + item.passage.zh + '</div></div>' : '') +
      '<div class="pl-question">' + item.q + '</div>' +
      bodyHtml +
      '<div id="pl-after"></div>';

    if (item.type === 'choice' || item.type === 'reading') bindSingleChoice(item);
    else if (item.type === 'multi') bindMulti(item);
    else if (item.type === 'fill' || item.type === 'pinyin') bindText(item);
    else if (item.type === 'order') bindOrder(item);
  }

  function bindSingleChoice(item) {
    var host = document.getElementById('pl-opts');
    if (!host) return;
    host.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.pl-opt') : null;
      if (!btn || btn.disabled) return;
      var pick = parseInt(btn.getAttribute('data-i'), 10);
      var ok = pick === item.answer;
      var btns = host.querySelectorAll('.pl-opt');
      for (var i = 0; i < btns.length; i++) {
        btns[i].disabled = true;
        if (i === item.answer) btns[i].classList.add('correct');
        else if (i === pick) btns[i].classList.add('wrong');
      }
      showPlacementFeedback(item, ok, plain(item.options[pick]));
    });
  }

  function bindMulti(item) {
    var host = document.getElementById('pl-opts');
    var checkBtn = document.getElementById('pl-check');
    if (!host || !checkBtn) return;
    var selected = {};
    function selectedList() {
      return Object.keys(selected).filter(function (k) { return selected[k]; }).map(Number).sort(function (a, b) { return a - b; });
    }
    host.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.pl-opt') : null;
      if (!btn || btn.disabled) return;
      var i = parseInt(btn.getAttribute('data-i'), 10);
      selected[i] = !selected[i];
      btn.classList.toggle('selected', !!selected[i]);
      btn.setAttribute('aria-pressed', selected[i] ? 'true' : 'false');
      checkBtn.disabled = selectedList().length === 0;
    });
    checkBtn.addEventListener('click', function () {
      var picks = selectedList();
      if (!picks.length) return;
      var want = item.answers.slice().sort(function (a, b) { return a - b; });
      var ok = picks.length === want.length && picks.every(function (v, k) { return v === want[k]; });
      var btns = host.querySelectorAll('.pl-opt');
      for (var i = 0; i < btns.length; i++) {
        var isAns = want.indexOf(i) !== -1;
        var isPick = picks.indexOf(i) !== -1;
        btns[i].disabled = true;
        if (isAns) btns[i].classList.add('correct');
        else if (isPick) btns[i].classList.add('wrong');
        else btns[i].classList.add('dim');
      }
      checkBtn.disabled = true;
      showPlacementFeedback(item, ok, picks.map(function (i) { return plain(item.options[i]); }).join('; '));
    });
  }

  function bindText(item) {
    var input = document.getElementById('pl-input');
    var checkBtn = document.getElementById('pl-check');
    if (!input || !checkBtn) return;
    var done = false;
    function submit() {
      if (done) return;
      done = true;
      var val = input.value;
      var ok = item.type === 'pinyin' ? checkPinyinInput(item, val) : checkFill(item, val);
      input.disabled = true;
      checkBtn.disabled = true;
      input.classList.add(ok ? 'correct' : 'wrong');
      showPlacementFeedback(item, ok, val.trim());
    }
    checkBtn.addEventListener('click', submit);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); submit(); }
    });
    input.focus();
  }

  function bindOrder(item) {
    var tokensHost = document.getElementById('pl-tokens');
    var builtHost = document.getElementById('pl-built');
    var checkBtn = document.getElementById('pl-check');
    var clearBtn = document.getElementById('pl-clear');
    if (!tokensHost || !builtHost || !checkBtn) return;
    var built = [];
    var done = false;
    function renderBuilt() {
      if (!built.length) {
        builtHost.innerHTML = '<span class="placeholder">Bấm các từ bên trên theo đúng thứ tự…</span>';
      } else {
        builtHost.innerHTML = built.map(function (ti, pos) {
          return '<button type="button" class="ex-built-token" data-pos="' + pos + '"' + (done ? ' disabled' : '') + '>' + esc(item.tokens[ti]) + '</button>';
        }).join('');
      }
      var tb = tokensHost.querySelectorAll('.ex-token');
      for (var i = 0; i < tb.length; i++) {
        var ti = parseInt(tb[i].getAttribute('data-ti'), 10);
        var used = built.indexOf(ti) !== -1;
        tb[i].disabled = done || used;
        tb[i].classList.toggle('used', used);
      }
      checkBtn.disabled = done || built.length !== item.tokens.length;
      if (clearBtn) clearBtn.disabled = done || built.length === 0;
    }
    tokensHost.addEventListener('click', function (e) {
      if (done) return;
      var btn = e.target.closest ? e.target.closest('.ex-token') : null;
      if (!btn || btn.disabled) return;
      var ti = parseInt(btn.getAttribute('data-ti'), 10);
      if (built.indexOf(ti) === -1) { built.push(ti); renderBuilt(); }
    });
    builtHost.addEventListener('click', function (e) {
      if (done) return;
      var btn = e.target.closest ? e.target.closest('.ex-built-token') : null;
      if (!btn) return;
      var pos = parseInt(btn.getAttribute('data-pos'), 10);
      if (!isNaN(pos)) { built.splice(pos, 1); renderBuilt(); }
    });
    if (clearBtn) clearBtn.addEventListener('click', function () {
      if (done) return;
      built = []; renderBuilt();
    });
    checkBtn.addEventListener('click', function () {
      if (done || built.length !== item.tokens.length) return;
      done = true;
      var answerStr = built.map(function (ti) { return item.tokens[ti]; }).join('');
      var ok = Learn.normZh(answerStr) === Learn.normZh(item.answer);
      renderBuilt();
      checkBtn.disabled = true;
      showPlacementFeedback(item, ok, answerStr);
    });
    renderBuilt();
  }

  function showPlacementFeedback(item, ok, userText) {
    pl.answers.push({ ok: ok, item: item, userText: userText || '' });
    var after = document.getElementById('pl-after');
    if (!after) return;
    var last = pl.idx === PQ.length - 1;
    after.innerHTML =
      '<div class="pl-explain ' + (ok ? 'ok' : 'bad') + '" role="status">' +
        '<strong>' + (ok ? '✓ Chính xác!' : '✗ Chưa đúng.') + '</strong> ' +
        '<span class="pl-ans"><span class="muted">Đáp án đúng:</span> ' + answerHtml(item) + '</span>' +
        '<div class="pl-explain-text">' + item.explain + '</div>' +
      '</div>' +
      '<div class="ex-actions"><button type="button" class="btn btn-primary" id="pl-next">' + (last ? 'Xem kết quả →' : 'Câu tiếp →') + '</button></div>';
    var next = document.getElementById('pl-next');
    if (next) {
      next.focus();
      next.addEventListener('click', function () {
        if (last) { pl.idx = PQ.length; finishPlacement(); }
        else { pl.idx += 1; renderPlacementQuestion(); }
      });
    }
  }

  function finishPlacement() {
    if (!box) return;
    pl.phase = 'result';
    var score = pl.answers.filter(function (a) { return a.ok; }).length;
    var total = PQ.length;
    var group = suggestLevel(score);
    var L = LEVELS[group], R = RESULT[group];
    Learn.savePlacement({ score: score, total: total, level: group, version: 2 });
    var ls = Learn.lessonsOfGroup(group), first = ls[0];

    var bandHtml = BANDS.map(function (b) {
      var items = PQ.filter(function (it) { return it.band === b.key; });
      var right = 0;
      items.forEach(function (it) {
        var ans = null;
        for (var i = 0; i < pl.answers.length; i++) if (pl.answers[i].item === it) ans = pl.answers[i];
        if (ans && ans.ok) right++;
      });
      return '<span class="pl-band' + (right >= Math.ceil(items.length * 0.6) ? ' good' : '') + '"><b>' + esc(b.label) + '</b> ' + right + '/' + items.length + '</span>';
    }).join('');

    var review = pl.answers.map(function (a, i) {
      var item = a.item;
      return '<div class="pl-review-item ' + (a.ok ? 'ok' : 'no') + '">' +
        '<strong>Câu ' + (i + 1) + ' · ' + esc(typeLabelOf(item)) + ' · ' + (a.ok ? '✓' : '✗') + '</strong>' +
        '<div class="pl-rq">' + item.q + '</div>' +
        (!a.ok && a.userText ? '<div class="muted">Bạn trả lời: ' + esc(a.userText) + '</div>' : '') +
        (!a.ok ? '<div><span class="muted">Đáp án đúng:</span> ' + answerHtml(item) + '</div>' : '') +
        (!a.ok ? '<div class="muted">Giải thích: ' + item.explain + '</div>' : '') +
      '</div>';
    }).join('');

    box.innerHTML =
      '<div class="pl-result">' +
        '<span class="learn-chip brand">Kết quả kiểm tra trình độ</span>' +
        '<div class="pl-score">' + score + '/' + total + '</div>' +
        '<div class="pl-level" style="color:' + L.color + '">' + esc(R.title) + ' <span class="zh" style="font-size:.8em;color:var(--muted)">' + esc(L.zh) + '</span></div>' +
        '<p>' + esc(R.msg) + '</p>' +
        '<div class="pl-bands">' + bandHtml + '</div>' +
        '<div class="ex-actions" style="justify-content:center">' +
          (first ? '<a class="btn btn-primary" href="bai-hoc.html?bai=' + encodeURIComponent(first.id) + '">Học thử ' + esc(first.id) + ': ' + esc(first.title) + ' →</a>' : '') +
          '<button type="button" class="btn btn-ghost" id="pl-retry">Làm lại</button>' +
          '<button type="button" class="btn btn-ghost" id="pl-see-road">Xem ' + esc(L.name) + ' trong lộ trình</button>' +
        '</div>' +
        '<p class="learn-note" style="margin-top:12px">Gợi ý mang tính tham khảo cho điểm xuất phát. HSK 7–9 còn đánh giá năng lực dịch thuật, viết luận dài và nói.</p>' +
        '<details class="pl-review-wrap"><summary>Xem lại ' + PQ.length + ' câu đã làm</summary><div class="pl-review">' + review + '</div></details>' +
      '</div>';

    var retry = document.getElementById('pl-retry');
    if (retry) retry.addEventListener('click', function () {
      plForm = pickForm(plForm);
      pl.idx = 0; pl.answers = []; pl.phase = 'quiz';
      renderPlacementQuestion();
    });
    var seeRoad = document.getElementById('pl-see-road');
    if (seeRoad) seeRoad.addEventListener('click', function () {
      detailGroup = group; renderRoad(); renderDetail();
      showPanel('roadmap', { scroll: true });
    });
    renderOverview();
  }

  /* =========================================================
     MENU CHỌN MỤC & PANEL
     ========================================================= */
  var PANELS = ['overview', 'roadmap', 'library', 'placement', 'guide'];
  var HASH_PANEL = { overview: 'overview', roadmap: 'roadmap', library: 'library', placement: 'placement', guide: 'guide', why: 'guide', how: 'guide' };
  var activePanel = 'overview';

  function panelEl(name) { return document.getElementById(name); }
  function scrollToEl(el, instant) {
    if (!el || !el.scrollIntoView) return;
    try {
      el.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
    } catch (e) { el.scrollIntoView(); }
  }
  function setHash(id) {
    if (!id) return;
    if (location.hash === '#' + id) return;
    try { history.pushState(null, '', '#' + id); }
    catch (e) { try { location.hash = id; } catch (e2) {} }
  }
  function updateMenuState() {
    var tiles = document.querySelectorAll('#learn-menu .lm-tile[data-panel]');
    for (var i = 0; i < tiles.length; i++) {
      var on = tiles[i].getAttribute('data-panel') === activePanel;
      tiles[i].classList.toggle('active', on);
      tiles[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  function showPanel(name, opts) {
    opts = opts || {};
    if (PANELS.indexOf(name) === -1) name = 'overview';
    activePanel = name;
    PANELS.forEach(function (p) {
      var el = panelEl(p);
      if (!el) return;
      var on = p === name;
      el.hidden = !on;
      el.classList.toggle('active', on);
    });
    updateMenuState();
    if (name === 'overview') renderOverview();
    else if (name === 'roadmap') { renderRoad(); renderDetail(); }
    else if (name === 'library') { renderFilter(); renderCards(); }
    if (opts.hash !== false) setHash(name === 'guide' ? 'why' : name);
    if (opts.scroll) {
      var target = opts.targetId ? document.getElementById(opts.targetId) : panelEl(name);
      scrollToEl(target || panelEl(name), !!opts.instant);
    }
  }
  function scrollToMenu(instant) { scrollToEl(document.getElementById('menu'), instant); }
  function goToMenu() {
    showPanel('overview', { scroll: false, hash: false });
    setHash('menu');
    scrollToMenu(false);
  }
  function syncFromHash(initial) {
    var raw = (location.hash || '').replace(/^#/, '');
    if (!raw) { showPanel('overview', { scroll: false, hash: false }); return; }
    if (raw === 'menu') {
      showPanel('overview', { scroll: false, hash: false });
      if (initial) scrollToMenu(true);
      return;
    }
    var name = HASH_PANEL[raw];
    if (!name) { showPanel('overview', { scroll: false, hash: false }); return; }
    if (name === 'library') filterGroup = 'all';
    showPanel(name, {
      scroll: true, hash: false, instant: !!initial,
      targetId: (raw === 'why' || raw === 'how') ? raw : null
    });
  }

  /* ---------------- Menu meta & events ---------------- */
  function renderMenuMeta() {
    var types = {};
    PQ.forEach(function (it) { types[typeLabelOf(it)] = true; });
    setText('menu-lesson-count', fmt(Learn.lessonList().length) + ' bài');
    setText('menu-placement-count', PQ.length + ' câu · ' + Object.keys(types).length + ' dạng · 2 đề');
    var heroCount = document.getElementById('hero-placement-count');
    if (heroCount) heroCount.textContent = PQ.length + ' câu';
  }

  var menuHost = document.getElementById('learn-menu');
  if (menuHost) {
    menuHost.addEventListener('click', function (e) {
      var tile = e.target.closest ? e.target.closest('.lm-tile[data-panel]') : null;
      if (!tile) return;
      var panel = tile.getAttribute('data-panel');
      if (panel === 'library') filterGroup = 'all';
      showPanel(panel, { scroll: true });
    });
  }

  document.addEventListener('click', function (e) {
    var back = e.target.closest ? e.target.closest('[data-back-menu]') : null;
    if (back) { e.preventDefault(); goToMenu(); return; }
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) !== '#') return;
    var raw = href.slice(1);
    if (raw === 'menu') {
      e.preventDefault();
      showPanel('overview', { scroll: false, hash: false });
      setHash('menu');
      scrollToMenu(false);
      return;
    }
    var name = HASH_PANEL[raw];
    if (!name) return;
    e.preventDefault();
    if (name === 'library') filterGroup = 'all';
    showPanel(name, { scroll: true, targetId: (raw === 'why' || raw === 'how') ? raw : null });
    if (raw === 'why') setHash('why');
    else if (raw === 'how') setHash('how');
  });

  window.addEventListener('hashchange', function () { syncFromHash(false); });
  window.addEventListener('popstate', function () { syncFromHash(false); });

  /* =========================================================
     LỘ TRÌNH HSK 3.0
     ========================================================= */
  var detailGroup = '1';
  var savedPlacement = Learn.state().placement;
  if (savedPlacement && LEVELS[savedPlacement.level]) detailGroup = savedPlacement.level;

  function renderRoad() {
    var host = document.getElementById('level-road');
    if (!host) return;
    host.innerHTML = Learn.GROUP_ORDER.map(function (g) {
      var L = LEVELS[g], gs = Learn.groupStats(g);
      var pct = gs.total ? Math.round(gs.done / gs.total * 100) : 0;
      var active = g === detailGroup;
      return '<button type="button" class="level-step' + (active ? ' active' : '') + '" role="tab" aria-selected="' + active + '"' +
        ' data-group="' + g + '" style="--ls-color:' + L.color + '">' +
        '<span class="ls-dot" aria-hidden="true"></span>' +
        '<span class="ls-band">' + esc(L.band) + '</span>' +
        '<span class="ls-name">' + esc(L.name) + ' <span class="zh">' + esc(L.zh) + '</span></span>' +
        '<span class="ls-words">+' + fmt(L.newWords) + ' từ · ' + gs.done + '/' + gs.total + ' bài</span>' +
        '<span class="ls-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
        '</button>';
    }).join('');
  }

  function renderDetail() {
    var host = document.getElementById('level-detail');
    if (!host) return;
    var g = detailGroup, L = LEVELS[g], gs = Learn.groupStats(g);
    var ls = Learn.lessonsOfGroup(g);
    var first = ls[0];
    var pct = gs.total ? Math.round(gs.done / gs.total * 100) : 0;
    var facts = [
      { b: '+' + fmt(L.newWords), s: g === '79' ? 'Từ mới (cả nhóm 7–9)' : 'Từ mới ở cấp này' },
      { b: fmt(L.cumWords), s: 'Từ vựng cộng dồn' },
      { b: fmt(L.readChars), s: 'Chữ Hán nhận đọc' },
      { b: fmt(L.handChars), s: 'Chữ Hán viết tay' },
      { b: fmt(L.grammar), s: 'Mẫu ngữ pháp cộng dồn' },
      { b: esc(L.hours), s: 'Thời lượng học ước tính' }
    ];
    var subs = '';
    if (L.sub) {
      subs = '<div class="level-sub">' + L.sub.map(function (s) {
        return '<span><strong class="zh">' + esc(s.zh) + '</strong> ' + esc(s.name) + ' — ' + esc(s.desc) + '</span>';
      }).join('') + '</div>';
    }
    host.innerHTML =
      '<div class="learn-card level-detail" style="--ld-color:' + L.color + '">' +
        '<div class="level-detail-top">' +
          '<h3>' + esc(L.name) + ' · ' + esc(L.tagline) + '</h3>' +
          '<span class="ld-tag zh">' + esc(L.zh) + ' · ' + esc(L.stage) + '</span>' +
          '<span class="learn-chip green">' + gs.done + '/' + gs.total + ' bài đã học · ' + pct + '%</span>' +
        '</div>' +
        '<p>' + esc(L.desc) + ' <strong>Kết quả:</strong> ' + esc(L.outcome) + '</p>' +
        '<div class="level-facts cols3">' + facts.map(function (f) {
          return '<div class="level-fact"><b>' + f.b + '</b><span>' + f.s + '</span></div>';
        }).join('') + '</div>' +
        '<div class="level-exam-box">' +
          '<div class="row">' + L.examParts.map(function (p) { return '<span class="learn-chip gold">' + esc(p) + '</span>'; }).join('') + '</div>' +
          '<div><strong>Bài thi:</strong> ' + esc(L.exam) + '</div>' +
          '<div><strong>Kỹ năng:</strong> ' + esc(L.skills) + '</div>' +
          '<div><strong>Viết:</strong> ' + esc(L.writeNote) + '</div>' +
          '<div><strong>Nói:</strong> ' + esc(L.speakNote) + '</div>' +
        '</div>' +
        subs +
        '<div class="level-sub" style="margin-top:12px">' +
          (first ? '<a class="btn btn-primary btn-sm" href="bai-hoc.html?bai=' + encodeURIComponent(first.id) + '">Học từ ' + esc(first.id) + ': ' + esc(first.title) + ' →</a>' : '') +
          '<a class="btn btn-ghost btn-sm" href="#library" data-filter-group="' + g + '">Xem ' + ls.length + ' bài của cấp này</a>' +
        '</div>' +
      '</div>';
  }

  var roadHost = document.getElementById('level-road');
  if (roadHost) {
    roadHost.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.level-step') : null;
      if (!btn) return;
      detailGroup = btn.getAttribute('data-group');
      renderRoad();
      renderDetail();
    });
  }
  var detailHost = document.getElementById('level-detail');
  if (detailHost) {
    detailHost.addEventListener('click', function (e) {
      var link = e.target.closest ? e.target.closest('[data-filter-group]') : null;
      if (!link) return;
      e.preventDefault();
      e.stopPropagation();
      setFilter(link.getAttribute('data-filter-group'));
      showPanel('library', { scroll: true });
    });
  }

  /* =========================================================
     THƯ VIỆN BÀI HỌC
     ========================================================= */
  var filterGroup = 'all';

  function cardHtml(l) {
    var res = Learn.lessonResult(l.id);
    var pct = res && res.total ? Math.round(res.score / res.total * 100) : 0;
    var g = Learn.groupOf(l);
    var L = LEVELS[g];
    var nVocab = (l.vocab || []).length, nGram = (l.grammar || []).length, nEx = (l.exercises || []).length;
    return '<a class="lesson-card' + (res && res.done ? ' done' : '') + '" href="bai-hoc.html?bai=' + encodeURIComponent(l.id) + '">' +
      '<div class="lc-top">' +
        '<span class="learn-chip"><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:' + L.color + '"></span>' + esc(L.name) + '</span>' +
        '<span class="lc-kind k-' + esc(l.kind) + '">' + esc(KIND_LABEL[l.kind] || l.kind) + '</span>' +
        (res && res.done ? '<span class="learn-chip green">✓ ' + pct + '%</span>' : '') +
      '</div>' +
      '<h3>' + esc(l.title) + '</h3>' +
      '<div class="lc-zh zh">' + esc(l.zh) + '</div>' +
      '<p class="lc-goal">' + esc(l.goal) + '</p>' +
      (res && res.done ? '<div class="lc-progress" aria-hidden="true"><i style="width:' + Math.max(8, pct) + '%"></i></div>' : '') +
      '<div class="lc-meta">' +
        '<span>' + nVocab + ' từ</span><span>' + nGram + ' ngữ pháp</span><span>' + nEx + ' bài tập</span><span>' + (l.minutes || 45) + ' phút</span>' +
      '</div>' +
      '<div class="lc-cta">' + (res && res.done ? 'Học lại' : 'Vào học') + ' <span aria-hidden="true">→</span></div>' +
    '</a>';
  }

  function renderFilter() {
    var host = document.getElementById('library-filter');
    if (!host) return;
    var html = '<button type="button" class="learn-chip-btn' + (filterGroup === 'all' ? ' active' : '') + '" data-filter="all">Tất cả (' + Learn.lessonList().length + ')</button>';
    Learn.GROUP_ORDER.forEach(function (g) {
      var L = LEVELS[g], gs = Learn.groupStats(g);
      if (!gs.total) return;
      html += '<button type="button" class="learn-chip-btn' + (filterGroup === g ? ' active' : '') + '" data-filter="' + g + '">' +
        esc(L.name) + ' (' + gs.done + '/' + gs.total + ')</button>';
    });
    host.innerHTML = html;
  }

  function renderCards() {
    var host = document.getElementById('lesson-cards');
    if (!host) return;
    var list = Learn.lessonList().filter(function (l) { return filterGroup === 'all' || Learn.groupOf(l) === filterGroup; });
    host.innerHTML = list.length ? list.map(cardHtml).join('') : '<div class="learn-empty">Chưa có bài học ở cấp này.</div>';
  }

  function setFilter(g) {
    filterGroup = g || 'all';
    renderFilter();
    renderCards();
  }

  var filterHost = document.getElementById('library-filter');
  if (filterHost) {
    filterHost.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-filter]') : null;
      if (b) setFilter(b.getAttribute('data-filter'));
    });
  }

  /* =========================================================
     TỔNG QUAN (panel mặc định dưới menu)
     ========================================================= */
  function renderOverview() {
    var cont = document.getElementById('overview-continue');
    var place = document.getElementById('overview-placement');
    var groups = document.getElementById('overview-groups');
    var list = Learn.lessonList();
    var state = Learn.state();
    var o = Learn.overallProgress();
    var pct = o.total ? Math.round(o.done / o.total * 100) : 0;
    var next = null;
    for (var i = 0; i < list.length; i++) {
      if (!(state.lessons[list[i].id] && state.lessons[list[i].id].done)) { next = list[i]; break; }
    }
    if (!next) next = list[list.length - 1];

    if (cont) {
      if (next) {
        var g = Learn.groupOf(next), GL = LEVELS[g];
        cont.innerHTML =
          '<div class="ov-kicker"><span class="zh" aria-hidden="true">学</span>Tiếp tục học</div>' +
          '<h3>' + esc(next.title) + '</h3>' +
          '<div class="ov-zh zh">' + esc(next.zh) + '</div>' +
          '<p>' + esc(next.goal) + '</p>' +
          '<div class="lc-meta">' +
            '<span class="learn-chip">' + esc(GL.name) + '</span>' +
            '<span>' + (next.vocab || []).length + ' từ</span><span>' + (next.grammar || []).length + ' ngữ pháp</span>' +
            '<span>' + (next.exercises || []).length + ' bài tập</span><span>' + (next.minutes || 45) + ' phút</span>' +
          '</div>' +
          '<div class="ov-progress"><div class="ov-progress-top"><span>Tiến độ toàn bộ học phần</span><b>' + o.done + '/' + o.total + ' bài · ' + pct + '%</b></div>' +
          '<div class="lc-progress" aria-hidden="true"><i style="width:' + Math.max(3, pct) + '%"></i></div></div>' +
          '<div class="ex-actions"><a class="btn btn-primary" href="bai-hoc.html?bai=' + encodeURIComponent(next.id) + '">' +
            (o.done ? 'Học tiếp ' : 'Bắt đầu ') + esc(next.id) + ' →</a>' +
          '<a class="btn btn-ghost" href="luyen-tap.html">Ôn từ vựng</a></div>';
      } else {
        cont.innerHTML = '<div class="ov-kicker">Tiếp tục học</div><p>Chưa có bài học.</p>';
      }
    }

    if (place) {
      var saved = state.placement;
      if (saved && saved.level && LEVELS[saved.level]) {
        var SL = LEVELS[saved.level], R = RESULT[saved.level];
        var ls = Learn.lessonsOfGroup(saved.level);
        var first = ls[0];
        place.innerHTML =
          '<div class="ov-kicker"><span class="zh" aria-hidden="true">测</span>Kết quả kiểm tra gần nhất</div>' +
          '<h3 style="color:' + SL.color + '">' + esc(R ? R.title : SL.name) + ' <span class="zh" style="font-size:.8em;color:var(--muted)">' + esc(SL.zh) + '</span></h3>' +
          '<div class="ov-score"><b>' + saved.score + '/' + saved.total + '</b> câu đúng' + (saved.total !== PQ.length ? ' (bài kiểm tra cũ)' : '') + '</div>' +
          '<p>' + esc(R ? R.msg : SL.desc) + '</p>' +
          '<div class="ex-actions">' +
            '<button type="button" class="btn btn-primary" data-goto="placement">Làm lại kiểm tra</button>' +
            (first ? '<a class="btn btn-ghost" href="bai-hoc.html?bai=' + encodeURIComponent(first.id) + '">Học ' + esc(first.id) + ' →</a>' : '') +
          '</div>';
      } else {
        place.innerHTML =
          '<div class="ov-kicker"><span class="zh" aria-hidden="true">测</span>Kiểm tra trình độ</div>' +
          '<h3>Chưa biết nên bắt đầu từ đâu?</h3>' +
          '<p>Bài kiểm tra ' + PQ.length + ' câu (ngân hàng 48 câu, 2 đề A/B) gồm 7 dạng câu, chia 4 dải từ HSK 1–2 đến HSK 7–9, giúp gợi ý cấp học phù hợp và lưu kết quả trên máy.</p>' +
          '<div class="pl-type-chips">' + ['Trắc nghiệm', 'Gõ pinyin', 'Điền từ', 'Sắp xếp câu', 'Chọn nhiều đáp án', 'Phát hiện lỗi ngữ pháp', 'Đọc hiểu'].map(function (t) {
            return '<span class="learn-chip">' + t + '</span>';
          }).join('') + '</div>' +
          '<div class="ex-actions"><button type="button" class="btn btn-primary" data-goto="placement">Bắt đầu kiểm tra →</button></div>';
      }
    }

    if (groups) {
      groups.innerHTML = Learn.GROUP_ORDER.map(function (g) {
        var L = LEVELS[g], gs = Learn.groupStats(g);
        var gp = gs.total ? Math.round(gs.done / gs.total * 100) : 0;
        return '<button type="button" class="ov-group" data-open-group="' + g + '" style="--gc:' + L.color + '">' +
          '<span class="ovg-top"><b>' + esc(L.name) + ' <span class="zh">' + esc(L.zh) + '</span></b><span>' + gs.done + '/' + gs.total + ' bài</span></span>' +
          '<span class="ovg-sub">' + esc(L.tagline) + '</span>' +
          '<span class="lc-progress" aria-hidden="true"><i style="width:' + Math.max(3, gp) + '%"></i></span>' +
          '</button>';
      }).join('');
    }
  }

  var overviewHost = panelEl('overview');
  if (overviewHost) {
    overviewHost.addEventListener('click', function (e) {
      var goto = e.target.closest ? e.target.closest('[data-goto]') : null;
      if (goto) { showPanel(goto.getAttribute('data-goto'), { scroll: true }); return; }
      var grp = e.target.closest ? e.target.closest('[data-open-group]') : null;
      if (grp) {
        detailGroup = grp.getAttribute('data-open-group');
        renderRoad(); renderDetail();
        showPanel('roadmap', { scroll: true });
      }
    });
  }

  /* =========================================================
     KHỞI TẠO
     ========================================================= */
  renderMenuMeta();
  renderRoad();
  renderDetail();
  renderFilter();
  renderCards();
  placementIntro();
  renderOverview();
  syncFromHash(true);
})();
