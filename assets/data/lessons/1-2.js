/* HSK+ Lesson 1-2 · Số đếm, ngày tháng & thời gian */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-2'] = {
  id: '1-2', level: 1, order: 2, kind: 'lesson',
  title: 'Số đếm, ngày tháng & thời gian',
  zh: '数字、日期与时间',
  goal: 'Đếm 0–100, hỏi đáp ngày – thứ – giờ và nói thời gian theo đúng trật tự tiếng Trung.',
  minutes: 45,
  objectives: [
    'Đếm và viết số 0–100 bằng chữ Hán; biết khi nào dùng 二, khi nào dùng 两.',
    'Hỏi – đáp ngày tháng theo trật tự 年 → 月 → 日/号 → 星期.',
    'Hỏi giờ với 几点, trả lời kèm 点, 分, 半.',
    'Đặt cụm thời gian đúng vị trí trong câu (trước động từ).'
  ],
  guide: [
    { h: 'Vì sao học số & thời gian ngay bài đầu?',
      p: '<p>Số và thời gian xuất hiện trong gần như mọi hội thoại: hẹn gặp, mua bán, hỏi tuổi, nói lịch học. Chúng có quy luật rất đều nên học một lần là dùng được suốt lộ trình.</p>' },
    { h: 'Công thức đọc số 0–100',
      p: '<p><strong>0–10</strong> học thuộc: 零一 二 三 四 五 六 七 八 九 十. <strong>11–19</strong> = 十 + số đơn vị (十一 = 11, 十二 = 12). <strong>20–99</strong> = chữ số hàng chục + 十 + số đơn vị (二十 = 20, 二十五 = 25, 九十九 = 99). <strong>100</strong> = 一百 yìbǎi. Riêng 2 khi đếm lượng dùng <strong>两 liǎng</strong> (两个苹果, 两点), khi đếm số/lớn hơn 10 dùng 二 (十二, 二十, 第二).</p>' },
    { h: 'Trật tự thời gian: từ LỚN đến NHỎ',
      p: '<p>Tiếng Trung đi từ đơn vị lớn → nhỏ: <strong>2026年12月25号 星期五 下午三点半</strong> (năm 2026, tháng 12, ngày 25, thứ Sáu, 3 giờ rưỡi chiều). Trong câu, cụm thời gian đứng <strong>trước động từ</strong> (có thể trước chủ ngữ): 我明天去北京 / 明天我去北京.</p>' }
  ],
  memory: [
    '月 = mặt trăng → tháng; 日 = mặt trời → ngày; 星期 = “kỳ sao” → tuần/thứ.',
    '点 = “chấm” trên đồng hồ → giờ; 分 = “chia nhỏ” → phút; 半 = một nửa → rưỡi.',
    'Nhớ số bằng âm Hán–Việt: 六 lục, 七 thất? (qī), 八 bát, 九 cửu — đừng ghép âm Việt khi nói, chỉ dùng làm móc nhớ.',
    'Luôn đọc to theo cặp: 十一, 十二; 二十, 二十一; 三点半, 四点一刻? — mỗi ngày 2 phút là thuộc.'
  ],
  vocab: [
    { w: '零', py: 'líng', vi: 'số 0', pos: 'số từ', tip: 'Chữ 零 có bộ 雨 (mưa) ở trên.', ex: { zh: '现在零点了。', py: 'Xiànzài líng diǎn le.', vi: 'Bây giờ là 12 giờ đêm rồi.' } },
    { w: '一', py: 'yī', vi: 'số 1', pos: 'số từ', tip: 'Đứng trước thanh 4 đổi thành yí: 一个 yí ge.', ex: { zh: '我有一个朋友。', py: 'Wǒ yǒu yí ge péngyou.', vi: 'Tôi có một người bạn.' } },
    { w: '二', py: 'èr', vi: 'số 2', pos: 'số từ', tip: 'Dùng khi đếm số: 十二, 二十, 二十二.', ex: { zh: '我们班有二十二个人。', py: 'Wǒmen bān yǒu èrshí’èr ge rén.', vi: 'Lớp chúng tôi có 22 người.' } },
    { w: '三', py: 'sān', vi: 'số 3', pos: 'số từ', tip: 'Ba nét ngang — dễ nhớ.', ex: { zh: '现在下午三点。', py: 'Xiànzài xiàwǔ sān diǎn.', vi: 'Bây giờ là 3 giờ chiều.' } },
    { w: '四', py: 'sì', vi: 'số 4', pos: 'số từ', tip: 'Thanh 4 rơi mạnh. 四 trong 四个.', ex: { zh: '我家有四口人。', py: 'Wǒ jiā yǒu sì kǒu rén.', vi: 'Nhà tôi có bốn người.' } },
    { w: '五', py: 'wǔ', vi: 'số 5', pos: 'số từ', tip: 'Thanh 3. Nghe hơi giống “u” cuối.', ex: { zh: '我五点回家。', py: 'Wǒ wǔ diǎn huíjiā.', vi: 'Tôi về nhà lúc 5 giờ.' } },
    { w: '六', py: 'liù', vi: 'số 6', pos: 'số từ', tip: 'Thanh 4; iu đặt dấu trên u.', ex: { zh: '星期六我去北京。', py: 'Xīngqīliù wǒ qù Běijīng.', vi: 'Thứ Bảy tôi đi Bắc Kinh.' } },
    { w: '七', py: 'qī', vi: 'số 7', pos: 'số từ', tip: 'Âm q (mặt lưỡi) + i thanh 1.', ex: { zh: '现在七点。', py: 'Xiànzài qī diǎn.', vi: 'Bây giờ là 7 giờ.' } },
    { w: '八', py: 'bā', vi: 'số 8', pos: 'số từ', tip: 'Hai nét mở ra như hình số 8 tách đôi.', ex: { zh: '我八点去学校。', py: 'Wǒ bā diǎn qù xuéxiào.', vi: 'Tôi đi học lúc 8 giờ.' } },
    { w: '九', py: 'jiǔ', vi: 'số 9', pos: 'số từ', tip: 'Thanh 3; nghe như “chiểu” không bật hơi.', ex: { zh: '我晚上九点睡觉。', py: 'Wǒ wǎnshang jiǔ diǎn shuìjiào.', vi: 'Tôi ngủ lúc 9 giờ tối.' } },
    { w: '十', py: 'shí', vi: 'số 10', pos: 'số từ', tip: 'Shí uốn lưỡi, thanh 2. 十一 = 11, 二十 = 20.', ex: { zh: '我们十点见。', py: 'Wǒmen shí diǎn jiàn.', vi: '10 giờ chúng ta gặp nhau.' } },
    { w: '百', py: 'bǎi', vi: 'trăm', pos: 'số từ', tip: '一 + 白 (trắng) → 100.', ex: { zh: '这本书一百块。', py: 'Zhè běn shū yìbǎi kuài.', vi: 'Cuốn sách này 100 tệ.' } },
    { w: '两', py: 'liǎng', vi: 'hai (dùng trước lượng từ)', pos: 'số từ', tip: '两 + lượng từ: 两个, 两点, 两本. Không nói 二个人.', ex: { zh: '我们班有两个越南人。', py: 'Wǒmen bān yǒu liǎng ge Yuènánrén.', vi: 'Lớp chúng tôi có hai người Việt Nam.' } },
    { w: '点', py: 'diǎn', vi: 'giờ; chấm', pos: 'lượng từ / danh từ', tip: 'Số + 点 = … giờ. 两点 = 2 giờ (không nói 二点).', ex: { zh: '现在三点半。', py: 'Xiànzài sān diǎn bàn.', vi: 'Bây giờ là 3 giờ rưỡi.' } },
    { w: '分', py: 'fēn', vi: 'phút', pos: 'lượng từ', tip: 'Sau 点: 三点十分 = 3 giờ 10 phút.', ex: { zh: '现在四点十分。', py: 'Xiànzài sì diǎn shí fēn.', vi: 'Bây giờ là 4 giờ 10 phút.' } },
    { w: '今天', py: 'jīntiān', vi: 'hôm nay', pos: 'danh từ', tip: '今 này + 天 ngày → hôm nay.', ex: { zh: '今天星期五。', py: 'Jīntiān xīngqīwǔ.', vi: 'Hôm nay là thứ Sáu.' } },
    { w: '明天', py: 'míngtiān', vi: 'ngày mai', pos: 'danh từ', tip: '明 sáng + 天 ngày → ngày mai.', ex: { zh: '明天我去北京。', py: 'Míngtiān wǒ qù Běijīng.', vi: 'Ngày mai tôi đi Bắc Kinh.' } },
    { w: '昨天', py: 'zuótiān', vi: 'hôm qua', pos: 'danh từ', tip: '昨 (hôm qua) + 天. Đối lập: 昨天 – 今天 – 明天.', ex: { zh: '昨天下午下雨了。', py: 'Zuótiān xiàwǔ xiàyǔ le.', vi: 'Chiều hôm qua trời mưa.' } },
    { w: '现在', py: 'xiànzài', vi: 'bây giờ', pos: 'danh từ', tip: '现 hiện + 在 tại → hiện tại, bây giờ.', ex: { zh: '现在是上午八点。', py: 'Xiànzài shì shàngwǔ bā diǎn.', vi: 'Bây giờ là 8 giờ sáng.' } },
    { w: '年', py: 'nián', vi: 'năm', pos: 'danh từ', tip: '2026年 đọc 二零二六年 èr líng èr liù nián.', ex: { zh: '今年是2026年。', py: 'Jīnnián shì èr líng èr liù nián.', vi: 'Năm nay là năm 2026.' } },
    { w: '月', py: 'yuè', vi: 'tháng', pos: 'danh từ', tip: 'Hình chữ 月 giống vầng trăng khuyết.', ex: { zh: '现在是十二月。', py: 'Xiànzài shì shí’èr yuè.', vi: 'Bây giờ là tháng 12.' } },
    { w: '日', py: 'rì', vi: 'ngày (mặt trời)', pos: 'danh từ', tip: 'Chữ 日 giống mặt trời. Dùng trong văn viết, ngày lễ.', ex: { zh: '今天是十二月二十五日。', py: 'Jīntiān shì shí’èr yuè èrshíwǔ rì.', vi: 'Hôm nay là ngày 25 tháng 12.' } },
    { w: '号', py: 'hào', vi: 'ngày (cách nói khẩu ngữ); số hiệu', pos: 'danh từ', tip: 'Khẩu ngữ hỏi ngày dùng 号 nhiều hơn 日: 几月几号？', ex: { zh: '今天几号？', py: 'Jīntiān jǐ hào?', vi: 'Hôm nay là ngày mấy?' } },
    { w: '星期', py: 'xīngqī', vi: 'tuần; thứ (trong tuần)', pos: 'danh từ', tip: '星期一 = thứ Hai … 星期六 = thứ Bảy, 星期天/星期日 = Chủ nhật.', ex: { zh: '星期天你在家吗？', py: 'Xīngqītiān nǐ zài jiā ma?', vi: 'Chủ nhật bạn ở nhà không?' } },
    { w: '几', py: 'jǐ', vi: 'mấy, bao nhiêu', pos: 'đại từ nghi vấn', tip: 'Hỏi số nhỏ (thường dưới 10), phải đi kèm lượng từ: 几个, 几点, 几号.', ex: { zh: '现在几点？', py: 'Xiànzài jǐ diǎn?', vi: 'Bây giờ là mấy giờ?' } }
  ],
  grammar: [
    { title: 'Đếm số 11–100 và quy tắc 二 / 两',
      pattern: '11 十一 · 20 二十 · 25 二十五 · 100 一百 ｜ 两 + lượng từ',
      explain: '<p>11–19: 十 + số đơn vị (十一, 十二 — không nói 一十). 20–99: số hàng chục + 十 + số đơn vị (二十, 二十五, 九十九). 100: 一百. Số 2: <strong>二 èr</strong> khi đếm số thứ tự, số ghép (十二, 二十, 二十二); <strong>两 liǎng</strong> khi đứng trước lượng từ (两个, 两点, 两本).</p>',
      examples: [
        { zh: '十一、二十、二十五、九十九', py: 'shíyī, èrshí, èrshíwǔ, jiǔshíjiǔ', vi: '11, 20, 25, 99' },
        { zh: '我们班有两个越南人。', py: 'Wǒmen bān yǒu liǎng ge Yuènánrén.', vi: 'Lớp chúng tôi có hai người Việt Nam.' },
        { zh: '现在是两点。', py: 'Xiànzài shì liǎng diǎn.', vi: 'Bây giờ là 2 giờ.' }
      ],
      mistake: 'Không nói 二个人 / 二点 khi nói “hai người / hai giờ”; phải dùng 两个 / 两点.' },
    { title: 'Ngày tháng năm theo thứ tự lớn → nhỏ',
      pattern: '[Năm] 年 + [Tháng] 月 + [Ngày] 号/日 (+ 星期…)',
      explain: '<p>Năm đọc từng chữ số: 2026年 = 二零二六年. Tháng dùng 月, ngày khẩu ngữ dùng <strong>号</strong> (văn viết/lịch dùng 日). Thứ trong tuần: 星期一 → 星期六, Chủ nhật là 星期天 hoặc 星期日.</p>',
      examples: [
        { zh: '今天12月25号，星期五。', py: 'Jīntiān shí’èr yuè èrshíwǔ hào, xīngqīwǔ.', vi: 'Hôm nay là ngày 25 tháng 12, thứ Sáu.' },
        { zh: '明天是几月几号？', py: 'Míngtiān shì jǐ yuè jǐ hào?', vi: 'Ngày mai là ngày mấy tháng mấy?' },
        { zh: '今天星期几？ — 今天星期四。', py: 'Jīntiān xīngqī jǐ? — Jīntiān xīngqīsì.', vi: 'Hôm nay thứ mấy? — Hôm nay thứ Năm.' }
      ],
      mistake: 'Không đảo thứ tự kiểu “几号几月”; luôn hỏi 几月几号. Không nói 今天25号月.' },
    { title: 'Hỏi và nói giờ',
      pattern: '现在几点？ — 现在 + [上午/下午] + số + 点 (+ số + 分 / 半)',
      explain: '<p>Hỏi giờ: <strong>现在几点？</strong> Trả lời: số + 点 + số + 分. <strong>半 bàn</strong> đặt sau 点 = rưỡi (三点半 = 3:30). 上午 = sáng, 下午 = chiều, 晚上 = tối. 两点 = 2 giờ.</p>',
      examples: [
        { zh: '现在几点？ — 现在上午九点。', py: 'Xiànzài jǐ diǎn? — Xiànzài shàngwǔ jiǔ diǎn.', vi: 'Bây giờ mấy giờ? — Bây giờ là 9 giờ sáng.' },
        { zh: '现在是下午三点半。', py: 'Xiànzài shì xiàwǔ sān diǎn bàn.', vi: 'Bây giờ là 3 giờ rưỡi chiều.' },
        { zh: '我们下午四点十分见。', py: 'Wǒmen xiàwǔ sì diǎn shí fēn jiàn.', vi: '4 giờ 10 phút chiều chúng ta gặp nhau.' }
      ],
      mistake: 'Không nói 三点三十半; hãy nói 三点半 hoặc 三点三十分.' },
    { title: 'Cụm thời gian đứng trước động từ',
      pattern: 'Chủ ngữ + [Thời gian] + Động từ  ／  [Thời gian] + Chủ ngữ + Động từ',
      explain: '<p>Từ/ cụm chỉ thời gian (今天, 明天, 昨天, 现在, 星期五…) đứng <strong>trước động từ</strong>, có thể đứng trước chủ ngữ để nhấn mạnh. Không đặt ở cuối câu như tiếng Việt.</p>',
      examples: [
        { zh: '我明天去北京。', py: 'Wǒ míngtiān qù Běijīng.', vi: 'Ngày mai tôi đi Bắc Kinh.' },
        { zh: '明天我去北京。', py: 'Míngtiān wǒ qù Běijīng.', vi: 'Ngày mai tôi đi Bắc Kinh.' },
        { zh: '昨天下午我在家。', py: 'Zuótiān xiàwǔ wǒ zài jiā.', vi: 'Chiều hôm qua tôi ở nhà.' }
      ],
      mistake: 'Không dịch từng chữ “Tôi đi Bắc Kinh ngày mai” thành 我去北京明天 — sai trật tự.' }
  ],
  dialogue: {
    title: 'Hẹn gặp cuối tuần',
    context: 'Anna và Lý Minh hỏi nhau về ngày giờ để hẹn học nhóm.',
    lines: [
      { who: 'Lý Minh', zh: '安娜，今天几月几号？', py: 'Ānnà, jīntiān jǐ yuè jǐ hào?', vi: 'Anna, hôm nay ngày mấy tháng mấy?' },
      { who: 'Anna', zh: '今天12月25号，星期五。现在下午三点半。', py: 'Jīntiān shí’èr yuè èrshíwǔ hào, xīngqīwǔ. Xiànzài xiàwǔ sān diǎn bàn.', vi: 'Hôm nay 25/12, thứ Sáu. Bây giờ là 3 giờ rưỡi chiều.' },
      { who: 'Lý Minh', zh: '明天星期六，你有空吗？', py: 'Míngtiān xīngqīliù, nǐ yǒu kòng ma?', vi: 'Mai là thứ Bảy, bạn có rảnh không?' },
      { who: 'Anna', zh: '有空。我们几点见面？', py: 'Yǒu kòng. Wǒmen jǐ diǎn jiànmiàn?', vi: 'Có rảnh. Chúng ta gặp nhau lúc mấy giờ?' },
      { who: 'Lý Minh', zh: '明天上午十点，怎么样？', py: 'Míngtiān shàngwǔ shí diǎn, zěnmeyàng?', vi: '10 giờ sáng mai, thế nào?' },
      { who: 'Anna', zh: '好，十点见！', py: 'Hǎo, shí diǎn jiàn!', vi: 'Được, 10 giờ gặp lại nhé!' }
    ]
  },
  exercises: [
    { type: 'choice', q: 'Số 25 viết bằng chữ Hán là:', options: ['二十五', '二五', '五十二', '二十零五'], answer: 0, explain: '25 = 二十 (20) + 五 (5) → 二十五.' },
    { type: 'fill', q: 'Điền từ đúng: 现在___点。 (Bây giờ là 2 giờ.)', hint: 'Dùng 两 hay 二 trước 点?', accept: ['两'], answer: '两', explain: 'Nói giờ dùng 两点 (hai giờ), không nói 二点.' },
    { type: 'choice', q: '“Hôm nay là thứ Ba.” nói thế nào?', options: ['今天星期二。', '今天星期两。', '今天星期儿。', '今天星期天。'], answer: 0, explain: 'Thứ Ba = 星期二. 星期天/星期日 là Chủ nhật.' },
    { type: 'order', q: 'Sắp xếp thành câu “Bây giờ là 3 giờ rưỡi chiều.”', tokens: ['现在', '下午', '三点', '半'], explain: '现在 + 下午 + 三点 + 半 → 现在下午三点半。' },
    { type: 'pinyin', q: 'Gõ pinyin cho con số 50 (năm mươi).', show: '50', answer: 'wǔshí', explain: '五 wǔ + 十 shí → wǔshí.' },
    { type: 'choice', q: 'Câu nào đúng trật tự thời gian?', options: ['我明天去北京。', '我去北京明天。', '我北京去明天。', '明天去我北京。'], answer: 0, explain: 'Cụm thời gian 明天 đứng trước động từ 去: 我明天去北京。' },
    { type: 'listen', audio: '现在下午四点十分。', q: 'Nghe và chọn thời gian đúng.', options: ['16 giờ 10 phút', '4 giờ 10 phút sáng', '14 giờ 10 phút', '16 giờ 40 phút'], answer: 0, explain: '下午四点十分 = 4 giờ 10 phút chiều = 16:10.' },
    { type: 'fill', q: 'Điền từ để hỏi: 今天星期___？ (Hôm nay thứ mấy?)', hint: 'mấy (hỏi số nhỏ)', accept: ['几'], answer: '几', explain: '星期几 = thứ mấy.' },
    { type: 'choice', q: '“Một năm có mười hai tháng.” dịch đúng là:', options: ['一年有十二个月。', '一年十二个月有。', '有十二个月一年。', '一年十二月十个有。'], answer: 0, explain: '一年 (một năm) + 有 (có) + 十二个月 (12 tháng).' }
  ]
};
