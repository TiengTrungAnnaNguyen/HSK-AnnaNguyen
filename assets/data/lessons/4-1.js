/* HSK+ Lesson 4-1 · Lập luận & trình bày quan điểm (HSK 4) */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['4-1'] = {
  id: '4-1', level: 4, order: 1, kind: 'lesson',
  title: 'Lập luận & trình bày quan điểm', zh: '四级：议论文表达与逻辑连接',
  goal: 'Trình bày quan điểm mạch lạc bằng các kết nối HSK 4: 无论…都…, 即使…也…, 对…来说, 随着…, 不是…而是… và viết đoạn nghị luận 80–100 chữ.',
  minutes: 60,
  objectives: [
    'Dùng 无论…都/也…, 即使…也…, 尽管…还是… để lập luận chặt chẽ.',
    'Dùng 对…来说, 随着…, 不是…而是…, 并且/并 để diễn đạt sắc thái trang trọng.',
    'Phân biệt văn nói và văn viết: 并/并且, 以及, 因此, 然而.',
    'Viết đoạn nghị luận 80–100 chữ theo khung 4 bước: quan điểm – lý do – ví dụ – kết luận.'
  ],
  guide: [
    { h: 'Từ HSK 3 lên HSK 4 khác gì?', p: '<p>HSK 4 không chỉ thêm từ mới mà đòi hỏi <strong>lập luận nhiều tầng</strong>: nhượng bộ (即使…也…), bao quát mọi trường hợp (无论…都…), đứng ở góc nhìn (对…来说), nêu xu hướng (随着…). Đề thi HSK 4 có 1 đoạn văn ≥80 chữ và 5 câu đặt theo tranh; biết các kết nối này là chìa khóa đạt điểm cao.</p>' },
    { h: 'Khung lập luận 4 tầng cho đoạn 80–100 chữ', p: '<p><strong>Tầng 1 – Quan điểm:</strong> 我认为… / 在我看来… <strong>Tầng 2 – Lý do:</strong> 因为… / 随着… <strong>Tầng 3 – Nhượng bộ + phản bác:</strong> 即使…也… / 虽然…但是… <strong>Tầng 4 – Kết luận:</strong> 因此… / 总之…. Ví dụ chủ đề “học online”: 我认为网络学习对大学生来说很有帮助。随着网络技术的发展，学生可以随时随地学习。即使遇到问题，也可以通过视频向老师请教。因此，我们应该合理利用网络资源。</p>' },
    { h: 'Lỗi hay gặp khi chuyển sang văn viết', p: '<p>Trong bài viết, hạn chế 口语 (nói): thay 还有 bằng <strong>此外</strong>, 所以 bằng <strong>因此</strong>, 但是 bằng <strong>然而/不过</strong>, 和 bằng <strong>以及</strong>. Nối hai động từ/tính từ dùng <strong>并/并且</strong> (không dùng 和). Thay 我觉得 bằng <strong>我认为 / 在我看来</strong>.</p>' }
  ],
  memory: [
    '无论…都/也… luôn có cặp: nhớ “không kể… đều…”, không được bỏ 都/也.',
    '即使…也… = “cho dù… cũng…”; 尽管…还是… = “mặc dù… vẫn…” — 即使 giả định, 尽管 sự thật đã xảy ra.',
    '对…来说 = “đối với… mà nói”: 对留学生来说, phải đặt cụm này trước vị ngữ.',
    '随着 + danh từ + động từ: 随着经济发展… Không nói 随着经济发展，所以…'
  ],
  vocab: [
    { w: '无论', py: 'wúlùn', vi: 'dù, bất kể', pos: 'liên từ', tip: '无论 + từ nghi vấn/“A 还是 B” + 都/也…', ex: { zh: '无论多忙，他每天都会运动半小时。', py: 'Wúlùn duō máng, tā měitiān dōu huì yùndòng bàn xiǎoshí.', vi: 'Dù bận thế nào, ngày nào anh ấy cũng tập thể thao nửa tiếng.' } },
    { w: '即使', py: 'jíshǐ', vi: 'cho dù, dẫu', pos: 'liên từ', tip: '即使…也… (giả định).', ex: { zh: '即使明天下雨，我们也要去。', py: 'Jíshǐ míngtiān xiàyǔ, wǒmen yě yào qù.', vi: 'Cho dù ngày mai mưa, chúng ta vẫn phải đi.' } },
    { w: '尽管', py: 'jǐnguǎn', vi: 'mặc dù', pos: 'liên từ', tip: '尽管…还是/但是… (sự thật).', ex: { zh: '尽管时间很紧，他还是完成了任务。', py: 'Jǐnguǎn shíjiān hěn jǐn, tā háishi wánchéng le rènwu.', vi: 'Mặc dù thời gian rất gấp, anh ấy vẫn hoàn thành nhiệm vụ.' } },
    { w: '对…来说', py: 'duì…láishuō', vi: 'đối với… mà nói', pos: 'kết cấu giới từ', tip: '对 + người + 来说, đứng trước vị ngữ.', ex: { zh: '对我来说，健康比金钱更重要。', py: 'Duì wǒ lái shuō, jiànkāng bǐ jīnqián gèng zhòngyào.', vi: 'Đối với tôi, sức khỏe quan trọng hơn tiền bạc.' } },
    { w: '随着', py: 'suízhe', vi: 'cùng với, theo đà', pos: 'giới từ', tip: '随着 + danh từ + động từ: 随着科技的发展…', ex: { zh: '随着科技的发展，人们的生活越来越方便。', py: 'Suízhe kējì de fāzhǎn, rénmen de shēnghuó yuèláiyuè fāngbiàn.', vi: 'Cùng với sự phát triển của khoa học kỹ thuật, cuộc sống ngày càng tiện lợi.' } },
    { w: '并', py: 'bìng', vi: 'và, hơn nữa (văn viết)', pos: 'liên từ', tip: '并 + động từ (không nối danh từ): 并表示感谢.', ex: { zh: '会议上，他提出了问题，并给出了解决办法。', py: 'Huìyì shàng, tā tíchū le wèntí, bìng gěichū le jiějué bànfǎ.', vi: 'Trong cuộc họp, anh ấy nêu ra vấn đề và đưa ra cách giải quyết.' } },
    { w: '而是', py: 'érshì', vi: 'mà là', pos: 'liên từ', tip: 'Cặp 不是…而是… (không phải… mà là…).', ex: { zh: '学语言不是背单词，而是要多用。', py: 'Xué yǔyán bú shì bèi dāncí, érshì yào duō yòng.', vi: 'Học ngôn ngữ không phải là học thuộc từ mà là phải dùng nhiều.' } },
    { w: '认为', py: 'rènwéi', vi: 'cho rằng, nhận định', pos: 'động từ', tip: 'Trang trọng hơn 觉得; dùng nêu quan điểm.', ex: { zh: '我认为这是一个很好的机会。', py: 'Wǒ rènwéi zhè shì yí ge hěn hǎo de jīhuì.', vi: 'Tôi cho rằng đây là một cơ hội rất tốt.' } },
    { w: '表示', py: 'biǎoshì', vi: 'biểu thị, bày tỏ', pos: 'động từ', tip: '表示 + 支持/反对/感谢/同意.', ex: { zh: '大多数学生表示支持这个计划。', py: 'Dàduōshù xuésheng biǎoshì zhīchí zhège jìhuà.', vi: 'Đa số sinh viên bày tỏ ủng hộ kế hoạch này.' } },
    { w: '支持', py: 'zhīchí', vi: 'ủng hộ, hỗ trợ', pos: 'động từ', tip: '支持 + người/kế hoạch; 支持者 = người ủng hộ.', ex: { zh: '家人很支持我的决定。', py: 'Jiārén hěn zhīchí wǒ de juédìng.', vi: 'Gia đình rất ủng hộ quyết định của tôi.' } },
    { w: '反对', py: 'fǎnduì', vi: 'phản đối', pos: 'động từ', tip: '反对 + danh từ/động từ: 反对浪费.', ex: { zh: '很多人反对在孩子面前抽烟。', py: 'Hěn duō rén fǎnduì zài háizi miànqián chōuyān.', vi: 'Nhiều người phản đối việc hút thuốc trước mặt trẻ em.' } },
    { w: '调查', py: 'diàochá', vi: 'điều tra, khảo sát', pos: 'động từ / danh từ', tip: '做调查 = làm khảo sát; 调查结果 = kết quả khảo sát.', ex: { zh: '据调查，百分之七十的人每天使用手机超过三小时。', py: 'Jù diàochá, bǎifēnzhī qīshí de rén měitiān shǐyòng shǒujī chāoguò sān xiǎoshí.', vi: 'Theo khảo sát, 70% người dùng điện thoại hơn 3 tiếng mỗi ngày.' } },
    { w: '现象', py: 'xiànxiàng', vi: 'hiện tượng', pos: 'danh từ', tip: '社会现象 = hiện tượng xã hội.', ex: { zh: '这是一种很常见的社会现象。', py: 'Zhè shì yì zhǒng hěn chángjiàn de shèhuì xiànxiàng.', vi: 'Đây là một hiện tượng xã hội rất phổ biến.' } },
    { w: '发展', py: 'fāzhǎn', vi: 'phát triển', pos: 'động từ / danh từ', tip: '随着…的发展 = cùng với sự phát triển của…', ex: { zh: '随着经济的发展，人们的生活水平提高了。', py: 'Suízhe jīngjì de fāzhǎn, rénmen de shēnghuó shuǐpíng tígāo le.', vi: 'Cùng với sự phát triển kinh tế, mức sống của người dân đã nâng cao.' } },
    { w: '因此', py: 'yīncǐ', vi: 'vì vậy, do đó', pos: 'liên từ', tip: 'Trang trọng hơn 所以, dùng trong văn viết.', ex: { zh: '他平时学习很努力，因此这次考试考得很好。', py: 'Tā píngshí xuéxí hěn nǔlì, yīncǐ zhè cì kǎoshì kǎo de hěn hǎo.', vi: 'Anh ấy bình thường học rất chăm, vì vậy kỳ thi này làm rất tốt.' } },
    { w: '然而', py: 'rán’ér', vi: 'tuy nhiên', pos: 'liên từ', tip: 'Tương đương 但是 nhưng trang trọng, dùng đầu vế sau.', ex: { zh: '网络很方便，然而也带来了一些问题。', py: 'Wǎngluò hěn fāngbiàn, rán’ér yě dàilái le yìxiē wèntí.', vi: 'Mạng rất tiện lợi, tuy nhiên cũng mang lại một số vấn đề.' } },
    { w: '建议', py: 'jiànyì', vi: 'đề nghị, gợi ý', pos: 'động từ / danh từ', tip: '建议 + ai + làm gì / 建议 + mệnh đề.', ex: { zh: '我建议你每天坚持朗读。', py: 'Wǒ jiànyì nǐ měitiān jiānchí lǎngdú.', vi: 'Tôi đề nghị bạn kiên trì đọc to mỗi ngày.' } }
  ],
  grammar: [
    { title: 'Bao quát mọi trường hợp: 无论…都/也…', pattern: '无论 + [Từ nghi vấn / A 还是 B / bao nhiêu…]， + Chủ ngữ + 都/也 + V',
      explain: '<p><strong>无论</strong> đi với từ nghi vấn (谁, 什么, 怎么, 多…) hoặc cặp <strong>A 还是 B</strong>, và vế sau <strong>bắt buộc</strong> có 都 hoặc 也. Nghĩa: “dù/bất kể… đều…”.</p>',
      examples: [
        { zh: '无论遇到什么困难，我们都不能放弃。', py: 'Wúlùn yùdào shénme kùnnan, wǒmen dōu bù néng fàngqì.', vi: 'Dù gặp khó khăn gì, chúng ta đều không được bỏ cuộc.' },
        { zh: '无论刮风还是下雨，他都坚持跑步。', py: 'Wúlùn guāfēng háishì xiàyǔ, tā dōu jiānchí pǎobù.', vi: 'Dù gió hay mưa, anh ấy đều kiên trì chạy bộ.' },
        { zh: '无论工作多忙，她都会抽时间陪孩子。', py: 'Wúlùn gōngzuò duō máng, tā dōu huì chōu shíjiān péi háizi.', vi: 'Dù công việc bận thế nào, cô ấy đều tranh thủ thời gian bên con.' }
      ],
      mistake: 'Không bỏ 都/也: 无论多忙，他会运动 là sai; cũng không dùng 无论 với 但是.' },
    { title: 'Nhượng bộ giả định / thực tế: 即使…也… và 尽管…还是…', pattern: '即使 + A， 也 + B  ｜  尽管 + A， 还是/但是 + B',
      explain: '<p><strong>即使…也…</strong>: dù giả định điều gì xảy ra, kết quả vẫn không đổi. <strong>尽管…还是/但是…</strong>: mặc dù sự thật A đã xảy ra, kết quả vẫn B. Cả hai đều là nhượng bộ trang trọng hơn 虽然.</p>',
      examples: [
        { zh: '即使失败了，我也不会后悔。', py: 'Jíshǐ shībài le, wǒ yě bú huì hòuhuǐ.', vi: 'Cho dù thất bại, tôi cũng sẽ không hối hận.' },
        { zh: '尽管外面很冷，他还是每天早起锻炼。', py: 'Jǐnguǎn wàimian hěn lěng, tā háishi měitiān zǎoqǐ duànliàn.', vi: 'Mặc dù bên ngoài rất lạnh, anh ấy vẫn dậy sớm rèn luyện mỗi ngày.' }
      ],
      mistake: 'Không dùng 即使…但是… hay 尽管…也…; cặp chuẩn là 即使–也, 尽管–还是/但是.' },
    { title: 'Góc nhìn và xu hướng: 对…来说 / 随着…', pattern: '对 + Người + 来说， + Nhận định  ｜  随着 + Danh từ + 的 + Động từ， + Kết quả',
      explain: '<p><strong>对…来说</strong> nêu người/nhóm được nhận định, đặt đầu câu. <strong>随着…</strong> nêu bối cảnh biến đổi theo thời gian, thường đi với 越来越… hoặc 了 ở vế kết quả: 随着生活水平的提高，人们越来越重视健康.</p>',
      examples: [
        { zh: '对老年人来说，每天散步是很好的运动。', py: 'Duì lǎoniánrén lái shuō, měitiān sànbù shì hěn hǎo de yùndòng.', vi: 'Đối với người cao tuổi, đi dạo mỗi ngày là môn vận động rất tốt.' },
        { zh: '随着网络的普及，网上购物的人越来越多。', py: 'Suízhe wǎngluò de pǔjí, wǎngshàng gòuwù de rén yuèláiyuè duō.', vi: 'Cùng với sự phổ biến của mạng, ngày càng nhiều người mua sắm trực tuyến.' }
      ],
      mistake: 'Không nói 对我来说很好健康; nhận định đặt sau 来说. Với 随着, không dùng liền 所以: 随着…，因此 (không tự nhiên bằng 越来越/了).' },
    { title: 'Phủ định – khẳng định: 不是…而是…', pattern: 'Chủ ngữ + 不是 + A， 而是 + B',
      explain: '<p>Dùng để đính chính cách hiểu sai: “không phải A mà là B”. Có thể dùng 并非…而是… trang trọng hơn trong văn viết. Vế sau là điều người nói khẳng định.</p>',
      examples: [
        { zh: '学汉语不是死记硬背，而是要多听多说。', py: 'Xué Hànyǔ bú shì sǐjìyìngbèi, érshì yào duō tīng duō shuō.', vi: 'Học tiếng Hán không phải là học thuộc sống mà là phải nghe nhiều nói nhiều.' },
        { zh: '他并不是不想去，而是没有时间。', py: 'Tā bìng bú shì bù xiǎng qù, érshì méiyǒu shíjiān.', vi: 'Anh ấy không phải không muốn đi, mà là không có thời gian.' }
      ],
      mistake: 'Không viết 不是…就是… (nghĩa “hoặc là… hoặc là…”); đừng quên 而是 ở vế sau.' }
  ],
  dialogue: {
    title: 'Tranh luận: Sinh viên có nên làm thêm?',
    context: 'Anna và Lý Minh trình bày quan điểm trước lớp về việc sinh viên làm thêm, có phản biện lịch sự.',
    lines: [
      { who: 'Anna', zh: '我认为大学生应该做兼职。首先，做兼职不但能赚零花钱，而且能积累工作经验。', py: 'Wǒ rènwéi dàxuéshēng yīnggāi zuò jiānzhí. Shǒuxiān, zuò jiānzhí búdàn néng zhuàn línghuāqián, érqiě néng jīlěi gōngzuò jīngyàn.', vi: 'Tôi cho rằng sinh viên đại học nên làm thêm. Thứ nhất, làm thêm không những kiếm được tiền tiêu vặt mà còn tích lũy kinh nghiệm làm việc.' },
      { who: 'Lý Minh', zh: '我不同意你的看法。对大学生来说，学习才是最重要的。做兼职可能会影响成绩。', py: 'Wǒ bù tóngyì nǐ de kànfǎ. Duì dàxuéshēng lái shuō, xuéxí cái shì zuì zhòngyào de. Zuò jiānzhí kěnéng huì yǐngxiǎng chéngjì.', vi: 'Tôi không đồng ý với ý kiến của bạn. Đối với sinh viên, học tập mới là quan trọng nhất. Làm thêm có thể ảnh hưởng đến thành tích.' },
      { who: 'Anna', zh: '我明白你的担心。然而，只要合理安排时间，学习和工作并不矛盾。', py: 'Wǒ míngbai nǐ de dānxīn. Rán’ér, zhǐyào hélǐ ānpái shíjiān, xuéxí hé gōngzuò bìng bù máodùn.', vi: 'Tôi hiểu lo lắng của bạn. Tuy nhiên, chỉ cần sắp xếp thời gian hợp lý, học tập và làm việc không hề mâu thuẫn.' },
      { who: 'Lý Minh', zh: '即使能赚钱，也不能忘了学生的责任。我认为应该以学习为主。', py: 'Jíshǐ néng zhuànqián, yě bù néng wàng le xuésheng de zérèn. Wǒ rènwéi yīnggāi yǐ xuéxí wéi zhǔ.', vi: 'Cho dù có thể kiếm tiền, cũng không được quên trách nhiệm của sinh viên. Tôi cho rằng nên lấy học tập làm trọng.' },
      { who: 'Anna', zh: '我同意。学语言不是死记硬背，而是要多用；做兼职正好可以练习汉语。', py: 'Wǒ tóngyì. Xué yǔyán bú shì sǐjìyìngbèi, érshì yào duō yòng; zuò jiānzhí zhènghǎo kěyǐ liànxí Hànyǔ.', vi: 'Tôi đồng ý. Học ngôn ngữ không phải học thuộc sống mà là dùng nhiều; làm thêm vừa hay có thể luyện tiếng Hán.' },
      { who: 'Lý Minh', zh: '这倒是个好主意。无论做什么，都不能影响上课。', py: 'Zhè dào shì ge hǎo zhǔyi. Wúlùn zuò shénme, dōu bù néng yǐngxiǎng shàngkè.', vi: 'Đó quả là ý hay. Dù làm gì cũng không được ảnh hưởng đến việc học trên lớp.' },
      { who: 'Anna', zh: '所以我的建议是：每周做兼职不超过十小时，并且优先保证学习时间。', py: 'Suǒyǐ wǒ de jiànyì shì: měi zhōu zuò jiānzhí bù chāoguò shí xiǎoshí, bìngqiě yōuxiān bǎozhèng xuéxí shíjiān.', vi: 'Vậy nên đề nghị của tôi là: mỗi tuần làm thêm không quá 10 tiếng, và ưu tiên bảo đảm thời gian học.' },
      { who: 'Lý Minh', zh: '有道理。看来我们并不是完全对立的。', py: 'Yǒu dàolǐ. Kànlái wǒmen bìng bú shì wánquán duìlì de.', vi: 'Có lý. Xem ra chúng ta không hoàn toàn đối lập.' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Dù bận thế nào, anh ấy đều tập thể thao.” nói thế nào?', options: ['无论多忙，他都坚持运动。', '无论多忙，他坚持运动。', '即使多忙，他都坚持运动。', '虽然多忙，但是坚持运动。'], answer: 0, explain: '无论 + 多忙 + 都 + 坚持运动.' },
    { type: 'choice', q: 'Chọn từ điền đúng: “___明天下雨，我们___要去。”', options: ['即使…也…', '即使…但是…', '尽管…也…', '无论…还是…'], answer: 0, explain: '即使…也… = cho dù… cũng….' },
    { type: 'fill', q: 'Điền liên từ: ___网络的普及，网上购物越来越方便。 (Cùng với sự phổ biến của mạng, mua sắm trực tuyến ngày càng tiện.)', hint: 'cùng với', accept: ['随着'], answer: '随着', explain: '随着 + danh từ + 的 + động từ/danh từ: 随着网络的普及.' },
    { type: 'choice', q: '“Đối với người cao tuổi, đi dạo rất tốt cho sức khỏe.” nói thế nào?', options: ['对老年人来说，散步对健康很有好处。', '对老年人来说，对健康散步很有好处。', '老年人对来说，散步很好。', '对老年人，散步来说很健康。'], answer: 0, explain: '对 + người + 来说 đặt đầu câu, sau đó là nhận định.' },
    { type: 'choice', q: '“Học ngôn ngữ không phải học thuộc lòng mà là phải dùng nhiều.” nói thế nào?', options: ['学语言不是死记硬背，而是要多用。', '学语言不是死记硬背，就是要多用。', '学语言不但死记硬背，而且要少用。', '学语言不是死记硬背，但是要多用。'], answer: 0, explain: '不是 A，而是 B = không phải A mà là B.' },
    { type: 'fill', q: 'Điền liên từ trang trọng thay “但是”: 网络很方便，___也带来了一些问题。 (Mạng rất tiện, tuy nhiên cũng mang lại vài vấn đề.)', hint: 'tuy nhiên (văn viết)', accept: ['然而'], answer: '然而', explain: '然而 = tuy nhiên, trang trọng hơn 但是.' },
    { type: 'order', q: 'Sắp xếp thành câu “Mặc dù thời gian rất gấp, anh ấy vẫn hoàn thành nhiệm vụ.”', tokens: ['尽管', '时间', '很紧', '他还是', '完成了任务'], explain: '尽管 + 时间很紧 + 他还是完成了任务.' },
    { type: 'listen', audio: '据调查，百分之七十的大学生支持做兼职。', q: 'Nghe và chọn con số đúng.', options: ['70%', '17%', '60%', '77%'], answer: 0, explain: '百分之七十 = 70%; 支持做兼职 = ủng hộ làm thêm.' },
    { type: 'choice', q: 'Câu nào SAI?', options: ['无论遇到什么困难，我们不能放弃。', '无论遇到什么困难，我们都不能放弃。', '即使失败了，我也不会后悔。', '尽管很累，他还是坚持完成了。'], answer: 0, explain: 'Câu 无论 cần 都/也 ở vế sau: 我们都不能放弃.' },
    { type: 'fill', q: 'Dịch sang tiếng Trung: “Đối với tôi, sức khỏe quan trọng hơn tiền bạc.”', hint: '对我来说 · sức khỏe 健康 · hơn 比 · tiền 钱 · quan trọng hơn 更重要', accept: ['对我来说健康比钱更重要', '对我来说，健康比钱更重要', '对我来说健康比金钱更重要', '对我来说，健康比金钱更重要'], answer: '对我来说健康比钱更重要', explain: '对我来说，健康比钱更重要。' }
  ]
};
