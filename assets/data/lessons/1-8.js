/* HSK+ Lesson 1-8 · Ôn tập HSK 1 — Tự tin giao tiếp 8 tình huống */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-8'] = {
  id: '1-8', level: 1, order: 8, kind: 'review',
  title: 'Ôn tập HSK 1: tự tin trong 8 tình huống', zh: '一级复习与综合练习',
  goal: 'Hệ thống lại toàn bộ HSK 1: thanh điệu – số – thời gian – giới thiệu – gia đình – ăn uống – nhà ở – hỏi đường, kèm trợ từ và trật tự câu.',
  minutes: 45,
  objectives: [
    'Tự giới thiệu bản thân 4–5 câu có tên, quốc tịch, nghề, sở thích.',
    'Xử lý 8 tình huống: chào hỏi, hỏi giờ, gọi món, mua hàng, hỏi nhà, hỏi đường, nói sở thích, rủ rê.',
    'Dùng đúng 的, 吗, 呢, 吧, 也, 都 trong câu ngắn.',
    'Tự kiểm tra bằng 10 câu hỗn hợp và biết phần nào cần ôn lại.'
  ],
  guide: [
    { h: 'Bản đồ HSK 1 trong một trang', p: '<p><strong>1. Chào – tên:</strong> 你好 / 您好, 我叫…, 我是…人, 很高兴认识你。<br><strong>2. Số & thời gian:</strong> 0–100, 今天几月几号星期几, 现在几点, 每天…。<br><strong>3. Gia đình:</strong> 我家有…口人, 有/没有, 几岁 / 多大。<br><strong>4. Ăn uống – mua:</strong> 想 + V, 要 + N, 多少钱, 个/本/杯, 还是。<br><strong>5. Nhà ở:</strong> 在 + nơi chốn + V, 桌子上, 有。<br><strong>6. Đi lại:</strong> 请问…在哪儿 / 怎么走, 坐车, 走路。</p>' },
    { h: 'Ba trợ từ ngữ khí phải phân biệt', p: '<p><strong>吗 ma:</strong> biến câu kể thành câu hỏi Có/Không (你是学生吗？). <strong>呢 ne:</strong> hỏi ngược “còn…?” (你呢？). <strong>吧 ba:</strong> rủ rê, đề nghị, phỏng đoán (我们走吧！). Không dùng 吗 trong câu đã có từ nghi vấn (什么, 谁, 哪, 几, 多少).</p>' },
    { h: 'Trật tự câu vàng', p: '<p><strong>Chủ ngữ + [Thời gian] + [在 + nơi chốn] + [Phó từ: 也/都/常常] + Động từ + Tân ngữ.</strong> Ví dụ: 我明天也坐地铁去学校. Nắm được trật tự này là 80% ngữ pháp HSK 1.</p>' }
  ],
  memory: [
    'Tự tạo “bản đồ tình huống”: vẽ 8 ô, mỗi ô một câu mẫu bạn có thể nói ngay không cần nhìn.',
    'Luyện phản xạ: bốc một thẻ tình huống bất kỳ, nói 2 câu trong 5 giây — ghi âm và nghe lại.',
    'Các cặp hay nhầm: 几/多少 (hỏi số), 二/两 (số 2), 想/要 (muốn), 吗/呢/吧 (trợ từ), 在/有 (vị trí).',
    'Trước khi làm bài tập bên dưới, hãy tự nói to phần “Mục tiêu” mà không nhìn chữ.'
  ],
  vocab: [
    { w: '名字', py: 'míngzi', vi: 'tên', pos: 'danh từ', tip: '名 + 字 (chữ) → tên gọi. Hỏi: 你叫什么名字？', ex: { zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?' } },
    { w: '几岁', py: 'jǐ suì', vi: 'mấy tuổi', pos: 'cụm từ', tip: 'Hỏi tuổi trẻ nhỏ; người lớn dùng 多大.', ex: { zh: '你妹妹几岁？', py: 'Nǐ mèimei jǐ suì?', vi: 'Em gái bạn mấy tuổi?' } },
    { w: '认识', py: 'rènshi', vi: 'biết, quen', pos: 'động từ', tip: '很高兴认识你 = rất vui được biết bạn.', ex: { zh: '认识你我很高兴。', py: 'Rènshi nǐ wǒ hěn gāoxìng.', vi: 'Được biết bạn tôi rất vui.' } },
    { w: '多少钱', py: 'duōshao qián', vi: 'bao nhiêu tiền', pos: 'cụm từ', tip: 'Hỏi giá: …多少钱？', ex: { zh: '这些水果多少钱？', py: 'Zhèxiē shuǐguǒ duōshao qián?', vi: 'Chỗ hoa quả này bao nhiêu tiền?' } },
    { w: '哪儿', py: 'nǎr', vi: 'ở đâu', pos: 'đại từ nghi vấn', tip: '在哪儿？ = ở đâu?', ex: { zh: '请问，超市在哪儿？', py: 'Qǐngwèn, chāoshì zài nǎr?', vi: 'Xin hỏi, siêu thị ở đâu?' } },
    { w: '因为', py: 'yīnwèi', vi: 'bởi vì', pos: 'liên từ', tip: 'Dùng khi nêu lý do: 因为…所以… (bởi vì… nên…).', ex: { zh: '因为下雨，我在家看书。', py: 'Yīnwèi xiàyǔ, wǒ zài jiā kàn shū.', vi: 'Vì trời mưa, tôi ở nhà đọc sách.' } },
    { w: '所以', py: 'suǒyǐ', vi: 'cho nên', pos: 'liên từ', tip: 'Đi cặp với 因为: 因为…所以…', ex: { zh: '因为很忙，所以我不去运动了。', py: 'Yīnwèi hěn máng, suǒyǐ wǒ bú qù yùndòng le.', vi: 'Vì bận nên tôi không đi tập thể thao nữa.' } },
    { w: '都', py: 'dōu', vi: 'đều', pos: 'phó từ', tip: 'Đứng sau chủ ngữ số nhiều, trước động từ/tính từ: 我们都是学生。', ex: { zh: '我们都是越南人。', py: 'Wǒmen dōu shì Yuènánrén.', vi: 'Chúng tôi đều là người Việt Nam.' } },
    { w: '也', py: 'yě', vi: 'cũng', pos: 'phó từ', tip: 'Đứng trước động từ: 我也喜欢喝茶。', ex: { zh: '我也很高兴认识你！', py: 'Wǒ yě hěn gāoxìng rènshi nǐ!', vi: 'Tôi cũng rất vui được biết bạn!' } },
    { w: '一起', py: 'yìqǐ', vi: 'cùng nhau', pos: 'phó từ', tip: '一起 + động từ; đọc yìqǐ.', ex: { zh: '我们一起去吃饭吧。', py: 'Wǒmen yìqǐ qù chīfàn ba.', vi: 'Chúng ta cùng đi ăn nhé.' } },
    { w: '说话', py: 'shuōhuà', vi: 'nói chuyện', pos: 'động từ ly hợp', tip: '说 nói + 话 lời → nói chuyện.', ex: { zh: '他正在跟朋友说话。', py: 'Tā zhèngzài gēn péngyou shuōhuà.', vi: 'Anh ấy đang nói chuyện với bạn.' } },
    { w: '现在', py: 'xiànzài', vi: 'bây giờ', pos: 'danh từ', tip: 'Cụm thời gian đứng trước động từ.', ex: { zh: '现在几点？', py: 'Xiànzài jǐ diǎn?', vi: 'Bây giờ là mấy giờ?' } }
  ],
  grammar: [
    { title: 'Trật tự câu tổng hợp HSK 1', pattern: 'Chủ ngữ + Thời gian + 在 + Nơi chốn + Phó từ + Động từ + Tân ngữ',
      explain: '<p>Ghép tất cả những gì đã học vào một khung duy nhất. Phó từ (也, 都, 常常, 有时候) đứng sau chủ ngữ/ cụm thời gian và trước động từ. Cụm <strong>在 + nơi chốn</strong> cũng đứng trước động từ.</p>',
      examples: [
        { zh: '我明天也在家看书。', py: 'Wǒ míngtiān yě zài jiā kàn shū.', vi: 'Ngày mai tôi cũng đọc sách ở nhà.' },
        { zh: '我们周末常常一起在公园运动。', py: 'Wǒmen zhōumò chángcháng yìqǐ zài gōngyuán yùndòng.', vi: 'Cuối tuần chúng tôi thường cùng nhau tập thể thao ở công viên.' },
        { zh: '她们都是学生。', py: 'Tāmen dōu shì xuésheng.', vi: 'Họ đều là học sinh.' }
      ],
      mistake: 'Lỗi hay gặp: 我常常明天… (sai vì 常常 trước thời gian) hoặc 我都喜欢茶喝 (sai trật tự tân ngữ).' },
    { title: 'Phân biệt 吗 – 呢 – 吧', pattern: 'Câu kể + 吗？  ／  Danh từ + 呢？  ／  Câu rủ + 吧！',
      explain: '<p>Ba trợ từ ngữ khí đặt cuối câu. 吗 hỏi Có/Không; 呢 hỏi ngược “còn…?”; 吧 rủ rê/đề nghị. Không dùng 吗 khi câu đã có từ nghi vấn.</p>',
      examples: [
        { zh: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', vi: 'Bạn là học sinh phải không?' },
        { zh: '我是学生，你呢？', py: 'Wǒ shì xuésheng, nǐ ne?', vi: 'Tôi là học sinh, còn bạn?' },
        { zh: '周末我们一起去吧！', py: 'Zhōumò wǒmen yìqǐ qù ba!', vi: 'Cuối tuần chúng ta cùng đi nhé!' }
      ],
      mistake: 'Không nói 你叫什么吗？ hay 你去哪儿吗？ — đã có từ nghi vấn thì bỏ 吗.' },
    { title: '因为…所以… và câu có 都 / 也', pattern: '因为 + Lý do，所以 + Kết quả  ／  Chủ ngữ + 都/也 + Động từ',
      explain: '<p><strong>因为…所以…</strong> nối lý do – kết quả; có thể dùng một trong hai. <strong>都</strong> = tất cả đều, <strong>也</strong> = cũng, cả hai đều đứng sau chủ ngữ và trước động từ; nếu có cả hai: 也都是 / 也都喜欢.</p>',
      examples: [
        { zh: '因为今天很冷，所以我不去公园了。', py: 'Yīnwèi jīntiān hěn lěng, suǒyǐ wǒ bú qù gōngyuán le.', vi: 'Vì hôm nay rất lạnh nên tôi không đi công viên nữa.' },
        { zh: '我们也都喜欢中国菜。', py: 'Wǒmen yě dōu xǐhuan Zhōngguó cài.', vi: 'Chúng tôi cũng đều thích món ăn Trung Quốc.' }
      ],
      mistake: 'Không đặt 都 sau động từ (我们都喜欢, KHÔNG nói 我们喜欢都).' }
  ],
  dialogue: {
    title: 'Một ngày ở Bắc Kinh — hội thoại tổng hợp',
    context: 'Anna đi chơi cùng Lý Minh: hẹn giờ, ăn trưa, hỏi đường và nói về kế hoạch tối.',
    lines: [
      { who: 'Lý Minh', zh: '安娜，明天周末，你想去哪儿？', py: 'Ānnà, míngtiān zhōumò, nǐ xiǎng qù nǎr?', vi: 'Anna, mai là cuối tuần, bạn muốn đi đâu?' },
      { who: 'Anna', zh: '我想去公园，下午还想去书店。', py: 'Wǒ xiǎng qù gōngyuán, xiàwǔ hái xiǎng qù shūdiàn.', vi: 'Tôi muốn đi công viên, chiều còn muốn đi hiệu sách.' },
      { who: 'Lý Minh', zh: '好。我们九点在地铁站见，怎么样？', py: 'Hǎo. Wǒmen jiǔ diǎn zài dìtiězhàn jiàn, zěnmeyàng?', vi: 'Được. Chúng ta 9 giờ gặp nhau ở ga tàu điện ngầm, thế nào?' },
      { who: 'Anna', zh: '九点太早了。十点吧。', py: 'Jiǔ diǎn tài zǎo le. Shí diǎn ba.', vi: '9 giờ sớm quá. 10 giờ đi.' },
      { who: 'Lý Minh', zh: '好，十点。我们坐公共汽车去公园吗？', py: 'Hǎo, shí diǎn. Wǒmen zuò gōnggòng qìchē qù gōngyuán ma?', vi: 'Được, 10 giờ. Chúng ta đi xe buýt đến công viên nhé?' },
      { who: 'Anna', zh: '公园不远，我们走路去吧。', py: 'Gōngyuán bù yuǎn, wǒmen zǒulù qù ba.', vi: 'Công viên không xa, chúng ta đi bộ nhé.' },
      { who: 'Lý Minh', zh: '好！中午我请你吃饺子，怎么样？', py: 'Hǎo! Zhōngwǔ wǒ qǐng nǐ chī jiǎozi, zěnmeyàng?', vi: 'Hay quá! Buổi trưa tôi mời bạn ăn sủi cảo nhé?' },
      { who: 'Anna', zh: '太好了！我不吃肉，有鸡蛋饺子吗？', py: 'Tài hǎo le! Wǒ bù chī ròu, yǒu jīdàn jiǎozi ma?', vi: 'Tuyệt quá! Tôi không ăn thịt, có sủi cảo trứng không?' },
      { who: 'Lý Minh', zh: '有。那明天十点见！', py: 'Yǒu. Nà míngtiān shí diǎn jiàn!', vi: 'Có. Vậy hẹn mai 10 giờ gặp nhé!' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Tôi là người Việt Nam, còn bạn?” nói thế nào?', options: ['我是越南人，你呢？', '我是越南人，你吗？', '我是越南人，你吧？', '我是越南人，你去哪儿？'], answer: 0, explain: '呢 hỏi ngược “còn bạn?”: 你呢？' },
    { type: 'choice', q: 'Chọn câu hỏi đúng cho câu trả lời “现在下午三点半。”', options: ['现在几点？', '现在几号？', '今天星期几？', '你几岁？'], answer: 0, explain: 'Hỏi giờ: 现在几点？' },
    { type: 'fill', q: 'Điền từ: 我们___是学生。 (Chúng tôi đều là học sinh.)', hint: 'đều', accept: ['都'], answer: '都', explain: '都 đứng sau chủ ngữ số nhiều, trước 是.' },
    { type: 'choice', q: '“Cuối tuần chúng ta cùng đi ăn nhé!” nói thế nào?', options: ['周末我们一起去吃饭吧！', '周末我们一起去吃饭吗！', '周末我们一起去吃饭呢！', '周末我们一起去吃饭的！'], answer: 0, explain: '吧 cuối câu rủ rê, đề nghị.' },
    { type: 'order', q: 'Sắp xếp thành câu “Ngày mai tôi cũng đọc sách ở nhà.”', tokens: ['我', '明天', '也', '在家', '看书'], explain: '我 + 明天 + 也 + 在家 + 看书 → 我明天也在家看书。' },
    { type: 'choice', q: '“Em gái tôi năm nay 12 tuổi.” nói thế nào?', options: ['我妹妹今年十二岁。', '我妹妹今天十二岁。', '我妹妹十二岁今年。', '我妹妹是今年十二岁。'], answer: 0, explain: '今年 (năm nay) + 十二岁 (12 tuổi).' },
    { type: 'fill', q: 'Điền từ để hỏi số lượng: 你家有___口人？ (Nhà bạn có mấy người?)', hint: 'mấy', accept: ['几'], answer: '几', explain: '几 + 口 + 人 = mấy người.' },
    { type: 'choice', q: '“请问，去图书馆怎么走？” nghĩa là gì?', options: ['Xin hỏi, đi đến thư viện thế nào?', 'Xin hỏi, thư viện ở đâu?', 'Xin hỏi, thư viện mấy giờ mở cửa?', 'Xin hỏi, đây có phải thư viện không?'], answer: 0, explain: '去 + địa điểm + 怎么走 = đi đến … thế nào.' },
    { type: 'listen', audio: '因为今天很冷，所以我不去公园了。', q: 'Nghe và chọn lý do đúng.', options: ['Hôm nay rất lạnh', 'Hôm nay rất bận', 'Hôm nay trời mưa', 'Hôm nay bạn ấy ốm'], answer: 0, explain: '因为今天很冷 = vì hôm nay rất lạnh.' },
    { type: 'choice', q: 'Câu nào SAI ngữ pháp?', options: ['你叫什么吗？', '你叫什么？', '你叫什么名字？', '请问，你叫什么名字？'], answer: 0, explain: 'Đã có từ nghi vấn 什么 thì không thêm 吗 cuối câu.' },
    { type: 'fill', q: 'Dịch sang tiếng Trung: “Tôi muốn uống một cốc trà.”', hint: '我 · muốn 想 · uống 喝 · một cốc trà 一杯茶', accept: ['我想喝一杯茶'], answer: '我想喝一杯茶', explain: '我想喝一杯茶。' },
    { type: 'pinyin', q: 'Gõ pinyin cho câu “你好吗？” (viết liền, không cần dấu câu).', show: '你好吗？', answer: 'nǐ hǎo ma', explain: 'nǐ hǎo ma — 吗 đọc thanh nhẹ.' }
  ]
};
