/* HSK+ Lesson 2-1 · So sánh & miêu tả người, đồ vật */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['2-1'] = {
  id: '2-1', level: 2, order: 1, kind: 'lesson',
  title: 'So sánh & miêu tả người, đồ vật', zh: '比较与描述',
  goal: 'So sánh hai thứ với 比, miêu tả mức độ với 得 và nhận xét bằng 最 / 更 / 非常.',
  minutes: 45,
  objectives: [
    'Nói A 比 B + tính từ đúng trật tự, biết phủ định là A 没有 B + tính từ.',
    'Dùng 最 = nhất, 更 = hơn nữa, 非常 = vô cùng, 太…了 = quá … rồi.',
    'Miêu tả ngoại hình: 高, 矮, 胖, 瘦, 头发, 眼睛 và màu sắc.',
    'Dùng 得 để nói mức độ của hành động: 说得很流利.'
  ],
  guide: [
    { h: 'Công thức so sánh 比', p: '<p><strong>A + 比 + B + Tính từ</strong> = A … hơn B. Ví dụ: 我比他高 (tôi cao hơn anh ấy). Không dùng 很/非常 trước tính từ trong câu 比. Phủ định KHÔNG phải 不比 (nghĩa “không hơn”), mà dùng <strong>A + 没有 + B + Tính từ</strong> = A không … bằng B. Hỏi: 你比他高吗？ / 你和他谁高？</p>' },
    { h: 'Mức độ: 最, 更, 非常, 太…了', p: '<p><strong>最 zuì</strong> + tính từ = … nhất (最高). <strong>更 gèng</strong> + tính từ = … hơn (更好) — dùng khi so sánh ngầm. <strong>非常 fēicháng</strong> = vô cùng/rất. <strong>太 + tính từ + 了</strong> = quá … (太好了！/ 太贵了！) — thường mang sắc thái cảm thán.</p>' },
    { h: 'Miêu tả ngoại hình theo thứ tự', p: '<p>Từ tổng quát → chi tiết: <strong>她很高，很瘦，头发很长，眼睛很大。</strong> Màu sắc đứng trước danh từ: 红衣服 (áo đỏ), 黑头发 (tóc đen), 大眼睛 (mắt to). Nhớ 的 giữa tính từ miêu tả và danh từ khi cần: 漂亮的女孩.</p>' }
  ],
  memory: [
    '比 = hai chữ 匕 đứng cạnh nhau → so sánh. Trong câu 比, tính từ đứng CUỐI, không có 很.',
    '最 = 日 + 取? — nhìn 最 có chữ 取 (lấy) → lấy cái đứng đầu → nhất. 更 có nét 曰 + 攵? → càng thêm.',
    '没有…那么/这么 = “không … như thế”: 我没有他那么高 = tôi không cao bằng anh ấy.',
    '得 de đứng sau động từ để “đo” mức độ: 说得很好 = nói hay lắm.'
  ],
  vocab: [
    { w: '比', py: 'bǐ', vi: 'so với, hơn', pos: 'giới từ', tip: 'A + 比 + B + tính từ: 我比你高.', ex: { zh: '今天比昨天暖和。', py: 'Jīntiān bǐ zuótiān nuǎnhuo.', vi: 'Hôm nay ấm hơn hôm qua.' } },
    { w: '高', py: 'gāo', vi: 'cao', pos: 'tính từ', tip: 'Đối lập 矮 ǎi (thấp). 身高 = chiều cao.', ex: { zh: '他比我高一点儿。', py: 'Tā bǐ wǒ gāo yìdiǎnr.', vi: 'Anh ấy cao hơn tôi một chút.' } },
    { w: '矮', py: 'ǎi', vi: 'thấp (chiều cao)', pos: 'tính từ', tip: 'Dùng cho người/nhà thấp; đồ vật dùng 低 dī.', ex: { zh: '我妹妹比我矮。', py: 'Wǒ mèimei bǐ wǒ ǎi.', vi: 'Em gái tôi thấp hơn tôi.' } },
    { w: '胖', py: 'pàng', vi: 'béo, mập', pos: 'tính từ', tip: 'Đối lập 瘦 shòu (gầy). 胖 có bộ 月 (thịt).', ex: { zh: '这只小猫很胖。', py: 'Zhè zhī xiǎo māo hěn pàng.', vi: 'Con mèo nhỏ này rất béo.' } },
    { w: '瘦', py: 'shòu', vi: 'gầy, mảnh', pos: 'tính từ', tip: 'Bộ 疒 (bệnh) → gầy; cũng nghĩa “thịt nạc”.', ex: { zh: '他最近很忙，也很瘦。', py: 'Tā zuìjìn hěn máng, yě hěn shòu.', vi: 'Dạo này anh ấy rất bận, cũng rất gầy.' } },
    { w: '最', py: 'zuì', vi: 'nhất', pos: 'phó từ', tip: '最 + tính từ/động từ: 最好, 最喜欢.', ex: { zh: '她是我们班最高的。', py: 'Tā shì wǒmen bān zuì gāo de.', vi: 'Cô ấy là người cao nhất lớp chúng tôi.' } },
    { w: '更', py: 'gèng', vi: 'hơn, càng', pos: 'phó từ', tip: '更 + tính từ khi so sánh ngầm: 这个更好.', ex: { zh: '这个苹果更大，也更好吃。', py: 'Zhège píngguǒ gèng dà, yě gèng hǎochī.', vi: 'Quả táo này to hơn, cũng ngon hơn.' } },
    { w: '非常', py: 'fēicháng', vi: 'vô cùng, rất', pos: 'phó từ', tip: 'Mạnh hơn 很; đứng trước tính từ/tâm trạng.', ex: { zh: '今天的天气非常好。', py: 'Jīntiān de tiānqì fēicháng hǎo.', vi: 'Thời tiết hôm nay rất đẹp.' } },
    { w: '太', py: 'tài', vi: 'quá', pos: 'phó từ', tip: '太 + tính từ + 了: 太贵了！', ex: { zh: '这件衣服太贵了！', py: 'Zhè jiàn yīfu tài guì le!', vi: 'Cái áo này đắt quá!' } },
    { w: '头发', py: 'tóufa', vi: 'tóc', pos: 'danh từ', tip: '头 đầu + 发 tóc (fa đọc nhẹ).', ex: { zh: '她的头发很长，很黑。', py: 'Tā de tóufa hěn cháng, hěn hēi.', vi: 'Tóc cô ấy rất dài, rất đen.' } },
    { w: '眼睛', py: 'yǎnjing', vi: 'mắt', pos: 'danh từ', tip: '眼 mắt + 睛 con ngươi (jing nhẹ).', ex: { zh: '那个男孩的眼睛很大。', py: 'Nàge nánhái de yǎnjing hěn dà.', vi: 'Cậu bé kia mắt rất to.' } },
    { w: '颜色', py: 'yánsè', vi: 'màu sắc', pos: 'danh từ', tip: '颜 + 色 (sắc) → màu.', ex: { zh: '你喜欢什么颜色？', py: 'Nǐ xǐhuan shénme yánsè?', vi: 'Bạn thích màu gì?' } },
    { w: '红', py: 'hóng', vi: 'đỏ', pos: 'tính từ', tip: '红 có bộ 纟(tơ) — màu đỏ nhuộm tơ.', ex: { zh: '她今天穿红衣服。', py: 'Tā jīntiān chuān hóng yīfu.', vi: 'Hôm nay cô ấy mặc áo đỏ.' } },
    { w: '黑', py: 'hēi', vi: 'đen', pos: 'tính từ', tip: '黑 tóc đen: 黑头发.', ex: { zh: '我的猫是黑色的。', py: 'Wǒ de māo shì hēi sè de.', vi: 'Con mèo của tôi màu đen.' } },
    { w: '得', py: 'de', vi: '(trợ từ bổ ngữ mức độ)', pos: 'trợ từ', tip: 'Động từ + 得 + bổ ngữ: 说得很好.', ex: { zh: '她说汉语说得很流利。', py: 'Tā shuō Hànyǔ shuō de hěn liúlì.', vi: 'Cô ấy nói tiếng Hán rất trôi chảy.' } },
    { w: '流利', py: 'liúlì', vi: 'trôi chảy, lưu loát', pos: 'tính từ', tip: 'Nói hay viết: 流利; 说得很流利.', ex: { zh: '他的英语说得很流利。', py: 'Tā de Yīngyǔ shuō de hěn liúlì.', vi: 'Anh ấy nói tiếng Anh rất trôi chảy.' } },
    { w: '火车票', py: 'huǒchēpiào', vi: 'vé tàu hỏa', pos: 'danh từ', tip: '火车 + 票 vé. 一张火车票 = một vé tàu.', ex: { zh: '去上海的一张火车票多少钱？', py: 'Qù Shànghǎi de yì zhāng huǒchēpiào duōshao qián?', vi: 'Một vé tàu đi Thượng Hải bao nhiêu tiền?' } }
  ],
  grammar: [
    { title: 'So sánh với 比 — và phủ định bằng 没有', pattern: 'A + 比 + B + Tính từ  ／  A + 没有 + B + Tính từ',
      explain: '<p>Trong câu <strong>比</strong>, tính từ đứng cuối và <strong>không</strong> đi với 很/非常. Có thể thêm mức độ: 一点儿 (một chút), 一些 (một ít), 多了 (hơn nhiều), 得多 (hơn nhiều). Phủ định dùng <strong>没有</strong>: 我没有他高 (tôi không cao bằng anh ấy).</p>',
      examples: [
        { zh: '我比他高一点儿。', py: 'Wǒ bǐ tā gāo yìdiǎnr.', vi: 'Tôi cao hơn anh ấy một chút.' },
        { zh: '今天没有昨天那么冷。', py: 'Jīntiān méiyǒu zuótiān nàme lěng.', vi: 'Hôm nay không lạnh bằng hôm qua.' },
        { zh: '这本书比那本有意思得多。', py: 'Zhè běn shū bǐ nà běn yǒu yìsi de duō.', vi: 'Cuốn sách này thú vị hơn cuốn kia nhiều.' }
      ],
      mistake: 'Không nói 我比他很高 (thừa 很) và đừng dùng 不比 để phủ định so sánh thông thường.' },
    { title: 'Mức độ: 最 / 更 / 非常 / 太…了', pattern: '最 + Tính từ  ｜  更 + Tính từ  ｜  太 + Tính từ + 了',
      explain: '<p><strong>最</strong> = nhất (cần phạm vi so sánh hoặc ngữ cảnh). <strong>更</strong> = hơn (so sánh ngầm với mức trước). <strong>非常</strong> = rất/vô cùng. <strong>太…了</strong> = quá …, thường cảm thán; câu phủ định 不太… = không … lắm.</p>',
      examples: [
        { zh: '他是我们班最高的男生。', py: 'Tā shì wǒmen bān zuì gāo de nánshēng.', vi: 'Anh ấy là bạn nam cao nhất lớp tôi.' },
        { zh: '这个西瓜比那个更大。', py: 'Zhège xīguā bǐ nàge gèng dà.', vi: 'Quả dưa hấu này còn to hơn quả kia.' },
        { zh: '今天不太热。', py: 'Jīntiān bú tài rè.', vi: 'Hôm nay không nóng lắm.' }
      ],
      mistake: 'Không dùng 太…rồi lược 了 (nói 太贵了); cũng không nói 最很高.' },
    { title: 'Miêu tả ngoại hình: tính từ + danh từ', pattern: 'Chủ ngữ + (很) + Tính từ;  ／  Tính từ + 的 + Danh từ',
      explain: '<p>Câu miêu tả: 她很高，很瘦，头发很长. Khi tính từ đứng trước danh từ thường cần <strong>的</strong> (漂亮的女孩, 大大的眼睛), nhưng một số cụm cố định có thể bỏ 的 (大眼睛, 红衣服, 黑头发). Màu sắc luôn đứng trước danh từ.</p>',
      examples: [
        { zh: '她有一双大眼睛和长头发。', py: 'Tā yǒu yì shuāng dà yǎnjing hé cháng tóufa.', vi: 'Cô ấy có đôi mắt to và mái tóc dài.' },
        { zh: '我哥哥很高，也很瘦。', py: 'Wǒ gēge hěn gāo, yě hěn shòu.', vi: 'Anh trai tôi rất cao, cũng rất gầy.' }
      ],
      mistake: 'Không nói 眼睛大的一双? — thứ tự chuẩn: 一双大大的眼睛 (số + lượng từ + tính từ + 的 + danh từ).' },
    { title: 'Bổ ngữ mức độ với 得', pattern: 'Động từ (+ tân ngữ) + Động từ + 得 + Bổ ngữ',
      explain: '<p>Muốn nói “làm gì đó … đến mức nào”, lặp động từ rồi thêm <strong>得 de</strong> + bổ ngữ: 她说汉语说得很好. Nếu không có tân ngữ: 她跑得很快 (cô ấy chạy rất nhanh).</p>',
      examples: [
        { zh: '他说汉语说得很流利。', py: 'Tā shuō Hànyǔ shuō de hěn liúlì.', vi: 'Anh ấy nói tiếng Hán rất trôi chảy.' },
        { zh: '你写得真漂亮！', py: 'Nǐ xiě de zhēn piàoliang!', vi: 'Bạn viết đẹp thật đấy!' },
        { zh: '昨天我睡得很好。', py: 'Zuótiān wǒ shuì de hěn hǎo.', vi: 'Hôm qua tôi ngủ rất ngon.' }
      ],
      mistake: 'Không nói 他说得很好汉语; nếu có tân ngữ thì lặp động từ: 他说汉语说得很好.' }
  ],
  dialogue: {
    title: 'So sánh hai người bạn cùng lớp',
    context: 'Anna và Lý Minh xem ảnh lớp, miêu tả và so sánh các bạn.',
    lines: [
      { who: 'Anna', zh: '小明，照片里哪个是王老师？', py: 'Xiǎomíng, zhàopiàn lǐ nǎge shì Wáng lǎoshī?', vi: 'Tiểu Minh, người nào trong ảnh là cô Vương?' },
      { who: 'Lý Minh', zh: '那个长头发、大眼睛的就是王老师。她是我们学校最好的汉语老师。', py: 'Nàge cháng tóufa, dà yǎnjing de jiù shì Wáng lǎoshī. Tā shì wǒmen xuéxiào zuì hǎo de Hànyǔ lǎoshī.', vi: 'Người tóc dài, mắt to kia chính là cô Vương. Cô là giáo viên tiếng Hán giỏi nhất trường chúng tôi.' },
      { who: 'Anna', zh: '她旁边的男孩是谁？', py: 'Tā pángbiān de nánhái shì shéi?', vi: 'Cậu bé bên cạnh cô ấy là ai?' },
      { who: 'Lý Minh', zh: '是我哥哥。他比我高，也比我瘦。', py: 'Shì wǒ gēge. Tā bǐ wǒ gāo, yě bǐ wǒ shòu.', vi: 'Là anh trai tôi. Anh ấy cao hơn tôi, cũng gầy hơn tôi.' },
      { who: 'Anna', zh: '真的吗？他看起来比你小！', py: 'Zhēn de ma? Tā kàn qǐlai bǐ nǐ xiǎo!', vi: 'Thật à? Anh ấy trông nhỏ hơn bạn đấy!' },
      { who: 'Lý Minh', zh: '哈哈，他比我大两岁，但是看起来更年轻。', py: 'Hāhā, tā bǐ wǒ dà liǎng suì, dànshì kàn qǐlai gèng niánqīng.', vi: 'Haha, anh ấy hơn tôi hai tuổi, nhưng trông trẻ hơn.' },
      { who: 'Anna', zh: '你们俩谁更高？', py: 'Nǐmen liǎ shéi gèng gāo?', vi: 'Hai người ai cao hơn?' },
      { who: 'Lý Minh', zh: '当然是他！', py: 'Dāngrán shì tā!', vi: 'Tất nhiên là anh ấy rồi!' }
    ]
  },
  exercises: [
    { type: 'choice', q: 'Câu nào đúng để nói “Tôi cao hơn anh ấy.”?', options: ['我比他高。', '我比他很高。', '我高比他。', '我比他高吗。'], answer: 0, explain: 'A + 比 + B + tính từ, không thêm 很.' },
    { type: 'choice', q: 'Phủ định đúng của “我比他高” là:', options: ['我没有他高。', '我不比他高。', '我比他不高。', '我不高比他。'], answer: 0, explain: 'Phủ định chuẩn của câu 比 là dùng 没有: 我没有他高 (tôi không cao bằng anh ấy).' },
    { type: 'fill', q: 'Điền từ: 她是我们班最___的女孩。 (Cô ấy là cô gái cao nhất lớp tôi.)', hint: 'cao', accept: ['高'], answer: '高', explain: '最 + 高 → cao nhất.' },
    { type: 'choice', q: '“Quả táo này to hơn quả kia.” nói thế nào?', options: ['这个苹果比那个大。', '这个苹果比那个很大。', '这个苹果最那个大。', '这个苹果更大那个。'], answer: 0, explain: '这个苹果 + 比 + 那个 + 大.' },
    { type: 'order', q: 'Sắp xếp thành câu “Anh ấy nói tiếng Hán rất trôi chảy.”', tokens: ['他', '说汉语', '说得', '很流利'], explain: '他 + 说汉语 + 说得 + 很流利 → 他说汉语说得很流利。' },
    { type: 'choice', q: 'Câu nào miêu tả đúng: “Cô ấy có mái tóc dài, đôi mắt to.”', options: ['她有长头发和大眼睛。', '她有头发长和眼睛大。', '她长有头发，大眼睛有。', '她的长头发和大眼睛有。'], answer: 0, explain: 'Tính từ đứng trước danh từ: 长头发, 大眼睛.' },
    { type: 'fill', q: 'Điền từ cảm thán: 这件衣服太贵___！ (Cái áo này đắt quá!)', hint: 'trợ từ cuối câu', accept: ['了'], answer: '了', explain: '太 + tính từ + 了: 太贵了！' },
    { type: 'listen', audio: '今天没有昨天那么冷。', q: 'Nghe và chọn ý đúng.', options: ['Hôm nay không lạnh bằng hôm qua.', 'Hôm nay lạnh hơn hôm qua.', 'Hôm qua không lạnh.', 'Hôm nay rất lạnh.'], answer: 0, explain: '没有…那么冷 = không lạnh bằng.' },
    { type: 'choice', q: 'Câu nào SAI?', options: ['她比我非常高。', '她比我高。', '她没有我高。', '她是我们班最高的。'], answer: 0, explain: 'Câu 比 không dùng 非常/很 trước tính từ.' }
  ]
};
