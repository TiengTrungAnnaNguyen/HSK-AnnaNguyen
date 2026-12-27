/* HSK+ Lesson 2-3 · Sức khỏe, thời tiết & kế hoạch */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['2-3'] = {
  id: '2-3', level: 2, order: 3, kind: 'lesson',
  title: 'Sức khỏe, thời tiết & kế hoạch', zh: '健康、天气与计划',
  goal: 'Nói mình bị làm sao, khuyên người khác và trình bày dự định, kế hoạch tương lai.',
  minutes: 45,
  objectives: [
    'Diễn tả triệu chứng với 觉得, 有点儿 và cấu trúc 身体 + bộ phận + tính từ.',
    'Dùng 要…了 (sắp …), 会 (sẽ), 打算 (dự định), 希望 (hy vọng) để nói tương lai.',
    'Nói thời tiết với 天气, 下雨, 下雪, 暖和, 冷, 热, 刮风.',
    'Đưa lời khuyên với 应该 và câu cầu khiến 别…了.'
  ],
  guide: [
    { h: 'Đi khám bệnh cần nói được gì?', p: '<p>Bác sĩ hỏi: <strong>你怎么了？ / 哪儿不舒服？</strong> Bạn trả lời: <strong>我觉得有点儿头疼</strong> (tôi thấy hơi đau đầu), <strong>我感冒了 / 发烧了</strong> (tôi bị cảm / sốt rồi). Bác sĩ dặn: <strong>多喝水，多休息，按时吃药。</strong></p>' },
    { h: 'Tương lai: 要…了, 会, 打算', p: '<p><strong>要…了</strong> = sắp … rồi (sự việc gần xảy ra): 要下雨了! <strong>会</strong> = sẽ (khả năng/dự đoán): 明天会冷. <strong>打算 dǎsuan</strong> + động từ = dự định làm gì. <strong>希望 xīwàng</strong> = hy vọng (mong điều gì đó).</p>' },
    { h: 'Thời tiết: nói bằng tính từ làm vị ngữ', p: '<p>今天很冷 / 今天天气很好. Động từ thời tiết: 下雨 (mưa), 下雪 (tuyết), 刮风 (gió). Thay đổi thời tiết dùng 了: 下雨了 = trời mưa rồi. So sánh: 今天比昨天冷.</p>' }
  ],
  memory: [
    '病 = 疒 (bệnh) + 丙; 疼 = 疒 + 冬, 痛 = 疒 + 甬 — thấy mái che bệnh 疒 là biết liên quan ốm đau.',
    '药 có bộ 艹 (cây cỏ) → thuốc từ thảo mộc. 感冒: 感 cảm + 冒 bốc lên → cảm mạo.',
    '要…了 giống “sắp … đến nơi rồi”: 要下雨了! 会 giống “sẽ” trong dự đoán.',
    '应该 = 应 + 该 → nên, phải. 别 = đừng (别担心, 别忘了).'
  ],
  vocab: [
    { w: '身体', py: 'shēntǐ', vi: 'cơ thể, sức khỏe', pos: 'danh từ', tip: '身 thân + 体 thể → cơ thể.', ex: { zh: '你最近身体好吗？', py: 'Nǐ zuìjìn shēntǐ hǎo ma?', vi: 'Dạo này sức khỏe bạn tốt không?' } },
    { w: '生病', py: 'shēngbìng', vi: 'bị ốm', pos: 'động từ ly hợp', tip: '生 + 病 (bệnh) → mắc bệnh.', ex: { zh: '他昨天生病了，没来上课。', py: 'Tā zuótiān shēngbìng le, méi lái shàngkè.', vi: 'Hôm qua anh ấy bị ốm, không đến lớp.' } },
    { w: '感冒', py: 'gǎnmào', vi: 'bị cảm', pos: 'động từ / danh từ', tip: 'Cảm mạo; 我感冒了 = tôi bị cảm rồi.', ex: { zh: '我有点儿感冒。', py: 'Wǒ yǒudiǎnr gǎnmào.', vi: 'Tôi hơi bị cảm.' } },
    { w: '发烧', py: 'fāshāo', vi: 'bị sốt', pos: 'động từ ly hợp', tip: '发 + 烧 (nóng) → phát sốt.', ex: { zh: '他发烧了，应该去医院。', py: 'Tā fāshāo le, yīnggāi qù yīyuàn.', vi: 'Anh ấy sốt rồi, nên đi bệnh viện.' } },
    { w: '头疼', py: 'tóuténg', vi: 'đau đầu', pos: 'động từ / tính từ', tip: '头 đầu + 疼 đau. 我有点儿头疼.', ex: { zh: '我觉得有点儿头疼。', py: 'Wǒ juéde yǒudiǎnr tóuténg.', vi: 'Tôi thấy hơi đau đầu.' } },
    { w: '药', py: 'yào', vi: 'thuốc', pos: 'danh từ', tip: '吃药 = uống thuốc; 药店 = hiệu thuốc.', ex: { zh: '别忘了吃药！', py: 'Bié wàng le chī yào!', vi: 'Đừng quên uống thuốc nhé!' } },
    { w: '医院', py: 'yīyuàn', vi: 'bệnh viện', pos: 'danh từ', tip: '医 y + 院 viện.', ex: { zh: '医院离我家不远。', py: 'Yīyuàn lí wǒ jiā bù yuǎn.', vi: 'Bệnh viện cách nhà tôi không xa.' } },
    { w: '休息', py: 'xiūxi', vi: 'nghỉ ngơi', pos: 'động từ', tip: '休 nghỉ + 息 hơi thở → nghỉ ngơi. 息 đọc nhẹ.', ex: { zh: '你今天应该在家休息。', py: 'Nǐ jīntiān yīnggāi zài jiā xiūxi.', vi: 'Hôm nay bạn nên nghỉ ngơi ở nhà.' } },
    { w: '应该', py: 'yīnggāi', vi: 'nên', pos: 'động từ năng nguyện', tip: '应该 + động từ = nên làm gì.', ex: { zh: '你应该多喝水。', py: 'Nǐ yīnggāi duō hē shuǐ.', vi: 'Bạn nên uống nhiều nước.' } },
    { w: '觉得', py: 'juéde', vi: 'cảm thấy, thấy rằng', pos: 'động từ', tip: '觉得 + mệnh đề/tính từ: 我觉得很好.', ex: { zh: '你觉得怎么样？', py: 'Nǐ juéde zěnmeyàng?', vi: 'Bạn thấy thế nào?' } },
    { w: '天气', py: 'tiānqì', vi: 'thời tiết', pos: 'danh từ', tip: '天 trời + 气 khí → thời tiết.', ex: { zh: '明天的天气怎么样？', py: 'Míngtiān de tiānqì zěnmeyàng?', vi: 'Thời tiết ngày mai thế nào?' } },
    { w: '下雨', py: 'xiàyǔ', vi: 'mưa', pos: 'động từ ly hợp', tip: '下 + 雨 mưa → trời mưa. 要下雨了!', ex: { zh: '外边下雨了，带伞吧。', py: 'Wàibian xiàyǔ le, dài sǎn ba.', vi: 'Ngoài trời mưa rồi, mang ô đi nhé.' } },
    { w: '暖和', py: 'nuǎnhuo', vi: 'ấm áp', pos: 'tính từ', tip: 'huo đọc nhẹ: nuǎnhuo.', ex: { zh: '春天很暖和。', py: 'Chūntiān hěn nuǎnhuo.', vi: 'Mùa xuân rất ấm áp.' } },
    { w: '打算', py: 'dǎsuan', vi: 'dự định', pos: 'động từ / danh từ', tip: '打算 + động từ: 我打算去中国.', ex: { zh: '假期你打算做什么？', py: 'Jiàqī nǐ dǎsuan zuò shénme?', vi: 'Kỳ nghỉ bạn dự định làm gì?' } },
    { w: '希望', py: 'xīwàng', vi: 'hy vọng', pos: 'động từ', tip: '希望 + mệnh đề: 希望你能来.', ex: { zh: '我希望明天下雪。', py: 'Wǒ xīwàng míngtiān xiàxuě.', vi: 'Tôi hy vọng ngày mai có tuyết.' } },
    { w: '别', py: 'bié', vi: 'đừng', pos: 'phó từ', tip: '别 + động từ: 别担心, 别忘了.', ex: { zh: '别担心，我很好。', py: 'Bié dānxīn, wǒ hěn hǎo.', vi: 'Đừng lo, tôi ổn mà.' } }
  ],
  grammar: [
    { title: 'Hỏi bệnh và mô tả triệu chứng', pattern: '你怎么了？ — 我觉得 + 有点儿 + [triệu chứng]；我感冒/发烧了',
      explain: '<p>Hỏi ai đó có vẻ không khỏe: <strong>你怎么了？</strong> hoặc 你不舒服吗？ Trả lời: 我觉得有点儿头疼 / 我感冒了 / 我发烧了. <strong>有点儿</strong> + tính từ = hơi … (mang sắc thái không vui). Lời khuyên: 应该 + động từ; 别 + động từ.</p>',
      examples: [
        { zh: '你怎么了？ — 我有点儿感冒，头疼。', py: 'Nǐ zěnme le? — Wǒ yǒudiǎnr gǎnmào, tóuténg.', vi: 'Bạn làm sao thế? — Tôi hơi bị cảm, đau đầu.' },
        { zh: '你应该多喝水，好好休息。', py: 'Nǐ yīnggāi duō hē shuǐ, hǎohāo xiūxi.', vi: 'Bạn nên uống nhiều nước, nghỉ ngơi tử tế.' },
        { zh: '别忘了吃药！', py: 'Bié wàng le chī yào!', vi: 'Đừng quên uống thuốc nhé!' }
      ],
      mistake: 'Không nói 我有点儿很头疼 (thừa 很); 有点儿 + tính từ, không đi với 很/非常.' },
    { title: '要…了 (sắp), 会 (sẽ), 打算 (dự định)', pattern: '要 + Động từ + 了  ／  会 + Động từ/Tính từ  ／  打算 + Động từ',
      explain: '<p><strong>要…了</strong>: việc sắp xảy ra ngay (要下雨了, 我要走了). <strong>会</strong>: sẽ, dự đoán tương lai (明天会下雪吗？). <strong>打算</strong>: dự định có chủ ý (我打算去旅行). <strong>希望</strong>: hy vọng điều gì đó xảy ra (希望你会喜欢).</p>',
      examples: [
        { zh: '你看，要下雨了！', py: 'Nǐ kàn, yào xiàyǔ le!', vi: 'Bạn xem, sắp mưa rồi!' },
        { zh: '明天会下雪吗？ — 可能会。', py: 'Míngtiān huì xiàxuě ma? — Kěnéng huì.', vi: 'Ngày mai có tuyết không? — Có lẽ có.' },
        { zh: '暑假我打算去中国旅行。', py: 'Shǔjià wǒ dǎsuan qù Zhōngguó lǚxíng.', vi: 'Kỳ nghỉ hè tôi dự định đi du lịch Trung Quốc.' }
      ],
      mistake: 'Không dùng 会 cho việc chắc chắn đã lên kế hoạch (thay bằng 打算); 要…了 không đi với 昨天 (việc sắp tới).' },
    { title: 'Thời tiết và câu không cần chủ ngữ', pattern: '今天 + (很) + Tính từ thời tiết  ／  (要) + 下雨/下雪/刮风 + 了',
      explain: '<p>Thời tiết không cần chủ ngữ cụ thể: 今天很冷 / 外边下雨了. Hỏi: 今天天气怎么样？ So sánh: 今天比昨天暖和一点儿. <strong>了</strong> báo thay đổi: 暖和了 = ấm lên rồi.</p>',
      examples: [
        { zh: '今天天气怎么样？ — 很好，不冷也不热。', py: 'Jīntiān tiānqì zěnmeyàng? — Hěn hǎo, bù lěng yě bú rè.', vi: 'Hôm nay thời tiết thế nào? — Rất đẹp, không lạnh cũng không nóng.' },
        { zh: '外边下雪了，多穿点儿衣服。', py: 'Wàibian xiàxuě le, duō chuān diǎnr yīfu.', vi: 'Ngoài trời có tuyết rồi, mặc thêm quần áo nhé.' }
      ],
      mistake: 'Không nói 今天下雨是; động từ 下雨 tự làm vị ngữ: 今天下雨了.' }
  ],
  dialogue: {
    title: 'Bạn bị ốm và kế hoạch cuối tuần',
    context: 'Lý Minh gọi cho Anna, thấy giọng cô ấy không khỏe và hỏi kế hoạch cuối tuần.',
    lines: [
      { who: 'Lý Minh', zh: '喂，安娜，你怎么了？嗓子不舒服吗？', py: 'Wéi, Ānnà, nǐ zěnme le? Sǎngzi bù shūfu ma?', vi: 'Alo, Anna, bạn sao thế? Cổ họng không thoải mái à?' },
      { who: 'Anna', zh: '我有点儿感冒，也有点儿发烧。', py: 'Wǒ yǒudiǎnr gǎnmào, yě yǒudiǎnr fāshāo.', vi: 'Tôi hơi bị cảm, cũng hơi sốt.' },
      { who: 'Lý Minh', zh: '那你在家好好休息，别忘了吃药。', py: 'Nà nǐ zài jiā hǎohāo xiūxi, bié wàng le chī yào.', vi: 'Vậy bạn nghỉ ngơi tử tế ở nhà, đừng quên uống thuốc.' },
      { who: 'Anna', zh: '我知道。明天可能要下雨了。', py: 'Wǒ zhīdào. Míngtiān kěnéng yào xiàyǔ le.', vi: 'Tôi biết. Ngày mai có lẽ sắp mưa.' },
      { who: 'Lý Minh', zh: '是，天气会变冷。周末你打算做什么？', py: 'Shì, tiānqì huì biàn lěng. Zhōumò nǐ dǎsuan zuò shénme?', vi: 'Ừ, thời tiết sẽ lạnh đi. Cuối tuần bạn dự định làm gì?' },
      { who: 'Anna', zh: '我本来打算去公园运动，现在应该在家休息。', py: 'Wǒ běnlái dǎsuan qù gōngyuán yùndòng, xiànzài yīnggāi zài jiā xiūxi.', vi: 'Vốn dĩ tôi định ra công viên tập thể thao, giờ nên ở nhà nghỉ ngơi.' },
      { who: 'Lý Minh', zh: '身体最重要。希望你早点儿好！', py: 'Shēntǐ zuì zhòngyào. Xīwàng nǐ zǎodiǎnr hǎo!', vi: 'Sức khỏe là quan trọng nhất. Mong bạn sớm khỏi!' },
      { who: 'Anna', zh: '谢谢你！下周我们再一起去运动吧。', py: 'Xièxie nǐ! Xià zhōu wǒmen zài yìqǐ qù yùndòng ba.', vi: 'Cảm ơn bạn! Tuần sau chúng ta lại cùng đi tập thể thao nhé.' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Bạn làm sao thế?” nói thế nào?', options: ['你怎么了？', '你什么了？', '你哪儿？', '你是怎么了吗？'], answer: 0, explain: '你怎么了？ = bạn làm sao thế? (hỏi thăm khi người kia có vẻ không khỏe).' },
    { type: 'fill', q: 'Điền từ: 我感冒了，觉得有点儿___疼。 (Tôi bị cảm, thấy hơi đau đầu.)', hint: 'đầu', accept: ['头'], answer: '头', explain: '头疼 = đau đầu.' },
    { type: 'choice', q: '“Bạn nên uống nhiều nước.” nói thế nào?', options: ['你应该多喝水。', '你应该喝水多。', '你多应该喝水。', '你喝多水应该。'], answer: 0, explain: '应该 + 多 + động từ + tân ngữ: 应该多喝水.' },
    { type: 'choice', q: 'Chọn câu đúng: “Sắp mưa rồi!”', options: ['要下雨了！', '会下雨了！', '下雨要了！', '要下雨吗！'], answer: 0, explain: '要 + động từ + 了 = sắp … rồi.' },
    { type: 'order', q: 'Sắp xếp thành câu “Ngày mai có lẽ sẽ lạnh.”', tokens: ['明天', '可能', '会', '很冷'], explain: '明天 + 可能 + 会 + 很冷 → 明天可能会很冷。' },
    { type: 'fill', q: 'Điền từ: 你___打算做什么？ (Bạn dự định làm gì?)', hint: 'dự định (danh từ/động từ)', accept: ['打算'], answer: '打算', explain: '打算 + động từ = dự định làm gì.' },
    { type: 'listen', audio: '外边下雪了，天气很冷。', q: 'Nghe và chọn thời tiết đúng.', options: ['Có tuyết, rất lạnh', 'Có mưa, rất lạnh', 'Có nắng, ấm áp', 'Có gió, mát mẻ'], answer: 0, explain: '下雪 = có tuyết; 很冷 = rất lạnh.' },
    { type: 'choice', q: '“Đừng quên uống thuốc nhé!” nói thế nào?', options: ['别忘了吃药！', '别吃药忘了！', '不别忘吃药！', '别忘记药吃！'], answer: 0, explain: '别 + 忘 + 了 + 吃药: 别忘了吃药！' },
    { type: 'choice', q: 'Câu nào SAI?', options: ['我有点儿很头疼。', '我有点儿头疼。', '我感冒了。', '我应该在家休息。'], answer: 0, explain: '有点儿 không đi với 很: 我有点儿头疼.' }
  ]
};
