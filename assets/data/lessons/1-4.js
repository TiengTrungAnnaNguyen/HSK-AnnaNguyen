/* HSK+ Lesson 1-4 · Ăn uống & mua sắm */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-4'] = {
  id: '1-4', level: 1, order: 4, kind: 'lesson',
  title: 'Ăn uống & mua sắm',
  zh: '饮食与购物',
  goal: 'Gọi món, nói mình muốn ăn/uống gì, hỏi giá và mua đồ với lượng từ cơ bản.',
  minutes: 45,
  objectives: [
    'Dùng 想 + động từ và 要 + danh từ để gọi món, mua hàng, từ chối lịch sự.',
    'Hỏi giá bằng 多少钱 / 几块钱 và trả lời với 块.',
    'Dùng đúng lượng từ 个, 本, 杯 và số 两 trước lượng từ.',
    'Đặt câu hỏi lựa chọn với 还是 (A 还是 B?).'
  ],
  guide: [
    { h: 'Một bữa ăn tiếng Trung gồm những từ gì?',
      p: '<p>Nhóm từ cốt lõi: đồ ăn <strong>米饭</strong> (cơm), <strong>面条</strong> (mì), <strong>饺子</strong> (sủi cảo), <strong>菜</strong> (món ăn/rau), <strong>肉</strong> (thịt), <strong>鸡蛋</strong> (trứng), <strong>水果</strong> (hoa quả); đồ uống <strong>茶</strong>, <strong>水</strong>. Động từ: <strong>吃</strong>, <strong>喝</strong>, <strong>买</strong>. Ghép được ngay: 吃米饭, 吃饺子, 喝茶, 买水果.</p>' },
    { h: 'Hai động từ “muốn”: 想 và 要',
      p: '<p><strong>想 + động từ</strong> = muốn làm gì (我想吃面条). <strong>要 + danh từ</strong> = muốn lấy/mua cái gì, dùng khi gọi món hoặc mua (我要一杯茶). Phủ định: 不想… / 不要. Khi gọi món, 我要… gọn và tự nhiên; thêm 请 hoặc 谢谢 cho lịch sự.</p>' },
    { h: 'Mẹo hỏi giá và trả lời',
      p: '<p>Hỏi giá: <strong>…多少钱？</strong> (多少 = bao nhiêu, dùng cho mọi con số). Với số nhỏ có thể hỏi <strong>…几块钱？</strong> (几 cần lượng từ 块). Trả lời: số + <strong>块</strong> (+ 钱): 五块, 十二块. 元 yuán là cách nói trang trọng/viết, 块 phổ biến khi nói.</p>' }
  ],
  memory: [
    '想 = 相 (cùng nhau) + 心 (tim) → ý muốn nảy trong lòng; 要 = 西 + 女? — nhớ 要 là “muốn lấy”.',
    '吃 và 喝 đều có bộ 口 (miệng): ăn và uống đều qua miệng. 喝 có thêm phần như “cốc nước”.',
    '摸到 “个” là lượng từ vạn năng; 本 cho sách; 杯 cho cốc/ly (chữ 杯 có bộ 木 + 不).',
    'Đọc to thực đơn: 一个苹果、两杯茶、三本书, 五块钱 — mỗi cụm đọc 3 lần.'
  ],
  vocab: [
    { w: '吃', py: 'chī', vi: 'ăn', pos: 'động từ', tip: 'Bộ 口 (miệng) bên trái — ăn bằng miệng.', ex: { zh: '你吃什么？', py: 'Nǐ chī shénme?', vi: 'Bạn ăn gì?' } },
    { w: '喝', py: 'hē', vi: 'uống', pos: 'động từ', tip: 'Cũng có bộ 口 — uống bằng miệng.', ex: { zh: '我想喝茶。', py: 'Wǒ xiǎng hē chá.', vi: 'Tôi muốn uống trà.' } },
    { w: '米饭', py: 'mǐfàn', vi: 'cơm', pos: 'danh từ', tip: '米 gạo + 饭 cơm → cơm.', ex: { zh: '我想吃米饭。', py: 'Wǒ xiǎng chī mǐfàn.', vi: 'Tôi muốn ăn cơm.' } },
    { w: '面条', py: 'miàntiáo', vi: 'mì sợi', pos: 'danh từ', tip: '面 bột mì + 条 sợi dài → mì sợi.', ex: { zh: '这碗面条很好吃。', py: 'Zhè wǎn miàntiáo hěn hǎochī.', vi: 'Bát mì này rất ngon.' } },
    { w: '饺子', py: 'jiǎozi', vi: 'sủi cảo', pos: 'danh từ', tip: '子 đọc nhẹ: jiǎozi. Món ăn biểu tượng dịp Tết.', ex: { zh: '我们吃饺子，好吗？', py: 'Wǒmen chī jiǎozi, hǎo ma?', vi: 'Chúng ta ăn sủi cảo nhé?' } },
    { w: '菜', py: 'cài', vi: 'món ăn, rau', pos: 'danh từ', tip: '艹 (cỏ) trên 采 → rau; mở rộng nghĩa thành món ăn.', ex: { zh: '这个菜很好吃。', py: 'Zhège cài hěn hǎochī.', vi: 'Món này rất ngon.' } },
    { w: '肉', py: 'ròu', vi: 'thịt', pos: 'danh từ', tip: 'Đọc ròu (r uốn lưỡi), thanh 4.', ex: { zh: '我不吃肉。', py: 'Wǒ bù chī ròu.', vi: 'Tôi không ăn thịt.' } },
    { w: '鸡蛋', py: 'jīdàn', vi: 'trứng gà', pos: 'danh từ', tip: '鸡 gà + 蛋 trứng.', ex: { zh: '我每天吃一个鸡蛋。', py: 'Wǒ měitiān chī yí ge jīdàn.', vi: 'Mỗi ngày tôi ăn một quả trứng gà.' } },
    { w: '水果', py: 'shuǐguǒ', vi: 'hoa quả, trái cây', pos: 'danh từ', tip: '水 nước + 果 quả → trái cây mọng nước.', ex: { zh: '你想吃什么水果？', py: 'Nǐ xiǎng chī shénme shuǐguǒ?', vi: 'Bạn muốn ăn hoa quả gì?' } },
    { w: '苹果', py: 'píngguǒ', vi: 'quả táo', pos: 'danh từ', tip: '艹 (cỏ) trên 平 → quả táo; 果 = quả.', ex: { zh: '这个苹果多少钱？', py: 'Zhège píngguǒ duōshao qián?', vi: 'Quả táo này bao nhiêu tiền?' } },
    { w: '茶', py: 'chá', vi: 'trà', pos: 'danh từ', tip: '艹 + 人 + 木 → người hái lá chè. Đọc “chá” uốn lưỡi.', ex: { zh: '请喝茶。', py: 'Qǐng hē chá.', vi: 'Mời uống trà.' } },
    { w: '水', py: 'shuǐ', vi: 'nước', pos: 'danh từ', tip: 'Chữ 水 giống dòng nước chảy.', ex: { zh: '我要一杯水。', py: 'Wǒ yào yì bēi shuǐ.', vi: 'Tôi muốn một cốc nước.' } },
    { w: '想', py: 'xiǎng', vi: 'muốn, nghĩ', pos: 'động từ', tip: '想 + động từ = muốn làm gì.', ex: { zh: '我想吃饺子。', py: 'Wǒ xiǎng chī jiǎozi.', vi: 'Tôi muốn ăn sủi cảo.' } },
    { w: '要', py: 'yào', vi: 'muốn lấy, cần', pos: 'động từ', tip: '要 + danh từ khi gọi món/mua: 我要一个苹果.', ex: { zh: '我要一个苹果。', py: 'Wǒ yào yí ge píngguǒ.', vi: 'Cho tôi một quả táo.' } },
    { w: '买', py: 'mǎi', vi: 'mua', pos: 'động từ', tip: '买 = 乛 + 头? Nhớ 买 (mua) khác 卖 (bán) ở nét 十 trên đầu.', ex: { zh: '你想买什么？', py: 'Nǐ xiǎng mǎi shénme?', vi: 'Bạn muốn mua gì?' } },
    { w: '多少', py: 'duōshao', vi: 'bao nhiêu', pos: 'đại từ nghi vấn', tip: '多少 + (钱) hỏi giá/ số lượng; shao đọc nhẹ.', ex: { zh: '这个多少钱？', py: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?' } },
    { w: '钱', py: 'qián', vi: 'tiền', pos: 'danh từ', tip: '钅(bộ kim) + 戋 → tiền kim loại.', ex: { zh: '我没有钱。', py: 'Wǒ méiyǒu qián.', vi: 'Tôi không có tiền.' } },
    { w: '块', py: 'kuài', vi: 'đồng (tiền); miếng', pos: 'lượng từ', tip: '块 = lượng từ tiền (khẩu ngữ): 五块 = 5 tệ.', ex: { zh: '这杯茶五块钱。', py: 'Zhè bēi chá wǔ kuài qián.', vi: 'Cốc trà này 5 tệ.' } },
    { w: '个', py: 'gè', vi: 'cái, chiếc (lượng từ chung)', pos: 'lượng từ', tip: 'Lượng từ dùng rộng nhất: 一个人, 两个苹果, 这个.', ex: { zh: '我有两个苹果。', py: 'Wǒ yǒu liǎng ge píngguǒ.', vi: 'Tôi có hai quả táo.' } },
    { w: '本', py: 'běn', vi: 'quyển (lượng từ cho sách)', pos: 'lượng từ', tip: 'Số + 本 + 书: 三本书. 本 gốc nghĩa “gốc rễ”.', ex: { zh: '我买三本书。', py: 'Wǒ mǎi sān běn shū.', vi: 'Tôi mua ba quyển sách.' } },
    { w: '杯', py: 'bēi', vi: 'cốc, ly (lượng từ)', pos: 'lượng từ', tip: '一杯茶 / 两杯水 — 杯 có bộ 木 (gỗ làm cốc).', ex: { zh: '我想喝一杯茶。', py: 'Wǒ xiǎng hē yì bēi chá.', vi: 'Tôi muốn uống một cốc trà.' } },
    { w: '请', py: 'qǐng', vi: 'mời, xin', pos: 'động từ', tip: '请 + động từ = mời/xin làm gì: 请坐, 请问. 讠(bộ ngôn) + 青.', ex: { zh: '请给我一杯水。', py: 'Qǐng gěi wǒ yì bēi shuǐ.', vi: 'Xin cho tôi một cốc nước.' } }
  ],
  grammar: [
    { title: '想 + động từ và 要 + danh từ', pattern: '我想 + Động từ  ／  我要 + Danh từ',
      explain: '<p><strong>想 + động từ</strong> diễn tả mong muốn làm việc gì (我想吃饺子). <strong>要 + danh từ</strong> dùng khi gọi món, mua hàng (我要一杯茶). Phủ định: 不想… / 不要…. Khi gọi món, 我要… rất tự nhiên; thêm 请 cho lịch sự.</p>',
      examples: [
        { zh: '我想吃米饭。', py: 'Wǒ xiǎng chī mǐfàn.', vi: 'Tôi muốn ăn cơm.' },
        { zh: '我要一个苹果。', py: 'Wǒ yào yí ge píngguǒ.', vi: 'Cho tôi một quả táo.' },
        { zh: '我不吃肉，也不想喝茶。', py: 'Wǒ bù chī ròu, yě bù xiǎng hē chá.', vi: 'Tôi không ăn thịt, cũng không muốn uống trà.' }
      ],
      mistake: 'Không nói 我想一个苹果 (thiếu động từ) hay 我要吃一个苹果 khi gọi món — 要 + danh từ là đủ.' },
    { title: 'Hỏi giá: 多少钱？', pattern: 'Danh từ + 多少钱？ — Số + 块 (+ 钱)',
      explain: '<p><strong>多少钱</strong> hỏi giá mọi món đồ. <strong>几块钱</strong> dùng cho món rẻ (dưới ~10 tệ, 几 phải đi với 块). Trả lời: số + 块 (+ 钱). 元 yuán dùng khi viết hoặc nói trang trọng.</p>',
      examples: [
        { zh: '这个苹果多少钱？ — 三块钱。', py: 'Zhège píngguǒ duōshao qián? — Sān kuài qián.', vi: 'Quả táo này bao nhiêu tiền? — 3 tệ.' },
        { zh: '一杯茶几块钱？ — 五块。', py: 'Yì bēi chá jǐ kuài qián? — Wǔ kuài.', vi: 'Một cốc trà mấy tệ? — 5 tệ.' },
        { zh: '这些水果多少钱？', py: 'Zhèxiē shuǐguǒ duōshao qián?', vi: 'Chỗ hoa quả này bao nhiêu tiền?' }
      ],
      mistake: 'Không nói 多少钱块; 多少 không cần lượng từ 块, còn 几 thắt buộc phải có 块.' },
    { title: 'Lượng từ: 个, 本, 杯 và số 两', pattern: 'Số + lượng từ + danh từ: 两个苹果 · 三本书 · 一杯茶',
      explain: '<p>Tiếng Trung cần <strong>lượng từ</strong> giữa số và danh từ. <strong>个</strong> dùng chung (người, quả, món); <strong>本</strong> cho sách/vở; <strong>杯</strong> cho cốc/ly. Số 2 trước lượng từ dùng <strong>两 liǎng</strong>: 两个, 两本, 两杯.</p>',
      examples: [
        { zh: '我买两个苹果和三本书。', py: 'Wǒ mǎi liǎng ge píngguǒ hé sān běn shū.', vi: 'Tôi mua hai quả táo và ba quyển sách.' },
        { zh: '请给我两杯水。', py: 'Qǐng gěi wǒ liǎng bēi shuǐ.', vi: 'Xin cho tôi hai cốc nước.' }
      ],
      mistake: 'Không nói 二本书 / 二杯茶; phải là 两本书 / 两杯茶.' },
    { title: 'Câu hỏi lựa chọn với 还是', pattern: 'A 还是 B？ — A',
      explain: '<p><strong>还是 háishì</strong> = “hay là”, dùng trong câu hỏi lựa chọn (KHÔNG dùng 或者 trong câu hỏi). Trả lời chọn một vế, không cần lặp lại cả câu.</p>',
      examples: [
        { zh: '你喝茶还是喝水？ — 我喝茶。', py: 'Nǐ hē chá háishì hē shuǐ? — Wǒ hē chá.', vi: 'Bạn uống trà hay uống nước? — Tôi uống trà.' },
        { zh: '你想吃米饭还是面条？', py: 'Nǐ xiǎng chī mǐfàn háishì miàntiáo?', vi: 'Bạn muốn ăn cơm hay mì?' }
      ],
      mistake: 'Không dùng 或者 trong câu hỏi: 你喝茶或者喝水？ là sai; phải dùng 还是.' }
  ],
  dialogue: {
    title: 'Gọi món và trả tiền',
    context: 'Anna vào quán ăn nhỏ, gọi món và mua thêm hoa quả mang về.',
    lines: [
      { who: 'Nhân viên', zh: '你好！你想吃什么？', py: 'Nǐ hǎo! Nǐ xiǎng chī shénme?', vi: 'Xin chào! Bạn muốn ăn gì?' },
      { who: 'Anna', zh: '你好！我想吃饺子，还想吃一个菜。', py: 'Nǐ hǎo! Wǒ xiǎng chī jiǎozi, hái xiǎng chī yí ge cài.', vi: 'Chào bạn! Tôi muốn ăn sủi cảo, còn muốn một món ăn nữa.' },
      { who: 'Nhân viên', zh: '这个菜有肉，好吗？', py: 'Zhège cài yǒu ròu, hǎo ma?', vi: 'Món này có thịt, được không?' },
      { who: 'Anna', zh: '好。我不吃肉，有鸡蛋吗？', py: 'Hǎo. Wǒ bù chī ròu, yǒu jīdàn ma?', vi: 'Được. Tôi không ăn thịt, có trứng gà không?' },
      { who: 'Nhân viên', zh: '有。你要喝什么？茶还是水？', py: 'Yǒu. Nǐ yào hē shénme? Chá háishì shuǐ?', vi: 'Có. Bạn uống gì? Trà hay nước?' },
      { who: 'Anna', zh: '我要一杯茶。一共多少钱？', py: 'Wǒ yào yì bēi chá. Yígòng duōshao qián?', vi: 'Tôi lấy một cốc trà. Tổng cộng bao nhiêu tiền?' },
      { who: 'Nhân viên', zh: '一共二十五块。', py: 'Yígòng èrshíwǔ kuài.', vi: 'Tổng cộng 25 tệ.' },
      { who: 'Anna', zh: '给你钱。谢谢！', py: 'Gěi nǐ qián. Xièxie!', vi: 'Gửi tiền bạn. Cảm ơn!' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Tôi muốn ăn sủi cảo.” nói thế nào?', options: ['我想吃饺子。', '我要吃饺子一个。', '我想饺子吃。', '我要饺子想。'], answer: 0, explain: '想 + động từ 吃 + tân ngữ 饺子: 我想吃饺子。' },
    { type: 'choice', q: 'Chọn câu gọi món đúng: “Cho tôi một cốc trà.”', options: ['我要一杯茶。', '我要茶一杯。', '我想一杯茶。', '我喝要一杯茶。'], answer: 0, explain: '要 + số + lượng từ + danh từ: 一杯茶.' },
    { type: 'fill', q: 'Điền lượng từ: 我买两___书。 (Tôi mua hai quyển sách.)', hint: 'lượng từ cho sách', accept: ['本'], answer: '本', explain: 'Sách dùng lượng từ 本: 两本书.' },
    { type: 'order', q: 'Sắp xếp thành câu “Quả táo này bao nhiêu tiền?”', tokens: ['这个', '苹果', '多少', '钱'], explain: '这个苹果多少钱？ — 多少钱 đứng cuối câu.' },
    { type: 'choice', q: 'Trả lời đúng cho “你喝茶还是喝咖啡？”', options: ['我喝茶。', '我喝茶还是咖啡。', '是，我喝茶。', '我喝不茶。'], answer: 0, explain: 'Câu hỏi lựa chọn trả lời bằng cách chọn một vế: 我喝茶。' },
    { type: 'listen', audio: '这杯茶五块钱。', q: 'Nghe và chọn giá đúng.', options: ['5 tệ', '15 tệ', '50 tệ', '2 tệ'], answer: 0, explain: '五块 wǔ kuài = 5 tệ; 这杯茶 = cốc trà này.' },
    { type: 'fill', q: 'Điền từ để hỏi giá: 这个苹果___钱？ (Quả táo này bao nhiêu tiền?)', hint: 'bao nhiêu', accept: ['多少', '几块'], answer: '多少', explain: '多少钱 = bao nhiêu tiền. (几块钱 cũng đúng với món rẻ.)' },
    { type: 'choice', q: '“Tôi muốn uống nước.” nói thế nào?', options: ['我想喝水。', '我想喝水水。', '我喝水想。', '我是喝水。'], answer: 0, explain: '想 + 喝 + 水 → 我想喝水。' },
    { type: 'fill', q: 'Dịch sang tiếng Trung: “Tôi muốn ăn cơm.”', hint: '想 · ăn 吃 · cơm 米饭', accept: ['我想吃米饭'], answer: '我想吃米饭', explain: '我想吃米饭。' }
  ]
};
