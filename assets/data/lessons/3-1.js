/* HSK+ Lesson 3-1 · Bổ ngữ kết quả & xu hướng */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['3-1'] = {
  id: '3-1', level: 3, order: 1, kind: 'lesson',
  title: 'Bổ ngữ kết quả & xu hướng', zh: '结果补语与趋向补语',
  goal: 'Diễn tả kết quả và hướng của hành động bằng bổ ngữ: 完, 好, 到, 见, 清楚, 起来, 下去, 出来…',
  minutes: 50,
  objectives: [
    'Dùng bổ ngữ kết quả: V + 完/好/到/见/懂/清楚 để nói kết quả.',
    'Dùng bổ ngữ xu hướng đơn: 来/去, 上/下, 进/出, 起; và ghép: 起来, 出来, 下去, 过来.',
    'Đặt 了 đúng chỗ: 吃完了, 没吃完 ( không dùng 了 khi phủ định).',
    'Phân biệt 想起来 (nhớ ra) và 想出来 (nghĩ ra).'
  ],
  guide: [
    { h: 'Bổ ngữ kết quả: cho biết “xong / ra sao”', p: '<p>Động từ chính + động từ/tính từ chỉ kết quả: <strong>吃完</strong> ăn xong, <strong>写好</strong> viết xong (tốt), <strong>找到</strong> tìm thấy, <strong>看见</strong> nhìn thấy, <strong>听懂</strong> nghe hiểu, <strong>记住</strong> nhớ kỹ. Phủ định: <strong>没 + V + bổ ngữ</strong> (没吃完), không dùng 了.</p>' },
    { h: 'Bổ ngữ xu hướng: hướng chuyển động', p: '<p>Đơn: <strong>来</strong> (đến gần người nói), <strong>去</strong> (đi xa), <strong>上</strong> (lên), <strong>下</strong> (xuống), <strong>进</strong> (vào), <strong>出</strong> (ra), <strong>回</strong> (về), <strong>过</strong> (qua), <strong>起</strong> (dậy/lên). Ghép: <strong>起来</strong> (đứng lên / bắt đầu), <strong>出来</strong> (ra ngoài / lộ ra), <strong>下去</strong> (tiếp tục xuống / tiếp tục mãi), <strong>过来</strong> (đi lại đây).</p>' },
    { h: 'Mở rộng nghĩa của 起来 / 出来 / 下去', p: '<p><strong>V + 起来</strong>: bắt đầu hành động hoặc cảm nhận (下起雨来了, 看起来很好). <strong>V + 出来</strong>: lộ ra, phát hiện ra (看出来, 想出来). <strong>V + 下去</strong>: tiếp tục (说下去, 学下去). Cần phân biệt <strong>想起来</strong> = nhớ ra (từng biết) và <strong>想出来</strong> = nghĩ ra (ý mới).</p>' }
  ],
  memory: [
    '完 = xong; 好 = xong tốt đẹp; 到 = đến/đạt được; 见 = thấy; 懂 = hiểu; 清楚 = rõ ràng.',
    '来 hướng VỀ phía mình, 去 hướng RA xa mình: 进来 (vào đây) / 进去 (đi vào trong).',
    '起来 = dậy lên → bắt đầu; 出来 = lộ ra → phát hiện; 下去 = đi xuống tiếp → tiếp tục.',
    'Nhớ mẫu: 吃完 (ăn xong) – 没吃完 (chưa ăn xong) – 吃完了吗？ (ăn xong chưa?).'
  ],
  vocab: [
    { w: '完', py: 'wán', vi: 'xong, hết', pos: 'bổ ngữ kết quả', tip: 'V + 完: 吃完, 看完, 做完, 写完.', ex: { zh: '作业我做完了。', py: 'Zuòyè wǒ zuòwán le.', vi: 'Bài tập tôi làm xong rồi.' } },
    { w: '好', py: 'hǎo', vi: 'xong (tốt), sẵn sàng', pos: 'bổ ngữ kết quả', tip: 'V + 好: 准备好, 写好了, 做好了.', ex: { zh: '晚饭做好了。', py: 'Wǎnfàn zuòhǎo le.', vi: 'Cơm tối làm xong rồi.' } },
    { w: '到', py: 'dào', vi: 'đến, đạt tới', pos: 'bổ ngữ kết quả', tip: 'V + 到: 找到, 收到, 买到, 看到.', ex: { zh: '我的护照找到了！', py: 'Wǒ de hùzhào zhǎodào le!', vi: 'Hộ chiếu của tôi tìm thấy rồi!' } },
    { w: '见', py: 'jiàn', vi: 'thấy (kết quả nhìn/nghe)', pos: 'bổ ngữ kết quả', tip: '看见 = nhìn thấy; 听见 = nghe thấy.', ex: { zh: '你听见老师说的话了吗？', py: 'Nǐ tīngjiàn lǎoshī shuō de huà le ma?', vi: 'Bạn nghe thấy lời cô giáo nói chưa?' } },
    { w: '懂', py: 'dǒng', vi: 'hiểu', pos: 'bổ ngữ kết quả', tip: '看懂 = đọc hiểu; 听懂 = nghe hiểu.', ex: { zh: '这本书我看懂了。', py: 'Zhè běn shū wǒ kàndǒng le.', vi: 'Cuốn sách này tôi đọc hiểu rồi.' } },
    { w: '清楚', py: 'qīngchu', vi: 'rõ ràng', pos: 'tính từ', tip: '看清楚 = nhìn rõ; 说清楚 = nói rõ.', ex: { zh: '请你说清楚一点儿。', py: 'Qǐng nǐ shuō qīngchu yìdiǎnr.', vi: 'Xin bạn nói rõ hơn một chút.' } },
    { w: '记住', py: 'jìzhù', vi: 'nhớ kỹ, ghi nhớ', pos: 'động từ + bổ ngữ', tip: '记 ghi nhớ + 住 giữ chặt → nhớ kỹ. Đối lập 忘记 quên.', ex: { zh: '这个词你一定要记住。', py: 'Zhège cí nǐ yídìng yào jìzhù.', vi: 'Từ này bạn nhất định phải nhớ kỹ.' } },
    { w: '准备', py: 'zhǔnbèi', vi: 'chuẩn bị', pos: 'động từ', tip: '准备 + danh từ/động từ; 准备好了 = chuẩn bị xong.', ex: { zh: '旅行的东西都准备好了。', py: 'Lǚxíng de dōngxi dōu zhǔnbèi hǎo le.', vi: 'Đồ đi du lịch đều chuẩn bị xong rồi.' } },
    { w: '打开', py: 'dǎkāi', vi: 'mở ra', pos: 'động từ', tip: '打 + 开 (mở): 打开门, 打开窗户.', ex: { zh: '请打开窗户，房间里太热了。', py: 'Qǐng dǎkāi chuānghu, fángjiān lǐ tài rè le.', vi: 'Xin mở cửa sổ, trong phòng nóng quá.' } },
    { w: '关上', py: 'guānshàng', vi: 'đóng lại', pos: 'động từ', tip: '关 đóng + 上 (kết quả khép lại).', ex: { zh: '出去的时候别忘了关上门。', py: 'Chūqù de shíhou bié wàng le guānshàng mén.', vi: 'Khi ra ngoài đừng quên đóng cửa.' } },
    { w: '站起来', py: 'zhàn qǐlái', vi: 'đứng dậy', pos: 'động từ + bổ ngữ', tip: '站 đứng + 起来 (lên) → đứng dậy.', ex: { zh: '老师进来的时候，同学们都站起来了。', py: 'Lǎoshī jìnlái de shíhou, tóngxuémen dōu zhàn qǐlái le.', vi: 'Khi cô giáo bước vào, các bạn học sinh đều đứng dậy.' } },
    { w: '拿出来', py: 'ná chūlái', vi: 'lấy ra', pos: 'động từ + bổ ngữ', tip: '拿 cầm + 出来 (ra) → lấy ra.', ex: { zh: '请把护照拿出来。', py: 'Qǐng bǎ hùzhào ná chūlái.', vi: 'Xin lấy hộ chiếu ra.' } },
    { w: '想起来', py: 'xiǎng qǐlái', vi: 'nhớ ra', pos: 'động từ + bổ ngữ', tip: 'Nhớ điều đã từng biết; khác 想出来 = nghĩ ra ý mới.', ex: { zh: '啊，我想起来了，明天是她的生日！', py: 'A, wǒ xiǎng qǐlái le, míngtiān shì tā de shēngrì!', vi: 'À, tôi nhớ ra rồi, mai là sinh nhật cô ấy!' } },
    { w: '想出来', py: 'xiǎng chūlái', vi: 'nghĩ ra', pos: 'động từ + bổ ngữ', tip: 'Nghĩ ra ý tưởng/cách giải mới.', ex: { zh: '这个办法是谁想出来的？', py: 'Zhège bànfǎ shì shéi xiǎng chūlái de?', vi: 'Cách này là do ai nghĩ ra?' } },
    { w: '看起来', py: 'kàn qǐlái', vi: 'trông có vẻ', pos: 'cụm từ', tip: '看起来 + tính từ: 看起来很好吃.', ex: { zh: '这碗饺子看起来很好吃。', py: 'Zhè wǎn jiǎozi kàn qǐlái hěn hǎochī.', vi: 'Bát sủi cảo này trông rất ngon.' } },
    { w: '下去', py: 'xiàqù', vi: 'tiếp tục (làm gì)', pos: 'bổ ngữ xu hướng', tip: 'V + 下去 = tiếp tục mãi: 学下去, 说下去.', ex: { zh: '汉语很有意思，我要学下去。', py: 'Hànyǔ hěn yǒu yìsi, wǒ yào xué xiàqù.', vi: 'Tiếng Hán rất thú vị, tôi sẽ học tiếp.' } }
  ],
  grammar: [
    { title: 'Bổ ngữ kết quả và vị trí của 了', pattern: 'Động từ + 完/好/到/见/懂/清楚/住 (+ 了)  ／  没 + Động từ + bổ ngữ',
      explain: '<p>Bổ ngữ kết quả đứng ngay sau động từ. Khẳng định đã xong có thể thêm <strong>了</strong> sau bổ ngữ (吃完了 / 找到了). Phủ định dùng <strong>没</strong> và BỎ 了: 没吃完, 没找到. Câu hỏi: …完了吗？ / …到了没有？</p>',
      examples: [
        { zh: '我吃完晚饭了。', py: 'Wǒ chīwán wǎnfàn le.', vi: 'Tôi ăn xong cơm tối rồi.' },
        { zh: '作业我还没写完。', py: 'Zuòyè wǒ hái méi xiěwán.', vi: 'Bài tập tôi vẫn chưa viết xong.' },
        { zh: '你听清楚了吗？ — 听清楚了。', py: 'Nǐ tīng qīngchu le ma? — Tīng qīngchu le.', vi: 'Bạn nghe rõ chưa? — Nghe rõ rồi.' }
      ],
      mistake: 'Không nói 我没写完了 (phủ định không đi với 了); cũng không nói 我写完了作业完.' },
    { title: 'Bổ ngữ xu hướng đơn và ghép', pattern: 'Động từ + 来/去/上/下/进/出/回/过/起 (+ 来/去)',
      explain: '<p>Hướng chuyển động so với người nói: <strong>来</strong> về phía người nói, <strong>去</strong> rời xa người nói: 进来 (vào đây), 进去 (đi vào kia), 出来 (ra đây), 出去 (ra kia), 回来 (về đây), 回去 (về kia). Tân ngữ đặt giữa hoặc sau tùy: 拿出来一本书 / 拿出一本书来.</p>',
      examples: [
        { zh: '老师进来了。', py: 'Lǎoshī jìnlái le.', vi: 'Cô giáo vào rồi.' },
        { zh: '他拿出一本书来。', py: 'Tā ná chū yì běn shū lái.', vi: 'Anh ấy lấy ra một cuốn sách.' },
        { zh: '下课了，同学们都出去了。', py: 'Xiàkè le, tóngxuémen dōu chūqù le.', vi: 'Tan học rồi, các bạn học sinh đều đi ra ngoài.' }
      ],
      mistake: 'Không nói 他进来房间了; nếu có tân ngữ nơi chốn phải dùng 进 + nơi + 来: 他进房间来了.' },
    { title: 'Mở rộng: 起来 / 出来 / 下去', pattern: 'V + 起来 (bắt đầu / trông có vẻ)  ｜  V + 出来 (lộ ra / nghĩ ra)  ｜  V + 下去 (tiếp tục)',
      explain: '<p><strong>V + 起来</strong>: bắt đầu hành động (笑起来了) hoặc nhìn nhận (看起来很好, 听起来不错). <strong>V + 出来</strong>: phát hiện/lộ ra (看出来, 想出来). <strong>V + 下去</strong>: tiếp tục (说下去, 学下去). Nhớ bộ đôi: 想起来 (nhớ ra) ≠ 想出来 (nghĩ ra).</p>',
      examples: [
        { zh: '大家高兴地唱起歌来。', py: 'Dàjiā gāoxìng de chàng qǐ gē lái.', vi: 'Mọi người vui vẻ hát lên.' },
        { zh: '我听出来了，你是南方人。', py: 'Wǒ tīng chūlái le, nǐ shì nánfāngrén.', vi: 'Tôi nghe ra rồi, bạn là người miền Nam.' },
        { zh: '虽然很难，但是我会坚持下去。', py: 'Suīrán hěn nán, dànshì wǒ huì jiānchí xiàqù.', vi: 'Tuy rất khó, nhưng tôi sẽ kiên trì tiếp.' }
      ],
      mistake: 'Đừng nhầm 想起来 (nhớ ra điều cũ) với 想出来 (nghĩ ra điều mới): 我想起来他的名字 (đúng) / 我想出来他的名字 (sai).' }
  ],
  dialogue: {
    title: 'Chuẩn bị đi sân bay',
    context: 'Anna sắp đi Bắc Kinh, Lý Minh qua giúp cô kiểm tra đồ đạc.',
    lines: [
      { who: 'Lý Minh', zh: '安娜，你的行李都准备好了吗？', py: 'Ānnà, nǐ de xíngli dōu zhǔnbèi hǎo le ma?', vi: 'Anna, hành lý của bạn chuẩn bị xong hết chưa?' },
      { who: 'Anna', zh: '衣服都放好了，可是我的护照找不到了！', py: 'Yīfu dōu fànghǎo le, kěshì wǒ de hùzhào zhǎobudào le!', vi: 'Quần áo xếp xong rồi, nhưng tôi không tìm thấy hộ chiếu!' },
      { who: 'Lý Minh', zh: '别着急，想一想，你昨天放在哪儿了？', py: 'Bié zháojí, xiǎng yì xiǎng, nǐ zuótiān fàng zài nǎr le?', vi: 'Đừng sốt ruột, nghĩ xem, hôm qua bạn để ở đâu?' },
      { who: 'Anna', zh: '啊，我想起来了！在我的书包里。', py: 'A, wǒ xiǎng qǐlái le! Zài wǒ de shūbāo lǐ.', vi: 'À, tôi nhớ ra rồi! Ở trong cặp sách của tôi.' },
      { who: 'Lý Minh', zh: '太好了。拿出来看看吧。', py: 'Tài hǎo le. Ná chūlái kànkan ba.', vi: 'Tốt quá. Lấy ra xem nào.' },
      { who: 'Anna', zh: '找到了！机票也放进去了。', py: 'Zhǎodào le! Jīpiào yě fàng jìnqù le.', vi: 'Tìm thấy rồi! Vé máy bay cũng bỏ vào rồi.' },
      { who: 'Lý Minh', zh: '你听见广播了吗？开始登机了。', py: 'Nǐ tīngjiàn guǎngbō le ma? Kāishǐ dēngjī le.', vi: 'Bạn nghe thấy phát thanh chưa? Bắt đầu lên máy bay rồi.' },
      { who: 'Anna', zh: '听见了！我走了，回来见！', py: 'Tīngjiàn le! Wǒ zǒu le, huílái jiàn!', vi: 'Nghe thấy rồi! Tôi đi đây, hẹn gặp lại khi về!' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Tôi làm xong bài tập rồi.” nói thế nào?', options: ['我做完作业了。', '我作业做了完。', '我没做完作业了。', '我做了完作业。'], answer: 0, explain: '做 + 完 + 作业 + 了: 我做完作业了。' },
    { type: 'choice', q: 'Phủ định đúng của “我找到护照了” là:', options: ['我没找到护照。', '我没找到护照了。', '我不找到护照。', '我找到没护照。'], answer: 0, explain: 'Phủ định dùng 没 + V + bổ ngữ, bỏ 了: 没找到.' },
    { type: 'fill', q: 'Điền bổ ngữ: 你听___了吗？ (Bạn nghe rõ chưa?)', hint: 'rõ ràng', accept: ['清楚'], answer: '清楚', explain: '听 + 清楚 = nghe rõ.' },
    { type: 'choice', q: '“Tôi nhớ ra tên anh ấy rồi.” nói thế nào?', options: ['我想起来他的名字了。', '我想出来他的名字了。', '我想下去他的名字了。', '我记出来他的名字了。'], answer: 0, explain: '想起来 = nhớ ra điều đã biết; 想出来 = nghĩ ra điều mới.' },
    { type: 'order', q: 'Sắp xếp thành câu “Cô giáo bước vào lớp.”', tokens: ['老师', '进', '教室', '来', '了'], explain: '老师 + 进 + 教室 + 来 + 了 → 老师进教室来了。' },
    { type: 'choice', q: '“Bát sủi cảo này trông rất ngon.” nói thế nào?', options: ['这碗饺子看起来很好吃。', '这碗饺子看出来很好吃。', '这碗饺子吃起来很好看。', '这碗饺子想出来很好吃。'], answer: 0, explain: '看起来 = trông có vẻ; 好吃 = ngon.' },
    { type: 'fill', q: 'Điền bổ ngữ: 虽然很难，但我要学___。 (Tuy khó nhưng tôi muốn học tiếp.)', hint: 'tiếp tục', accept: ['下去'], answer: '下去', explain: '学 + 下去 = học tiếp.' },
    { type: 'listen', audio: '请打开窗户，关上灯。', q: 'Nghe và chọn hành động đúng.', options: ['Mở cửa sổ, tắt đèn', 'Đóng cửa sổ, bật đèn', 'Mở cửa, đóng cửa sổ', 'Tắt đèn, mở cửa'], answer: 0, explain: '打开窗户 = mở cửa sổ; 关上灯 = tắt đèn.' },
    { type: 'choice', q: 'Câu nào SAI?', options: ['我没做完作业了。', '我没做完作业。', '我做完作业了。', '作业我做完了。'], answer: 0, explain: 'Câu phủ định với 没 không đi với 了.' }
  ]
};
