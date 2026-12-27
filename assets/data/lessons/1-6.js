/* HSK+ Lesson 1-6 · Nhà ở & vị trí */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-6'] = {
  id: '1-6', level: 1, order: 6, kind: 'lesson',
  title: 'Nhà ở & vị trí', zh: '家与方位',
  goal: 'Mô tả nhà cửa, nói đồ vật ở đâu với 在, 有 và các từ chỉ vị trí (上, 下, 里, 前, 后).',
  minutes: 40,
  objectives: [
    'Dùng 在 để nói người/vật ở đâu: 妈妈在家.',
    'Dùng 有 để nói trong nhà có gì và 在 + vị trí để chỉ chỗ: 书在桌子上.',
    'Phân biệt 这儿 / 那儿 và 哪 (nào) khi hỏi vị trí.',
    'Trả lời câu hỏi 在哪儿？ ngắn gọn, đúng trật tự.'
  ],
  guide: [
    { h: 'Mẫu câu xương sống: 在 và 有', p: '<p><strong>在 zài</strong> = ở (động từ hoặc giới từ). “Ai ở đâu”: <strong>妈妈在家。</strong> “Cái gì ở đâu”: <strong>书在桌子上。</strong> “Ở đâu có gì”: <strong>我家有四口人 / 桌子上有一本书。</strong></p>' },
    { h: 'Từ chỉ vị trí ghép sau danh từ', p: '<p>Tiếng Trung nói <strong>danh từ + vị trí</strong>: 桌子上 (trên bàn), 椅子下 (dưới ghế), 房间里 (trong phòng), 学校前面 (trước trường), 房子后面 (sau nhà), 我家旁边 (cạnh nhà tôi). Có thể thêm <strong>边 biān</strong> cho gọn: 上边, 下边, 里边, 前边, 后边, 旁边.</p>' },
    { h: '这儿 / 那儿 / 哪儿', p: '<p><strong>这儿 zhèr</strong> = chỗ này, <strong>那儿 nàr</strong> = chỗ kia, <strong>哪儿 nǎr</strong> = chỗ nào. Khẩu ngữ Bắc Kinh thích thêm 儿; văn viết dùng 这里, 那里, 哪里.</p>' }
  ],
  memory: [
    '在 = 𠂇 + 土: có “đất” ở dưới → đứng/ở tại chỗ.',
    '上 = nét trên, 下 = nét dưới — nhìn hình là nhớ. 里 = bên trong (chữ 田 trong khung).',
    '前 = trước (như “tiền”), 后 = sau (như “hậu”), 旁边 = bên cạnh (旁 + 边).',
    'Vị trí luôn đi SAU danh từ: 桌子上, không nói 上桌子.'
  ],
  vocab: [
    { w: '家', py: 'jiā', vi: 'nhà', pos: 'danh từ', tip: 'Mái nhà 宀 + 豕 (lợn) → nhà.', ex: { zh: '我家有三个房间。', py: 'Wǒ jiā yǒu sān ge fángjiān.', vi: 'Nhà tôi có ba phòng.' } },
    { w: '房子', py: 'fángzi', vi: 'ngôi nhà', pos: 'danh từ', tip: '房 phòng/nhà + 子 (hậu tố đọc nhẹ).', ex: { zh: '他家旁边有一个公园。', py: 'Tā jiā pángbiān yǒu yí ge gōngyuán.', vi: 'Cạnh nhà anh ấy có một công viên.' } },
    { w: '房间', py: 'fángjiān', vi: 'căn phòng', pos: 'danh từ', tip: '房 (nhà) + 间 (khoảng giữa) → phòng.', ex: { zh: '爸爸在房间里看书。', py: 'Bàba zài fángjiān lǐ kàn shū.', vi: 'Bố đang đọc sách trong phòng.' } },
    { w: '桌子', py: 'zhuōzi', vi: 'cái bàn', pos: 'danh từ', tip: '子 đọc nhẹ: zhuōzi.', ex: { zh: '书在桌子上。', py: 'Shū zài zhuōzi shàng.', vi: 'Sách ở trên bàn.' } },
    { w: '椅子', py: 'yǐzi', vi: 'cái ghế', pos: 'danh từ', tip: '木 (gỗ) + 奇 → ghế gỗ.', ex: { zh: '猫在椅子下边。', py: 'Māo zài yǐzi xiàbian.', vi: 'Con mèo ở dưới ghế.' } },
    { w: '上', py: 'shàng', vi: 'trên', pos: 'danh từ phương hướng', tip: 'Đứng sau danh từ: 桌子上.', ex: { zh: '手机在椅子上吗？', py: 'Shǒujī zài yǐzi shàng ma?', vi: 'Điện thoại ở trên ghế phải không?' } },
    { w: '下', py: 'xià', vi: 'dưới', pos: 'danh từ phương hướng', tip: 'Đối lập 上: 下边 = phía dưới.', ex: { zh: '鞋子在床下。', py: 'Xiézi zài chuáng xià.', vi: 'Giày ở dưới giường.' } },
    { w: '里', py: 'lǐ', vi: 'trong', pos: 'danh từ phương hướng', tip: 'Trong nhà dùng 家里; trong phòng 房间里.', ex: { zh: '妈妈在家里做饭。', py: 'Māma zài jiālǐ zuòfàn.', vi: 'Mẹ đang nấu cơm ở nhà.' } },
    { w: '前', py: 'qián', vi: 'trước', pos: 'danh từ phương hướng', tip: '前面 / 前边 = phía trước.', ex: { zh: '学校前面有一个商店。', py: 'Xuéxiào qiánmiàn yǒu yí ge shāngdiàn.', vi: 'Trước trường có một cửa hàng.' } },
    { w: '后', py: 'hòu', vi: 'sau', pos: 'danh từ phương hướng', tip: '后面 = phía sau; đối lập 前面.', ex: { zh: '房子后面是小花园。', py: 'Fángzi hòumiàn shì xiǎo huāyuán.', vi: 'Sau nhà là vườn hoa nhỏ.' } },
    { w: '旁边', py: 'pángbiān', vi: 'bên cạnh', pos: 'danh từ phương hướng', tip: '旁边 đứng sau danh từ: 银行旁边.', ex: { zh: '银行旁边有书店吗？', py: 'Yínháng pángbiān yǒu shūdiàn ma?', vi: 'Cạnh ngân hàng có hiệu sách không?' } },
    { w: '在', py: 'zài', vi: 'ở, tại', pos: 'động từ / giới từ', tip: '在 + nơi chốn đứng trước động từ: 我在家看书.', ex: { zh: '你在哪儿？', py: 'Nǐ zài nǎr?', vi: 'Bạn đang ở đâu?' } },
    { w: '这儿', py: 'zhèr', vi: 'chỗ này, đây', pos: 'đại từ chỉ nơi chốn', tip: '这 này + 儿; văn viết: 这里.', ex: { zh: '请坐这儿。', py: 'Qǐng zuò zhèr.', vi: 'Mời ngồi đây.' } },
    { w: '那儿', py: 'nàr', vi: 'chỗ kia, kia', pos: 'đại từ chỉ nơi chốn', tip: '那 kia + 儿; văn viết: 那里.', ex: { zh: '我的房间在那儿。', py: 'Wǒ de fángjiān zài nàr.', vi: 'Phòng của tôi ở kia.' } },
    { w: '哪儿', py: 'nǎr', vi: 'ở đâu, chỗ nào', pos: 'đại từ nghi vấn', tip: '哪 nào + 儿; hỏi vị trí: 在哪儿？', ex: { zh: '卫生间在哪儿？', py: 'Wèishēngjiān zài nǎr?', vi: 'Nhà vệ sinh ở đâu?' } }
  ],
  grammar: [
    { title: '在 + nơi chốn: ai/cái gì ở đâu', pattern: 'Chủ ngữ + 在 + Nơi chốn  ／  Chủ ngữ + 在 + Nơi chốn + Động từ',
      explain: '<p><strong>在</strong> đứng trước nơi chốn để nói vị trí. Nếu có động từ hành động, cụm <strong>在 + nơi chốn</strong> đứng TRƯỚC động từ đó: 我在家看书 (tôi đọc sách ở nhà), không nói 我看书在家.</p>',
      examples: [
        { zh: '妈妈在房间里。', py: 'Māma zài fángjiān lǐ.', vi: 'Mẹ ở trong phòng.' },
        { zh: '我在学校学习汉语。', py: 'Wǒ zài xuéxiào xuéxí Hànyǔ.', vi: 'Tôi học tiếng Hán ở trường.' },
        { zh: '你在哪儿？ — 我在家。', py: 'Nǐ zài nǎr? — Wǒ zài jiā.', vi: 'Bạn ở đâu? — Tôi ở nhà.' }
      ],
      mistake: 'Không nói 我学习汉语在学校; cụm 在 + nơi chốn phải đứng trước động từ.' },
    { title: 'Danh từ + vị trí (上/下/里/前/后/旁边)', pattern: 'Nơi chốn + 上/下/里/前/后/旁边 (+ 边/面)',
      explain: '<p>Từ chỉ vị trí đặt SAU danh từ làm mốc: 桌子上, 椅子下, 房间里, 学校前面, 房子后面, 银行旁边. Khi nói “có gì ở đâu”, câu thường bắt đầu bằng cụm vị trí: 桌子上有一本书.</p>',
      examples: [
        { zh: '桌子上有一本书和一个杯子。', py: 'Zhuōzi shàng yǒu yì běn shū hé yí ge bēizi.', vi: 'Trên bàn có một quyển sách và một cái cốc.' },
        { zh: '我家前面有一个大公园。', py: 'Wǒ jiā qiánmiàn yǒu yí ge dà gōngyuán.', vi: 'Trước nhà tôi có một công viên lớn.' },
        { zh: '小猫在椅子下边。', py: 'Xiǎo māo zài yǐzi xiàbian.', vi: 'Con mèo nhỏ ở dưới ghế.' }
      ],
      mistake: 'Không đảo thành 上桌子; cũng không nói 桌子里 có sách khi muốn nói “trên bàn”.' },
    { title: 'Câu tồn tại: Nơi chốn + 有 + danh từ', pattern: 'Nơi chốn + 有 + (số + lượng từ) + danh từ',
      explain: '<p>Muốn nói “ở đâu có cái gì”, đặt cụm vị trí lên đầu câu rồi dùng <strong>有</strong>. Phủ định dùng <strong>没有</strong>. Câu này khác với 在: 书在桌子上 (sách ở trên bàn — nói vị trí của sách) và 桌子上有一本书 (trên bàn có một quyển sách).</p>',
      examples: [
        { zh: '我家旁边有一个超市。', py: 'Wǒ jiā pángbiān yǒu yí ge chāoshì.', vi: 'Cạnh nhà tôi có một siêu thị.' },
        { zh: '房间里没有人。', py: 'Fángjiān lǐ méiyǒu rén.', vi: 'Trong phòng không có ai.' },
        { zh: '学校后边有图书馆吗？ — 有。', py: 'Xuéxiào hòubian yǒu túshūguǎn ma? — Yǒu.', vi: 'Sau trường có thư viện không? — Có.' }
      ],
      mistake: 'Không nói 有书在桌子上 khi muốn mô tả cảnh; hãy nói 书在桌子上 (vị trí của sách) hoặc 桌子上有一本书.' },
    { title: 'Hỏi vị trí: …在哪儿？', pattern: 'Danh từ + 在哪儿？ — 在 + Nơi chốn (+ 上/里/旁边…)',
      explain: '<p>Hỏi đồ vật/người ở đâu: <strong>…在哪儿？</strong> Trả lời ngắn: 在 + vị trí. Không dùng 吗 khi đã có 哪儿.</p>',
      examples: [
        { zh: '我的手机在哪儿？ — 在桌子上。', py: 'Wǒ de shǒujī zài nǎr? — Zài zhuōzi shàng.', vi: 'Điện thoại của tôi ở đâu? — Ở trên bàn.' },
        { zh: '超市在哪儿？ — 在学校旁边。', py: 'Chāoshì zài nǎr? — Zài xuéxiào pángbiān.', vi: 'Siêu thị ở đâu? — Ở cạnh trường.' }
      ],
      mistake: 'Không nói 在哪儿吗？; trong câu hỏi chỉ dùng một trong hai: 在哪儿 hoặc 在…吗.' }
  ],
  dialogue: {
    title: 'Tìm nhà sách',
    context: 'Anna mới đến khu phố, hỏi Lý Minh đường đến hiệu sách và đồ vật trong phòng học.',
    lines: [
      { who: 'Anna', zh: '小明，学校旁边有书店吗？', py: 'Xiǎomíng, xuéxiào pángbiān yǒu shūdiàn ma?', vi: 'Tiểu Minh, cạnh trường có hiệu sách không?' },
      { who: 'Lý Minh', zh: '有。学校前面那个书店很大。', py: 'Yǒu. Xuéxiào qiánmiàn nàge shūdiàn hěn dà.', vi: 'Có. Hiệu sách trước trường khá lớn.' },
      { who: 'Anna', zh: '书店里边有字典吗？', py: 'Shūdiàn lǐbian yǒu zìdiǎn ma?', vi: 'Trong hiệu sách có từ điển không?' },
      { who: 'Lý Minh', zh: '有，在桌子上边。你想买什么书？', py: 'Yǒu, zài zhuōzi shàngbian. Nǐ xiǎng mǎi shénme shū?', vi: 'Có, ở trên bàn. Bạn muốn mua sách gì?' },
      { who: 'Anna', zh: '我想买一本汉语书。我的汉语书在哪儿？', py: 'Wǒ xiǎng mǎi yì běn Hànyǔ shū. Wǒ de Hànyǔ shū zài nǎr?', vi: 'Tôi muốn mua một cuốn sách tiếng Hán. Sách tiếng Hán của tôi ở đâu?' },
      { who: 'Lý Minh', zh: '在你的书包里！', py: 'Zài nǐ de shūbāo lǐ!', vi: 'Ở trong cặp sách của bạn!' },
      { who: 'Anna', zh: '对！那我们一起去书店吧。', py: 'Duì! Nà wǒmen yìqǐ qù shūdiàn ba.', vi: 'Đúng rồi! Vậy chúng ta cùng đến hiệu sách nhé.' }
    ]
  },
  exercises: [
    { type: 'choice', q: '“Sách ở trên bàn.” nói thế nào?', options: ['书在桌子上。', '书桌上在。', '在书桌子上。', '桌子上书在。'], answer: 0, explain: '书 + 在 + 桌子上: vị trí từ đứng sau danh từ 桌子.' },
    { type: 'choice', q: '“Trong phòng có ba cái ghế.” nói thế nào?', options: ['房间里有三把椅子。', '房间有三把椅子里。', '三把椅子在房间里。', '里房间有三把椅子。'], answer: 0, explain: 'Nơi chốn + 有 + số + lượng từ + danh từ → 房间里有三把椅子.' },
    { type: 'fill', q: 'Điền từ chỉ vị trí: 学校___面有一个公园。 (Trước trường có một công viên.)', hint: 'phía trước', accept: ['前'], answer: '前', explain: '前面 = phía trước, đặt sau 学校.' },
    { type: 'order', q: 'Sắp xếp thành câu “Mẹ đang nấu cơm ở nhà.”', tokens: ['妈妈', '在', '家里', '做饭'], explain: '妈妈 + 在家 + 做饭: cụm 在 + nơi chốn đứng trước động từ 做饭.' },
    { type: 'fill', q: 'Điền từ để hỏi: 你的手机在___？ (Điện thoại của bạn ở đâu?)', hint: 'đâu', accept: ['哪儿', '哪里'], answer: '哪儿', explain: '在哪儿 = ở đâu. (在哪儿 không thêm 吗.)' },
    { type: 'listen', audio: '椅子下边有一只小猫。', q: 'Nghe và chọn vị trí đúng của con mèo.', options: ['Dưới ghế', 'Trên ghế', 'Sau ghế', 'Cạnh ghế'], answer: 0, explain: '椅子下边 = phía dưới ghế; 一只小猫 = một con mèo nhỏ.' },
    { type: 'choice', q: '“我家旁边有一家超市。” nghĩa là gì?', options: ['Cạnh nhà tôi có một siêu thị.', 'Trong nhà tôi có một siêu thị.', 'Nhà tôi ở trong siêu thị.', 'Siêu thị ở sau nhà tôi.'], answer: 0, explain: '我家旁边 = cạnh nhà tôi; 有一个超市 = có một siêu thị.' },
    { type: 'fill', q: 'Dịch sang tiếng Trung: “Trên bàn có một quyển sách.”', hint: '桌子上 · có 有 · một 一本 · sách 书', accept: ['桌子上有一本书', '桌子上有一本书。'], answer: '桌子上有一本书', explain: '桌子上 + 有 + 一本 + 书 → 桌子上有一本书。' }
  ]
};
