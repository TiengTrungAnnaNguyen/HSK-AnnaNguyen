/* HSK+ Lesson 1-3 · Gia đình & tuổi tác */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-3'] = {
  id: '1-3', level: 1, order: 3, kind: 'lesson',
  title: 'Gia đình & tuổi tác',
  zh: '家庭与年龄',
  goal: 'Giới thiệu các thành viên trong gia đình, nói tuổi và hỏi số người, tuổi của người khác một cách tự nhiên.',
  minutes: 40,
  objectives: [
    'Dùng 有 / 没有 để nói sở hữu và số lượng thành viên.',
    'Gọi đúng tên anh, chị, em trai, em gái, con trai, con gái.',
    'Hỏi tuổi bằng 几岁 (trẻ nhỏ) và 多大 (người lớn), trả lời với 今年…岁.',
    'Dùng 的 nối quan hệ sở hữu và biết khi nào có thể lược 的.'
  ],
  guide: [
    { h: 'Giới thiệu gia đình theo lối “tổng → chi tiết”',
      p: '<p>Đừng liệt kê rời rạc. Hãy mở đầu bằng số người: <strong>我家有四口人。</strong> rồi kể từng thành viên: <strong>爸爸、妈妈、姐姐和我。</strong> Cuối cùng thêm một câu cảm xúc: <strong>我很爱我的家。</strong> Cấu trúc này dùng được cho mọi bài nói về gia đình.</p>' },
    { h: 'Phân biệt anh/chị/em trong tiếng Trung',
      p: '<p>Tiếng Trung phân biệt <strong>tuổi</strong> và <strong>giới tính</strong>: 哥哥 = anh trai, 弟弟 = em trai, 姐姐 = chị gái, 妹妹 = em gái. Với người ngoài, trẻ tuổi thường được gọi kèm họ + 哥哥/姐姐 để thể hiện thân thiết, lịch sự (ví dụ 王大哥? 王姐? — bài sau). Trong gia đình, 爸爸/妈妈 thường dùng để gọi trực tiếp.</p>' },
    { h: 'Văn hóa hỏi tuổi',
      p: '<p>Người Việt và người Trung đều hay hỏi tuổi để chọn cách xưng hô. Với <strong>trẻ nhỏ</strong> hỏi <strong>你几岁？</strong>; với <strong>người lớn</strong> dùng <strong>你今年多大？</strong> (lịch sự hơn: 您今年多大？). Hỏi người già có thể nói 您今年多大年纪？ — nhưng tránh hỏi tuổi phụ nữ trung niên nếu không thân.</p>' }
  ],
  memory: [
    'Chữ 女 (nữ) xuất hiện trong 妈, 姐, 妹, 好 — tất cả đều gắn với người nữ trong nhà.',
    '爸妈 gần âm “ba má” của tiếng Việt — cặp đôi dễ nhớ nhất trong bài.',
    '有 = 𠂇 (tay) + 月 (thịt) → có gì trong tay; phủ định luôn là 没有, không nói 不有.',
    '几岁 = hỏi trẻ nhỏ; 多大 = hỏi người lớn; 几口人 = hỏi nhà có mấy người (口 = miệng, “mấy nhân khẩu”).'
  ],
  vocab: [
    { w: '家', py: 'jiā', vi: 'nhà, gia đình', pos: 'danh từ', tip: 'Bộ 宀 (mái nhà) trên 豕 (con lợn) — xưa nhà có lợn mới là “nhà”.', ex: { zh: '我家有四口人。', py: 'Wǒ jiā yǒu sì kǒu rén.', vi: 'Nhà tôi có bốn người.' } },
    { w: '有', py: 'yǒu', vi: 'có', pos: 'động từ', tip: '有 = 𠂇 (tay) + 月 (thịt) → có trong tay. Phủ định: 没有.', ex: { zh: '我有一个姐姐。', py: 'Wǒ yǒu yí ge jiějie.', vi: 'Tôi có một chị gái.' } },
    { w: '没有', py: 'méiyǒu', vi: 'không có', pos: 'động từ', tip: '没 méi + 有. Luôn dùng 没有, không nói 不有.', ex: { zh: '我没有妹妹。', py: 'Wǒ méiyǒu mèimei.', vi: 'Tôi không có em gái.' } },
    { w: '爸爸', py: 'bàba', vi: 'bố, ba', pos: 'danh từ', tip: 'Âm tiết 2 thanh nhẹ: bàba. Gần âm “ba” tiếng Việt.', ex: { zh: '我爸爸是医生。', py: 'Wǒ bàba shì yīshēng.', vi: 'Bố tôi là bác sĩ.' } },
    { w: '妈妈', py: 'māma', vi: 'mẹ, má', pos: 'danh từ', tip: 'Thanh nhẹ ở âm tiết 2: māma. Gần âm “má”.', ex: { zh: '我妈妈是老师。', py: 'Wǒ māma shì lǎoshī.', vi: 'Mẹ tôi là giáo viên.' } },
    { w: '哥哥', py: 'gēge', vi: 'anh trai', pos: 'danh từ', tip: '哥 = 可 + 可? nét chồng nhau; âm tiết 2 nhẹ: gēge.', ex: { zh: '我哥哥今年二十岁。', py: 'Wǒ gēge jīnnián èrshí suì.', vi: 'Anh trai tôi năm nay 20 tuổi.' } },
    { w: '弟弟', py: 'dìdi', vi: 'em trai', pos: 'danh từ', tip: 'Thanh 4 ở âm tiết đầu; đọc nhẹ âm sau: dìdi.', ex: { zh: '弟弟喜欢打篮球。', py: 'Dìdi xǐhuan dǎ lánqiú.', vi: 'Em trai tôi thích chơi bóng rổ.' } },
    { w: '姐姐', py: 'jiějie', vi: 'chị gái', pos: 'danh từ', tip: 'Thanh 3 + thanh nhẹ: jiějie (không biến điệu vì âm sau nhẹ).', ex: { zh: '我姐姐在北京工作。', py: 'Wǒ jiějie zài Běijīng gōngzuò.', vi: 'Chị gái tôi làm việc ở Bắc Kinh.' } },
    { w: '妹妹', py: 'mèimei', vi: 'em gái', pos: 'danh từ', tip: 'Thanh 4 + thanh nhẹ. Đối lập với 姐姐.', ex: { zh: '妹妹是学生。', py: 'Mèimei shì xuésheng.', vi: 'Em gái tôi là học sinh.' } },
    { w: '儿子', py: 'érzi', vi: 'con trai', pos: 'danh từ', tip: '儿 ér (con) + 子 zi (hậu tố, đọc nhẹ).', ex: { zh: '他有一个儿子。', py: 'Tā yǒu yí ge érzi.', vi: 'Anh ấy có một cậu con trai.' } },
    { w: '女儿', py: 'nǚ’ér', vi: 'con gái', pos: 'danh từ', tip: '女 nǚ (nữ) + 儿 ér (con) → con gái.', ex: { zh: '女儿今年五岁。', py: 'Nǚ’ér jīnnián wǔ suì.', vi: 'Con gái năm nay 5 tuổi.' } },
    { w: '今年', py: 'jīnnián', vi: 'năm nay', pos: 'danh từ', tip: '今 này + 年 năm → năm nay. 去年 = năm ngoái, 明年 = năm sau.', ex: { zh: '今年我十八岁。', py: 'Jīnnián wǒ shíbā suì.', vi: 'Năm nay tôi 18 tuổi.' } },
    { w: '岁', py: 'suì', vi: 'tuổi', pos: 'lượng từ', tip: 'Số + 岁 = … tuổi. 你几岁？ / 他多大？', ex: { zh: '你妹妹几岁？', py: 'Nǐ mèimei jǐ suì?', vi: 'Em gái bạn mấy tuổi?' } },
    { w: '几', py: 'jǐ', vi: 'mấy, bao nhiêu', pos: 'đại từ nghi vấn', tip: 'Hỏi số nhỏ: 几口人, 几个哥哥, 几岁.', ex: { zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?' } },
    { w: '口', py: 'kǒu', vi: 'miệng; lượng từ cho người trong nhà', pos: 'lượng từ / danh từ', tip: '口 = cái miệng → “miệng ăn”, đếm người trong gia đình: 四口人.', ex: { zh: '我家有五口人。', py: 'Wǒ jiā yǒu wǔ kǒu rén.', vi: 'Nhà tôi có năm người.' } },
    { w: '多', py: 'duō', vi: 'nhiều; (多大 = bao lớn/tuổi)', pos: 'tính từ / phó từ', tip: '多 + 大 = to/lớn đến mức nào → hỏi tuổi người lớn.', ex: { zh: '你今年多大？', py: 'Nǐ jīnnián duō dà?', vi: 'Năm nay bạn bao nhiêu tuổi?' } },
    { w: '大', py: 'dà', vi: 'to, lớn', pos: 'tính từ', tip: 'Đối lập 小 xiǎo (nhỏ). 多大 = bao nhiêu tuổi.', ex: { zh: '中国很大。', py: 'Zhōngguó hěn dà.', vi: 'Trung Quốc rất rộng lớn.' } },
    { w: '和', py: 'hé', vi: 'và, với', pos: 'liên từ', tip: 'Nối danh từ/danh từ: 爸爸和妈妈; 我和你 = tôi và bạn.', ex: { zh: '我和妹妹都是学生。', py: 'Wǒ hé mèimei dōu shì xuésheng.', vi: 'Tôi và em gái đều là học sinh.' } }
  ],
  grammar: [
    { title: '有 / 没有 — sở hữu và tồn tại',
      pattern: 'Chủ ngữ + 有 + tân ngữ  ／  Chủ ngữ + 没有 + tân ngữ',
      explain: '<p><strong>有</strong> nói “có”; phủ định bắt buộc dùng <strong>没有</strong> (không dùng 不有). Câu hỏi: <strong>有…吗？</strong> hoặc dùng 几. Lưu ý: 有 + danh từ chỉ người/vật (我有哥哥), còn 是 dùng để định danh (我哥哥是老师).</p>',
      examples: [
        { zh: '我有一个姐姐，没有哥哥。', py: 'Wǒ yǒu yí ge jiějie, méiyǒu gēge.', vi: 'Tôi có một chị gái, không có anh trai.' },
        { zh: '你有妹妹吗？ — 没有。', py: 'Nǐ yǒu mèimei ma? — Méiyǒu.', vi: 'Bạn có em gái không? — Không có.' },
        { zh: '他没有儿子，有一个女儿。', py: 'Tā méiyǒu érzi, yǒu yí ge nǚ’ér.', vi: 'Anh ấy không có con trai, có một cô con gái.' }
      ],
      mistake: 'Không nói 我不有妹妹; phải nói 我没有妹妹.' },
    { title: '几 + lượng từ và cách đếm người trong nhà',
      pattern: '几 + lượng từ + danh từ  ／  几 口 人',
      explain: '<p><strong>几</strong> hỏi số lượng nhỏ (thường dưới 10) và phải đi với lượng từ. Đếm thành viên gia đình dùng lượng từ <strong>口</strong>: 四口人, 五口人. Đếm anh/chị/em hoặc đồ vật dùng <strong>个</strong>: 两个哥哥, 三个苹果.</p>',
      examples: [
        { zh: '你家有几口人？ — 我家有四口人。', py: 'Nǐ jiā yǒu jǐ kǒu rén? — Wǒ jiā yǒu sì kǒu rén.', vi: 'Nhà bạn có mấy người? — Nhà tôi có bốn người.' },
        { zh: '你有几个哥哥？ — 我有两个哥哥。', py: 'Nǐ yǒu jǐ ge gēge? — Wǒ yǒu liǎng ge gēge.', vi: 'Bạn có mấy anh trai? — Tôi có hai anh trai.' },
        { zh: '她家只有一个女儿。', py: 'Tā jiā zhǐ yǒu yí ge nǚ’ér.', vi: 'Nhà cô ấy chỉ có một cô con gái.' }
      ],
      mistake: 'Không nói 四口个人 hay 四个口人; nói 四口人或四个人 (nghĩa hơi khác: 4 người nói chung).' },
    { title: 'Hỏi tuổi: 几岁 / 多大',
      pattern: '你几岁？ (trẻ nhỏ)  ／  你今年多大？ (người lớn) — 我今年 + số + 岁',
      explain: '<p>Trẻ nhỏ dùng <strong>几岁</strong>; người lớn dùng <strong>多大</strong> (không cần 岁 trong câu hỏi nhưng câu trả lời có 岁). Thêm 今年 để nói tuổi hiện tại. Với người lớn tuổi, thêm 您 cho lịch sự.</p>',
      examples: [
        { zh: '你妹妹几岁？ — 她今年五岁。', py: 'Nǐ mèimei jǐ suì? — Tā jīnnián wǔ suì.', vi: 'Em gái bạn mấy tuổi? — Cô bé năm nay 5 tuổi.' },
        { zh: '您今年多大？ — 我今年二十五岁。', py: 'Nín jīnnián duō dà? — Wǒ jīnnián èrshíwǔ suì.', vi: 'Năm nay bác bao nhiêu tuổi? — Năm nay cháu 25 tuổi.' }
      ],
      mistake: 'Không dùng 几多岁; 多大 không đi với 岁 khi hỏi (nói 多大, không nói 多大岁).' },
    { title: '的 nối sở hữu — và khi nào lược 的',
      pattern: 'Người sở hữu + 的 + danh từ  ／  Ổn: 我(的)妈妈, 我(的)家',
      explain: '<p><strong>的 de</strong> nối người sở hữu với vật được sở hữu: 我的书 = sách của tôi. Với danh từ chỉ người thân, <strong>的 thường được lược</strong> cho tự nhiên: 我妈妈, 我哥哥, 我家 — nói 我的妈妈 vẫn đúng nhưng nhấn mạnh hơn.</p>',
      examples: [
        { zh: '这是我的书。', py: 'Zhè shì wǒ de shū.', vi: 'Đây là sách của tôi.' },
        { zh: '我爸爸是老师。', py: 'Wǒ bàba shì lǎoshī.', vi: 'Bố tôi là giáo viên.' },
        { zh: '他的女儿是我的朋友。', py: 'Tā de nǚ’ér shì wǒ de péngyou.', vi: 'Con gái anh ấy là bạn của tôi.' }
      ],
      mistake: 'Không được bỏ 的 trước danh từ không phải người thân: 我的书 KHÔNG nói 我书.' }
  ],
  dialogue: {
    title: 'Xem ảnh gia đình',
    context: 'Anna hỏi Lý Minh về gia đình cậu ấy.',
    lines: [
      { who: 'Anna', zh: '小明，你家有几口人？', py: 'Xiǎomíng, nǐ jiā yǒu jǐ kǒu rén?', vi: 'Tiểu Minh, nhà bạn có mấy người?' },
      { who: 'Lý Minh', zh: '我家有五口人：爸爸、妈妈、哥哥、妹妹和我。', py: 'Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, gēge, mèimei hé wǒ.', vi: 'Nhà tôi có 5 người: bố, mẹ, anh trai, em gái và tôi.' },
      { who: 'Anna', zh: '你有妹妹吗？她今年几岁？', py: 'Nǐ yǒu mèimei ma? Tā jīnnián jǐ suì?', vi: 'Bạn có em gái à? Năm nay em ấy mấy tuổi?' },
      { who: 'Lý Minh', zh: '有，她今年十二岁。', py: 'Yǒu, tā jīnnián shí’èr suì.', vi: 'Có, em ấy năm nay 12 tuổi.' },
      { who: 'Anna', zh: '你哥哥呢？他多大了？', py: 'Nǐ gēge ne? Tā duō dà le?', vi: 'Còn anh trai bạn? Anh ấy bao nhiêu tuổi?' },
      { who: 'Lý Minh', zh: '他今年二十二岁，在北京工作。', py: 'Tā jīnnián èrshí’èr suì, zài Běijīng gōngzuò.', vi: 'Anh ấy năm nay 22 tuổi, làm việc ở Bắc Kinh.' },
      { who: 'Anna', zh: '你家真好！你家有几口人？', py: 'Nǐ jiā zhēn hǎo! Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn thật hạnh phúc! Nhà bạn có mấy người?' },
      { who: 'Lý Minh', zh: '谢谢！我家有四口人：爸爸、妈妈、姐姐和我。', py: 'Xièxie! Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', vi: 'Cảm ơn! Nhà tôi có bốn người: bố, mẹ, chị gái và tôi.' }
    ]
  },
  exercises: [
    { type: 'fill', q: 'Điền từ còn thiếu: 我___有哥哥。 (Tôi không có anh trai.)', hint: 'phủ định của 有', accept: ['没'], answer: '没', explain: 'Phủ định của 有 luôn là 没有 (không nói 不有).' },
    { type: 'choice', q: 'Chọn cách nói đúng: 你家有几口人？ — 我家有___。', options: ['四口人', '四个口人', '四口', '四人口'], answer: 0, explain: 'Đếm người trong gia đình: số + 口 + 人 → 四口人.' },
    { type: 'choice', q: '“Em gái tôi năm nay 5 tuổi.” nói thế nào?', options: ['我妹妹今年五岁。', '我妹妹今天五岁。', '我妹妹是五岁今年。', '我妹妹五岁年今。'], answer: 0, explain: '今年 (năm nay) + 五岁 (5 tuổi); câu miêu tả tuổi không cần 是.' },
    { type: 'choice', q: '“Anh trai tôi năm nay 20 tuổi.” nói thế nào?', options: ['我哥哥今年二十岁。', '我哥哥今天二十岁。', '我哥哥是二十岁今年。', '我今年哥哥二十岁。'], answer: 0, explain: '我哥哥 + 今年 + 二十岁.' },
    { type: 'order', q: 'Sắp xếp thành câu “Mẹ bạn năm nay bao nhiêu tuổi?”', tokens: ['你', '妈妈', '今年', '多大'], explain: '你妈妈今年多大？ — 多大 dùng hỏi tuổi người lớn.' },
    { type: 'listen', audio: '我有一个哥哥，没有妹妹。', q: 'Nghe và chọn nội dung đúng.', options: ['Tôi có một anh trai, không có em gái.', 'Tôi có một em trai, không có chị gái.', 'Tôi có một chị gái và một em gái.', 'Tôi không có anh trai.'], answer: 0, explain: '哥哥 = anh trai; 没有妹妹 = không có em gái.' },
    { type: 'fill', q: 'Điền từ vào chỗ trống: 你妹妹几___？ (Em gái bạn mấy tuổi?)', hint: 'từ “tuổi”', accept: ['岁'], answer: '岁', explain: '几岁 = mấy tuổi (hỏi trẻ nhỏ).' },
    { type: 'fill', q: 'Điền trợ từ sở hữu: 这是我___书。 (Đây là sách của tôi.)', hint: 'de', accept: ['的'], answer: '的', explain: 'Trước danh từ không phải người thân phải có 的: 我的书.' },
    { type: 'choice', q: '“妹妹” nghĩa là gì?', options: ['Em gái', 'Chị gái', 'Em trai', 'Anh trai'], answer: 0, explain: '妹妹 mèimei = em gái; 姐姐 = chị gái; 弟弟 = em trai; 哥哥 = anh trai.' },
    { type: 'fill', q: 'Dịch sang tiếng Trung: “Tôi có một chị gái.”', hint: '我 · có 有 · một 一个 · chị gái 姐姐', accept: ['我有一个姐姐'], answer: '我有一个姐姐', explain: '我有 + 一个 + 姐姐 → 我有一个姐姐。' }
  ]
};
