/* HSK+ Lesson 1-5 · Sở thích & sinh hoạt hằng ngày */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-5'] = {
  id: '1-5', level: 1, order: 5, kind: 'lesson',
  title: 'Sở thích & sinh hoạt hằng ngày',
  zh: '爱好与日常生活',
  goal: 'Nói mình thích/không thích gì, kể thói quen mỗi ngày và hỏi về sở thích của người khác.',
  minutes: 40,
  objectives: [
    'Dùng 喜欢 / 不喜欢 + động từ hoặc danh từ để nói sở thích.',
    'Kể hoạt động thường ngày với 每天, 常常, 有时候 và trật tự thời gian.',
    'Hỏi sở thích bằng 你喜欢什么？ / 你喜欢…吗？ và trả lời tự nhiên.',
    'Biết các động từ sinh hoạt: 起床, 睡觉, 上班, 上学, 看书, 听音乐, 运动.'
  ],
  guide: [
    { h: 'Nói sở thích: 喜欢 đứng trước động từ', p: '<p><strong>喜欢 xǐhuan</strong> = thích. Sau 喜欢 có thể là <strong>danh từ</strong> (我喜欢中国菜) hoặc <strong>động từ</strong> (我喜欢看书). Phủ định: 不喜欢. Hỏi: 你喜欢…吗？ / 你喜欢什么？</p>' },
    { h: 'Thói quen hằng ngày: 每天 + hoạt động', p: '<p><strong>每天 měitiān</strong> = mỗi ngày. Cụm thời gian đứng trước động từ: 我每天七点起床. <strong>常常 chángcháng</strong> = thường xuyên; <strong>有时候 yǒushíhou</strong> = đôi khi; <strong>周末 zhōumò</strong> = cuối tuần.</p>' },
    { h: 'Đừng quên 很 và 都', p: '<p>Câu miêu tả tính từ cần <strong>很</strong>: 我每天都很忙. <strong>都 dōu</strong> = đều, đứng sau chủ ngữ (kể cả sau 我们/你们/他们) và trước động từ/tính từ: 我们都喜欢喝茶.</p>' }
  ],
  memory: [
    '喜 = 士 + 口 + 丷 + 一? — nhớ 喜 có chữ 口 (miệng) và 豆? Cách nhớ đơn giản: 喜欢 = “vui miệng” → thích.',
    '每天 = 每 (mỗi) + 天 (ngày). 常常 có hai chữ giống nhau → lặp đi lặp lại → thường xuyên.',
    '睡觉: 睡 (ngủ) có bộ 目 (mắt) → nhắm mắt ngủ. 起床 = 起 (dậy) + 床 (giường) → rời giường.',
    '听音乐: 听 = 口 + 斤 (dùng tai nghe), 音乐 = âm nhạc. 运动 = 运 + 动 (vận động) → thể thao.'
  ],
  vocab: [
    { w: '喜欢', py: 'xǐhuan', vi: 'thích', pos: 'động từ', tip: '喜欢 + danh từ/động từ; huan đọc nhẹ.', ex: { zh: '我喜欢看书。', py: 'Wǒ xǐhuan kàn shū.', vi: 'Tôi thích đọc sách.' } },
    { w: '爱好', py: 'àihào', vi: 'sở thích', pos: 'danh từ', tip: '爱 yêu + 好 thích → sở thích.', ex: { zh: '你的爱好是什么？', py: 'Nǐ de àihào shì shénme?', vi: 'Sở thích của bạn là gì?' } },
    { w: '每天', py: 'měitiān', vi: 'mỗi ngày', pos: 'danh từ', tip: '每 + 天; đứng trước động từ.', ex: { zh: '我每天七点起床。', py: 'Wǒ měitiān qī diǎn qǐchuáng.', vi: 'Mỗi ngày tôi thức dậy lúc 7 giờ.' } },
    { w: '起床', py: 'qǐchuáng', vi: 'thức dậy, ra khỏi giường', pos: 'động từ ly hợp', tip: '起 + 床 (giường); có thể tách: 起得很早? — 起床早.', ex: { zh: '你每天几点起床？', py: 'Nǐ měitiān jǐ diǎn qǐchuáng?', vi: 'Mỗi ngày bạn dậy lúc mấy giờ?' } },
    { w: '睡觉', py: 'shuìjiào', vi: 'ngủ', pos: 'động từ ly hợp', tip: '睡 có bộ 目 (mắt) → nhắm mắt ngủ.', ex: { zh: '我晚上十点睡觉。', py: 'Wǒ wǎnshang shí diǎn shuìjiào.', vi: 'Tôi ngủ lúc 10 giờ tối.' } },
    { w: '上班', py: 'shàngbān', vi: 'đi làm', pos: 'động từ ly hợp', tip: '上 + 班 (ca làm); đối lập 下班 (tan làm).', ex: { zh: '爸爸每天八点上班。', py: 'Bàba měitiān bā diǎn shàngbān.', vi: 'Bố tôi đi làm lúc 8 giờ mỗi ngày.' } },
    { w: '上学', py: 'shàngxué', vi: 'đi học', pos: 'động từ ly hợp', tip: '上 + 学 (học) → đến trường.', ex: { zh: '我妹妹每天上午上学。', py: 'Wǒ mèimei měitiān shàngwǔ shàngxué.', vi: 'Em gái tôi đi học mỗi buổi sáng.' } },
    { w: '看书', py: 'kàn shū', vi: 'đọc sách', pos: 'động từ + tân ngữ', tip: '看 = nhìn/đọc; 书 = sách.', ex: { zh: '晚上我喜欢看书。', py: 'Wǎnshang wǒ xǐhuan kàn shū.', vi: 'Buổi tối tôi thích đọc sách.' } },
    { w: '听音乐', py: 'tīng yīnyuè', vi: 'nghe nhạc', pos: 'động từ + tân ngữ', tip: '听 nghe + 音乐 âm nhạc.', ex: { zh: '你周末喜欢听音乐吗？', py: 'Nǐ zhōumò xǐhuan tīng yīnyuè ma?', vi: 'Cuối tuần bạn thích nghe nhạc không?' } },
    { w: '运动', py: 'yùndòng', vi: 'thể thao, vận động', pos: 'động từ / danh từ', tip: '运 + 动 = vận động → tập thể thao.', ex: { zh: '我常常去公园运动。', py: 'Wǒ chángcháng qù gōngyuán yùndòng.', vi: 'Tôi thường đến công viên tập thể thao.' } },
    { w: '常常', py: 'chángcháng', vi: 'thường xuyên', pos: 'phó từ', tip: 'Đứng trước động từ: 常常去.', ex: { zh: '他常常去图书馆。', py: 'Tā chángcháng qù túshūguǎn.', vi: 'Anh ấy thường đến thư viện.' } },
    { w: '有时候', py: 'yǒushíhou', vi: 'đôi khi', pos: 'phó từ', tip: '有 + 时候 (lúc) → có lúc, đôi khi.', ex: { zh: '有时候我坐公共汽车上班。', py: 'Yǒushíhou wǒ zuò gōnggòng qìchē shàngbān.', vi: 'Đôi khi tôi đi xe buýt đi làm.' } },
    { w: '周末', py: 'zhōumò', vi: 'cuối tuần', pos: 'danh từ', tip: '周 tuần + 末 cuối → cuối tuần.', ex: { zh: '周末我和朋友一起打篮球。', py: 'Zhōumò wǒ hé péngyou yìqǐ dǎ lánqiú.', vi: 'Cuối tuần tôi chơi bóng rổ cùng bạn.' } },
    { w: '一起', py: 'yìqǐ', vi: 'cùng nhau', pos: 'phó từ', tip: 'Biến điệu: yìqǐ (一 trước thanh 3 đọc thanh 4). Đứng trước động từ.', ex: { zh: '我们一起去吃饭吧！', py: 'Wǒmen yìqǐ qù chīfàn ba!', vi: 'Chúng ta cùng đi ăn nhé!' } },
    { w: '忙', py: 'máng', vi: 'bận', pos: 'tính từ', tip: 'Câu miêu tả: 我很忙 / 今天很忙.', ex: { zh: '今天我很忙。', py: 'Jīntiān wǒ hěn máng.', vi: 'Hôm nay tôi rất bận.' } }
  ],
  grammar: [
    { title: '喜欢 + danh từ / động từ', pattern: 'Chủ ngữ + 喜欢 + Danh từ / Động từ (+ tân ngữ)',
      explain: '<p>Sau <strong>喜欢</strong> có thể là danh từ (我喜欢中国菜) hoặc động từ (我喜欢看书). Phủ định: <strong>不喜欢</strong>. Hỏi: 你喜欢什么？ hoặc 你喜欢…吗？ Chú ý: 喜欢 là động từ nên không cần 是.</p>',
      examples: [
        { zh: '你喜欢什么运动？ — 我喜欢打篮球。', py: 'Nǐ xǐhuan shénme yùndòng? — Wǒ xǐhuan dǎ lánqiú.', vi: 'Bạn thích môn thể thao gì? — Tôi thích chơi bóng rổ.' },
        { zh: '我不喜欢喝咖啡，我喜欢喝茶。', py: 'Wǒ bù xǐhuan hē kāfēi, wǒ xǐhuan hē chá.', vi: 'Tôi không thích uống cà phê, tôi thích uống trà.' },
        { zh: '你妹妹喜欢听音乐吗？ — 喜欢。', py: 'Nǐ mèimei xǐhuan tīng yīnyuè ma? — Xǐhuan.', vi: 'Em gái bạn có thích nghe nhạc không? — Có thích.' }
      ],
      mistake: 'Không nói 我是喜欢看书; 喜欢 tự nó làm động từ chính.' },
    { title: 'Trật tự trạng ngữ: Thời gian → 常常/有时候 → Động từ', pattern: 'Chủ ngữ + [Thời gian] + [常常/有时候/都] + Động từ',
      explain: '<p>Cụm thời gian (每天, 周末, 今天) đứng trước động từ. Phó từ tần suất <strong>常常</strong>, <strong>有时候</strong>, <strong>都</strong> cũng đứng trước động từ và thường sau cụm thời gian. Riêng 都 phải đứng sau chủ ngữ số nhiều.</p>',
      examples: [
        { zh: '我每天六点半起床。', py: 'Wǒ měitiān liù diǎn bàn qǐchuáng.', vi: 'Mỗi ngày tôi thức dậy lúc 6 rưỡi.' },
        { zh: '周末我常常和朋友一起看电影。', py: 'Zhōumò wǒ chángcháng hé péngyou yìqǐ kàn diànyǐng.', vi: 'Cuối tuần tôi thường cùng bạn xem phim.' },
        { zh: '我们有时候在学校吃饭。', py: 'Wǒmen yǒushíhou zài xuéxiào chīfàn.', vi: 'Đôi khi chúng tôi ăn ở trường.' }
      ],
      mistake: 'Không nói 我起床每天七点 hay 我常常不… sai vị trí; 常常 đứng sau chủ ngữ, trước động từ.' },
    { title: '一起 + động từ và lời rủ 吧', pattern: 'Chủ ngữ + 一起 + Động từ + 吧！',
      explain: '<p><strong>一起</strong> = cùng nhau, đứng trước động từ. <strong>吧</strong> đặt cuối câu để rủ rê, đề nghị: 我们一起去吧！ = Chúng ta cùng đi nhé!</p>',
      examples: [
        { zh: '我们一起去吃饭吧！', py: 'Wǒmen yìqǐ qù chīfàn ba!', vi: 'Chúng ta cùng đi ăn nhé!' },
        { zh: '周末你和朋友一起运动吗？', py: 'Zhōumò nǐ hé péngyou yìqǐ yùndòng ma?', vi: 'Cuối tuần bạn có cùng bạn bè tập thể thao không?' }
      ],
      mistake: 'Không đặt 一起 sau động từ: 我们去一起吃饭吧 là sai.' }
  ],
  dialogue: {
    title: 'Hỏi về cuối tuần',
    context: 'Anna và Lý Minh nói về sở thích và thói quen cuối tuần.',
    lines: [
      { who: 'Lý Minh', zh: '安娜，周末你喜欢做什么？', py: 'Ānnà, zhōumò nǐ xǐhuan zuò shénme?', vi: 'Anna, cuối tuần bạn thích làm gì?' },
      { who: 'Anna', zh: '我喜欢运动，有时候去公园跑步。你呢？', py: 'Wǒ xǐhuan yùndòng, yǒushíhou qù gōngyuán pǎobù. Nǐ ne?', vi: 'Tôi thích thể thao, đôi khi ra công viên chạy bộ. Còn bạn?' },
      { who: 'Lý Minh', zh: '我不喜欢跑步，我喜欢打篮球。', py: 'Wǒ bù xǐhuan pǎobù, wǒ xǐhuan dǎ lánqiú.', vi: 'Tôi không thích chạy bộ, tôi thích chơi bóng rổ.' },
      { who: 'Anna', zh: '你常常打篮球吗？', py: 'Nǐ chángcháng dǎ lánqiú ma?', vi: 'Bạn có thường chơi bóng rổ không?' },
      { who: 'Lý Minh', zh: '常常。星期六上午我和同学一起打。你也来吧！', py: 'Chángcháng. Xīngqīliù shàngwǔ wǒ hé tóngxué yìqǐ dǎ. Nǐ yě lái ba!', vi: 'Thường xuyên. Sáng thứ Bảy tôi chơi cùng bạn học. Bạn cũng đến nhé!' },
      { who: 'Anna', zh: '好！我喜欢看电影，星期六晚上我们看电影，好吗？', py: 'Hǎo! Wǒ xǐhuan kàn diànyǐng, xīngqīliù wǎnshang wǒmen kàn diànyǐng, hǎo ma?', vi: 'Hay quá! Tôi thích xem phim, tối thứ Bảy chúng ta đi xem phim nhé?' },
      { who: 'Lý Minh', zh: '好，星期六见！', py: 'Hǎo, xīngqīliù jiàn!', vi: 'Được, hẹn thứ Bảy gặp!' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Tôi thích đọc sách.” nói thế nào?', options: ['我喜欢看书。', '我是喜欢看书。', '我看书喜欢。', '我喜欢书看。'], answer: 0, explain: '喜欢 + động từ 看 + tân ngữ 书: 我喜欢看书。' },
    { type: 'choice', q: '“我不喜欢听音乐。” nói thế nào?', options: ['我不喜欢听音乐。', '我不听喜欢音乐。', '我是喜欢不听音乐。', '我喜欢不听音乐。'], answer: 0, explain: 'Phủ định đặt 不 trước 喜欢: 不喜欢 + 听音乐.' },
    { type: 'choice', q: 'Chọn câu hỏi đúng cho “周末我常常打篮球。”', options: ['周末你常常做什么？', '周末你常常做什么吗？', '周末你常常做什么呢？', '周末你常常做谁？'], answer: 0, explain: 'Hỏi hoạt động: 做什么？ (không thêm 吗 khi đã có từ nghi vấn 什么).' },
    { type: 'order', q: 'Sắp xếp thành câu “Mỗi ngày tôi thức dậy lúc 7 giờ.”', tokens: ['我', '每天', '七点', '起床'], explain: '我 + 每天 + 七点 + 起床 → 我每天七点起床。' },
    { type: 'fill', q: 'Điền động từ: 我每天晚上十点___觉。 (Tôi ngủ lúc 10 giờ tối mỗi ngày.)', hint: 'ngủ', accept: ['睡'], answer: '睡', explain: '睡觉 shuìjiào = ngủ; 十点睡觉.' },
    { type: 'listen', audio: '周末我喜欢和朋友一起看电影。', q: 'Nghe và chọn nội dung đúng.', options: ['Cuối tuần tôi thích cùng bạn xem phim.', 'Cuối tuần tôi thích cùng bạn nghe nhạc.', 'Cuối tuần tôi thích cùng bạn chơi bóng rổ.', 'Cuối tuần tôi thích ở nhà đọc sách.'], answer: 0, explain: '看电影 = xem phim; 和朋友一起 = cùng bạn.' },
    { type: 'choice', q: 'Điền từ: 我们___去吃饭吧！ (Chúng ta cùng đi ăn nhé!)', options: ['一起', '很', '都', '常常'], answer: 0, explain: '一起 + động từ = cùng nhau làm gì.' },
    { type: 'fill', q: 'Dịch sang tiếng Trung: “Tôi thích uống trà.”', hint: '我 · thích 喜欢 · uống 喝 · trà 茶', accept: ['我喜欢喝茶'], answer: '我喜欢喝茶', explain: '我喜欢喝茶。' }
  ]
};
