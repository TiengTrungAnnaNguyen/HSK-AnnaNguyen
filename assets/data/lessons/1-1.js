/* HSK+ Lesson 1-1 · Chào hỏi & giới thiệu bản thân */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-1'] = {
  id: '1-1', level: 1, order: 1, kind: 'lesson',
  title: 'Chào hỏi & giới thiệu bản thân',
  zh: '问候与自我介绍',
  goal: 'Chào hỏi đúng vai vế, giới thiệu tên – quốc tịch – nghề nghiệp và hỏi thông tin cơ bản của người khác.',
  minutes: 40,
  objectives: [
    'Phân biệt 你好 và 您好, dùng đúng với bạn bè và người lớn/thầy cô.',
    'Giới thiệu tên bằng 我叫… / 我是…, không dịch máy móc từ tiếng Việt.',
    'Hỏi tên, quốc tịch, nghề nghiệp bằng 什么, 哪国人, 吗 và 呢.',
    'Dùng 很 trước tính từ và trả lời câu hỏi Yes/No bằng 是 / 不是.'
  ],
  guide: [
    { h: 'Học theo trình tự giao tiếp thật',
      p: '<p>Lần đầu gặp một người, bạn sẽ đi qua 4 bước: <strong>chào → nói tên → giới thiệu quốc tịch/nghề → nói “rất vui được biết bạn”</strong>. Học trọn chuỗi này giúp bạn nhớ câu trong ngữ cảnh thay vì thuộc rời từng từ.</p>' },
    { h: '你好 khác 您好 thế nào?',
      p: '<p><strong>你好 nǐ hǎo</strong> dùng với bạn bè, người ngang hàng, người quen. <strong>您好 nín hǎo</strong> lịch sự hơn: 您 = 你 + 心 (chữ “tâm” ở dưới) — “bạn trong lòng tôi”, dùng với thầy cô, người lớn tuổi, khách hàng, người mới gặp ở nơi trang trọng.</p>' },
    { h: 'Đừng dịch từng chữ',
      p: '<p>“Tôi tên là Anna” nói <strong>我叫安娜</strong> (chữ 叫 nghĩa là “gọi”), không nói “我是名字安娜”. “Tôi là học sinh” nói <strong>我是学生</strong> — 是 nối hai thứ tương đương. Còn “Tôi rất vui” nói <strong>我很高兴</strong>, tuyệt đối không thêm 是.</p>' }
  ],
  memory: [
    '你好 = “bạn” + “tốt” → lời chào bạn tốt. 您 có thêm chữ 心 (trái tim) → kính trọng.',
    '我叫… = “tôi được gọi là…”. 我是 + nghề/quốc tịch = “tôi là…”.',
    '吗 ma biến câu kể thành câu hỏi Yes/No mà không đổi trật tự; 呢 ne hỏi ngược “còn bạn?”.',
    'Tự quay video 30 giây tự giới thiệu 5 câu mỗi ngày — nhớ câu nhanh hơn học thuộc lòng.'
  ],
  vocab: [
    { w: '你好', py: 'nǐ hǎo', vi: 'xin chào', pos: 'cảm thán', tip: '你 bạn + 好 tốt. Nói tự nhiên biến điệu: ní hǎo.', ex: { zh: '你好！我叫李明。', py: 'Nǐ hǎo! Wǒ jiào Lǐ Míng.', vi: 'Xin chào! Tôi tên là Lý Minh.' } },
    { w: '您好', py: 'nín hǎo', vi: 'xin chào (kính ngữ)', pos: 'cảm thán', tip: '您 = 你 + 心 (trái tim) → lịch sự, kính trọng.', ex: { zh: '老师，您好！', py: 'Lǎoshī, nín hǎo!', vi: 'Em chào thầy/cô ạ!' } },
    { w: '我', py: 'wǒ', vi: 'tôi, tớ', pos: 'đại từ', tip: 'Thanh 3. 我们 = chúng tôi (thêm 们).', ex: { zh: '我是越南人。', py: 'Wǒ shì Yuènánrén.', vi: 'Tôi là người Việt Nam.' } },
    { w: '你', py: 'nǐ', vi: 'bạn, cậu', pos: 'đại từ', tip: '你 = bạn; 您 = bạn (kính ngữ).', ex: { zh: '你是中国人吗？', py: 'Nǐ shì Zhōngguórén ma?', vi: 'Bạn là người Trung Quốc phải không?' } },
    { w: '叫', py: 'jiào', vi: 'gọi, tên là', pos: 'động từ', tip: 'Chữ 叫 có bộ 口 (miệng) → gọi bằng miệng.', ex: { zh: '我叫王芳。', py: 'Wǒ jiào Wáng Fāng.', vi: 'Tôi tên là Vương Phương.' } },
    { w: '什么', py: 'shénme', vi: 'cái gì, gì', pos: 'đại từ nghi vấn', tip: 'Nghĩa “gì”; 什么 + danh từ = “cái … gì”.', ex: { zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?' } },
    { w: '是', py: 'shì', vi: 'là', pos: 'động từ', tip: 'Nối danh từ với danh từ; phủ định 不是 bú shì.', ex: { zh: '他是我的老师。', py: 'Tā shì wǒ de lǎoshī.', vi: 'Thầy ấy là giáo viên của tôi.' } },
    { w: '人', py: 'rén', vi: 'người', pos: 'danh từ', tip: 'Nhìn chữ 人 giống hai chân người đang bước đi.', ex: { zh: '这里人很多。', py: 'Zhèlǐ rén hěn duō.', vi: 'Ở đây có nhiều người.' } },
    { w: '中国人', py: 'Zhōngguórén', vi: 'người Trung Quốc', pos: 'danh từ', tip: '中国 (Trung Quốc) + 人 (người) = người Trung Quốc.', ex: { zh: '我的朋友是中国人。', py: 'Wǒ de péngyou shì Zhōngguórén.', vi: 'Bạn tôi là người Trung Quốc.' } },
    { w: '越南人', py: 'Yuènánrén', vi: 'người Việt Nam', pos: 'danh từ', tip: '越南 (Việt Nam) + 人. 南 = phía nam.', ex: { zh: '我们都是越南人。', py: 'Wǒmen dōu shì Yuènánrén.', vi: 'Chúng tôi đều là người Việt Nam.' } },
    { w: '认识', py: 'rènshi', vi: 'biết, quen biết', pos: 'động từ', tip: 'Âm tiết 2 đọc nhẹ: rènshi. Dùng trong 很高兴认识你.', ex: { zh: '很高兴认识你！', py: 'Hěn gāoxìng rènshi nǐ!', vi: 'Rất vui được biết bạn!' } },
    { w: '很', py: 'hěn', vi: 'rất', pos: 'phó từ', tip: 'Đứng trước tính từ: 很好, 很高兴. Câu miêu tả thường cần 很.', ex: { zh: '我很高兴。', py: 'Wǒ hěn gāoxìng.', vi: 'Tôi rất vui.' } },
    { w: '高兴', py: 'gāoxìng', vi: 'vui, vui mừng', pos: 'tính từ', tip: '高 cao + 兴 hứng khởi → tâm trạng “cao hứng” → vui.', ex: { zh: '今天我很高兴。', py: 'Jīntiān wǒ hěn gāoxìng.', vi: 'Hôm nay tôi rất vui.' } },
    { w: '吗', py: 'ma', vi: 'trợ từ nghi vấn (phải không?)', pos: 'trợ từ', tip: 'Đặt cuối câu kể để tạo câu hỏi Yes/No; đọc thanh nhẹ.', ex: { zh: '你是老师吗？', py: 'Nǐ shì lǎoshī ma?', vi: 'Bạn là giáo viên phải không?' } },
    { w: '呢', py: 'ne', vi: 'còn…? (trợ từ hỏi ngược)', pos: 'trợ từ', tip: 'Đặt sau danh từ/đại từ: 你呢？ = còn bạn?', ex: { zh: '我是学生，你呢？', py: 'Wǒ shì xuésheng, nǐ ne?', vi: 'Tôi là học sinh, còn bạn?' } },
    { w: '老师', py: 'lǎoshī', vi: 'giáo viên, thầy cô', pos: 'danh từ', tip: '老 (lão, kính xưng) + 师 (người thầy) → giáo viên.', ex: { zh: '王老师是我们的汉语老师。', py: 'Wáng lǎoshī shì wǒmen de Hànyǔ lǎoshī.', vi: 'Cô Vương là giáo viên tiếng Hán của chúng tôi.' } },
    { w: '学生', py: 'xuésheng', vi: 'học sinh, sinh viên', pos: 'danh từ', tip: '学 học + 生 người → người học. 生 đọc nhẹ: xuésheng.', ex: { zh: '我是学生。', py: 'Wǒ shì xuésheng.', vi: 'Tôi là học sinh/sinh viên.' } },
    { w: '朋友', py: 'péngyou', vi: 'bạn bè', pos: 'danh từ', tip: '朋 + 友 đều ghép từ “bạn”; 友 đọc nhẹ: péngyou.', ex: { zh: '他是我的好朋友。', py: 'Tā shì wǒ de hǎo péngyou.', vi: 'Anh ấy là bạn tốt của tôi.' } }
  ],
  grammar: [
    { title: 'Giới thiệu tên: 我叫… / 我是…',
      pattern: '我叫 + [Tên]  ／  我是 + [Tên]',
      explain: '<p><strong>叫</strong> nghĩa gốc là “gọi”: 我叫安娜 = “tôi được gọi là Anna”. <strong>我是…</strong> dùng để xác nhận danh tính hoặc giới thiệu người khác. Cả hai đều đúng khi nói tên; <strong>không</strong> dùng 我叫 + nghề nghiệp.</p>',
      examples: [
        { zh: '我叫安娜。', py: 'Wǒ jiào Ānnà.', vi: 'Tôi tên là Anna.' },
        { zh: '我是安娜。', py: 'Wǒ shì Ānnà.', vi: 'Tôi là Anna.' },
        { zh: '他叫大卫，是我的朋友。', py: 'Tā jiào Dàwèi, shì wǒ de péngyou.', vi: 'Anh ấy tên là David, là bạn của tôi.' }
      ],
      mistake: 'Không nói 我是名字安娜 hay 我叫老师. Muốn nói nghề nghiệp phải dùng 是: 我是老师.' },
    { title: '是 và phủ định 不是; câu hỏi …吗？',
      pattern: 'A + 是 + B  ／  A + 不是 + B  ／  A + 是 + B + 吗？',
      explain: '<p>是 nối hai thực thể tương đương (“A là B”). Phủ định đổi 是 thành <strong>不是 bú shì</strong>. Thêm <strong>吗</strong> cuối câu để hỏi; trả lời ngắn bằng 是 / 不是.</p>',
      examples: [
        { zh: '你是学生吗？ — 是，我是学生。', py: 'Nǐ shì xuésheng ma? — Shì, wǒ shì xuésheng.', vi: 'Bạn là học sinh phải không? — Vâng, tôi là học sinh.' },
        { zh: '他不是老师。', py: 'Tā bú shì lǎoshī.', vi: 'Anh ấy không phải giáo viên.' },
        { zh: '你是越南人吗？ — 不是，我是中国人。', py: 'Nǐ shì Yuènánrén ma? — Bú shì, wǒ shì Zhōngguórén.', vi: 'Bạn là người Việt Nam à? — Không, tôi là người Trung Quốc.' }
      ],
      mistake: 'Không dùng 是 trước tính từ: nói 我很好, KHÔNG nói 我是很好.' },
    { title: 'Câu miêu tả với 很 + tính từ',
      pattern: 'Chủ ngữ + 很 + tính từ',
      explain: '<p>Trong câu trần thuật miêu tả, tính từ làm vị ngữ thường đi với <strong>很</strong>. 很 ở đây có thể nhạt nghĩa (“khá/rất”), và quan trọng hơn là tạo nhịp câu tự nhiên. Không cần 是.</p>',
      examples: [
        { zh: '我很高兴。', py: 'Wǒ hěn gāoxìng.', vi: 'Tôi rất vui.' },
        { zh: '王老师很好。', py: 'Wáng lǎoshī hěn hǎo.', vi: 'Cô Vương rất tốt.' },
        { zh: '他很高兴认识你。', py: 'Tā hěn gāoxìng rènshi nǐ.', vi: 'Anh ấy rất vui được biết bạn.' }
      ],
      mistake: 'Nói 我高兴 nghe như câu chưa xong; hãy nói 我很高兴. Không thêm 是.' },
    { title: 'Hỏi ngược với 呢',
      pattern: 'Danh từ / đại từ + 呢？',
      explain: '<p><strong>呢</strong> dùng để hỏi lại cùng câu hỏi vừa rồi với đối tượng khác: “còn … thì sao?”. Rất tiện khi giữ cuộc hội thoại tiếp diễn.</p>',
      examples: [
        { zh: '我是学生，你呢？', py: 'Wǒ shì xuésheng, nǐ ne?', vi: 'Tôi là học sinh, còn bạn?' },
        { zh: '我很好，你呢？', py: 'Wǒ hěn hǎo, nǐ ne?', vi: 'Tôi khỏe, còn bạn?' }
      ],
      mistake: 'Không dùng 吗 và 呢 cùng lúc trong một câu hỏi.' },
    { title: 'Hỏi quốc tịch: 哪国人？',
      pattern: '你是哪国人？ — 我是 + [Tên nước] + 人',
      explain: '<p><strong>哪</strong> (nǎ) = nào; 哪国 = nước nào; 哪国人 = người nước nào. Trả lời bằng tên nước + 人: 越南人, 中国人, 美国人…</p>',
      examples: [
        { zh: '你是哪国人？ — 我是越南人。', py: 'Nǐ shì nǎ guó rén? — Wǒ shì Yuènánrén.', vi: 'Bạn là người nước nào? — Tôi là người Việt Nam.' },
        { zh: '他是哪国人？ — 他是中国人。', py: 'Tā shì nǎ guó rén? — Tā shì Zhōngguórén.', vi: 'Anh ấy là người nước nào? — Anh ấy là người Trung Quốc.' }
      ],
      mistake: 'Không nói 你是哪国人吗 (đã có từ nghi vấn 哪 thì không thêm 吗).' }
  ],
  dialogue: {
    title: 'Lần đầu gặp nhau ở lớp tiếng Trung',
    context: 'Anna là sinh viên Việt Nam, gặp Lý Minh – sinh viên Trung Quốc – trước giờ học.',
    lines: [
      { who: 'Anna', zh: '你好！我叫安娜。我是越南人。', py: 'Nǐ hǎo! Wǒ jiào Ānnà. Wǒ shì Yuènánrén.', vi: 'Xin chào! Tôi tên là Anna. Tôi là người Việt Nam.' },
      { who: 'Lý Minh', zh: '你好，安娜！我叫李明。我是中国人。', py: 'Nǐ hǎo, Ānnà! Wǒ jiào Lǐ Míng. Wǒ shì Zhōngguórén.', vi: 'Chào Anna! Tôi tên là Lý Minh. Tôi là người Trung Quốc.' },
      { who: 'Anna', zh: '很高兴认识你！', py: 'Hěn gāoxìng rènshi nǐ!', vi: 'Rất vui được biết bạn!' },
      { who: 'Lý Minh', zh: '我也很高兴认识你！你是学生吗？', py: 'Wǒ yě hěn gāoxìng rènshi nǐ! Nǐ shì xuésheng ma?', vi: 'Tôi cũng rất vui được biết bạn! Bạn là sinh viên phải không?' },
      { who: 'Anna', zh: '是，我是学生。你呢？', py: 'Shì, wǒ shì xuésheng. Nǐ ne?', vi: 'Vâng, tôi là sinh viên. Còn bạn?' },
      { who: 'Lý Minh', zh: '我也是学生。我的老师是王老师。', py: 'Wǒ yě shì xuésheng. Wǒ de lǎoshī shì Wáng lǎoshī.', vi: 'Tôi cũng là sinh viên. Giáo viên của tôi là cô Vương.' },
      { who: 'Anna', zh: '王老师很好。', py: 'Wáng lǎoshī hěn hǎo.', vi: 'Cô Vương rất tốt.' },
      { who: 'Lý Minh', zh: '是，她很好。明天见！', py: 'Shì, tā hěn hǎo. Míngtiān jiàn!', vi: 'Đúng, cô ấy rất tốt. Hẹn ngày mai gặp lại!' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“您好” khác “你好” chủ yếu ở điểm nào?', options: ['Lịch sự, kính trọng hơn', 'Nghĩa là “tạm biệt”', 'Dùng cho nhiều người', 'Là câu hỏi'], answer: 0, explain: '您 = 你 + 心 (trái tim) → cách nói kính trọng với người lớn, thầy cô, khách.' },
    { type: 'choice', q: 'Chọn câu đúng để nói “Tôi tên là Anna.”', options: ['我叫安娜。', '我是叫安娜。', '我叫是安娜。', '我是名字安娜。'], answer: 0, explain: '我叫 + tên là mẫu tự giới thiệu tên tự nhiên nhất. 叫 nghĩa “được gọi là”.' },
    { type: 'fill', q: 'Điền động từ còn thiếu: 我___越南人。 (Tôi là người Việt Nam.)', hint: 'động từ “là”', accept: ['是'], answer: '是', explain: 'Câu “A là B” dùng 是: 我是越南人。' },
    { type: 'choice', q: 'Câu nào đúng để nói “Tôi là học sinh.”?', options: ['我是学生。', '我学生是。', '我是学生吗。', '我在学生。'], answer: 0, explain: 'Trật tự: Chủ ngữ + 是 + danh từ. 吗 biến thành câu hỏi nên không hợp ở đây.' },
    { type: 'order', q: 'Sắp xếp các từ thành câu “Rất vui được biết bạn!”', tokens: ['我', '很', '高兴', '认识', '你'], explain: '我很高兴认识你！ — 很 + tính từ 高兴 + động từ 认识 + tân ngữ 你.' },
    { type: 'choice', q: 'Chọn từ điền vào chỗ trống: 你是老师___？ (Bạn là giáo viên phải không?)', options: ['吗', '呢', '很', '是'], answer: 0, explain: '吗 đặt cuối câu kể để tạo câu hỏi Yes/No. 呢 dùng để hỏi ngược “còn…?”.' },
    { type: 'fill', q: 'Điền trợ từ: 我是学生，你___？ (Tôi là học sinh, còn bạn?)', hint: 'trợ từ hỏi ngược', accept: ['呢'], answer: '呢', explain: '呢 sau đại từ dùng để hỏi lại: 你呢？ = còn bạn?' },
    { type: 'listen', audio: '你好！我叫王芳。我是中国人。', q: 'Nghe và chọn thông tin đúng.', options: ['Cô ấy tên Vương Phương, là người Trung Quốc.', 'Cô ấy tên Vương Phương, là người Việt Nam.', 'Anh ấy tên Vương Phương, là giáo viên.', 'Cô ấy tên Vương Phương, là học sinh.'], answer: 0, explain: '我叫王芳 (tôi tên Vương Phương) + 我是中国人 (tôi là người Trung Quốc).' },
    { type: 'choice', q: '“Anh ấy là giáo viên của tôi.” Dịch đúng là:', options: ['他是我的老师。', '他是我老师是。', '我的老师是他是。', '他是老师我吗。'], answer: 0, explain: '我的老师 = giáo viên của tôi; cả câu: 他是我的老师。' },
    { type: 'fill', q: 'Dịch sang tiếng Trung: “Tôi là người Việt Nam.”', hint: 'Tôi 我 · là 是 · người Việt Nam 越南人', accept: ['我是越南人'], answer: '我是越南人', explain: '我是越南人。 — không cần thêm từ nào khác.' }
  ]
};
