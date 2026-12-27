/* HSK+ Lesson 3-2 · Câu 把, câu 被 & so sánh mở rộng */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['3-2'] = {
  id: '3-2', level: 3, order: 2, kind: 'lesson',
  title: 'Câu 把, câu 被 & so sánh mở rộng', zh: '把字句、被字句与比较句',
  goal: 'Diễn tả việc xử lý đồ vật với 把, việc bị tác động với 被, và so sánh bằng 跟…一样, 越…越…, 一…就…',
  minutes: 55,
  objectives: [
    'Nắm cấu trúc 把: Chủ ngữ + 把 + tân ngữ + động từ + thành phần kết quả.',
    'Dùng 被 để nói “bị/được” làm gì, biết khi nào có thể lược tác nhân.',
    'So sánh bằng: A 跟/和 B 一样 + tính từ; phủ định 跟…不一样.',
    'Dùng 越…越… (càng… càng…) và 一…就… (vừa… đã…).'
  ],
  guide: [
    { h: 'Câu 把: “lấy X mà làm gì”', p: '<p><strong>Chủ ngữ + 把 + X + Động từ + thành phần khác (了 / bổ ngữ / tân ngữ nơi chốn…)</strong>. Ví dụ: 我把书放在桌子上了 (Tôi đặt sách lên bàn rồi). 把 nhấn mạnh X bị xử lý và kết quả. Bắt buộc: X phải xác định (cái này, quyển sách của tôi…), và sau động từ phải có thành phần kết quả, không dừng ở động từ trần.</p>' },
    { h: 'Câu 被: “bị / được làm gì”', p: '<p><strong>Chủ ngữ + 被 (+ tác nhân) + Động từ + thành phần khác</strong>. Ví dụ: 我的钱包被小偷偷走了 (Ví của tôi bị kẻ trộm lấy mất rồi). Tác nhân có thể lược: 窗户被打开了. 被 thường mang nghĩa không mong muốn; nghĩa tích cực dùng 由 hoặc câu chủ động.</p>' },
    { h: 'Ba mẫu so sánh / liên kết cần nhớ', p: '<p><strong>跟…一样</strong> = giống như: 我跟他一样高. <strong>越…越…</strong> = càng…càng…: 越学越有意思. <strong>一…就…</strong> = vừa…thì/đã…: 我一回家就做作业.</p>' }
  ],
  memory: [
    '把 = 扌(tay) + 巴 → dùng tay nắm lấy đồ vật mà xử lý. Sau 把 là ĐỒ VẬT, không phải người làm.',
    '被 = 衤(áo) + 皮 → bị che phủ, bị tác động. Câu 被 giống bị động trong tiếng Việt “bị”.',
    '越 = 走 + 戉? — càng bước càng xa: 越…越… = càng…càng…',
    '一…就…: 一 (vừa mới) + 就 (liền) → hai việc nối ngay lập tức.'
  ],
  vocab: [
    { w: '放', py: 'fàng', vi: 'đặt, để', pos: 'động từ', tip: '放 + 在 + nơi: 放在桌子上.', ex: { zh: '请把书放在桌子上。', py: 'Qǐng bǎ shū fàng zài zhuōzi shàng.', vi: 'Xin đặt sách lên bàn.' } },
    { w: '拿', py: 'ná', vi: 'cầm, lấy', pos: 'động từ', tip: '拿 + 出来/过去: lấy ra/đưa sang.', ex: { zh: '他把我的书拿走了。', py: 'Tā bǎ wǒ de shū názǒu le.', vi: 'Anh ấy lấy sách của tôi đi rồi.' } },
    { w: '借', py: 'jiè', vi: 'mượn; cho mượn', pos: 'động từ', tip: '借 có thể là mượn hoặc cho mượn; 借给 = cho mượn.', ex: { zh: '我把词典借给朋友了。', py: 'Wǒ bǎ cídiǎn jiègěi péngyou le.', vi: 'Tôi cho bạn mượn từ điển rồi.' } },
    { w: '还', py: 'huán', vi: 'trả lại', pos: 'động từ', tip: 'Đọc huán (không phải hái “vẫn/còn”); 还给 = trả cho.', ex: { zh: '这本书你什么时候还给我？', py: 'Zhè běn shū nǐ shénme shíhou huán gěi wǒ?', vi: 'Cuốn sách này khi nào bạn trả tôi?' } },
    { w: '忘', py: 'wàng', vi: 'quên', pos: 'động từ', tip: '忘记 = quên; 别忘了 = đừng quên.', ex: { zh: '我把她的名字忘了。', py: 'Wǒ bǎ tā de míngzi wàng le.', vi: 'Tôi quên tên cô ấy rồi.' } },
    { w: '打扫', py: 'dǎsǎo', vi: 'dọn dẹp, quét dọn', pos: 'động từ', tip: '打扫房间 = dọn phòng.', ex: { zh: '我把房间打扫干净了。', py: 'Wǒ bǎ fángjiān dǎsǎo gānjìng le.', vi: 'Tôi dọn phòng sạch sẽ rồi.' } },
    { w: '干净', py: 'gānjìng', vi: 'sạch sẽ', pos: 'tính từ', tip: '干 sạch + 净 sạch; 打扫干净 = dọn sạch.', ex: { zh: '桌子擦得很干净。', py: 'Zhuōzi cā de hěn gānjìng.', vi: 'Cái bàn lau rất sạch.' } },
    { w: '钥匙', py: 'yàoshi', vi: 'chìa khóa', pos: 'danh từ', tip: '钥 + 匙; shi đọc nhẹ.', ex: { zh: '我的钥匙不见了，你看见了吗？', py: 'Wǒ de yàoshi bújiàn le, nǐ kànjiàn le ma?', vi: 'Chìa khóa của tôi mất rồi, bạn có thấy không?' } },
    { w: '钱包', py: 'qiánbāo', vi: 'ví tiền', pos: 'danh từ', tip: '钱 tiền + 包 túi → ví.', ex: { zh: '他的钱包被偷了。', py: 'Tā de qiánbāo bèi tōu le.', vi: 'Ví của anh ấy bị móc mất rồi.' } },
    { w: '护照', py: 'hùzhào', vi: 'hộ chiếu', pos: 'danh từ', tip: '护 hộ + 照 chiếu → hộ chiếu.', ex: { zh: '请把护照放在这儿。', py: 'Qǐng bǎ hùzhào fàng zài zhèr.', vi: 'Xin để hộ chiếu ở đây.' } },
    { w: '被', py: 'bèi', vi: 'bị, được (bị động)', pos: 'giới từ', tip: 'Chủ ngữ + 被 (+ ai) + động từ + kết quả.', ex: { zh: '杯子被弟弟打破了。', py: 'Bēizi bèi dìdi dǎpò le.', vi: 'Cái cốc bị em trai làm vỡ rồi.' } },
    { w: '偷', py: 'tōu', vi: 'trộm, ăn cắp', pos: 'động từ', tip: '小偷 = kẻ trộm; 被偷 = bị ăn cắp.', ex: { zh: '我的自行车被偷了。', py: 'Wǒ de zìxíngchē bèi tōu le.', vi: 'Xe đạp của tôi bị mất trộm rồi.' } },
    { w: '弄坏', py: 'nòng huài', vi: 'làm hỏng', pos: 'động từ + bổ ngữ', tip: '弄 làm + 坏 hỏng; 弄丢 = làm mất.', ex: { zh: '对不起，我把你的伞弄坏了。', py: 'Duìbuqǐ, wǒ bǎ nǐ de sǎn nònghuài le.', vi: 'Xin lỗi, tôi làm hỏng ô của bạn rồi.' } },
    { w: '批评', py: 'pīpíng', vi: 'phê bình', pos: 'động từ', tip: '批 + 评 → phê bình; 被批评 = bị phê bình.', ex: { zh: '他因为迟到被老师批评了。', py: 'Tā yīnwèi chídào bèi lǎoshī pīpíng le.', vi: 'Anh ấy bị cô giáo phê bình vì đến muộn.' } },
    { w: '跟', py: 'gēn', vi: 'với, cùng; (so sánh) như', pos: 'giới từ / liên từ', tip: '跟…一样 = giống như; 跟…比 = so với.', ex: { zh: '我的手机跟你的一样。', py: 'Wǒ de shǒujī gēn nǐ de yíyàng.', vi: 'Điện thoại của tôi giống của bạn.' } },
    { w: '一样', py: 'yíyàng', vi: 'giống nhau, như nhau', pos: 'tính từ', tip: '跟 A 一样 + tính từ: 跟你一样高.', ex: { zh: '这两本书一样厚。', py: 'Zhè liǎng běn shū yíyàng hòu.', vi: 'Hai cuốn sách này dày như nhau.' } },
    { w: '越', py: 'yuè', vi: 'càng', pos: 'phó từ', tip: '越 + A + 越 + B: 越学越有意思.', ex: { zh: '汉语越学越有意思。', py: 'Hànyǔ yuè xué yuè yǒu yìsi.', vi: 'Tiếng Hán càng học càng thú vị.' } }
  ],
  grammar: [
    { title: 'Câu 把 — xử lý đồ vật và nêu kết quả', pattern: 'Chủ ngữ + 把 + Tân ngữ xác định + Động từ + 了 / bổ ngữ / 在…',
      explain: '<p><strong>把</strong> đưa tân ngữ (đồ vật xác định) lên trước động từ để nhấn mạnh việc xử lý nó ra sao. Sau động từ BẮT BUỘC có thành phần: 了, bổ ngữ kết quả (好, 干净, 破), hoặc cụm 在/给/到 + nơi. Phủ định: 没(有) + 把 + … (không dùng 了): 我没把书放好.</p>',
      examples: [
        { zh: '我把房间打扫干净了。', py: 'Wǒ bǎ fángjiān dǎsǎo gānjìng le.', vi: 'Tôi dọn phòng sạch sẽ rồi.' },
        { zh: '请把窗户打开。', py: 'Qǐng bǎ chuānghu dǎkāi.', vi: 'Xin mở cửa sổ ra.' },
        { zh: '我没把作业做完。', py: 'Wǒ méi bǎ zuòyè zuòwán.', vi: 'Tôi chưa làm xong bài tập.' }
      ],
      mistake: 'Không nói 我把书放 (thiếu thành phần sau động từ) hay 我把一本书放桌子上 (tân ngữ không xác định; phải dùng 一本书 đặt sau động từ: 我放了一本书在桌子上).' },
    { title: 'Câu 被 — bị/được tác động', pattern: 'Chủ ngữ + 被 (+ tác nhân) + Động từ + thành phần khác',
      explain: '<p><strong>被</strong> đưa người/vật gây tác động vào giữa chủ ngữ và động từ. Nếu không cần nói ai làm, có thể lược tác nhân: 我的自行车被偷了. Câu 被 thường hàm ý bị thiệt/không mong muốn. Phủ định: 没被…; có thể dùng 让/叫 thay 被 trong khẩu ngữ.</p>',
      examples: [
        { zh: '我的钱包被小偷偷走了。', py: 'Wǒ de qiánbāo bèi xiǎotōu tōuzǒu le.', vi: 'Ví của tôi bị kẻ trộm lấy mất rồi.' },
        { zh: '窗户被风刮开了。', py: 'Chuānghu bèi fēng guākāi le.', vi: 'Cửa sổ bị gió thổi mở ra.' },
        { zh: '他没有被老师批评。', py: 'Tā méiyǒu bèi lǎoshī pīpíng.', vi: 'Anh ấy không bị cô giáo phê bình.' }
      ],
      mistake: 'Không kết hợp 把 và 被 trong một câu; và sau 被 vẫn cần thành phần kết quả: 被偷了, không nói 被偷.' },
    { title: 'So sánh bằng: 跟/和…一样', pattern: 'A + 跟 + B (+ 一样) + Tính từ  ／  A + 跟 + B + 不一样',
      explain: '<p><strong>跟/和 + B + 一样</strong> = giống/ngang với B; thêm tính từ phía sau để nói giống ở mặt nào: 跟我一样高. Phủ định: <strong>跟…不一样</strong> (khác) hoặc 没有…那么… (không bằng).</p>',
      examples: [
        { zh: '我跟他一样高。', py: 'Wǒ gēn tā yíyàng gāo.', vi: 'Tôi cao bằng anh ấy.' },
        { zh: '这个手机跟那个不一样。', py: 'Zhège shǒujī gēn nàge bù yíyàng.', vi: 'Cái điện thoại này khác cái kia.' },
        { zh: '今天没有昨天那么热。', py: 'Jīntiān méiyǒu zuótiān nàme rè.', vi: 'Hôm nay không nóng bằng hôm qua.' }
      ],
      mistake: 'Không nói 我一样高他; đúng: 我跟他一样高.' },
    { title: '越…越… và 一…就…', pattern: '越 + A + 越 + B  ｜  一 + Động từ 1 + 就 + Động từ 2',
      explain: '<p><strong>越…越…</strong>: hai tính từ/động từ song song, nghĩa “càng… càng…”. <strong>一…就…</strong>: chủ ngữ + 一 + động từ 1 + 就 + động từ 2 = vừa làm xong việc 1 thì lập tức làm việc 2; cũng dùng cho thói quen (我一回家就做作业). Chú ý 就 đứng trước động từ 2.</p>',
      examples: [
        { zh: '汉语越学越有意思。', py: 'Hànyǔ yuè xué yuè yǒu yìsi.', vi: 'Tiếng Hán càng học càng thú vị.' },
        { zh: '他一回家就开始做作业。', py: 'Tā yì huí jiā jiù kāishǐ zuò zuòyè.', vi: 'Anh ấy vừa về nhà đã bắt đầu làm bài tập.' },
        { zh: '我一下课就给你打电话。', py: 'Wǒ yí xiàkè jiù gěi nǐ dǎ diànhuà.', vi: 'Tôi vừa tan học sẽ gọi điện cho bạn ngay.' }
      ],
      mistake: 'Không nói 越学很有意思 (thiếu vế 越 thứ hai); với 一…就…, 就 phải đứng trước động từ thứ hai.' }
  ],
  dialogue: {
    title: 'Tìm lại chiếc ví bị mất',
    context: 'Lý Minh kể Anna nghe chuyện ví của cậu ấy bị mất hôm qua, và Anna giúp cậu nhớ lại.',
    lines: [
      { who: 'Lý Minh', zh: '安娜，我的钱包不见了！', py: 'Ānnà, wǒ de qiánbāo bújiàn le!', vi: 'Anna, ví của tôi biến mất rồi!' },
      { who: 'Anna', zh: '怎么了？被小偷偷走了吗？', py: 'Zěnme le? Bèi xiǎotōu tōuzǒu le ma?', vi: 'Sao thế? Bị kẻ trộm lấy mất à?' },
      { who: 'Lý Minh', zh: '应该不是。昨天我把钱包放在桌子上了。', py: 'Yīnggāi bú shì. Zuótiān wǒ bǎ qiánbāo fàng zài zhuōzi shàng le.', vi: 'Chắc không phải. Hôm qua tôi để ví trên bàn.' },
      { who: 'Anna', zh: '你打扫房间的时候，把它放在哪儿了？', py: 'Nǐ dǎsǎo fángjiān de shíhou, bǎ tā fàng zài nǎr le?', vi: 'Khi bạn dọn phòng, bạn đã đặt nó ở đâu?' },
      { who: 'Lý Minh', zh: '啊！我一打扫房间就把它放进抽屉里了。', py: 'A! Wǒ yì dǎsǎo fángjiān jiù bǎ tā fàngjìn chōuti lǐ le.', vi: 'À! Vừa dọn phòng tôi đã bỏ nó vào ngăn kéo rồi.' },
      { who: 'Anna', zh: '那你看看，是不是在抽屉里？', py: 'Nà nǐ kànkan, shì bu shì zài chōuti lǐ?', vi: 'Vậy bạn xem thử, có phải trong ngăn kéo không?' },
      { who: 'Lý Minh', zh: '在！太好了！越找越着急，都忘了。', py: 'Zài! Tài hǎo le! Yuè zhǎo yuè zháojí, dōu wàng le.', vi: 'Có! Tốt quá! Càng tìm càng sốt ruột, quên mất tiêu.' },
      { who: 'Anna', zh: '以后放东西要记住地方，别乱放。', py: 'Yǐhòu fàng dōngxi yào jìzhù dìfang, bié luàn fàng.', vi: 'Sau này để đồ phải nhớ chỗ, đừng để lung tung.' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Tôi đặt sách lên bàn rồi.” nói thế nào?', options: ['我把书放在桌子上了。', '我把书放桌子上了在。', '书把我放在桌子上了。', '我把一本书放在桌子上了。'], answer: 0, explain: '把 + tân ngữ xác định 书 + 放在 + 桌子上 + 了.' },
    { type: 'choice', q: '“Ví của anh ấy bị trộm rồi.” nói thế nào?', options: ['他的钱包被偷了。', '他的钱包把偷了。', '他被他的钱包偷了。', '他的钱包被偷吗。'], answer: 0, explain: 'Chủ ngữ + 被 + động từ + 了: 他的钱包被偷了。' },
    { type: 'fill', q: 'Điền giới từ: 我把房间打扫干净___了。 (Tôi đã dọn sạch phòng.)', hint: 'bị/đưa tân ngữ lên trước', accept: ['把'], answer: '把', explain: 'Câu 把: 我把房间打扫干净了。' },
    { type: 'choice', q: 'Chọn câu 被 đúng: “Cửa sổ bị gió thổi mở ra.”', options: ['窗户被风刮开了。', '窗户把风刮开了。', '风被窗户刮开了。', '窗户被风刮开。'], answer: 0, explain: '窗户 (bị tác động) + 被 + 风 (tác nhân) + 刮开 + 了.' },
    { type: 'choice', q: '“Tôi cao bằng anh ấy.” nói thế nào?', options: ['我跟他一样高。', '我跟他高一样。', '我一样他高。', '我跟他一样不高。'], answer: 0, explain: 'A + 跟 + B + 一样 + tính từ.' },
    { type: 'order', q: 'Sắp xếp thành câu “Tiếng Hán càng học càng thú vị.”', tokens: ['汉语', '越学', '越', '有意思'], explain: '汉语 + 越学 + 越 + 有意思 → 汉语越学越有意思。' },
    { type: 'fill', q: 'Điền từ: 我一下课___给你打电话。 (Tôi vừa tan học sẽ gọi cho bạn ngay.)', hint: 'liền, ngay', accept: ['就'], answer: '就', explain: '一…就…: 一下课就…' },
    { type: 'listen', audio: '对不起，我把你的伞弄坏了。', q: 'Nghe và chọn điều người nói muốn làm.', options: ['Xin lỗi vì làm hỏng ô', 'Xin lỗi vì làm mất ô', 'Cảm ơn vì cho mượn ô', 'Muốn mượn ô'], answer: 0, explain: '把…弄坏了 = làm hỏng … rồi; 对不起 = xin lỗi.' },
    { type: 'choice', q: 'Câu nào SAI?', options: ['我把作业没做完。', '我没把作业做完。', '我把作业做完了。', '我把钥匙放在包里了。'], answer: 0, explain: 'Phủ định của câu 把 là 没 + 把…: 我没把作业做完.' }
  ]
};
