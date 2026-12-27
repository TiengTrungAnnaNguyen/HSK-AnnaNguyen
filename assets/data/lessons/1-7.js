/* HSK+ Lesson 1-7 · Hỏi đường & phương tiện đi lại */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-7'] = {
  id: '1-7', level: 1, order: 7, kind: 'lesson',
  title: 'Hỏi đường & phương tiện đi lại', zh: '问路与交通',
  goal: 'Hỏi đường lịch sự, hiểu chỉ dẫn đơn giản và nói mình đi đâu bằng phương tiện gì.',
  minutes: 40,
  objectives: [
    'Mở đầu câu hỏi đường bằng 请问 và hỏi …在哪儿 / 怎么走.',
    'Hiểu và dùng chỉ dẫn: 一直走, 往左拐, 往右拐, 红绿灯.',
    'Nói phương tiện với 坐 + xe/tàu/máy bay hoặc 走路.',
    'Hỏi khoảng cách và thời gian: 远吗？ 要多少时间？'
  ],
  guide: [
    { h: 'Hỏi đường lịch sự: 请问…?', p: '<p><strong>请问 qǐngwèn</strong> = “xin hỏi” — mở đầu câu hỏi với người lạ rất tự nhiên. Sau đó dùng: <strong>…在哪儿？</strong> (… ở đâu?) hoặc <strong>去…怎么走？</strong> (đi đến … đi thế nào?). Nhớ gọi người ta bằng 你好 trước.</p>' },
    { h: 'Nghe chỉ đường: nắm 4 từ khóa', p: '<p><strong>一直走 yìzhí zǒu</strong> = đi thẳng; <strong>往左拐 wǎng zuǒ guǎi</strong> = rẽ trái; <strong>往右拐 wǎng yòu guǎi</strong> = rẽ phải; <strong>红绿灯 hónglǜdēng</strong> = đèn giao thông (đèn đỏ–xanh). <strong>到 dào</strong> = đến; <strong>看见 kànjiàn</strong> = nhìn thấy.</p>' },
    { h: 'Phương tiện: 坐 + danh từ, 走路 đi bộ', p: '<p><strong>坐 zuò</strong> = đi (bằng phương tiện có chỗ ngồi): 坐公共汽车, 坐地铁, 坐出租车, 坐火车, 坐飞机. Đi bộ nói <strong>走路 zǒulù</strong>. Hỏi: 坐什么车去？ / 怎么去？</p>' }
  ],
  memory: [
    '请问: 请 (mời/xin) + 问 (hỏi) → xin hỏi. 问 có bộ 门 (cửa) + 口 (miệng): đứng cửa hỏi.',
    '左 trái / 右 phải: chữ 左 có 工? và 右 có 口 — mẹo: “ăn cơm (口) tay phải”, chữ 右 có 口 → phải!',
    '拐 = tay 扌 + 另 → rẽ. 一直 = một mạch thẳng → đi thẳng.',
    '坐 = 人 + 土? hai người ngồi trên đất → ngồi, rồi thành “đi xe” (坐车).'
  ],
  vocab: [
    { w: '请问', py: 'qǐngwèn', vi: 'xin hỏi (lịch sự)', pos: 'động từ', tip: 'Mở đầu câu hỏi với người lạ.', ex: { zh: '请问，银行在哪儿？', py: 'Qǐngwèn, yínháng zài nǎr?', vi: 'Xin hỏi, ngân hàng ở đâu?' } },
    { w: '怎么走', py: 'zěnme zǒu', vi: 'đi thế nào', pos: 'cụm từ', tip: '去 + địa điểm + 怎么走？', ex: { zh: '去火车站怎么走？', py: 'Qù huǒchēzhàn zěnme zǒu?', vi: 'Đi đến ga tàu thế nào?' } },
    { w: '一直', py: 'yìzhí', vi: 'thẳng, liên tục', pos: 'phó từ', tip: '一直走 = đi thẳng; 一直 đọc yìzhí.', ex: { zh: '一直走，前面就是学校。', py: 'Yìzhí zǒu, qiánmiàn jiù shì xuéxiào.', vi: 'Đi thẳng, phía trước chính là trường học.' } },
    { w: '往', py: 'wǎng', vi: 'về phía', pos: 'giới từ', tip: '往 + hướng + động từ: 往左拐, 往前走.', ex: { zh: '往右拐，就是地铁站。', py: 'Wǎng yòu guǎi, jiù shì dìtiězhàn.', vi: 'Rẽ phải là ga tàu điện ngầm.' } },
    { w: '左', py: 'zuǒ', vi: 'bên trái', pos: 'danh từ phương hướng', tip: '左边 = bên trái; 左手 = tay trái.', ex: { zh: '医院在左边。', py: 'Yīyuàn zài zuǒbian.', vi: 'Bệnh viện ở bên trái.' } },
    { w: '右', py: 'yòu', vi: 'bên phải', pos: 'danh từ phương hướng', tip: 'Nhớ: 右 có 口 (miệng) → tay phải cầm đũa/ăn cơm.', ex: { zh: '书店在右边。', py: 'Shūdiàn zài yòubian.', vi: 'Hiệu sách ở bên phải.' } },
    { w: '拐', py: 'guǎi', vi: 'rẽ, ngoặt', pos: 'động từ', tip: '往左拐 / 往右拐.', ex: { zh: '到红绿灯往左拐。', py: 'Dào hónglǜdēng wǎng zuǒ guǎi.', vi: 'Đến đèn giao thông thì rẽ trái.' } },
    { w: '红绿灯', py: 'hónglǜdēng', vi: 'đèn giao thông', pos: 'danh từ', tip: '红 đỏ + 绿 lục + 灯 đèn.', ex: { zh: '红绿灯左边有一个超市。', py: 'Hónglǜdēng zuǒbian yǒu yí ge chāoshì.', vi: 'Bên trái đèn giao thông có một siêu thị.' } },
    { w: '远', py: 'yuǎn', vi: 'xa', pos: 'tính từ', tip: 'Đối lập 近 jìn (gần). 远吗？ = có xa không?', ex: { zh: '车站远吗？ — 不远。', py: 'Chēzhàn yuǎn ma? — Bù yuǎn.', vi: 'Ga có xa không? — Không xa.' } },
    { w: '近', py: 'jìn', vi: 'gần', pos: 'tính từ', tip: 'Chữ 近 có bộ 辶 (đi) → gần.', ex: { zh: '我家离学校很近。', py: 'Wǒ jiā lí xuéxiào hěn jìn.', vi: 'Nhà tôi rất gần trường.' } },
    { w: '坐', py: 'zuò', vi: 'ngồi; đi (xe)', pos: 'động từ', tip: '坐 + phương tiện: 坐车, 坐飞机.', ex: { zh: '我坐地铁去学校。', py: 'Wǒ zuò dìtiě qù xuéxiào.', vi: 'Tôi đi tàu điện ngầm đến trường.' } },
    { w: '公共汽车', py: 'gōnggòng qìchē', vi: 'xe buýt', pos: 'danh từ', tip: '公共 công cộng + 汽车 xe hơi → xe buýt. Khẩu ngữ: 公交车.', ex: { zh: '我每天坐公共汽车上班。', py: 'Wǒ měitiān zuò gōnggòng qìchē shàngbān.', vi: 'Mỗi ngày tôi đi xe buýt đi làm.' } },
    { w: '地铁', py: 'dìtiě', vi: 'tàu điện ngầm', pos: 'danh từ', tip: '地 đất + 铁 sắt → đường sắt ngầm.', ex: { zh: '地铁站离这儿远吗？', py: 'Dìtiězhàn lí zhèr yuǎn ma?', vi: 'Ga tàu điện ngầm cách đây có xa không?' } },
    { w: '出租车', py: 'chūzūchē', vi: 'xe taxi', pos: 'danh từ', tip: '出租 cho thuê + 车 xe.', ex: { zh: '太远了，我们坐出租车去吧。', py: 'Tài yuǎn le, wǒmen zuò chūzūchē qù ba.', vi: 'Xa quá, chúng ta đi taxi nhé.' } },
    { w: '火车', py: 'huǒchē', vi: 'tàu hỏa', pos: 'danh từ', tip: '火 lửa + 车 xe → xe lửa.', ex: { zh: '我想坐火车去北京。', py: 'Wǒ xiǎng zuò huǒchē qù Běijīng.', vi: 'Tôi muốn đi tàu hỏa đến Bắc Kinh.' } },
    { w: '飞机', py: 'fēijī', vi: 'máy bay', pos: 'danh từ', tip: '飞 bay + 机 máy → máy bay.', ex: { zh: '坐飞机去上海要两个小时。', py: 'Zuò fēijī qù Shànghǎi yào liǎng ge xiǎoshí.', vi: 'Đi máy bay đến Thượng Hải mất hai tiếng.' } },
    { w: '走路', py: 'zǒulù', vi: 'đi bộ', pos: 'động từ ly hợp', tip: '走 đi + 路 đường → đi bộ.', ex: { zh: '很近，我们走路去吧。', py: 'Hěn jìn, wǒmen zǒulù qù ba.', vi: 'Rất gần, chúng ta đi bộ nhé.' } }
  ],
  grammar: [
    { title: 'Hỏi đường: 请问，…在哪儿？ / 去…怎么走？', pattern: '请问，+ Địa điểm + 在哪儿？  ／  去 + Địa điểm + 怎么走？',
      explain: '<p>Hai mẫu hỏi đường thông dụng nhất. <strong>在哪儿</strong> hỏi vị trí; <strong>怎么走</strong> hỏi cách đi. Luôn mở đầu bằng 请问 hoặc 你好 để lịch sự.</p>',
      examples: [
        { zh: '请问，地铁站在哪儿？', py: 'Qǐngwèn, dìtiězhàn zài nǎr?', vi: 'Xin hỏi, ga tàu điện ngầm ở đâu?' },
        { zh: '请问，去图书馆怎么走？', py: 'Qǐngwèn, qù túshūguǎn zěnme zǒu?', vi: 'Xin hỏi, đi đến thư viện đi thế nào?' },
        { zh: '请问，这附近有银行吗？', py: 'Qǐngwèn, zhè fùjìn yǒu yínháng ma?', vi: 'Xin hỏi, gần đây có ngân hàng không?' }
      ],
      mistake: 'Không hỏi trống không “银行在哪儿？” với người lạ; thêm 请问/你好 cho lịch sự.' },
    { title: 'Chỉ đường: 一直走, 往左/右拐, 到…', pattern: '一直走 → 到 + [mốc] + 往左/右拐 → 就在 + vị trí',
      explain: '<p>Câu chỉ đường thường nối bằng dấu phẩy theo trình tự hành động. <strong>往 + hướng + 拐</strong> = rẽ về phía nào. <strong>到 + mốc</strong> = khi đến mốc đó. <strong>就 jiù</strong> nhấn mạnh “chính là / ngay”.</p>',
      examples: [
        { zh: '一直走，到红绿灯往左拐。', py: 'Yìzhí zǒu, dào hónglǜdēng wǎng zuǒ guǎi.', vi: 'Đi thẳng, đến đèn giao thông thì rẽ trái.' },
        { zh: '往右拐，银行就在前面。', py: 'Wǎng yòu guǎi, yínháng jiù zài qiánmiàn.', vi: 'Rẽ phải, ngân hàng ngay ở phía trước.' },
        { zh: '一直往前走，就在右边。', py: 'Yìzhí wǎng qián zǒu, jiù zài yòubian.', vi: 'Cứ đi thẳng về phía trước, nó ở bên phải.' }
      ],
      mistake: 'Không nói 拐左 / 拐右; phải nói 往左拐 / 往右拐 (hoặc 向左拐 / 向右拐).' },
    { title: 'Phương tiện: 坐 + xe, 走路; hỏi 怎么去？', pattern: '坐 + Phương tiện + 去 + Nơi  ／  走路 + 去 + Nơi',
      explain: '<p>Nói rõ phương tiện: <strong>坐</strong> + tên xe (không cần 车 nếu tên đã có 车). Hỏi: <strong>你怎么去？</strong> hoặc <strong>坐什么车去？</strong> Đi bộ dùng <strong>走路</strong>. Có thể thêm 要 + thời gian: 要二十分钟 = mất 20 phút.</p>',
      examples: [
        { zh: '你怎么去北京？ — 我坐火车去。', py: 'Nǐ zěnme qù Běijīng? — Wǒ zuò huǒchē qù.', vi: 'Bạn đi Bắc Kinh bằng gì? — Tôi đi tàu hỏa.' },
        { zh: '你每天坐什么车上班？ — 坐地铁。', py: 'Nǐ měitiān zuò shénme chē shàngbān? — Zuò dìtiě.', vi: 'Mỗi ngày bạn đi xe gì đi làm? — Đi tàu điện ngầm.' },
        { zh: '学校很近，我走路去。', py: 'Xuéxiào hěn jìn, wǒ zǒulù qù.', vi: 'Trường rất gần, tôi đi bộ đến.' }
      ],
      mistake: 'Không nói 坐走路 hay 坐公共汽车走路; chọn một phương tiện.' },
    { title: 'Hỏi khoảng cách và thời gian', pattern: '…离…远吗？  ／  …要多少时间？',
      explain: '<p><strong>离 lí</strong> = cách (khoảng cách): A 离 B 很远 = A cách B rất xa. Hỏi thời gian: 要多少时间？ hoặc 要多长时间？ Trả lời: 要 + số + 时间 (分钟, 小时, 天).</p>',
      examples: [
        { zh: '你家离学校远吗？ — 不远，走路十分钟。', py: 'Nǐ jiā lí xuéxiào yuǎn ma? — Bù yuǎn, zǒulù shí fēnzhōng.', vi: 'Nhà bạn cách trường có xa không? — Không xa, đi bộ 10 phút.' },
        { zh: '坐飞机去上海要多少时间？', py: 'Zuò fēijī qù Shànghǎi yào duōshao shíjiān?', vi: 'Đi máy bay đến Thượng Hải mất bao nhiêu thời gian?' }
      ],
      mistake: 'Không nói 我家很远学校; đúng là 我家离学校很远.' }
  ],
  dialogue: {
    title: 'Hỏi đường đến ga tàu điện ngầm',
    context: 'Anna đang đứng trước trường, muốn đi ga tàu điện ngầm, hỏi một người qua đường.',
    lines: [
      { who: 'Anna', zh: '您好！请问，地铁站在哪儿？', py: 'Nín hǎo! Qǐngwèn, dìtiězhàn zài nǎr?', vi: 'Chào bác! Xin hỏi, ga tàu điện ngầm ở đâu ạ?' },
      { who: 'Người qua đường', zh: '地铁站不远。你一直往前走，到红绿灯往右拐。', py: 'Dìtiězhàn bù yuǎn. Nǐ yìzhí wǎng qián zǒu, dào hónglǜdēng wǎng yòu guǎi.', vi: 'Ga không xa. Cậu cứ đi thẳng về phía trước, đến đèn giao thông thì rẽ phải.' },
      { who: 'Anna', zh: '往右拐，然后呢？', py: 'Wǎng yòu guǎi, ránhòu ne?', vi: 'Rẽ phải, rồi sao nữa ạ?' },
      { who: 'Người qua đường', zh: '然后走两分钟，书店右边就是地铁站。', py: 'Ránhòu zǒu liǎng fēnzhōng, shūdiàn yòubian jiù shì dìtiězhàn.', vi: 'Sau đó đi hai phút, bên phải hiệu sách chính là ga tàu điện ngầm.' },
      { who: 'Anna', zh: '走路要多少时间？', py: 'Zǒulù yào duōshao shíjiān?', vi: 'Đi bộ mất bao nhiêu thời gian ạ?' },
      { who: 'Người qua đường', zh: '十分钟左右。', py: 'Shí fēnzhōng zuǒyòu.', vi: 'Khoảng mười phút.' },
      { who: 'Anna', zh: '太好了，谢谢您！', py: 'Tài hǎo le, xièxie nín!', vi: 'Tốt quá, cảm ơn bác!' }
    ]
  },
  exercises: [
    { type: 'choice', q: 'Câu nào hỏi đường lịch sự nhất?', options: ['请问，银行在哪儿？', '银行在哪儿？', '银行在哪儿吗？', '请问，银行怎么？'], answer: 0, explain: '请问 mở đầu câu hỏi với người lạ; 在哪儿 hỏi vị trí.' },
    { type: 'choice', q: '“Đi thẳng, đến đèn giao thông thì rẽ trái.” nói thế nào?', options: ['一直走，到红绿灯往左拐。', '一直走，到红绿灯往左走。', '直走，到红绿灯拐左。', '一直拐，到红绿灯往左走。'], answer: 0, explain: '一直走 + 到红绿灯 + 往左拐.' },
    { type: 'fill', q: 'Điền từ: 我坐___去北京。 (Tôi đi máy bay đến Bắc Kinh.)', hint: 'máy bay', accept: ['飞机'], answer: '飞机', explain: '坐飞机 = đi máy bay.' },
    { type: 'order', q: 'Sắp xếp thành câu “Cậu đi Bắc Kinh bằng gì?”', tokens: ['你', '怎么', '去', '北京'], explain: '你怎么去北京？ — 怎么 + động từ hỏi phương tiện/cách thức.' },
    { type: 'choice', q: '“Nhà tôi rất gần trường.” nói thế nào?', options: ['我家离学校很近。', '我家很近学校。', '我家在学校很。', '我家离学校很远。'], answer: 0, explain: 'A 离 B 很近 = A gần B. Chú ý 离 đứng giữa hai địa điểm.' },
    { type: 'fill', q: 'Điền từ: 到红绿灯往___拐。 (Đến đèn giao thông thì rẽ phải.)', hint: 'phải', accept: ['右'], answer: '右', explain: '往右拐 = rẽ phải; 往左拐 = rẽ trái.' },
    { type: 'listen', audio: '请问，去火车站怎么走？', q: 'Nghe và chọn điều người nói muốn hỏi.', options: ['Đường đến ga tàu hỏa', 'Giờ tàu chạy', 'Giá vé tàu', 'Vị trí đèn giao thông'], answer: 0, explain: '去火车站怎么走？ = đi đến ga tàu hỏa thế nào?' },
    { type: 'choice', q: '“Tôi đi bộ đến trường.” nói thế nào?', options: ['我走路去学校。', '我坐走路去学校。', '我走路坐学校。', '我去学校走路们。'], answer: 0, explain: '走路 = đi bộ, đứng trước 去: 我走路去学校。' },
    { type: 'fill', q: 'Dịch sang tiếng Trung: “Xin hỏi, nhà vệ sinh ở đâu?”', hint: '请问 · nhà vệ sinh 卫生间 · ở đâu 在哪儿', accept: ['请问卫生间在哪儿', '请问卫生间在哪里', '请问，卫生间在哪儿'], answer: '请问卫生间在哪儿', explain: '请问，卫生间在哪儿？' }
  ]
};
