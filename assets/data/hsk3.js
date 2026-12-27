/* =========================================================
   HSK 3 — 600 từ · Sinh hoạt – học tập – công việc
   ========================================================= */
window.HSK_DATA = window.HSK_DATA || {};

window.HSK_DATA[3] = {
  passages: {
    p1: {
      zh: '王老师的女儿今年八岁，上小学二年级。她很喜欢画画，每天放学以后都要画一个小时。上个星期，她参加了学校的画画比赛，得到了一等奖。王老师非常高兴，把她的画挂在了客厅的墙上。',
      py: 'Wáng lǎoshī de nǚ’ér jīnnián bā suì, shàng xiǎoxué èr niánjí. Tā hěn xǐhuan huàhuà, měitiān fàngxué yǐhòu dōu yào huà yí ge xiǎoshí. Shàng ge xīngqī, tā cānjiā le xuéxiào de huàhuà bǐsài, dédào le yī děngjiǎng. Wáng lǎoshī fēicháng gāoxìng, bǎ tā de huà guà zài le kètīng de qiáng shàng.'
    },
    p2: {
      zh: '现在很多人喜欢在网上买东西，因为又方便又便宜。但是网上购物也有问题，比如看不到真正的东西，有时候颜色和照片不一样。所以我买衣服的时候，还是喜欢去商店试一试。',
      py: 'Xiànzài hěn duō rén xǐhuan zài wǎngshang mǎi dōngxi, yīnwèi yòu fāngbiàn yòu piányi. Dànshì wǎngshang gòuwù yě yǒu wèntí, bǐrú kàn bu dào zhēnzhèng de dōngxi, yǒu shíhou yánsè hé zhàopiàn bù yíyàng. Suǒyǐ wǒ mǎi yīfu de shíhou, háishi xǐhuan qù shāngdiàn shì yi shì.'
    }
  },
  sets: {
    listening: {
      questions: [
        { t: 'listen', a: '对不起，我来晚了，路上堵车了。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Xin lỗi vì đến muộn do tắc đường.', 'Xin lỗi vì quên mang tài liệu.', 'Xin lỗi vì đi nhầm đường.', 'Xin lỗi vì không tìm thấy nhà.'],
          k: 0, e: '来晚了 = đến muộn; 堵车 = tắc đường.' },
        { t: 'listen', a: '这个周末天气不错，我们去公园散步吧。', q: 'Người nói đang làm gì?',
          o: ['Rủ đi dạo công viên cuối tuần.', 'Rủ đi xem phim cuối tuần.', 'Nói cuối tuần trời mưa.', 'Nói công viên đóng cửa.'],
          k: 0, e: '天气不错 = thời tiết khá đẹp; 散步 = đi dạo; 吧 = rủ rê.' },
        { t: 'listen', a: '我已经习惯在北京的生活了，就是冬天有点儿冷。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Đã quen sống ở Bắc Kinh, chỉ là mùa đông hơi lạnh.', 'Không thích sống ở Bắc Kinh.', 'Mùa đông ở Bắc Kinh rất ấm.', 'Vừa chuyển đến Bắc Kinh.'],
          k: 0, e: '习惯…了 = đã quen; 就是 = chỉ là; 有点儿冷 = hơi lạnh.' },
        { t: 'listen', a: '他不但会说汉语，而且说得很流利。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Anh ấy không chỉ biết tiếng Trung mà còn nói rất lưu loát.', 'Anh ấy chỉ nói được một chút tiếng Trung.', 'Anh ấy đang học tiếng Trung.', 'Anh ấy không biết tiếng Trung.'],
          k: 0, e: '不但…而且… = không chỉ… mà còn…; 流利 = lưu loát.' },
        { t: 'listen', a: '医生建议你多休息，少吃辣的。', q: 'Bác sĩ khuyên gì?',
          o: ['Nghỉ ngơi nhiều, ăn ít đồ cay.', 'Ăn nhiều đồ cay hơn.', 'Tập thể dục nhiều hơn.', 'Uống nhiều nước hơn.'],
          k: 0, e: '建议 = khuyên; 少吃辣的 = ăn ít đồ cay.' },
        { t: 'listen', a: '这个问题我们下午开会的时候再讨论吧。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Vấn đề này sẽ thảo luận vào cuộc họp chiều nay.', 'Vấn đề này đã được giải quyết.', 'Cuộc họp chiều nay bị hủy.', 'Chúng ta sẽ gặp nhau tối nay.'],
          k: 0, e: '开会的时候 = khi họp; 再讨论 = sẽ thảo luận sau.' },
        { t: 'listen', a: '我打算明年去中国留学，现在正在准备汉语考试。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Dự định năm sau du học Trung Quốc, đang ôn thi tiếng Trung.', 'Đã du học Trung Quốc năm ngoái.', 'Đang làm việc ở Trung Quốc.', 'Muốn đi du lịch Trung Quốc.'],
          k: 0, e: '打算 = dự định; 明年 = năm sau; 准备考试 = chuẩn bị thi.' },
        { t: 'listen', a: '这家饭馆的菜虽然有点儿贵，但是味道特别好。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Món ăn hơi đắt nhưng rất ngon.', 'Món ăn rẻ và rất ngon.', 'Nhà hàng này nấu không ngon.', 'Nhà hàng này rất đông khách.'],
          k: 0, e: '虽然…但是… = tuy… nhưng…; 味道 = hương vị.' }
      ]
    },
    vocab: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">着急</span>',
          o: ['zháojí', 'zhāojí', 'zháojì', 'zhuójí'], k: 0,
          e: '着急 = zháojí (lo lắng, sốt ruột). 着 trong từ này đọc zháo.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">环境</span>',
          o: ['huánjìng', 'huǎnjìng', 'huánjǐng', 'wánjìng'], k: 0,
          e: '环境 = huánjìng: 环 huán (thanh 2) + 境 jìng (thanh 4).' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">迟到</span>',
          o: ['chídào', 'chídáo', 'cídào', 'zhídào'], k: 0,
          e: '迟到 = chídào (đến muộn). 迟 chí thanh 2, 到 dào thanh 4.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “thay đổi”',
          o: ['改变', '解变', '改便', '改边'], k: 0,
          e: '改变 gǎibiàn = thay đổi; 解 jiě, 便 biàn, 边 biān là các chữ khác.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “kinh nghiệm”',
          o: ['经验', '经检', '惊验', '经念'], k: 0,
          e: '经验 jīngyàn = kinh nghiệm. 检 jiǎn = kiểm tra; 惊 jīng = giật mình; 念 niàn = nhớ.' },
        { t: 'vocab', q: '除了汉语，他___会说英语。',
          o: ['还', '都', '再', '才'], k: 0,
          e: '除了…还… = ngoài… còn… (bổ sung thông tin mới): ngoài tiếng Trung, anh ấy còn nói được tiếng Anh. Không dùng 也 ở đây vì 也 chỉ sự tương đồng, không diễn tả ý “thêm vào”.' },
        { t: 'vocab', q: '请你在五分钟___完成这道题。',
          o: ['内', '外', '前', '后'], k: 0,
          e: '五分钟内 = trong vòng năm phút. 内 = bên trong, trong phạm vi.' },
        { t: 'vocab', q: '他___了三个小时才找到那家书店。',
          o: ['花', '使', '带', '拿'], k: 0,
          e: '花 + thời gian/tiền = dành ra, mất: 花了三个小时 = mất ba tiếng. 使/带/拿 không kết hợp với thời lượng theo cách này.' },
        { t: 'vocab', q: '这道题太难了，我___做不出来。',
          o: ['怎么', '什么', '怎样', '为什么'], k: 0,
          e: '怎么也…不… = dù thế nào cũng không…: 我怎么做不出来 = tôi làm mãi không ra.' }
      ]
    },
    grammar: {
      questions: [
        { t: 'grammar', q: 'Câu nào đúng: “Anh ấy đã làm xong bài tập.”',
          o: ['他把作业写完了。', '他写完了把作业。', '他把写完了作业。', '作业把他写完了。'], k: 0,
          e: 'Câu 把: 把 + tân ngữ + động từ + 完/好…: 把作业写完 = làm xong bài tập.' },
        { t: 'grammar', q: 'Câu nào đúng: “Xe đạp của tôi bị em trai đi mất rồi.”',
          o: ['我的自行车被弟弟骑走了。', '我的自行车把弟弟骑走了。', '弟弟被我的自行车骑走了。', '我的自行车被骑走了弟弟。'], k: 0,
          e: 'Câu 被: 受 sự tác động + 被 + người thực hiện + động từ + 走/了.' },
        { t: 'grammar', q: 'Câu nào đúng: “Tiếng Trung của anh ấy ngày càng nói tốt.”',
          o: ['他的汉语说得越来越好。', '他的汉语说得越好越来越。', '他的汉语越来越说得很好。', '他的汉语说得越来越好很。'], k: 0,
          e: '越来越 + tính từ = ngày càng…: 说得越来越好.' },
        { t: 'grammar', q: 'Điền từ: ___努力学习，才能通过考试。',
          o: ['只有', '只要', '因为', '虽然'], k: 0,
          e: '只有…才… = chỉ có… mới… (điều kiện duy nhất).' },
        { t: 'grammar', q: 'Điền từ: 如果明天不下雨，我们___去爬山。',
          o: ['就', '才', '因为', '所以'], k: 0,
          e: '如果…就… = nếu… thì…: 如果明天不下雨，我们就去爬山.' },
        { t: 'grammar', q: 'Điền từ: ___英语以外，他还会说法语。',
          o: ['除了', '因为', '虽然', '如果'], k: 0,
          e: '除了…以外，还… = ngoài… ra, còn…' }
      ]
    },
    reading: {
      questions: [
        { t: 'reading', p: '@p1', q: 'Con gái thầy Vương năm nay mấy tuổi?',
          o: ['Tám tuổi', 'Bảy tuổi', 'Chín tuổi', 'Mười tuổi'], k: 0,
          e: '王老师的女儿今年八岁 = con gái thầy Vương năm nay tám tuổi.' },
        { t: 'reading', p: '@p1', q: 'Mỗi ngày sau giờ học cô bé làm gì?',
          o: ['Vẽ tranh', 'Chơi đàn piano', 'Làm bài tập', 'Chạy bộ'], k: 0,
          e: '每天放学以后都要画一个小时 = mỗi ngày sau giờ học đều vẽ một tiếng.' },
        { t: 'reading', p: '@p1', q: 'Cô bé đạt giải gì trong cuộc thi?',
          o: ['Giải nhất', 'Giải nhì', 'Giải ba', 'Không đạt giải'], k: 0,
          e: '得到了一等奖 = đạt giải nhất.' },
        { t: 'reading', p: '@p2', q: 'Vì sao nhiều người thích mua sắm online?',
          o: ['Tiện lợi và rẻ', 'Được thử đồ', 'Chất lượng tốt hơn', 'Giao hàng rất chậm'], k: 0,
          e: '因为又方便又便宜 = vì vừa tiện vừa rẻ.' },
        { t: 'reading', p: '@p2', q: 'Mua sắm online có vấn đề gì?',
          o: ['Không nhìn thấy đồ thật', 'Giá quá đắt', 'Không thể thanh toán', 'Không có chăm sóc khách hàng'], k: 0,
          e: '看不到真正的东西 = không nhìn thấy đồ thật.' },
        { t: 'reading', p: '@p2', q: 'Khi mua quần áo, người nói thích làm gì?',
          o: ['Đến cửa hàng thử', 'Chỉ mua online', 'Nhờ bạn mua hộ', 'Không mua quần áo'], k: 0,
          e: '我买衣服的时候，还是喜欢去商店试一试 = khi mua quần áo tôi vẫn thích đến cửa hàng thử.' }
      ]
    },
    listening2: {
      questions: [
        { t: 'listen', a: '您好，我想办一张银行卡，需要带什么证件？', q: 'Người nói muốn làm gì?',
          o: ['Muốn mở thẻ ngân hàng và hỏi cần giấy tờ gì.', 'Muốn rút tiền ở ngân hàng.', 'Muốn đổi tiền.', 'Muốn mua thẻ điện thoại.'],
          k: 0, e: '办银行卡 = làm/mở thẻ ngân hàng; 证件 = giấy tờ tùy thân.' },
        { t: 'listen', a: '这家书店虽然不大，但是书的种类很多，价格也不贵。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Hiệu sách tuy nhỏ nhưng nhiều loại sách và giá không đắt.', 'Hiệu sách rất lớn nhưng ít sách.', 'Hiệu sách chỉ bán sách giáo khoa.', 'Giá sách ở đây rất đắt.'],
          k: 0, e: '虽然…但是… = tuy… nhưng…; 种类 = chủng loại; 不贵 = không đắt.' },
        { t: 'listen', a: '我打算这个假期去云南旅行，已经订好机票了。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Kỳ nghỉ này dự định đi Vân Nam, đã đặt vé máy bay.', 'Đã đi Vân Nam về rồi.', 'Chưa quyết định đi đâu.', 'Định đi Vân Nam bằng tàu.'],
          k: 0, e: '打算 = dự định; 假期 = kỳ nghỉ; 订好机票 = đặt vé máy bay xong.' },
        { t: 'listen', a: '老师让我明天下午把作业交给课代表。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Thầy dặn chiều mai nộp bài tập cho lớp phó học tập.', 'Thầy giao bài tập vào sáng mai.', 'Ngày mai thầy nghỉ.', 'Lớp phó giao bài cho thầy.'],
          k: 0, e: '让 = bảo, dặn; 交给 = giao nộp; 课代表 = lớp phó/ủy viên phụ trách môn.' }
      ]
    },
    vocab2: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">认真</span>',
          o: ['rènzhēn', 'rěnzhēn', 'rènzhěng', 'rénzhēn'], k: 0,
          e: '认真 = rènzhēn (nghiêm túc): 认 rèn (thanh 4) + 真 zhēn (thanh 1).' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “cơ hội”',
          o: ['机会', '机全', '几会', '纪会'], k: 0,
          e: '机会 jīhuì = cơ hội. 会 ở đây là biết/hội, không phải 全 toàn bộ.' },
        { t: 'vocab', q: '他每天坚持锻炼，___身体越来越健康。',
          o: ['所以', '但是', '因为', '如果'], k: 0,
          e: 'Câu trước là nguyên nhân, câu sau là kết quả nên dùng 所以 = vì vậy.' },
        { t: 'vocab', q: '图书馆的书看完了，我要___给图书馆。',
          o: ['还', '送', '借', '拿'], k: 0,
          e: '还 huán = trả lại; 还给图书馆 = trả lại cho thư viện.' },
        { t: 'vocab', q: '我对中国历史很感___。',
          o: ['兴趣', '高兴', '喜欢', '爱好'], k: 0,
          e: '对…感兴趣 = có hứng thú với…: 我对中国历史很感兴趣.' }
      ]
    },
    grammar2: {
      questions: [
        { t: 'grammar', q: 'Câu nào đúng: “Em gái đã rửa sạch táo.”',
          o: ['妹妹把苹果洗干净了。', '妹妹洗干净把苹果了。', '妹妹把洗干净苹果了。', '苹果把妹妹洗干净了。'], k: 0,
          e: 'Câu 把: 把 + tân ngữ + động từ + kết quả (干净) + 了.' },
        { t: 'grammar', q: 'Điền từ: 这本书很有意思，我___想再看一遍。',
          o: ['还', '已经', '只', '才'], k: 0,
          e: '还 + động từ = vẫn, còn: 还想再看一遍 = vẫn muốn xem lại một lần nữa.' },
        { t: 'grammar', q: 'Điền từ: 我___中国音乐很感兴趣。',
          o: ['对', '跟', '向', '从'], k: 0,
          e: '对…感兴趣 là cấu trúc cố định: 对中国音乐很感兴趣 = rất hứng thú với âm nhạc Trung Quốc.' },
        { t: 'grammar', q: 'Điền từ: 天气___冷了，你要多穿点儿衣服。',
          o: ['越来越', '越来', '越很', '越来越很'], k: 0,
          e: '越来越 + tính từ = ngày càng…: 天气越来越冷了 = trời ngày càng lạnh.' }
      ]
    },
    listening3: {
      questions: [
        { t: 'listen', a: '明天上午我们要开会，请大家八点半到会议室。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Sáng mai họp, mọi người đến phòng họp lúc 8 giờ 30.', 'Chiều mai họp lúc 8 giờ rưỡi.', 'Sáng mai mọi người đến công ty lúc 9 giờ.', 'Ngày mai được nghỉ họp.'],
          k: 0, e: '明天上午 = sáng mai; 八点半 = 8 giờ 30; 会议室 = phòng họp.' },
        { t: 'listen', a: '这家超市的东西很便宜，而且非常新鲜。', q: 'Người nói nhận xét gì về siêu thị?',
          o: ['Đồ rẻ và tươi ngon.', 'Đồ đắt nhưng ngon.', 'Siêu thị rất nhỏ.', 'Siêu thị mới khai trương.'],
          k: 0, e: '便宜 = rẻ; 而且 = hơn nữa; 新鲜 = tươi mới.' },
        { t: 'listen', a: '我弟弟正在房间里做作业，妹妹在客厅看电视。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Em trai đang làm bài trong phòng, em gái xem TV ở phòng khách.', 'Em gái đang làm bài trong phòng, em trai xem TV.', 'Cả hai đang xem TV ở phòng khách.', 'Em trai đang ngủ trong phòng.'],
          k: 0, e: '正在… = đang…; 做作业 = làm bài tập; 客厅 = phòng khách.' },
        { t: 'listen', a: '你来晚了，电影十分钟前就开始了。', q: 'Người nói muốn nói gì?',
          o: ['Bạn đến muộn rồi, phim đã bắt đầu từ mười phút trước.', 'Bạn đến đúng giờ.', 'Phim sẽ bắt đầu sau mười phút nữa.', 'Phim đã kết thúc mười phút trước.'],
          k: 0, e: '来晚了 = đến muộn; 十分钟前 = mười phút trước; 就开始了 = đã bắt đầu rồi.' }
      ]
    },
    vocab3: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">突然</span>',
          o: ['tūrán', 'tūrǎn', 'túrán', 'tūràng'], k: 0,
          e: '突然 = tūrán (đột nhiên): 突 tū (thanh 1) + 然 rán (thanh 2).' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">成绩</span>',
          o: ['chéngjì', 'chéngjí', 'chénjì', 'cěngjì'], k: 0,
          e: '成绩 = chéngjì (thành tích): 成 chéng (thanh 2) + 绩 jì (thanh 4).' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “thói quen”',
          o: ['习惯', '习贯', '学惯', '习愤'], k: 0,
          e: '习惯 xíguàn = thói quen; 惯 có bộ 忄, không phải 贯 hay 愤.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “giải quyết”',
          o: ['解决', '决解', '解块', '结决'], k: 0,
          e: '解决 jiějué = giải quyết; 决 là quyết định, 结 là kết.' },
        { t: 'vocab', q: '这本书我看了两遍，___是有些地方没看懂。',
          o: ['还是', '但是', '所以', '因为'], k: 0,
          e: '还是 + động từ/tính từ = vẫn…: 还是没看懂 = vẫn chưa hiểu. 但是/所以/因为 không đứng trước 是 theo cách này.' }
      ]
    },
    grammar3: {
      questions: [
        { t: 'grammar', q: 'Câu nào đúng: “Thầy giáo bảo tôi ngày mai đến sớm.”',
          o: ['老师让我明天早点儿来。', '老师让我来明天早点儿。', '老师让明天我早点儿来。', '老师让我早点儿明天来。'], k: 0,
          e: '让 + người + thời gian + động từ: 让我明天早点儿来 = bảo tôi ngày mai đến sớm.' },
        { t: 'grammar', q: 'Điền từ: 他___说汉语，___会写汉字。',
          o: ['不但…还…', '虽然…但是…', '因为…所以…', '只有…才…'], k: 0,
          e: '不但…还… = không những… mà còn… (tăng tiến, bổ sung thêm ý mới): anh ấy không những nói được tiếng Trung mà còn viết được chữ Hán.' },
        { t: 'grammar', q: 'Điền từ: 外面下雨了，你___带一把伞吧。',
          o: ['还是', '或者', '而且', '并且'], k: 0,
          e: '还是 + động từ = nên/hay là (đưa ra đề nghị): 你还是带一把伞吧 = bạn nên mang theo ô đi.' },
        { t: 'grammar', q: 'Câu nào đúng: “Tôi học tiếng Trung đã hai năm rồi.”',
          o: ['我学汉语已经两年了。', '我汉语已经学两年了。', '已经我学汉语两年了。', '我学已经两年汉语了。'], k: 0,
          e: '已经…了 = đã…rồi; thời lượng đặt sau tân ngữ: 我学汉语已经两年了 = tôi học tiếng Trung đã hai năm rồi.' }
      ]
    }
  }
};
