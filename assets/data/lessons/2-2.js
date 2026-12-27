/* HSK+ Lesson 2-2 · Kể trải nghiệm: 了, 过, 是…的 */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['2-2'] = {
  id: '2-2', level: 2, order: 2, kind: 'lesson',
  title: 'Kể trải nghiệm: 了, 过 và 是…的', zh: '经历与变化：了、过、是…的',
  goal: 'Kể việc đã xảy ra, trải nghiệm từng có và nhấn mạnh thời gian/địa điểm của hành động đã hoàn thành.',
  minutes: 50,
  objectives: [
    'Dùng 了 sau động từ để nói hành động đã hoàn thành: 我买了…了.',
    'Dùng 过 sau động từ để nói “đã từng”: 我去过中国.',
    'Phân biệt 已经…了 (đã … rồi) và 还没…呢 (vẫn chưa …).',
    'Dùng câu 是…的 để nhấn mạnh ai làm / làm khi nào / ở đâu.'
  ],
  guide: [
    { h: '了 và 过 khác nhau ở đâu?', p: '<p><strong>V + 了</strong> báo tin một việc đã hoàn thành hoặc tình trạng đã thay đổi: 我买了两个苹果 (tôi đã mua hai quả táo rồi). <strong>V + 过</strong> nói từng trải nghiệm trong đời: 我去过北京 (tôi từng đến Bắc Kinh). Câu hỏi tương ứng: 你买了什么？ / 你去过北京吗？</p>' },
    { h: '已经…了 và 还没…呢', p: '<p><strong>已经 yǐjīng…了</strong> = đã … rồi: 我已经吃饭了. Phủ định/ chưa làm: <strong>还没…(呢)</strong> = vẫn chưa …: 我还没吃饭呢. Không nói 不已经.</p>' },
    { h: 'Câu 是…的 nhấn mạnh chi tiết', p: '<p>Khi nghe một việc đã xảy ra và muốn hỏi/nhấn mạnh <strong>ai làm, làm khi nào, ở đâu, bằng cách nào</strong>, dùng <strong>是 … 的</strong>: 我是昨天来的 (Tôi đến hôm qua — nhấn mạnh “hôm qua”). 你是坐什么车来的？ — 坐地铁来的.</p>' }
  ],
  memory: [
    '了 giống dấu “rồi”: việc đã chuyển sang trạng thái mới. 过 = “từng đi qua” (bộ 辶 là bước chân đi).',
    '还没…呢: 还 vẫn + 没 chưa + 呢 nhấn mạnh → “vẫn còn chưa … đâu”.',
    '是…的 như cái khung: kẹp chi tiết cần nhấn giữa 是 và 的. 我是坐飞机来的.',
    'Phân biệt: 我买了书 (đã mua sách — có thể vừa mua) ≠ 我买过书 (tôi từng mua sách — nói trải nghiệm).'
  ],
  vocab: [
    { w: '已经', py: 'yǐjīng', vi: 'đã', pos: 'phó từ', tip: 'Thường đi với 了 ở cuối: 已经…了.', ex: { zh: '我已经吃过午饭了。', py: 'Wǒ yǐjīng chīguo wǔfàn le.', vi: 'Tôi đã ăn trưa rồi.' } },
    { w: '过', py: 'guo', vi: 'từng (trải nghiệm)', pos: 'trợ từ động thái', tip: 'V + 过: 去过, 看过, 吃过. Đọc thanh nhẹ.', ex: { zh: '我去过中国两次。', py: 'Wǒ qùguo Zhōngguó liǎng cì.', vi: 'Tôi từng đến Trung Quốc hai lần.' } },
    { w: '次', py: 'cì', vi: 'lần', pos: 'lượng từ', tip: 'Số + 次 = … lần: 一次, 两次, 三次.', ex: { zh: '我看过两次这部电影。', py: 'Wǒ kànguo liǎng cì zhè bù diànyǐng.', vi: 'Tôi đã xem bộ phim này hai lần.' } },
    { w: '以前', py: 'yǐqián', vi: 'trước đây', pos: 'danh từ', tip: '以前 đứng trước hoặc sau chủ ngữ: 以前我不喝茶.', ex: { zh: '以前我不喜欢运动。', py: 'Yǐqián wǒ bù xǐhuan yùndòng.', vi: 'Trước đây tôi không thích thể thao.' } },
    { w: '开始', py: 'kāishǐ', vi: 'bắt đầu', pos: 'động từ', tip: '开始 + động từ: 开始学汉语.', ex: { zh: '我去年开始学汉语。', py: 'Wǒ qùnián kāishǐ xué Hànyǔ.', vi: 'Tôi bắt đầu học tiếng Hán năm ngoái.' } },
    { w: '完成', py: 'wánchéng', vi: 'hoàn thành', pos: 'động từ', tip: '完 xong + 成 thành.', ex: { zh: '我已经完成今天的作业了。', py: 'Wǒ yǐjīng wánchéng jīntiān de zuòyè le.', vi: 'Tôi đã hoàn thành bài tập hôm nay rồi.' } },
    { w: '旅行', py: 'lǚxíng', vi: 'du lịch', pos: 'động từ / danh từ', tip: 'lǚ viết ü + 行 đi → du lịch.', ex: { zh: '去年我去南方旅行了。', py: 'Qùnián wǒ qù nánfāng lǚxíng le.', vi: 'Năm ngoái tôi đi du lịch miền Nam.' } },
    { w: '看见', py: 'kànjiàn', vi: 'nhìn thấy', pos: 'động từ', tip: '看 nhìn + 见 thấy (kết quả).', ex: { zh: '我在书店看见了一个老朋友。', py: 'Wǒ zài shūdiàn kànjiàn le yí ge lǎo péngyou.', vi: 'Tôi nhìn thấy một người bạn cũ ở hiệu sách.' } },
    { w: '发现', py: 'fāxiàn', vi: 'phát hiện', pos: 'động từ', tip: '发 + 现 → phát hiện ra.', ex: { zh: '我发现这家店的饺子很好吃。', py: 'Wǒ fāxiàn zhè jiā diàn de jiǎozi hěn hǎochī.', vi: 'Tôi phát hiện quán này sủi cảo rất ngon.' } },
    { w: '迟到', py: 'chídào', vi: 'đến muộn', pos: 'động từ', tip: '迟 muộn + 到 đến → đến muộn.', ex: { zh: '他今天上课迟到了十分钟。', py: 'Tā jīntiān shàngkè chídào le shí fēnzhōng.', vi: 'Hôm nay anh ấy đến muộn mười phút.' } },
    { w: '考试', py: 'kǎoshì', vi: 'thi, kỳ thi', pos: 'động từ / danh từ', tip: '考 thi + 试 thử → kiểm tra/thi.', ex: { zh: '昨天的考试你考得怎么样？', py: 'Zuótiān de kǎoshì nǐ kǎo de zěnmeyàng?', vi: 'Bài thi hôm qua bạn làm thế nào?' } },
    { w: '作业', py: 'zuòyè', vi: 'bài tập về nhà', pos: 'danh từ', tip: '作 làm + 业 nghiệp → bài tập.', ex: { zh: '我还没做作业呢。', py: 'Wǒ hái méi zuò zuòyè ne.', vi: 'Tôi vẫn chưa làm bài tập đâu.' } },
    { w: '上网', py: 'shàngwǎng', vi: 'lên mạng', pos: 'động từ ly hợp', tip: '上 + 网 mạng lưới → lên mạng.', ex: { zh: '昨天晚上我上网看了电影。', py: 'Zuótiān wǎnshang wǒ shàngwǎng kàn le diànyǐng.', vi: 'Tối hôm qua tôi lên mạng xem phim.' } },
    { w: '会议', py: 'huìyì', vi: 'cuộc họp', pos: 'danh từ', tip: '会 họp + 议 bàn → hội nghị, cuộc họp.', ex: { zh: '会议已经开始了。', py: 'Huìyì yǐjīng kāishǐ le.', vi: 'Cuộc họp đã bắt đầu rồi.' } }
  ],
  grammar: [
    { title: '了 sau động từ — việc đã hoàn thành', pattern: 'Chủ ngữ + (Thời gian) + Động từ + 了 + Tân ngữ',
      explain: '<p><strong>了</strong> đặt ngay sau động từ để báo hành động đã xong. Có thể có cụm thời gian quá khứ (昨天, 去年) hoặc không. Nếu tân ngữ có số lượng, thường nói rõ: 我买了两个苹果. Cuối câu có thể thêm 了 nữa khi muốn nhấn mạnh tình trạng: 我已经吃午饭了.</p>',
      examples: [
        { zh: '昨天我买了两个苹果。', py: 'Zuótiān wǒ mǎi le liǎng ge píngguǒ.', vi: 'Hôm qua tôi đã mua hai quả táo.' },
        { zh: '他去年开始学汉语了。', py: 'Tā qùnián kāishǐ xué Hànyǔ le.', vi: 'Năm ngoái anh ấy đã bắt đầu học tiếng Hán.' },
        { zh: '我们看了电影，然后去吃饭了。', py: 'Wǒmen kàn le diànyǐng, ránhòu qù chīfàn le.', vi: 'Chúng tôi xem phim rồi đi ăn cơm.' }
      ],
      mistake: 'Không nói 昨天我买了两个苹果昨天 thừa thời gian; và câu hỏi “đã làm chưa” dùng 了吗？: 你吃了吗？' },
    { title: '过 — trải nghiệm “đã từng”', pattern: 'Chủ ngữ + Động từ + 过 + (Tân ngữ) (+ số + 次)',
      explain: '<p><strong>过</strong> sau động từ nói đã từng trải nghiệm, không quan tâm thời điểm. Hỏi: 你去过…吗？ / 你吃过…吗？ Trả lời phủ định: 没去过 / 没吃过 (không dùng 不).</p>',
      examples: [
        { zh: '你吃过中国菜吗？ — 吃过，很好吃。', py: 'Nǐ chīguo Zhōngguó cài ma? — Chīguo, hěn hǎochī.', vi: 'Bạn từng ăn món Trung Quốc chưa? — Từng ăn rồi, rất ngon.' },
        { zh: '我没去过北京。', py: 'Wǒ méi qùguo Běijīng.', vi: 'Tôi chưa từng đến Bắc Kinh.' },
        { zh: '他去过中国两次。', py: 'Tā qùguo Zhōngguó liǎng cì.', vi: 'Anh ấy từng đến Trung Quốc hai lần.' }
      ],
      mistake: 'Không nói 我不去过; phủ định của 过 là 没(有)…过.' },
    { title: '已经…了 và 还没…呢', pattern: 'Chủ ngữ + 已经 + Động từ + 了  ／  Chủ ngữ + 还没 + Động từ (+ 呢)',
      explain: '<p><strong>已经…了</strong> “đã … rồi” nhấn mạnh hoàn thành; <strong>还没…呢</strong> “vẫn chưa … đâu” là phủ định tương ứng. Câu hỏi thường gặp: 你…了吗？ hoặc 你…了没有？ Trả lời: 已经…了 / 还没…呢.</p>',
      examples: [
        { zh: '你吃饭了吗？ — 已经吃了。', py: 'Nǐ chīfàn le ma? — Yǐjīng chī le.', vi: 'Bạn ăn cơm chưa? — Ăn rồi.' },
        { zh: '作业你做了没有？ — 还没做呢。', py: 'Zuòyè nǐ zuò le méiyǒu? — Hái méi zuò ne.', vi: 'Bài tập bạn làm chưa? — Vẫn chưa làm đâu.' }
      ],
      mistake: 'Không nói 我已经没吃; đúng: 我还没吃呢.' },
    { title: 'Câu 是…的 nhấn mạnh chi tiết đã xảy ra', pattern: 'Chủ ngữ + 是 + [Thời gian / Nơi chốn / Cách thức] + Động từ + 的',
      explain: '<p>Khi việc đã xảy ra rồi và ta muốn hỏi/xác nhận chi tiết (ai, khi nào, ở đâu, bằng gì), dùng khung <strong>是…的</strong>. Trong câu hỏi có thể lược 是: 你什么时候来的？ Trả lời: 我是昨天来的.</p>',
      examples: [
        { zh: '你是昨天来的吗？ — 不是，我是今天早上来的。', py: 'Nǐ shì zuótiān lái de ma? — Bú shì, wǒ shì jīntiān zǎoshang lái de.', vi: 'Bạn đến hôm qua à? — Không, tôi đến sáng nay.' },
        { zh: '你们是怎么去北京的？ — 我们是坐飞机去的。', py: 'Nǐmen shì zěnme qù Běijīng de? — Wǒmen shì zuò fēijī qù de.', vi: 'Các bạn đi Bắc Kinh bằng gì? — Chúng tôi đi máy bay.' },
        { zh: '这本书是在哪儿买的？ — 在学校旁边的书店买的。', py: 'Zhè běn shū shì zài nǎr mǎi de? — Zài xuéxiào pángbiān de shūdiàn mǎi de.', vi: 'Cuốn sách này mua ở đâu? — Mua ở hiệu sách cạnh trường.' }
      ],
      mistake: 'Câu 是…的 không dùng cho việc chưa xảy ra; đừng nói 我是明天来的 (phải nói 我明天来).' }
  ],
  dialogue: {
    title: 'Kể về chuyến đi Bắc Kinh',
    context: 'Anna kể cho Lý Minh nghe chuyến đi Bắc Kinh năm ngoái cô đã đi.',
    lines: [
      { who: 'Lý Minh', zh: '安娜，你去过北京吗？', py: 'Ānnà, nǐ qùguo Běijīng ma?', vi: 'Anna, bạn từng đến Bắc Kinh chưa?' },
      { who: 'Anna', zh: '去过，去年暑假我去了北京。', py: 'Qùguo, qùnián shǔjià wǒ qù le Běijīng.', vi: 'Từng đi rồi, hè năm ngoái tôi đã đến Bắc Kinh.' },
      { who: 'Lý Minh', zh: '你是坐飞机去的吗？', py: 'Nǐ shì zuò fēijī qù de ma?', vi: 'Bạn đi máy bay phải không?' },
      { who: 'Anna', zh: '不是，我是坐火车去的。坐火车很有意思。', py: 'Bú shì, wǒ shì zuò huǒchē qù de. Zuò huǒchē hěn yǒu yìsi.', vi: 'Không, tôi đi tàu hỏa. Đi tàu hỏa rất thú vị.' },
      { who: 'Lý Minh', zh: '你参观故宫了吗？', py: 'Nǐ cānguān Gùgōng le ma?', vi: 'Bạn đã tham quan Cố Cung chưa?' },
      { who: 'Anna', zh: '参观了！我还看见了很多外国人。', py: 'Cānguān le! Wǒ hái kànjiàn le hěn duō wàiguórén.', vi: 'Tham quan rồi! Tôi còn nhìn thấy rất nhiều người nước ngoài.' },
      { who: 'Lý Minh', zh: '长城呢？你去了没有？', py: 'Chángchéng ne? Nǐ qù le méiyǒu?', vi: 'Còn Vạn Lý Trường Thành? Bạn đã đi chưa?' },
      { who: 'Anna', zh: '还没去呢。下次我们一起去吧！', py: 'Hái méi qù ne. Xià cì wǒmen yìqǐ qù ba!', vi: 'Vẫn chưa đi đâu. Lần sau chúng ta cùng đi nhé!' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Hôm qua tôi đã mua hai quả táo.” nói thế nào?', options: ['昨天我买了两个苹果。', '昨天我买两个苹果了。', '昨天我买过两个苹果。', '昨天我买了两个苹果吗。'], answer: 0, explain: '了 đặt ngay sau động từ 买: 买了两个苹果.' },
    { type: 'choice', q: '“Tôi từng đến Trung Quốc hai lần.” nói thế nào?', options: ['我去过中国两次。', '我去了中国两次。', '我去中国两次过。', '我两次去过中国了。'], answer: 0, explain: '过 nói trải nghiệm; số lần 两次 đứng sau tân ngữ.' },
    { type: 'fill', q: 'Điền từ: 你吃___中国菜吗？ (Bạn từng ăn món Trung Quốc chưa?)', hint: 'trợ từ trải nghiệm', accept: ['过'], answer: '过', explain: '吃 + 过 = từng ăn.' },
    { type: 'choice', q: '“Vẫn chưa làm đâu.” nói thế nào?', options: ['还没做呢。', '已经做呢。', '不做了。', '没做已经。'], answer: 0, explain: '还没 + động từ + 呢 = vẫn chưa làm đâu.' },
    { type: 'order', q: 'Sắp xếp thành câu “Tôi đến Bắc Kinh hôm qua.” (nhấn mạnh hôm qua)', tokens: ['我', '是', '昨天', '来', '的'], explain: '我是昨天来的。 — khung 是 + 昨天 + 来 + 的.' },
    { type: 'fill', q: 'Điền phó từ: 我___完成今天的作业了。 (Tôi đã hoàn thành bài tập hôm nay rồi.)', hint: 'đã', accept: ['已经'], answer: '已经', explain: '已经…了 = đã … rồi.' },
    { type: 'listen', audio: '我们是坐飞机去上海的。', q: 'Nghe và chọn phương tiện đúng.', options: ['Máy bay', 'Tàu hỏa', 'Xe buýt', 'Tàu điện ngầm'], answer: 0, explain: '坐飞机 = đi máy bay; câu 是…的 nhấn mạnh phương tiện.' },
    { type: 'choice', q: 'Câu nào SAI?', options: ['我不去过北京。', '我没去过北京。', '我去过北京。', '我没吃过中国菜。'], answer: 0, explain: 'Phủ định của 过 dùng 没: 我没去过北京.' },
    { type: 'choice', q: '“Anh ấy đã đến muộn mười phút.” nói thế nào?', options: ['他迟到了十分钟。', '他十分钟迟到了。', '他迟到十分钟了。', '他迟了到十分钟。'], answer: 0, explain: '迟到 + 了 + 十分钟: 他迟到了十分钟。' }
  ]
};
