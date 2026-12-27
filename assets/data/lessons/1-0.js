/* HSK+ Lesson 1-0 · Nhập môn: Pinyin & thanh điệu */
window.HSK_LESSONS = window.HSK_LESSONS || {};
window.HSK_LESSONS['1-0'] = {
  id: '1-0', level: 1, order: 0, kind: 'pronunciation',
  title: 'Nhập môn: Pinyin & thanh điệu',
  zh: '拼音与声调入门',
  goal: 'Nắm hệ thống ngữ âm tiếng Trung: thanh mẫu – vận mẫu, 4 thanh điệu + thanh nhẹ, biến điệu 一/不/thanh 3 và quy tắc viết pinyin.',
  minutes: 35,
  objectives: [
    'Phát âm đúng 4 thanh điệu bằng cử chỉ tay, phân biệt rõ thanh 2 và thanh 3.',
    'Nhận biết thanh mẫu – vận mẫu chính; bỏ thói quen đọc chữ Hán theo âm tiếng Việt.',
    'Áp dụng biến điệu của 一, 不 và hai thanh 3 liền nhau.',
    'Gõ được pinyin có dấu thanh và biết cách đặt dấu thanh đúng vị trí.'
  ],
  guide: [
    { h: 'Vì sao học pinyin trước?',
      p: '<p>Pinyin là hệ phiên âm dùng chữ Latinh để ghi âm tiếng Trung, <strong>không phải tiếng Anh và cũng không phải tiếng Việt</strong>. Người Việt rất dễ đọc sai vì quen đọc theo âm tiếng Việt: <em>q</em> bị đọc thành “c”, <em>x</em> thành “x”, <em>zh</em> thành “tr”. Học đúng ngay 2–3 ngày đầu sẽ tiết kiệm hàng trăm giờ sửa lỗi sau này.</p>' },
    { h: 'Thanh mẫu & vận mẫu — nhìn vào là đọc được',
      p: '<p>Mỗi âm tiết gồm <strong>thanh mẫu</strong> (phụ âm đầu) + <strong>vận mẫu</strong> (phần vần) + <strong>thanh điệu</strong>. Ví dụ: <em>hǎo</em> = h + ao + thanh 3.</p><ul><li><strong>Thanh mẫu:</strong> b p m f · d t n l · g k h · j q x · zh ch sh r · z c s · y w</li><li><strong>Vận mẫu cơ bản:</strong> a o e i u ü · ai ei ao ou · an en ang eng ong · ia ie iao iu · ian in iang ing iong · ua uo uai ui uan un uang · üe üan ün</li></ul>' },
    { h: '3 khác biệt lớn nhất với tiếng Việt',
      p: '<ul><li><strong>Nhóm lưỡi:</strong> j / q / x là âm mặt lưỡi (đầu lưỡi áp ngạc cứng, môi không tròn) — KHÔNG đọc là “ch”, “c”, “x” kiểu Việt. zh / ch / sh là âm uốn lưỡi (lưỡi cong lên); z / c / s là âm đầu lưỡi phẳng.</li><li><strong>Âm cuối:</strong> phân biệt rõ -n (lưỡi chạm lợi) và -ng (âm mũi ở họng): <em>an</em> ≠ <em>ang</em>, <em>en</em> ≠ <em>eng</em>.</li><li><strong>Bật hơi:</strong> b/p, d/t, g/k, j/q, zh/ch, z/c khác nhau ở luồng hơi mạnh hay nhẹ — b, d, g gần như “p, t, k” không bật hơi của tiếng Việt.</li></ul>' },
    { h: 'Bốn thanh điệu + thanh nhẹ',
      p: '<table class="tbl"><thead><tr><th>Thanh</th><th>Dấu</th><th>Ví dụ</th><th>Đường nét</th><th>Cử chỉ tay</th></tr></thead><tbody><tr><td>1</td><td>¯</td><td>mā 妈 (mẹ)</td><td>Cao, ngang, kéo dài</td><td>Tay đi ngang</td></tr><tr><td>2</td><td>´</td><td>má 麻 (tê)</td><td>Đi lên như hỏi “hả?”</td><td>Tay đưa lên</td></tr><tr><td>3</td><td>ˇ</td><td>mǎ 马 (ngựa)</td><td>Xuống thấp rồi lên</td><td>Tay vẽ chữ V</td></tr><tr><td>4</td><td>`</td><td>mà 骂 (mắng)</td><td>Rơi mạnh, dứt khoát</td><td>Tay chém xuống</td></tr><tr><td>0</td><td>không dấu</td><td>ma 吗</td><td>Nhẹ, ngắn, cao độ trung</td><td>Tay buông nhẹ</td></tr></tbody></table>' },
    { h: 'Quy tắc biến điệu bắt buộc nhớ',
      p: '<ul><li><strong>Thanh 3 + thanh 3 → thanh 2 + thanh 3:</strong> 你好 <em>nǐ hǎo</em> đọc thành <em>ní hǎo</em>; 很好 <em>hěn hǎo</em> → <em>hén hǎo</em>.</li><li><strong>一 yī:</strong> trước thanh 1/2/3 đọc <em>yì</em> (一天 yì tiān, 一年 yì nián, 一起 yìqǐ); trước thanh 4 đọc <em>yí</em> (一个 yí ge, 一样 yíyàng). Khi đếm số hoặc cuối từ giữ <em>yī</em> (十一 shíyī).</li><li><strong>不 bù:</strong> trước thanh 4 đọc <em>bú</em> (不是 bú shì, 不去 bú qù); ở giữa cấu trúc A不A đọc nhẹ (好不好 hǎo bu hǎo).</li><li>Thanh 3 đứng một mình hoặc cuối câu đọc trọn xuống–lên; trong câu thường chỉ đọc “nửa thanh 3” (hạ giọng nhẹ).</li></ul>' },
    { h: 'Quy tắc viết & gõ pinyin',
      p: '<ul><li>Sau <strong>j q x y</strong>, ü viết thành <strong>u</strong> nhưng vẫn đọc là ü: ju, qu, xu, yu (去 qù, 书? không — shū). Sau <strong>n, l</strong> giữ ü: nǚ (女), lǜ (绿).</li><li>i/u/ü đứng đầu âm tiết được viết thành y/w: i → yi, ia → ya, u → wu, uo → wo, ü → yu.</li><li>Dấu thanh đặt trên nguyên âm chính theo thứ tự <strong>a &gt; o/e &gt; i/u</strong>: hǎo (trên a), guó (trên o), liù (trên u? iu đặt trên u), shuǐ (ui đặt trên i). Trên i mất chấm: nǐ.</li><li>Gõ trên máy: gõ số thanh sau âm tiết (ni3 hao3) hoặc dùng bàn phím pinyin; có thể bỏ dấu khi luyện gõ ở mục Ôn tập.</li></ul>' }
  ],
  memory: [
    'Nhớ thanh điệu bằng cơ thể: thanh 1 tay đi ngang, thanh 2 tay đi lên, thanh 3 vẽ chữ V, thanh 4 chém mạnh xuống.',
    'Mỗi ngày đọc to “mā má mǎ mà ma” 5 lần và ghi âm lại — tai tự sửa nhanh hơn đọc thầm.',
    'Không phiên âm pinyin sang tiếng Việt kiểu “ni hao = ni hào”; hãy nghĩ theo đường nét thanh điệu.',
    'Gặp từ mới: nghe mẫu trước → nhại lại → mới nhìn chữ Hán, tránh học chữ không âm.'
  ],
  vocab: [
    { w: '妈', py: 'mā', vi: 'mẹ', pos: 'danh từ', tip: 'Thanh 1 cao ngang. So với 马 mǎ (ngựa) và 骂 mà (mắng).', ex: { zh: '这是我妈妈。', py: 'Zhè shì wǒ māma.', vi: 'Đây là mẹ tôi.' } },
    { w: '麻', py: 'má', vi: 'cây gai, tê', pos: 'danh từ / tính từ', tip: 'Thanh 2 đi lên. Nhớ cặp 麻 má – 马 mǎ.', ex: { zh: '我的腿麻了。', py: 'Wǒ de tuǐ má le.', vi: 'Chân tôi bị tê rồi.' } },
    { w: '马', py: 'mǎ', vi: 'con ngựa', pos: 'danh từ', tip: 'Thanh 3 xuống–lên. Hình chữ vẫn giống con ngựa có bờm.', ex: { zh: '我家有一匹马。', py: 'Wǒ jiā yǒu yì pǐ mǎ.', vi: 'Nhà tôi có một con ngựa.' } },
    { w: '骂', py: 'mà', vi: 'mắng, chửi', pos: 'động từ', tip: 'Thanh 4 rơi mạnh. Khác 吗 ma (thanh nhẹ).', ex: { zh: '妈妈不骂我。', py: 'Māma bù mà wǒ.', vi: 'Mẹ không mắng tôi.' } },
    { w: '吗', py: 'ma', vi: 'trợ từ nghi vấn (phải không?)', pos: 'trợ từ', tip: 'Thanh nhẹ, đặt cuối câu hỏi Yes/No.', ex: { zh: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', vi: 'Bạn là học sinh phải không?' } },
    { w: '一', py: 'yī', vi: 'số một', pos: 'số từ', tip: 'Làm số đếm đọc yī; trước thanh 4 đổi thành yí (一个 yí ge).', ex: { zh: '一年有十二个月。', py: 'Yì nián yǒu shí’èr ge yuè.', vi: 'Một năm có mười hai tháng.' } },
    { w: '不', py: 'bù', vi: 'không', pos: 'phó từ', tip: 'Trước thanh 4 đọc bú: 不是 bú shì, 不去 bú qù.', ex: { zh: '我不喝茶。', py: 'Wǒ bù hē chá.', vi: 'Tôi không uống trà.' } },
    { w: '好', py: 'hǎo', vi: 'tốt, khỏe', pos: 'tính từ', tip: 'Ghép 女 (nữ) + 子 (con) → mẹ và con → tốt. Trong 你好 đọc biến điệu ní hǎo.', ex: { zh: '你好！', py: 'Nǐ hǎo!', vi: 'Xin chào!' } },
    { w: '你', py: 'nǐ', vi: 'bạn', pos: 'đại từ', tip: 'Thanh 3 — nhớ nửa thanh 3 khi đứng trước âm khác.', ex: { zh: '你好，我叫安娜。', py: 'Nǐ hǎo, wǒ jiào Ānnà.', vi: 'Xin chào, tôi tên là Anna.' } },
    { w: '中国', py: 'Zhōngguó', vi: 'Trung Quốc', pos: 'danh từ riêng', tip: '中 zhōng = giữa + 国 guó = nước → “nước ở giữa” → Trung Quốc.', ex: { zh: '我想去中国。', py: 'Wǒ xiǎng qù Zhōngguó.', vi: 'Tôi muốn đi Trung Quốc.' } },
    { w: '谢谢', py: 'xièxie', vi: 'cảm ơn', pos: 'động từ / cảm thán', tip: 'Âm tiết 2 đọc thanh nhẹ: xièxie, không phải xièxiè.', ex: { zh: '谢谢你！', py: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!' } },
    { w: '再见', py: 'zàijiàn', vi: 'tạm biệt', pos: 'cảm thán', tip: '再 zài = lại + 见 jiàn = gặp → “lại gặp nhau” → tạm biệt.', ex: { zh: '老师，再见！', py: 'Lǎoshī, zàijiàn!', vi: 'Chào tạm biệt thầy/cô!' } }
  ],
  grammar: [
    { title: 'Thanh điệu thay đổi nghĩa hoàn toàn',
      pattern: 'mā (mẹ) ≠ má (tê) ≠ mǎ (ngựa) ≠ mà (mắng)',
      explain: '<p>Tiếng Trung là ngôn ngữ <strong>có thanh điệu</strong>: cùng một âm tiết, đổi thanh là đổi từ. Vì vậy phải học từ mới <em>kèm thanh điệu</em> ngay từ đầu, không học chữ không dấu.</p>',
      examples: [
        { zh: '妈妈骑马，马慢，妈妈骂马。', py: 'Māma qí mǎ, mǎ màn, māma mà mǎ.', vi: 'Mẹ cưỡi ngựa, ngựa chậm, mẹ mắng ngựa. (Câu luyện thanh nổi tiếng)' }
      ],
      mistake: 'Đọc “mā” và “mà” giống nhau, hoặc bỏ thanh điệu khi nói → người nghe hiểu sai từ.' },
    { title: 'Biến điệu thanh 3 + thanh 3',
      pattern: 'Thanh 3 + thanh 3 → thanh 2 + thanh 3',
      explain: '<p>Khi hai âm tiết thanh 3 đứng liền nhau, âm tiết đầu đọc thành thanh 2. Viết pinyin vẫn giữ dấu thanh gốc.</p>',
      examples: [
        { zh: '你好', py: 'nǐ hǎo → ní hǎo', vi: 'xin chào' },
        { zh: '我很好', py: 'wǒ hěn hǎo → wó hén hǎo', vi: 'tôi rất khỏe' },
        { zh: '你好吗？', py: 'nǐ hǎo ma? → ní hǎo ma?', vi: 'bạn có khỏe không?' }
      ],
      mistake: 'Cố đọc cả hai thanh 3 đầy đủ “nǐ–hǎo” nghe rất gượng và chậm.' },
    { title: 'Biến điệu của 一 (yī) và 不 (bù)',
      pattern: '一 + thanh 1/2/3 → yì ／ 一 + thanh 4 → yí  ｜  不 + thanh 4 → bú',
      explain: '<p><strong>一</strong> là thanh 1 nhưng đổi theo thanh sau: trước thanh 4 thành <em>yí</em>, trước thanh 1/2/3 thành <em>yì</em>. <strong>不</strong> là thanh 4 nhưng trước thanh 4 thành <em>bú</em>.</p>',
      examples: [
        { zh: '一个', py: 'yí ge', vi: 'một cái' },
        { zh: '一年', py: 'yì nián', vi: 'một năm' },
        { zh: '不是', py: 'bú shì', vi: 'không phải' },
        { zh: '不去', py: 'bú qù', vi: 'không đi' }
      ],
      mistake: 'Nói “yī ge” hay “bù shì” đều không tự nhiên; hãy đổi thanh ngay khi nói.' }
  ],
  dialogue: null,
  exercises: [
    { type: 'choice', q: 'Âm tiết “mā” (妈) mang thanh điệu nào?', options: ['Thanh 1 · cao, ngang', 'Thanh 2 · đi lên', 'Thanh 3 · xuống–lên', 'Thanh 4 · rơi mạnh'], answer: 0, explain: 'Dấu ¯ trên a là thanh 1 — cao, ngang, kéo dài.' },
    { type: 'choice', q: 'Khi nói tự nhiên, “你好 nǐ hǎo” được đọc như thế nào?', options: ['Giữ nguyên cả hai thanh 3', 'Thanh 3 đầu đổi thành thanh 2: ní hǎo', 'Thanh 3 sau đổi thành thanh 2: nǐ háo', 'Cả hai đổi thành thanh nhẹ'], answer: 1, explain: 'Quy tắc thanh 3 + thanh 3: âm tiết đầu đọc thành thanh 2.' },
    { type: 'choice', q: '“不是” (không phải) đọc đúng là:', options: ['bù shì', 'bú shì', 'bǔ shì', 'bū shì'], answer: 1, explain: '不 bù đứng trước thanh 4 (是 shì) nên đọc thành thanh 2: bú shì.' },
    { type: 'choice', q: '“一个” (một cái) đọc đúng là:', options: ['yī ge', 'yì ge', 'yí ge', 'yǐ ge'], answer: 2, explain: '一 yī đứng trước thanh 4 (个 ge) nên đổi thành yí: yí ge.' },
    { type: 'choice', q: 'Trong từ nào dưới đây, “u” được viết ra nhưng thực chất đọc là ü?', options: ['书 shū', '去 qù', '路 lù', '吃 chī'], answer: 1, explain: 'Sau j, q, x, y, ü viết thành u nhưng vẫn đọc là ü: 去 qù đọc như “qü”.' },
    { type: 'pinyin', q: 'Gõ pinyin cho từ “谢谢” (viết liền, có dấu hoặc không dấu).', show: '谢谢', answer: 'xièxie', explain: '谢谢 xièxie: âm tiết thứ hai đọc thanh nhẹ. Gõ “xiexie” cũng được chấp nhận.' },
    { type: 'pinyin', q: 'Gõ pinyin cho “中国”.', show: '中国', answer: 'Zhōngguó', explain: 'Zhōng (thanh 1) + guó (thanh 2). Chú ý o trong zhōng và uó trong guó.' },
    { type: 'choice', q: 'Trong âm tiết “hǎo”, dấu thanh được đặt trên chữ nào và vì sao?', options: ['Trên a, vì a đứng trước o', 'Trên o, vì o là âm chính', 'Trên h, vì h là phụ âm đầu', 'Không cần đặt trên nguyên âm'], answer: 0, explain: 'Quy tắc đặt dấu: a > o/e > i/u. Có a thì dấu đặt trên a.' },
    { type: 'listen', audio: 'mǎ', q: 'Nghe và chọn thanh điệu của âm tiết vừa nghe.', options: ['Thanh 1', 'Thanh 2', 'Thanh 3', 'Thanh 4'], answer: 2, explain: 'mǎ (马) là thanh 3 — xuống thấp rồi lên. (Nếu máy chưa cài giọng tiếng Trung, hãy bấm nghe lại sau khi kiểm tra.)' },
    { type: 'choice', q: '“一年” (một năm) đọc đúng là:', options: ['yī nián', 'yì nián', 'yí nián', 'yǐ nián'], answer: 1, explain: '一 đứng trước thanh 2 (nián) nên đổi thành thanh 4: yì nián.' }
  ]
};
