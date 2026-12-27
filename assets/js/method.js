/* =========================================================
   phuong-phap.html — Cẩm nang phương pháp học tiếng Trung
   Nội dung tĩnh + TOC, tiến độ đọc, checklist lưu vào
   Learn.state().method (localStorage hsk.learn.v1).
   ========================================================= */
(function () {
  'use strict';
  var H = window.HSK, Learn = window.Learn;
  if (!H || !Learn) return;

  Learn.initChrome('method');

  var article = document.getElementById('method-article');
  var tocHost = document.getElementById('method-toc');
  if (!article || !tocHost) return;

  function sec(id, no, title, zh, inner) {
    return '<h2 id="' + id + '"><span class="m-no">' + no + '</span>' + title + '<span class="m-zh zh" lang="zh">' + zh + '</span></h2>\n' + inner;
  }
  function sub(id, title, inner) {
    return '<h3 id="' + id + '">' + title + '</h3>\n' + inner;
  }
  function table(head, rows) {
    return '<div class="method-table-wrap"><table class="method-table"><thead><tr>' +
      head.map(function (h) { return '<th>' + h + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function callout(kind, label, inner) {
    return '<div class="method-callout' + (kind ? ' ' + kind : '') + '"><b>' + label + '</b>' + inner + '</div>';
  }
  function checklist(items) {
    return '<div class="method-checklist">' + items.map(function (it) {
      return '<label class="method-check" for="cl-' + it[0] + '">' +
        '<input type="checkbox" id="cl-' + it[0] + '" data-method="' + it[0] + '">' +
        '<span class="mc-text">' + it[1] + '</span></label>';
    }).join('') + '</div>';
  }
  function faq(items) {
    return '<div class="method-faq">' + items.map(function (it) {
      return '<details><summary>' + it[0] + '</summary><p>' + it[1] + '</p></details>';
    }).join('') + '</div>';
  }
  function li(arr) {
    return '<ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
  }

  /* =========================================================
     PART 1 — Vì sao & 4 trụ cột, Lộ trình, Phát âm
     ========================================================= */
  var HTML = '';

  HTML += sec('pillars', '01', 'Học đúng cách: bốn trụ cột', '方法',
    '<p>Học tiếng Trung thất bại hiếm khi vì thiếu tài liệu. Người học thường mắc một trong bốn lỗi: <strong>học mà không hiểu</strong> (nhồi từ rời rạc), <strong>học mà không nhớ</strong> (không ôn cách quãng), <strong>học mà không dùng</strong> (chỉ đọc, không nghe – nói – viết), và <strong>học quá sức trong thời gian ngắn</strong> rồi bỏ giữa chừng. Bốn trụ cột dưới đây là kim chỉ nam cho toàn bộ cẩm nang.</p>' +
    table(['Trụ cột', 'Bản chất', 'Làm gì mỗi ngày', 'Dấu hiệu làm đúng'], [
      ['<strong>1 · Hiểu</strong><br>(输入输入 — comprehensible input)', 'Chỉ tiếp nhận ngôn ngữ vừa sức: hiểu khoảng 80–90%, còn 10–20% là cái mới để đoán.', 'Nghe/đọc bài ngắn có phụ đề, pinyin, ngữ cảnh; tra nghĩa ngay khi cần.', 'Bạn hiểu nội dung mà không cần dịch từng chữ về tiếng Việt.'],
      ['<strong>2 · Nhớ</strong><br>(提取练习 — retrieval practice)', 'Trí nhớ bền được tạo bởi việc <em>cố nhớ lại</em>, không phải bằng cách đọc lại.', 'Flashcard SRS, tự hỏi “từ này nghĩa gì?” trước khi xem đáp án, làm bài tập không nhìn tài liệu.', 'Sau 1 tuần vẫn nhớ 70–80% từ đã học, không thấy “quen quen mà quên”.'],
      ['<strong>3 · Dùng</strong><br>(输出 — output)', 'Biến kiến thức thụ động thành phản xạ chủ động.', 'Nói to, ghi âm, viết 3–5 câu, đặt câu mới với từ vừa học, nhắn tin với bạn luyện.', 'Bạn dùng được mẫu câu cũ trong tình huống mới, không chỉ nhận ra khi đọc.'],
      ['<strong>4 · Ngủ &amp; nghỉ</strong><br>(巩固 — consolidation)', 'Não củng cố trí nhớ trong giấc ngủ và giữa các buổi học ngắn.', 'Học 25–40 phút, nghỉ 5 phút; ngủ đủ; ôn nhẹ trước khi ngủ và sáng hôm sau.', 'Học đều 6 ngày/tuần tốt hơn dồn 4 giờ vào cuối tuần.']
    ]) +
    callout('brand', 'Công thức dễ nhớ',
      '<p><strong>Hiểu → Nhớ → Dùng → Ngủ</strong>. Mỗi buổi học nên chạm đủ cả bốn: 10 phút hiểu bài mới, 10 phút ôn thẻ cũ, 5–10 phút dùng (nói/viết), còn lại là nghỉ ngơi và ngủ đủ. Thiếu bước nào, ba bước kia cũng yếu đi.</p>') +
    sub('pillars-why', 'Vì sao “học mãi không nhớ”?',
      li([
        '<strong>Đường cong quên lãng:</strong> sau 24 giờ có thể quên tới 60–70% nếu không ôn. Ôn lại đúng lúc sắp quên sẽ làm đường cong thoải dần.',
        '<strong>Học thụ động:</strong> đọc lại 5 lần cho cảm giác quen thuộc, nhưng khi thi lại không rút ra được. Hãy tự kiểm tra (tự đặt câu hỏi, che đáp án) thay vì đọc lại.',
        '<strong>Học từ rời rạc:</strong> nhớ “苹果 = quả táo” nhưng không nhớ thanh điệu, không biết đặt câu. Từ mới phải đi kèm âm thanh, chữ viết và ít nhất một câu ví dụ.',
        '<strong>Ảo tưởng đa nhiệm:</strong> vừa học vừa lướt mạng khiến não không mã hóa sâu. Một phiên 25 phút tập trung tốt hơn 2 giờ phân tán.',
        '<strong>Thiếu ngữ cảnh:</strong> thuộc lòng mẫu câu nhưng chưa gặp trong hội thoại thật nên không nhận ra khi người bản xứ nói nhanh.'
      ])) +
    sub('pillars-how', 'Khung một buổi tự học 45 phút',
      table(['Thời lượng', 'Hoạt động', 'Mục tiêu'], [
        ['5 phút', 'Khởi động: nghe lại đoạn hội thoại bài cũ, đọc to theo.', 'Bật “tai” tiếng Trung, gợi nhớ ngữ cảnh.'],
        ['10 phút', 'Ôn thẻ SRS đến hạn (trang <a href="luyen-tap.html">Ôn tập</a>).', 'Chốt lại từ sắp quên — ưu tiên cao nhất.'],
        ['15 phút', 'Học bài mới: đọc hướng dẫn, nghe – nhại từng câu, ghi chú 3 mẫu ngữ pháp.', 'Hiểu vừa sức, không nhồi quá 10–12 từ mới/buổi.'],
        ['10 phút', 'Dùng ngay: làm bài tập của bài, đặt 3 câu mới với từ vừa học, đọc to.', 'Chuyển từ nhận biết sang vận dụng.'],
        ['5 phút', 'Tự kiểm tra nhanh không nhìn tài liệu; ghi lại 1 điều chưa chắc để mai xem.', 'Củng cố và lên kế hoạch buổi sau.']
      ])) +
    callout('', 'Mẹo chống bỏ cuộc',
      '<p>Hãy đặt <strong>mức tối thiểu</strong> cho ngày bận rộn: mở trang Ôn tập làm 5 thẻ hoặc nghe 1 đoạn 1 phút. Chuỗi ngày liên tục quan trọng hơn tổng thời gian: giữ nhịp nhỏ mà đều còn hơn nghỉ hẳn rồi “học bù” gấp đôi.</p>')
  );

  HTML += sec('roadmap', '02', 'Lộ trình ba bậc, chín cấp theo HSK 3.0', '路线',
    '<p>HSK 3.0 (đề cương thi ban hành tháng 11/2025, áp dụng từ tháng 7/2026) tổ chức thành <strong>3 bậc, 9 cấp</strong>: Sơ cấp (HSK 1–3), Trung cấp (HSK 4–6) và Cao cấp (HSK 7–9). Bảng dưới tóm tắt khối lượng chuẩn để bạn chọn mốc phù hợp; cột “cộng dồn” là tổng phải nắm khi kết thúc cấp đó.</p>' +
    table(['Cấp', 'Bậc', 'Từ mới', 'Từ cộng dồn', 'Chữ đọc được (cộng dồn)', 'Chữ viết tay (cộng dồn)', 'Ngữ pháp (cộng dồn)'], [
      ['<strong>HSK 1</strong>', 'Sơ cấp', '300', '300', '246', '100', '48'],
      ['<strong>HSK 2</strong>', 'Sơ cấp', '200', '500', '371', '100 (gộp 1–2)', '129'],
      ['<strong>HSK 3</strong>', 'Sơ cấp', '500', '1.000', '655', '250', '210'],
      ['<strong>HSK 4</strong>', 'Trung cấp', '1.000', '2.000', '1.096', '400', '286'],
      ['<strong>HSK 5</strong>', 'Trung cấp', '1.600', '3.600', '1.527', '550', '357'],
      ['<strong>HSK 6</strong>', 'Trung cấp', '1.800', '5.400', '1.940', '700', '424'],
      ['<strong>HSK 7–9</strong>', 'Cao cấp', '5.600', '11.000', '3.088', '1.200', '572']
    ]) +
    callout('', 'Phân biệt hai hệ chuẩn',
      '<p>Nhiều tài liệu cũ vẫn theo chuẩn <strong>GF 0025-2021</strong> với số từ khác (500 / 1.272 / 2.245 / 3.245 / 4.316 / 5.456 / 11.092). Khi chọn sách hoặc lên kế hoạch thi, hãy xem kỹ đề cương nào đang áp dụng cho kỳ thi bạn nhắm tới — đừng trộn số liệu của hai hệ vào cùng một mục tiêu.</p>') +
    sub('roadmap-a', 'Bậc sơ cấp — HSK 1 đến HSK 3',
      li([
        '<strong>HSK 1 (300 từ):</strong> mục tiêu sống còn là <em>nghe – nhại đúng thanh điệu</em> và làm quen chữ Hán đơn giản. Học thuộc 100 chữ viết tay cơ bản, nói câu 3–6 chữ về bản thân, gia đình, thời gian, mua sắm đơn giản.',
        '<strong>HSK 2 (cộng dồn 500 từ):</strong> mở rộng sang miêu tả thời tiết, sở thích, trải nghiệm, so sánh đơn giản. Bắt đầu viết đoạn 3–5 câu; luyện nghe hội thoại ngắn không nhìn chữ.',
        '<strong>HSK 3 (cộng dồn 1.000 từ):</strong> bước ngoặt ngữ pháp: bổ ngữ xu hướng, bổ ngữ kết quả, câu chữ 把 cơ bản, 了/过. Mục tiêu là kể lại một câu chuyện ngắn có đầu có cuối và viết đoạn 60–80 chữ.'
      ]) +
      callout('green', 'Đừng vội',
        '<p>Giai đoạn sơ cấp quyết định 70% chất lượng phát âm về sau. Sửa thanh điệu ở HSK 1 tốn 1 tuần; để đến HSK 4 mới sửa có thể tốn hàng năm vì thói quen sai đã ăn sâu.</p>')) +
    sub('roadmap-b', 'Bậc trung cấp — HSK 4 đến HSK 6',
      li([
        '<strong>HSK 4 (cộng dồn 2.000 từ):</strong> bắt đầu đọc tin ngắn, bày tỏ quan điểm, dùng câu phức và liên từ. Viết đoạn ≥80 chữ; nghe các đoạn hội thoại dài hơn với tốc độ gần tự nhiên.',
        '<strong>HSK 5 (cộng dồn 3.600 từ):</strong> đọc bài báo, văn bản dài; làm quen thành ngữ (成语) phổ biến và sắc thái từ. Viết đoạn ≥200 chữ, luyện nghị luận có luận điểm – luận cứ.',
        '<strong>HSK 6 (cộng dồn 5.400 từ):</strong> văn phong trang trọng, lập luận chặt chẽ, phân biệt từ gần nghĩa và thành ngữ khó. Viết văn bản ứng dụng ≥150 chữ và nghị luận ≥300 chữ.'
      ])) +
    sub('roadmap-c', 'Bậc cao cấp — HSK 7–9',
      '<p>Đây là một kỳ thi chung, kết quả xếp cấp 7, 8 hoặc 9 theo điểm. Yêu cầu tổng cộng 11.000 từ và 5.600 từ mới so với trước, đi kèm dịch thuật, viết báo cáo/biểu đồ và nghị luận dài ≥600 chữ. Ở giai đoạn này, học theo chủ đề chuyên sâu (kinh tế, văn hóa, khoa học, xã hội) và đọc báo chí – tài liệu thật quan trọng hơn học danh sách từ.</p>' +
      callout('brand', 'Cách dùng lộ trình này',
        '<p>Đừng học lần lượt từng cuốn sách dày rồi mới luyện đề. Hãy chọn cấp mục tiêu, đối chiếu số từ và ngữ pháp còn thiếu, rồi học theo vòng: <strong>học bài → ôn SRS → làm bài tập → thi thử → xem lại lỗi</strong>. Trang <a href="hoc.html#placement">Kiểm tra đầu vào</a> giúp bạn ước lượng điểm xuất phát.</p>'))
  );

  HTML += sec('pronunciation', '03', 'Phát âm và thanh điệu: nền móng không được lệch', '语音',
    '<p>Tiếng Trung là ngôn ngữ có thanh điệu. Nói sai thanh có thể biến “mua” thành “bán”, “hỏi” thành “chết”. Người Việt có lợi thế vì tiếng Việt cũng có thanh điệu, nhưng hệ thanh và phụ âm hoàn toàn khác — đừng suy diễn theo tiếng Việt.</p>' +
    sub('pron-1', 'Ba thành phần của một âm tiết',
      li([
        '<strong>Thanh mẫu (声母 — phụ âm đầu):</strong> b, p, m, f, d, t, n, l, g, k, h, j, q, x, zh, ch, sh, r, z, c, s. Chú ý các cặp dễ lẫn: <em>zh/z, ch/c, sh/s, j/zh, q/ch, x/sh</em>.',
        '<strong>Vận mẫu (韵母 — vần):</strong> a, o, e, i, u, ü và các vần ghép ai, ei, ao, ou, an, en, ang, eng, ong, ia, ie, iao, iu, ian, in, iang, ing, ua, uo, uai, ui, uan, un, uang, ueng, üe, üan, ün. Luyện kỹ <em>an/ang, en/eng, in/ing</em> (mũi trước – mũi sau).',
        '<strong>Thanh điệu (声调):</strong> thanh 1 cao ngang, thanh 2 đi lên, thanh 3 xuống rồi lên, thanh 4 rơi mạnh xuống, thanh nhẹ (neutral tone) ngắn và nhẹ.'
      ]) +
      '<div class="tone-legend" aria-label="Chú giải thanh điệu">' +
        '<span class="lg"><span class="dot t1"></span>Thanh 1 · mā (cao ngang)</span>' +
        '<span class="lg"><span class="dot t2"></span>Thanh 2 · má (đi lên)</span>' +
        '<span class="lg"><span class="dot t3"></span>Thanh 3 · mǎ (xuống – lên)</span>' +
        '<span class="lg"><span class="dot t4"></span>Thanh 4 · mà (rơi xuống)</span>' +
        '<span class="lg"><span class="dot t0"></span>Thanh nhẹ · ma (ngắn, nhẹ)</span>' +
      '</div>') +
    sub('pron-2', 'Quy tắc đánh dấu thanh và biến điệu cần thuộc lòng',
      li([
        '<strong>Vị trí dấu thanh:</strong> ưu tiên nguyên âm <em>a, o, e</em>; nếu không có thì đánh vào nguyên âm cuối của <em>iu, ui</em> (iù, uì); với <em>ü</em> giữ hai chấm khi viết sau n, l (nǚ, lǜ), bỏ hai chấm sau j, q, x, y (ju, qu, xu, yu).',
        '<strong>Biến điệu thanh 3 + thanh 3:</strong> âm tiết đầu đọc thành thanh 2. Ví dụ 你好 viết nǐ hǎo nhưng đọc gần như ní hǎo; 很好 hěn hǎo → hén hǎo.',
        '<strong>Biến điệu 一 (yī):</strong> trước thanh 4 đọc yí (一个 yí ge, 一样 yíyàng); trước thanh 1, 2, 3 đọc yì (一天 yìtiān, 一年 yìnián, 一起 yìqǐ); khi đứng một mình, đếm số hoặc ở cuối câu vẫn đọc yī.',
        '<strong>Biến điệu 不 (bù):</strong> trước thanh 4 đọc bú (不是 bú shì, 不要 bú yào); các trường hợp khác giữ bù (不好 bù hǎo, 不来 bù lái).',
        '<strong>Thanh nhẹ:</strong> thường gặp ở trợ từ (吗, 呢, 吧, 的, 了), hậu tố danh từ (子, 头), từ xưng hô lặp (爸爸, 妈妈) và một số từ quen (朋友 péngyou, 东西 dōngxi).',
        '<strong>Erhua (儿化):</strong> 儿 ở cuối không đọc thành âm tiết riêng mà uốn lưỡi nhẹ vào vần trước: 哪儿 nǎr, 一点儿 yìdiǎnr. Ở trình độ sơ cấp chỉ cần hiểu, chưa cần cố bắt chước.'
      ])) +
    sub('pron-3', 'Lỗi người Việt hay mắc và cách sửa',
      table(['Lỗi điển hình', 'Nguyên nhân', 'Cách luyện'], [
        ['Đọc <strong>zh, ch, sh</strong> thành “gi, ch, s” hoặc “z, c, s”', 'Không có âm uốn lưỡi trong tiếng Việt.', 'Bẻ lưỡi lên vòm miệng cứng, giữ đầu lưỡi hơi cong; luyện cặp tối thiểu: zhi/zi, chi/ci, shi/si, rè/rè.'],
        ['Lẫn <strong>j, q, x</strong> với <strong>zh, ch, sh</strong>', 'Cả hai đều ghi bằng phụ âm đọc na ná nhau.', 'j/q/x đặt đầu lưỡi phía trước, môi cười nhẹ; zh/ch/sh uốn lưỡi phía sau. Nghe và nhại theo audio chuẩn.'],
        ['Đọc <strong>ü</strong> thành <em>u</em>', 'Tiếng Việt không có ü; quen bỏ qua.', 'Tròn môi như u nhưng lưỡi ở vị trí i; luyện nǚ/lǜ với 女/绿, 去 qù (thực tế u sau q đọc là ü).'],
        ['<strong>Thanh 2</strong> và <strong>thanh 3</strong> lẫn nhau', 'Thanh 3 thường bị đọc thành “xuống” hoặc thành thanh 2.', 'Thanh 2 đi lên liên tục từ thấp đến cao như hỏi “hả?”; thanh 3 phải xuống thấp rồi mới lên, khi nói nhanh chỉ cần xuống thấp nhẹ (nửa thanh 3).'],
        ['<strong>an/ang, en/eng, in/ing</strong> không phân biệt', 'Tiếng Việt không phân biệt mũi trước – mũi sau rõ.', 'an/en/in kết thúc đầu lưỡi chạm lợi trên; ang/eng/ing hạ lưỡi, mở khoang mũi. Luyện: 三 sān / 桑 sāng, 人 rén / 仍 réng, 新 xīn / 星 xīng.'],
        ['Không giữ <strong>thanh nhẹ</strong>, đọc đều đều', 'Thói quen đọc từng chữ có dấu.', 'Đọc cặp: 妈妈 māma, 谢谢 xièxie, 东西 dōngxi; âm thứ hai ngắn, nhẹ, cao độ vừa.'],
        ['Nói quá nhanh, <strong>dính chữ</strong>, nuốt âm', 'Muốn giống người bản xứ sớm.', 'Giai đoạn đầu hãy nói chậm mà rõ từng thanh; tốc độ tự đến khi mẫu câu được lặp nhiều lần.']
      ])) +
    sub('pron-4', 'Bài luyện 10 phút mỗi ngày',
      li([
        '<strong>Phút 1–3 — Nghe và nhận diện thanh:</strong> nghe 8–10 âm tiết hoặc từ ngắn, tự đánh dấu thanh trên giấy rồi đối chiếu.',
        '<strong>Phút 4–7 — Nhại (shadowing):</strong> nghe một câu 3–5 chữ, tạm dừng, nhại lại đúng thanh trước khi tăng tốc. Thu âm bằng điện thoại và so với bản gốc.',
        '<strong>Phút 8–10 — Đọc to:</strong> đọc to phần từ vựng và hội thoại của một bài trong <a href="hoc.html">Học HSK+</a>, bấm loa từng câu để kiểm tra.',
        '<strong>Mẹo ghi nhớ:</strong> học thanh điệu bằng <em>cử chỉ tay</em> (ngang, vẽ lên, vẽ xuống – lên, vẽ xuống) kết hợp giọng nói; vận động giúp nhớ cao độ chính xác hơn.'
      ]))
  );
  /* =========================================================
     PART 2 — Từ vựng & SRS, Chữ Hán, Ngữ pháp
     ========================================================= */
  HTML += sec('vocab', '04', 'Từ vựng: học để dùng được, không phải để thuộc', '词汇',
    '<p>Từ vựng là nhiên liệu, nhưng học từ không phải là ghép cặp “chữ Hán = nghĩa tiếng Việt”. Một từ chỉ thực sự thuộc về bạn khi bạn <strong>nghe ra</strong>, <strong>nhìn nhận được</strong>, <strong>nói đúng thanh</strong> và <strong>dùng đúng ngữ cảnh</strong>. Hãy học từ trong câu, ưu tiên âm thanh trước chữ viết, và để hệ thống lặp lại cách quãng lo phần chống quên.</p>' +
    sub('vocab-1', 'Quy trình 5 bước học một từ mới',
      '<ol>' +
        '<li><strong>Nghe:</strong> bấm loa, nghe phát âm chuẩn (2–3 lần), chú ý thanh điệu và trọng âm.</li>' +
        '<li><strong>Nhại:</strong> nhại to theo, ghi âm lại nếu có thể; sai thanh thì nhại lại ngay.</li>' +
        '<li><strong>Hiểu trong câu:</strong> đọc nghĩa tiếng Việt và câu ví dụ; hỏi “từ này thường đứng cạnh từ nào?”.</li>' +
        '<li><strong>Tự tạo câu:</strong> đặt một câu ngắn thật về cuộc sống của bạn với từ đó (nói to hoặc viết).</li>' +
        '<li><strong>Đưa vào SRS:</strong> thêm vào lịch ôn, trả lời trung thực để thẻ được hẹn đúng thời điểm.</li>' +
      '</ol>' +
      callout('green', 'Quy tắc “một từ, bốn câu”',
        '<p>Với mỗi từ mới ở cấp sơ cấp, hãy cố nghe ít nhất một câu thật có từ đó, đọc to 2–3 lần và tự đặt một câu của riêng mình. Số lượng từ nhớ được sẽ ít hơn cách học vẹt cùng thời gian, nhưng tỉ lệ còn nhớ sau một tháng cao hơn hẳn.</p>')) +
    sub('vocab-2', 'Hệ thống lặp lại cách quãng trên trang Ôn tập',
      '<p>Trang <a href="luyen-tap.html">Ôn tập</a> dùng mô hình hộp Leitner 7 mức. Mỗi thẻ có lịch riêng; thẻ đến hạn sẽ được ưu tiên, sau đó mới đến từ mới. Hãy trả lời thành thật — mục tiêu là nhớ lâu chứ không phải “điểm đẹp”.</p>' +
      table(['Mức', 'Thời gian hẹn ôn', 'Cách thẻ đến mức này'], [
        ['Hộp 1', '10 phút', 'Thẻ mới, hoặc vừa bấm <strong>Chưa nhớ</strong> / trả lời sai.'],
        ['Hộp 2', '1 ngày', 'Thẻ mới bấm <strong>Nhớ</strong>, hoặc trả lời đúng lần đầu.'],
        ['Hộp 3', '3 ngày', 'Từ hộp 2 bấm <strong>Nhớ</strong>; thẻ mới bấm <strong>Dễ</strong> nhảy tới đây.'],
        ['Hộp 4', '7 ngày', 'Từ hộp 3 bấm <strong>Nhớ</strong>.'],
        ['Hộp 5', '15 ngày', 'Từ hộp 4 bấm <strong>Nhớ</strong> (bắt đầu tính là đã thành thạo).'],
        ['Hộp 6', '30 ngày', 'Từ hộp 5 bấm <strong>Nhớ</strong>.'],
        ['Hộp 7', '60 ngày', 'Từ hộp 6 bấm <strong>Nhớ</strong>; giữ nguyên mức 60 ngày nếu tiếp tục nhớ.']
      ]) +
      callout('', 'Chiến lược dùng ba nút',
        '<p><strong>Chưa nhớ</strong> khi bạn không thể nhớ ra trong vòng 5–10 giây hoặc nhớ sai. <strong>Nhớ</strong> khi nhớ đúng nhưng còn hơi chậm. <strong>Dễ</strong> chỉ dùng khi nhớ ngay lập tức, chắc chắn và có thể dùng được trong câu — đừng lạm dụng vì thẻ sẽ thưa ra quá nhanh.</p>')) +
    sub('vocab-3', 'Bao nhiêu từ mỗi ngày là hợp lý?',
      table(['Giai đoạn', 'Từ mới/ngày (gợi ý)', 'Tổng thời gian ôn/ngày', 'Ghi chú'], [
        ['HSK 1 – HSK 2', '10 – 15 từ', '15 – 20 phút', 'Ưu tiên nghe – nhại; học luôn lượng từ đi kèm danh từ.'],
        ['HSK 3 – HSK 4', '15 – 25 từ', '25 – 35 phút', 'Bắt đầu tách từ ghép thành các tiếng (语素) để đoán nghĩa.'],
        ['HSK 5 – HSK 6', '20 – 30 từ', '30 – 45 phút', 'Học theo cụm từ, cặp gần nghĩa và sắc thái; đọc báo để gặp lại.'],
        ['HSK 7 – 9', '25 – 40 từ', '40 – 60 phút', 'Học theo chủ đề chuyên sâu; phần lớn từ đã gặp khi đọc tài liệu thật.']
      ]) +
      '<p>Đây chỉ là gợi ý trung bình. Điều quan trọng là <strong>duy trì đều</strong> và không để số thẻ đến hạn dồn thành núi. Nếu hôm nào thẻ quá nhiều, hãy ngừng thêm từ mới vài ngày để dọn hết thẻ cũ.</p>') +
    sub('vocab-4', 'Bốn lỗi làm từ “học trước quên sau”',
      li([
        '<strong>Chỉ nhìn chữ, không nghe:</strong> tai không nhận ra từ khi người khác nói, dù nhìn chữ thì biết. Luôn bấm loa và nhại lại.',
        '<strong>Học từ đơn không có câu:</strong> biết nghĩa nhưng không biết dùng. Luôn học kèm ví dụ và cụm từ đi cùng.',
        '<strong>Chỉ nhớ một nghĩa:</strong> nhiều từ thông dụng có 2–5 nghĩa hoặc dùng khác nhau theo từ loại. Gặp nghĩa mới hãy bổ sung một câu ví dụ mới.',
        '<strong>Ôn dồn một buổi:</strong> làm 100 thẻ một lúc rồi nghỉ cả tuần. Hãy chia 15–20 phút mỗi ngày, đều đặn.'
      ]))
  );

  HTML += sec('hanzi', '05', 'Chữ Hán và bộ thủ: nhìn chữ là đoán được nghĩa', '汉字',
    '<p>Chữ Hán trông như “rừng nét” với người mới, nhưng phần lớn là chữ hình thanh: một phần gợi nghĩa (bộ thủ), một phần gợi âm. HSK 3.0 yêu cầu số chữ <em>nhận đọc</em> nhiều hơn số chữ <em>viết tay</em>, nhưng học viết đúng các chữ cốt lõi vẫn giúp nhớ chắc và viết bài tốt hơn.</p>' +
    sub('hanzi-1', 'Nét và bảy quy tắc bút thuận',
      '<p>Các nét cơ bản gồm: ngang (一), sổ (丨), phẩy (丿), chấm (丶), móc (亅), hất (㇀), gập (𠃍), gập móc (乙)… Bút thuận (thứ tự nét) không chỉ để viết đẹp mà còn giúp nhớ chữ và tra từ điển. Bảy quy tắc vàng:</p>' +
      table(['Quy tắc', 'Giải thích', 'Ví dụ'], [
        ['1 · Ngang trước, sổ sau', 'Nét ngang viết trước nét dọc.', '十, 干, 王'],
        ['2 · Phẩy trước, chấm sau', 'Nét phẩy bên trái viết trước nét chấm/nét phải.', '人, 八, 火'],
        ['3 · Trên trước, dưới sau', 'Bộ phận trên viết trước rồi mới đến dưới.', '三, 字, 早'],
        ['4 · Trái trước, phải sau', 'Bộ phận bên trái viết trước bộ phận bên phải.', '川, 好, 明'],
        ['5 · Ngoài trước, trong sau', 'Khung ngoài viết trước, phần bên trong viết sau.', '同, 问, 月'],
        ['6 · Vào nhà trước, đóng cửa sau', 'Nét bao ngoài cùng bên phải (như 口, 囗) viết sau cùng.', '国, 回, 园'],
        ['7 · Giữa trước, hai bên sau', 'Nét giữa viết trước rồi mới đến hai bên.', '小, 水, 川 (nét giữa trước)']
      ])) +
    sub('hanzi-2', 'Bộ thủ thông dụng: học một, đoán được nhiều',
      table(['Bộ thủ', 'Dạng đứng', 'Nghĩa gốc', 'Ví dụ'], [
        ['人 (rén)', '亻', 'người', '你, 他, 们, 住, 休'],
        ['水 (shuǐ)', '氵', 'nước', '河, 海, 洗, 汉, 游'],
        ['手 (shǒu)', '扌', 'tay', '打, 找, 拉, 拿, 推'],
        ['口 (kǒu)', '口', 'miệng', '吃, 喝, 叫, 唱, 问'],
        ['心 (xīn)', '忄 / 心', 'tim, lòng', '忙, 快, 怕, 想, 感'],
        ['言 (yán)', '讠', 'nói', '说, 话, 语, 请, 读'],
        ['木 (mù)', '木', 'cây, gỗ', '林, 树, 桌, 椅, 校'],
        ['日 (rì)', '日', 'mặt trời, ngày', '明, 时, 晚, 昨, 晴'],
        ['月 (yuè)', '月 / ⺼', 'trăng; thịt (⺼)', '服, 朋, 期; 肝, 肚, 脸'],
        ['火 (huǒ)', '火 / 灬', 'lửa', '灯, 烧, 热, 煮, 照'],
        ['土 (tǔ)', '土', 'đất', '地, 坐, 场, 城, 块'],
        ['女 (nǚ)', '女', 'đàn bà, con gái', '妈, 姐, 妹, 好, 姓'],
        ['目 (mù)', '目', 'mắt', '看, 眼, 睛, 睡, 着'],
        ['金 (jīn)', '钅', 'kim loại, vàng', '钱, 银, 错, 铁, 钟'],
        ['糸 (mì)', '纟', 'tơ, sợi', '红, 绿, 纸, 线, 给'],
        ['艹 (cǎo)', '艹', 'cỏ, cây', '花, 草, 茶, 菜, 药'],
        ['宀 (mián)', '宀', 'nhà, mái nhà', '家, 字, 安, 完, 室'],
        ['辶 (chuò)', '辶', 'đi, bước', '这, 进, 过, 还, 送'],
        ['食 (shí)', '饣', 'ăn, thức ăn', '饭, 饱, 饿, 饺, 馆'],
        ['犬 (quǎn)', '犭', 'chó', '狗, 猫, 猪, 猜, 独']
      ]) +
      callout('', 'Chiết tự chỉ là “mỏ neo” trí nhớ',
        '<p>Cách giải thích dân gian như “休 = người tựa gốc cây” rất hữu ích để nhớ, nhưng không phải từ nguyên học. Với chữ hình thanh, hãy nhớ <strong>bộ thủ gợi nghĩa + phần còn lại gợi âm</strong>: ví dụ 妈 mā = 女 (nữ) + 马 mǎ (âm gần giống). Đừng cố bịa chiết tự cho mọi chữ.</p>')) +
    sub('hanzi-3', 'Chiến lược viết tay và nhận đọc',
      li([
        '<strong>Phân tầng chữ:</strong> với chữ cần viết tay (khoảng 100 chữ gộp HSK 1–2, 250 chữ HSK 3…), hãy viết theo ô ly, đúng bút thuận, mỗi chữ 5–7 lần rồi tự viết lại không nhìn mẫu.',
        '<strong>Nhận đọc trước, viết sau:</strong> phần lớn chữ Hán bạn chỉ cần nhận ra khi đọc. Dùng flashcard nhận diện chữ, ghi nhớ bộ thủ và âm đọc; chỉ luyện viết nhóm chữ cốt lõi và chữ hay viết sai.',
        '<strong>Học theo họ chữ:</strong> gom các chữ cùng bộ thủ hoặc cùng phần âm để so sánh: 清 qīng, 请 qǐng, 情 qíng, 晴 qíng, 睛 jīng — khác bộ thủ, khác nghĩa, nhưng dễ nhớ cùng nhau.',
        '<strong>Viết câu, không viết chữ rời:</strong> sau khi viết từng chữ, hãy chép lại câu ví dụ và tự đặt một câu ngắn để chữ nằm trong ngữ cảnh.'
      ])) +
    sub('hanzi-4', 'Những cặp chữ dễ nhầm',
      table(['Cặp dễ nhầm', 'Phân biệt', 'Ví dụ'], [
        ['己 jǐ · 已 yǐ · 巳 sì', '己 hở hẳn (mình); 已 hở nửa (đã); 巳 đóng kín (con rắn).', '自己 mình · 已经 đã · 巳时 giờ Tỵ'],
        ['未 wèi · 末 mò', '未: nét ngang trên dài hơn (chưa); 末: nét ngang dưới dài hơn (cuối).', '未来 tương lai · 周末 cuối tuần'],
        ['人 rén · 入 rù', '人: nét phẩy cao hơn nét chấm; 入: nét chấm cao hơn và đè lên.', '人们 mọi người · 入口 lối vào'],
        ['土 tǔ · 士 shì', '土: ngang dưới dài hơn (đất); 士: ngang trên dài hơn (kẻ sĩ, lính).', '土地 đất đai · 士兵 lính · 女士 quý bà'],
        ['日 rì · 曰 yuē', '日 gầy và cao (ngày); 曰 bèo và thấp (nói).', '日子 ngày tháng · 子曰 Khổng Tử nói'],
        ['买 mǎi · 卖 mài', '买 (mua) không có nét thập 十 trên cùng; 卖 (bán) có thêm nét thập 十 ở trên đầu.', '买 mua · 卖 bán'],
        ['刀 dāo · 力 lì', '刀 nét sổ móc không xuyên qua nét ngang; 力 nét sổ móc xuyên qua.', '刀子 dao · 力气 sức lực'],
        ['千 qiān · 干 gàn · 于 yú', '千 có nét phẩy trên đầu; 干 ngang trên ngắn hơn ngang dưới; 于 có móc.', '一千 một nghìn · 干净 sạch sẽ · 关于 về']
      ]))
  );

  HTML += sec('grammar', '06', 'Ngữ pháp: học mẫu câu, không học lý thuyết suông', '语法',
    '<p>Ngữ pháp tiếng Trung không chia động từ, không biến cách, nhưng trật tự từ và trợ từ lại rất chặt. Cách học hiệu quả nhất là <strong>mẫu câu + ngữ cảnh + tự tạo câu</strong>: học một mẫu, hiểu khi nào dùng, rồi biến nó thành câu của chính bạn. Mục tiêu không phải thuộc tên gọi ngữ pháp mà là dùng đúng theo phản xạ.</p>' +
    sub('grammar-1', 'Vòng học một mẫu ngữ pháp mới',
      '<ol>' +
        '<li><strong>Hiểu nghĩa và chức năng:</strong> mẫu này dùng để hỏi gì, kể gì, so sánh hay phủ định điều gì?</li>' +
        '<li><strong>Nhìn công thức và 3 ví dụ:</strong> gạch chân phần cố định, phần có thể thay thế.</li>' +
        '<li><strong>Thay thế (substitution):</strong> đổi chủ ngữ, tân ngữ, thời gian trong cùng khung mẫu — nói to 5 câu.</li>' +
        '<li><strong>Tự tạo câu thật:</strong> viết 2–3 câu về bản thân, sửa bằng cách đối chiếu ví dụ mẫu.</li>' +
        '<li><strong>Gặp lại trong bài tập và bài đọc:</strong> đánh dấu mẫu cũ khi gặp lại; sau 3–7 ngày tự nhắc lại không nhìn sách.</li>' +
      '</ol>' +
      callout('brand', 'Nguyên tắc “một câu đúng hơn mười câu suy diễn”',
        '<p>Đừng dịch từng chữ từ tiếng Việt sang tiếng Trung. Hãy học cả <em>khối</em>: “我想去中国旅游” (tôi muốn đi Trung Quốc du lịch) là một khung có thể thay “中国” bằng “北京”, “日本”…; nói đúng khung trước, tinh chỉnh sau.</p>')) +
    sub('grammar-2', 'Bản đồ ngữ pháp theo cấp',
      table(['Cấp', 'Mẫu câu then chốt cần nắm', 'Mục tiêu sử dụng'], [
        ['HSK 1', '是, 有, 的, 吗/呢/吧, 太…了, 都/也, 疑问 từ (什么/谁/哪儿/几/怎么), 几点了, 会 (biết làm gì).', 'Giới thiệu bản thân, hỏi đáp nhu cầu cơ bản, câu đơn.'],
        ['HSK 2', '了 (hoàn thành), 过 (trải nghiệm), 正在, 比, 得 (bổ ngữ trình độ), 因为…所以, 别, 一下, 已经, 还, 再.', 'Kể việc đã làm, so sánh đơn giản, đưa lý do, miêu tả trạng thái.'],
        ['HSK 3', '把, 被 (nhập môn), bổ ngữ kết quả, bổ ngữ xu hướng, bổ ngữ khả năng, 越来越, 一边…一边, 如果…就, 先…再…, 除了…以外.', 'Kể câu chuyện ngắn, miêu tả quá trình, đưa điều kiện.'],
        ['HSK 4', '不仅…而且, 虽然…但是, 无论…都, 即使…也, 连…都, 使/让/叫, 由, 随着, 于是, 对…来说.', 'Bày tỏ quan điểm, lập luận đơn giản, kết nối câu thành đoạn.'],
        ['HSK 5', '与其…不如, 宁可…也, 之所以…是因为, 哪怕…也, 万一, 怪不得, 由…组成, 以…为… .', 'Nghị luận, so sánh phương án, diễn đạt sắc thái và thái độ.'],
        ['HSK 6', 'Cấu trúc văn viết trang trọng, thành ngữ, 难免/不免/未免, 不以为然, 一概而论, 与…相提并论, 以…为代价.', 'Viết lập luận chặt chẽ, diễn đạt sắc thái tinh tế, đọc văn bản dài.'],
        ['HSK 7–9', 'Cổ văn, điển cố, tu từ, cấu trúc danh hóa, liên kết văn bản phức tạp, phong cách chuyên ngành.', 'Dịch thuật, viết báo cáo – nghị luận dài, xử lý văn bản học thuật.']
      ])) +
    sub('grammar-3', 'Mười lỗi người Việt hay gặp',
      table(['Lỗi thường gặp', 'Vì sao sai', 'Cách nói đúng'], [
        ['我昨天去了图书馆。→ 我去了图书馆昨天。', 'Trật tự thời gian: thời gian đứng trước hành động (hoặc đầu câu).', '我昨天去了图书馆。 (Hôm qua tôi đã đi thư viện.)'],
        ['他是很高。', 'Tính từ làm vị ngữ không cần 是; dùng 很 để tạo nhịp.', '他很高。 (Anh ấy cao.)'],
        ['我有三个书。', 'Danh từ đếm được cần lượng từ giữa số và danh từ.', '我有三本书。 (Tôi có ba quyển sách.)'],
        ['的 / 得 / 地 dùng lẫn', '的 đứng trước danh từ; 得 sau động từ chỉ mức độ; 地 trước động từ chỉ cách thức.', '我的书 (sách của tôi) · 跑得很快 (chạy rất nhanh) · 高兴地笑 (cười vui vẻ).'],
        ['Lạm dụng 了 cho mọi câu quá khứ', '了 không phải dấu hiệu quá khứ; nó đánh dấu hoàn thành/thay đổi trạng thái.', '我昨天去图书馆。 (không cần 了) · 我吃了饭。 (tôi đã ăn cơm rồi.)'],
        ['他比我很高。', 'Sau 比 không dùng 很; muốn nhấn mạnh dùng 得多 / 多了 / 一点儿.', '他比我高得多。 (Anh ấy cao hơn tôi nhiều.)'],
        ['我把书看了。 (thiếu bổ ngữ kết quả)', 'Câu chữ 把 cần nói rõ kết quả/xử lý của hành động.', '我把书看完了。 (Tôi đã đọc xong quyển sách.)'],
        ['书被他拿走。 (thiếu thành phần)', 'Câu chữ 被 thường cần kết quả hoặc tình thái: 被…拿走了.', '书被他拿走了。 (Quyển sách bị anh ấy lấy đi rồi.)'],
        ['或者 / 还是 lẫn nhau', '还是 dùng trong câu hỏi; 或者 dùng trong câu trần thuật.', '你去还是我去？ (Bạn đi hay tôi đi?) · 你可以坐车或者走路。 (Bạn có thể đi xe hoặc đi bộ.)'],
        ['有一点儿 / 一点儿 lẫn nhau', '有一点儿 + tính từ (hơi…); 一点儿 + danh từ (một chút…).', '我有一点儿累。 (Tôi hơi mệt.) · 我想喝一点儿水。 (Tôi muốn uống chút nước.)']
      ]) +
      callout('', 'Mẹo chữa lỗi',
        '<p>Mỗi tuần chọn <strong>một lỗi duy nhất</strong> để theo dõi. Ghi lỗi vào sổ nhỏ, mỗi lần viết/nói xong tự kiểm tra đúng lỗi đó. Sửa dứt điểm từng lỗi hiệu quả hơn cố nhớ cả danh sách dài.</p>'))
  );
  /* =========================================================
     PART 3 — Kỹ năng & Chiến lược thi
     ========================================================= */
  HTML += sec('skills', '07', 'Năm kỹ năng: luyện thế nào cho hiệu quả', '技能',
    '<p>Nghe, nói, đọc, viết và dịch là năm mặt của cùng một năng lực ngôn ngữ. Ở trình độ thấp, <strong>nghe và nói</strong> cần được ưu tiên để tạo nền âm thanh đúng; càng lên cao, <strong>đọc và viết</strong> càng chiếm tỉ trọng lớn. Mỗi ngày không cần luyện cả năm kỹ năng thật dài — chỉ cần chạm vào mỗi kỹ năng một ít, đúng cách.</p>' +
    sub('skill-listen', 'Nghe: nghe hiểu, không phải nghe cho có',
      li([
        '<strong>Nghe sâu ba bước:</strong> (1) nghe cả đoạn không nhìn chữ để nắm ý chính; (2) nghe lại từng câu, dừng chỗ chưa rõ; (3) mở transcript, đối chiếu những chỗ nghe sai vì thanh điệu, biến điệu hay nối âm.',
        '<strong>Nghe chép chính tả (dictation):</strong> mỗi ngày 1–2 câu ngắn ở trình độ vừa sức. Nghe 3 lần, viết ra giấy, rồi so với bản gốc. Đây là cách nhanh nhất phát hiện lỗi nghe âm cuối và thanh điệu.',
        '<strong>Nghe rộng (extensive):</strong> nghe podcast, bài hát, video ngắn chủ đề yêu thích khi đi lại hoặc làm việc nhà. Không cần hiểu hết — mục tiêu là quen nhịp nói và ngữ điệu.',
        '<strong>Không nhìn chữ mọi lúc:</strong> sau khi học bài, hãy nghe lại audio của bài đó chỉ với tai. Nếu cần nhìn chữ mới hiểu, bạn đang luyện đọc chứ chưa luyện nghe.',
        '<strong>Ghi nhớ âm dễ lẫn:</strong> ghi âm riêng các cặp dễ lẫn (zh/z, ch/c, sh/s, n/ng…) và nghe cách biệt rõ.'
      ]) +
      callout('', 'Liều lượng gợi ý',
        '<p>HSK 1–2: 10–15 phút/ngày, chủ yếu nghe câu ngắn và hội thoại bài học. HSK 3–4: 20 phút/ngày, thêm nghe chép chính tả và đề ngắn. HSK 5 trở lên: 25–35 phút/ngày, kết hợp nghe tin tức, phỏng vấn và đề thi thử.</p>')) +
    sub('skill-speak', 'Nói: nói sai còn hơn không nói',
      li([
        '<strong>Nhại (shadowing):</strong> phát audio một câu, tạm dừng và nhại lại y hệt ngữ điệu, tốc độ, cảm xúc. Làm 5–10 câu mỗi ngày, ưu tiên hội thoại trong bài học.',
        '<strong>Tự nói một mình:</strong> mô tả ảnh, kể việc vừa làm, nêu ý kiến về một chủ đề trong 30–60 giây. Không cần người nghe — hãy ghi âm bằng điện thoại.',
        '<strong>Nghe lại bản ghi âm:</strong> ghi ra lỗi thanh điệu, ngữ pháp, từ dùng sai; chọn 1 lỗi để sửa ở lần nói sau. So sánh với bản mẫu để thấy tiến bộ.',
        '<strong>Học theo cụm, không dịch từng chữ:</strong> thuộc sẵn các cụm hay dùng như “我觉得…”, “请问…”, “一方面…另一方面…”; khi nói, não bớt phải dịch và tập trung vào mạch ý.',
        '<strong>Luyện theo cấp:</strong> HSK 1–2 nói câu ngắn, hỏi đáp; HSK 3–4 kể chuyện 1 phút, trình bày quan điểm đơn giản; HSK 5–6 nêu – giải thích – ví dụ – kết luận; HSK 7–9 luyện trình bày có dẫn chứng và phản biện.'
      ]) +
      callout('green', 'Đừng sợ sai',
        '<p>Người học sợ sai thường im lặng quá lâu, đến khi nói thì phản xạ không hình thành. Hãy chấp nhận nói sai 3–5 lỗi mỗi phút trong giai đoạn đầu; sửa dần từng lỗi ưu tiên (thanh điệu → trật tự câu → trợ từ).</p>')) +
    sub('skill-read', 'Đọc: đọc nhanh để hiểu ý, đọc chậm để học từ',
      li([
        '<strong>Ba chế độ đọc:</strong> <em>skim</em> (lướt qua tiêu đề, câu đầu – cuối mỗi đoạn để nắm ý chính), <em>scan</em> (tìm tên riêng, số liệu, từ khóa cần cho câu hỏi), và <em>đọc sâu</em> (hiểu từng câu, phân tích ngữ pháp khi cần).',
        '<strong>Không tra từ ngay:</strong> gặp từ lạ, hãy đoán nghĩa theo bộ thủ, từ ghép và ngữ cảnh; chỉ tra khi từ đó xuất hiện nhiều lần hoặc cản trở việc hiểu cả câu.',
        '<strong>Đọc to thành tiếng:</strong> giúp mắt – tai – miệng liên kết, đồng thời rèn ngữ âm. Đọc to 1 đoạn ngắn mỗi ngày, chú ý không đọc “dính” chữ.',
        '<strong>Chọn tài liệu vừa sức:</strong> hiểu 80–90% nội dung là lý tưởng. Quá khó sẽ nản, quá dễ sẽ không tiến bộ. Với tin tức, hãy bắt đầu bằng bản tin ngắn có tiêu đề rõ ràng.',
        '<strong>Ghi lại câu hay:</strong> mỗi bài đọc chọn 1–2 mẫu câu hoặc cách diễn đạt hay, chép vào sổ và đặt câu mới với chúng.'
      ])) +
    sub('skill-write', 'Viết: bắt đầu từ câu, đi lên đoạn và bài',
      table(['Giai đoạn', 'Bài tập nên làm', 'Tần suất'], [
        ['HSK 1–2', 'Chép chính tả câu ngắn; viết 3–5 câu giới thiệu bản thân, gia đình, sở thích; viết lại câu mẫu thay từ.', 'Hằng ngày 5–10 phút'],
        ['HSK 3–4', 'Nhật ký 5 câu; kể lại một việc đã làm; viết đoạn 60–100 chữ theo khung mở – thân – kết; viết câu theo tranh.', '3–4 buổi/tuần'],
        ['HSK 5–6', 'Đoạn nghị luận 200–300 chữ; văn bản ứng dụng (thư, thông báo, email) 150 chữ; luyện mở bài – kết bài theo chủ đề.', '2–3 buổi/tuần'],
        ['HSK 7–9', 'Mô tả biểu đồ ≥200 chữ; nghị luận ≥600 chữ; tóm tắt bài đọc; dịch hai chiều có đối chiếu bản mẫu.', '2–3 buổi/tuần + đề bấm giờ']
      ]) +
      li([
        '<strong>Lập dàn ý trước khi viết:</strong> gạch 3–5 gạch đầu dòng cho mở bài, các luận điểm, kết bài. Dàn ý giúp bài viết mạch lạc và tiết kiệm thời gian.',
        '<strong>Sửa theo danh sách kiểm tra:</strong> chữ Hán viết đúng chưa? Trật tự từ? Trợ từ 的/得/地, 了/过? Liên từ có hợp lý? Có lặp từ quá nhiều không?',
        '<strong>Học cụm từ nối:</strong> 首先…其次…最后, 一方面…另一方面, 虽然…但是, 因此, 总的来说 — dùng đúng chỗ giúp đoạn văn chặt chẽ hơn.',
        '<strong>Nhờ người giỏi hơn đọc và sửa:</strong> nếu không có giáo viên, hãy so sánh bài mình với bài mẫu, khoanh lỗi và viết lại câu đúng.'
      ])) +
    sub('skill-translate', 'Dịch: truyền đạt ý, không bê nguyên chữ',
      li([
        '<strong>Dịch Việt → Trung:</strong> đọc cả câu tiếng Việt, xác định chủ ngữ – vị ngữ – tân ngữ, rồi sắp xếp theo trật tự tiếng Trung (thời gian → địa điểm → hành động). Đừng dịch từng từ theo thứ tự tiếng Việt.',
        '<strong>Dịch Trung → Việt:</strong> nắm ý chính của câu, tách các mệnh đề, rồi diễn đạt lại bằng tiếng Việt tự nhiên; chú ý thành ngữ, từ láy và sắc thái trang trọng/thân mật.',
        '<strong>Ba bước kiểm tra:</strong> (1) đối chiếu ý câu gốc; (2) kiểm tra ngữ pháp và lượng từ; (3) đọc to bản dịch xem có xuôi tai không.',
        '<strong>Luyện từ câu ngắn:</strong> mỗi ngày dịch 3–5 câu ngắn hai chiều, sau đó so với bản tham khảo; ghi lại cách diễn đạt khác với cách dịch sát chữ.',
        '<strong>Chú ý văn phong:</strong> thư từ, thông báo, bài báo, hợp đồng… mỗi loại có khuôn mẫu và mức trang trọng riêng. Học mẫu câu theo thể loại thay vì dịch thô.'
      ]))
  );

  HTML += sec('exam', '08', 'Chiến lược thi HSK 3.0: hiểu cấu trúc để không mất điểm oan', '考试',
    '<p>Kỳ thi HSK 3.0 kiểm tra đồng thời kiến thức và khả năng xử lý áp lực thời gian. Biết rõ cấu trúc đề giúp bạn phân bổ sức học đúng chỗ và không bị bất ngờ trong phòng thi. Bảng dưới tóm tắt cấu trúc theo đề cương thi công bố tháng 11/2025 (hiệu lực từ tháng 7/2026); cấu trúc có thể được điều chỉnh, hãy kiểm tra thông báo chính thức của đơn vị tổ chức thi trước kỳ thi của bạn.</p>' +
    sub('exam-structure', 'Cấu trúc đề theo từng cấp',
      table(['Cấp', 'Nghe', 'Đọc', 'Viết', 'Dịch', 'Nói', 'Thời lượng chính'], [
        ['<strong>HSK 1</strong>', '20 câu', '20 câu', '—', '—', '—', '40 câu · khoảng 40 phút'],
        ['<strong>HSK 2</strong>', '25 câu', '25 câu', '10 câu', '—', '—', '60 câu · khoảng 60 phút'],
        ['<strong>HSK 3</strong>', '30 câu', '30 câu', '10 câu', '—', '15 câu (riêng)', 'Khoảng 83 phút + Nói khoảng 15 phút'],
        ['<strong>HSK 4</strong>', '32 câu', '32 câu', '6 câu', '—', '5 câu (riêng)', 'Khoảng 85 phút + Nói khoảng 20 phút'],
        ['<strong>HSK 5</strong>', '35 câu', '35 câu', '2 câu', '—', '5 câu (riêng)', 'Khoảng 110 phút + Nói khoảng 23 phút'],
        ['<strong>HSK 6</strong>', '40 câu', '40 câu', '2 câu', '—', '5 câu (riêng)', 'Khoảng 125 phút + Nói khoảng 23 phút'],
        ['<strong>HSK 7–9</strong>', '40 câu', '40 câu', '2 câu', '4 câu', '5 câu', 'Đề chung 91 câu · khoảng 200 phút; xếp cấp 7/8/9 theo điểm']
      ]) +
      callout('brand', 'Phần Viết cần lưu ý',
        '<p><strong>HSK 4:</strong> 5 câu viết theo tranh và một đoạn văn ≥80 chữ. <strong>HSK 5:</strong> bài theo tranh ≥100 chữ và một đoạn văn ≥200 chữ. <strong>HSK 6:</strong> văn bản ứng dụng ≥150 chữ và bài nghị luận ≥300 chữ. <strong>HSK 7–9:</strong> mô tả biểu đồ ≥200 chữ và nghị luận ≥600 chữ. Hãy luyện bấm giờ ngay từ khi ôn thi để quen viết đủ ý trong thời gian cho phép.</p>')) +
    sub('exam-tactics', 'Chiến thuật làm bài từng phần',
      table(['Phần', 'Trước khi làm', 'Trong khi làm', 'Tránh'], [
        ['<strong>Nghe</strong>', 'Tranh thủ đọc trước câu hỏi và các lựa chọn (nếu đề cho phép) để biết cần nghe gì.', 'Nghe ý chính trước, ghi chú từ khóa (số, thời gian, tên, quan hệ); câu nào lỡ nhịp thì đoán nhanh rồi tập trung câu sau.', 'Dừng lại suy nghĩ quá lâu một câu làm mất cả đoạn sau.'],
        ['<strong>Đọc</strong>', 'Đọc câu hỏi trước để biết cần tìm thông tin gì; chia thời gian cho từng bài đọc.', 'Dùng skim cho câu hỏi ý chính, scan cho câu hỏi chi tiết; câu khó đánh dấu để sau.', 'Tra nghĩa từng từ lạ; dành quá nhiều thời gian cho một câu.'],
        ['<strong>Viết</strong>', 'Đọc kỹ yêu cầu, gạch dàn ý 2–3 phút, xác định thì/ngôi/văn phong.', 'Viết đủ câu, đủ số chữ; dành 3–5 phút cuối soát chính tả, lượng từ, trợ từ.', 'Viết lan man không đúng trọng tâm; bỏ trống vì sợ sai.'],
        ['<strong>Dịch</strong>', 'Xác định cấu trúc câu gốc và từ khóa chuyên ngành/chủ đề.', 'Dịch ý trước, trau chuốt câu chữ sau; kiểm tra lại chủ – vị và liên từ.', 'Dịch sát từng chữ dẫn đến câu tối nghĩa.'],
        ['<strong>Nói</strong>', 'Dùng thời gian chuẩn bị để ghi 3–5 từ khóa, không viết cả câu.', 'Nói trôi chảy, rõ ý; gặp từ khó thì diễn đạt vòng; giữ nhịp đều và đủ thời lượng.', 'Im lặng quá lâu, cố nhớ từ khó rồi bỏ dở mạch nói.']
      ])) +
    sub('exam-time', 'Quản lý thời gian và tâm lý phòng thi',
      li([
        '<strong>Làm đề bấm giờ:</strong> ít nhất 2–3 lần trước kỳ thi thật, làm liền mạch đúng thời lượng, không nghỉ giữa các phần để quen sức bền chú ý.',
        '<strong>Chiến thuật ba vòng (với phần Đọc):</strong> vòng 1 làm câu dễ chắc chắn; vòng 2 xử lý câu trung bình; vòng 3 dành cho câu khó và kiểm tra phiếu trả lời.',
        '<strong>Không để trống đáp án:</strong> với câu trắc nghiệm, loại trừ phương án sai rồi chọn phương án hợp lý nhất — không bao giờ bỏ trống.',
        '<strong>Kiểm soát nhịp thở:</strong> khi căng thẳng, hít vào 4 giây – giữ 4 giây – thở ra 6 giây vài lần; uống chút nước nếu được phép.',
        '<strong>Chuẩn bị trước ngày thi:</strong> ngủ đủ, ăn sáng, đến sớm, mang giấy tờ cần thiết; không học nhồi từ mới vào tối hôm trước — chỉ ôn nhẹ các mẫu câu quen thuộc.',
        '<strong>Chấp nhận câu khó:</strong> mục tiêu là tối đa hóa tổng điểm, không phải làm hoàn hảo mọi câu. Một câu khó bỏ qua đúng lúc giúp cứu nhiều câu dễ phía sau.'
      ]) +
      callout('', 'Sau mỗi lần thi thử, hãy làm việc này',
        '<p>Phân loại lỗi sai thành bốn nhóm: <strong>(1) thiếu kiến thức</strong> (chưa học mẫu/từ), <strong>(2) hiểu sai do từ vựng</strong>, <strong>(3) đọc/nghe không kỹ</strong>, <strong>(4) bất cẩn</strong>. Mỗi nhóm có cách xử lý khác nhau; đừng chỉ nhìn điểm số rồi làm lại đề khác. Ghi mỗi lỗi một dòng vào sổ lỗi và ôn lại sau 3 ngày, 7 ngày.</p>')) +
    sub('exam-resources', 'Kết hợp phòng thi thử và học phần trên website này',
      li([
        '<strong>Chẩn đoán ban đầu:</strong> làm <a href="hoc.html#placement">bài kiểm tra đầu vào</a> để ước lượng cấp phù hợp, sau đó thử một đề thi thử ở <a href="index.html#levels">trang Thi thử</a> để biết điểm xuất phát.',
        '<strong>Học theo lộ trình:</strong> dùng <a href="hoc.html">Học HSK+</a> để học lý thuyết, từ vựng, ngữ pháp và làm bài tập từng bài; đánh dấu hoàn thành khi đạt từ 70%.',
        '<strong>Ôn từ mỗi ngày:</strong> dành 10–15 phút cho <a href="luyen-tap.html">Ôn tập SRS</a> để không quên từ cũ trước khi thêm từ mới.',
        '<strong>Thi thử định kỳ:</strong> mỗi 1–2 tuần làm một đề tổng hợp có tính giờ; xem lại giải thích từng câu sai và ghi vào sổ lỗi.',
        '<strong>Ghi nhật ký tuần:</strong> mỗi Chủ nhật nhìn lại số bài đã học, số thẻ đã ôn, điểm thi thử và điều chỉnh kế hoạch tuần sau.'
      ]))
  );
  /* =========================================================
     PART 4 — Kế hoạch, Lỗi & FAQ, Checklist
     ========================================================= */
  HTML += sec('plan', '09', 'Kế hoạch học 30 / 45 / 60 phút mỗi ngày', '计划',
    '<p>Không có kế hoạch nào phù hợp với tất cả mọi người, nhưng có một nguyên tắc chung: <strong>thời gian học phải được chia theo thứ tự ưu tiên ôn bài cũ → học bài mới → vận dụng</strong>. Bạn hãy chọn khung thời gian phù hợp với lịch sống, giữ cố định trong ít nhất 4 tuần rồi mới điều chỉnh.</p>' +
    table(['Khung', 'Phù hợp với', 'Phân bổ gợi ý'], [
      ['<strong>30 phút/ngày</strong>', 'Người mới bắt đầu, người đi làm bận rộn, giai đoạn duy trì thói quen.', '5\' ôn SRS · 5\' nghe – nhại · 12\' học bài mới (một nửa bài) · 6\' bài tập · 2\' tự kiểm tra.'],
      ['<strong>45 phút/ngày</strong>', 'Người học nghiêm túc hướng tới HSK 3–5, có thể duy trì 5–6 ngày/tuần.', '7\' ôn SRS · 8\' nghe – nhại / chép chính tả · 15\' học bài mới · 10\' bài tập vận dụng · 5\' viết hoặc nói.'],
      ['<strong>60 phút/ngày</strong>', 'Người tăng tốc cho kỳ thi HSK 5–9 hoặc có nền sẵn.', '10\' ôn SRS · 10\' nghe hiểu sâu · 15\' học bài mới / đọc mở rộng · 15\' làm đề hoặc viết · 10\' nói – ghi âm và sửa lỗi.']
    ]) +
    sub('plan-schedule', 'Mẫu lịch một tuần (khung 45 phút)',
      '<div class="schedule-card"><h4>Thứ Hai – Thứ Sáu: học đều theo khung</h4><ul>' +
        '<li><strong>Thứ Hai:</strong> ôn SRS + học bài mới + nghe chép chính tả 2 câu.</li>' +
        '<li><strong>Thứ Ba:</strong> ôn SRS + học bài mới + làm bài tập (ưu tiên dạng nghe và điền từ).</li>' +
        '<li><strong>Thứ Tư:</strong> ôn SRS + đọc lại bài cũ, đọc to hội thoại + tự nói 1 phút về chủ đề bài học.</li>' +
        '<li><strong>Thứ Năm:</strong> ôn SRS + học bài mới + viết 5 câu dùng từ vừa học.</li>' +
        '<li><strong>Thứ Sáu:</strong> ôn SRS + làm một đề ngắn có tính giờ + ghi sổ lỗi.</li>' +
      '</ul></div>' +
      '<div class="schedule-card"><h4>Thứ Bảy: ngày vận dụng và thực hành</h4><ul>' +
        '<li>45 phút làm một phần thi thử (nghe hoặc đọc) đúng thời gian quy định.</li>' +
        '<li>Xem lại giải thích từng câu sai, phân loại lỗi và cập nhật sổ lỗi.</li>' +
        '<li>Luyện nói hoặc viết theo chủ đề đã học; ghi âm để nghe lại.</li>' +
      '</ul></div>' +
      '<div class="schedule-card"><h4>Chủ Nhật: nhẹ nhàng và tổng kết</h4><ul>' +
        '<li>Chỉ ôn SRS (không thêm từ mới), nghe nhạc hoặc video tiếng Trung yêu thích.</li>' +
        '<li>Nhìn lại tuần: số ngày học, số thẻ đã ôn, điểm thi thử, điều cần điều chỉnh.</li>' +
        '<li>Chuẩn bị bài cho tuần sau; nếu kiệt sức, chủ động nghỉ một buổi và giảm khối lượng thay vì bỏ hẳn.</li>' +
      '</ul></div>') +
    sub('plan-4weeks', 'Kế hoạch 4 tuần khởi động',
      table(['Tuần', 'Trọng tâm', 'Mục tiêu cụ thể'], [
        ['Tuần 1', 'Xây thói quen & nền phát âm', 'Học đủ 5–6 ngày; nắm pinyin, 4 thanh, quy tắc biến điệu; học bài nhập môn và 20–30 từ đầu tiên.'],
        ['Tuần 2', 'Tăng tốc độ nhớ từ', 'Duy trì ôn SRS mỗi ngày; hoàn thành 2–3 bài HSK 1; bắt đầu nghe chép chính tả câu ngắn.'],
        ['Tuần 3', 'Vận dụng và sửa lỗi', 'Mỗi ngày viết 3–5 câu hoặc nói 1 phút; làm bài tập đạt ≥70%; ghi sổ lỗi cá nhân.'],
        ['Tuần 4', 'Kiểm tra và điều chỉnh', 'Làm bài kiểm tra đầu vào hoặc đề thi thử; tính số từ đã nhớ thật sự; chọn khung thời gian cho tháng tiếp theo.']
      ])) +
    callout('green', 'Ba nguyên tắc vàng để duy trì',
      '<p><strong>1. Nhỏ mà đều:</strong> 20 phút mỗi ngày trong 30 ngày tốt hơn 3 giờ mỗi Chủ nhật. <strong>2. Luôn bắt đầu bằng ôn bài cũ:</strong> đừng để thẻ đến hạn dồn lại. <strong>3. Kết thúc bằng một việc nhỏ thành công:</strong> một câu nói đúng, một bài tập đạt điểm — để ngày mai bạn muốn quay lại.</p>')) +
    sec('faq', '10', 'Câu hỏi thường gặp', '问答',
      faq([
        ['Học bao lâu thì thi được HSK 3 hoặc HSK 4?',
          'Không có con số cố định vì phụ thuộc nền tảng, cường độ và chất lượng luyện tập. Ước lượng thô: HSK 1–2 mất vài tháng học đều; HSK 3–4 thường cần thêm 6–12 tháng nếu học 45–60 phút/ngày; HSK 5–6 lâu hơn đáng kể. Cách chắc chắn nhất là làm đề thi thử đúng thời gian để xem mình đang ở đâu thay vì đoán theo mốc thời gian.'],
        ['Có bắt buộc phải học viết tay chữ Hán không?',
          'Có, mỗi cấp có yêu cầu số chữ viết tay tối thiểu (ví dụ 100 chữ gộp cho HSK 1–2, 250 chữ cho HSK 3, tăng dần đến 1.200 chữ cho HSK 7–9). Tuy nhiên số chữ cần nhận đọc luôn nhiều hơn số chữ phải viết. Chiến lược hợp lý là viết tay thật chắc nhóm chữ cốt lõi và chữ hay xuất hiện trong bài viết, còn phần lớn chữ khác ưu tiên nhận diện và nhớ âm.'],
        ['Người Việt học tiếng Trung có lợi thế gì?',
          'Tiếng Việt cũng là ngôn ngữ có thanh điệu nên tai bạn quen với cao độ thay đổi; hệ thống từ Hán – Việt giúp đoán nghĩa một số từ (ví dụ 大学 đại học, 历史 lịch sử). Ngược lại, phụ âm uốn lưỡi (zh, ch, sh, r), âm ü, các vận mũi trước – sau và trật tự từ tiếng Trung là những chỗ cần luyện có ý thức.'],
        ['Nên học pinyin trước hay chữ Hán trước?',
          'Hãy học pinyin và nghe – nhại ngay từ ngày đầu để có nền âm thanh đúng, đồng thời làm quen chữ Hán song song ở mức độ nhẹ (nhận diện chữ, viết vài chữ cơ bản). Không nên chỉ học pinyin quá lâu rồi mới học chữ Hán, vì chữ Hán giúp phân biệt từ đồng âm và đọc hiểu về sau.'],
        ['Dùng website này thay thế được giáo viên không?',
          'Website giúp bạn có lộ trình, bài học, bài tập, ôn SRS và thi thử — rất phù hợp để tự học và luyện tập mỗi ngày. Tuy nhiên để sửa phát âm tinh tế, luyện hội thoại tự do và chấm bài viết dài, bạn vẫn nên kết hợp người hướng dẫn, bạn luyện hoặc công cụ phản hồi. Hãy dùng website làm nền tảng luyện tập đều đặn.'],
        ['Học trước quên sau, làm sao để nhớ lâu?',
          'Ba việc quan trọng nhất: (1) giảm số từ mới mỗi ngày nếu thẻ đến hạn quá nhiều; (2) trả lời flashcard trung thực và ôn đúng lịch SRS; (3) học từ kèm âm thanh, câu ví dụ và tự đặt câu. Thêm vào đó, hãy ngủ đủ giấc — trí nhớ được củng cố mạnh nhất trong giấc ngủ.'],
        ['HSK 3.0 khác gì các kỳ thi HSK trước?',
          'HSK 3.0 chuyển từ 6 cấp sang 3 bậc, 9 cấp, bổ sung phần dịch và nói ở các cấp cao, đồng thời điều chỉnh số lượng từ và cấu trúc đề (ví dụ HSK 7–9 dùng chung một đề 91 câu và xếp cấp theo điểm). Bạn hãy kiểm tra xem kỳ thi mình đăng ký áp dụng đề cương nào để ôn đúng cấu trúc.'],
        ['Làm sao biết mình đã sẵn sàng thi thật?',
          'Hãy làm ít nhất 2–3 đề thi thử đúng cấu trúc, đúng thời lượng, không nghỉ giữa chừng. Nếu điểm ổn định trên ngưỡng bạn mong muốn, phần nghe không tụt quá nhiều so với phần đọc, và bạn biết cách phân bổ thời gian thì đó là dấu hiệu tốt. Đừng chỉ dựa vào một lần làm đề quá dễ hoặc quá khó.']
      ])) +
    sec('checklist', '11', 'Checklist thực hành: tự theo dõi mỗi ngày', '清单',
      '<p>Đánh dấu những việc bạn đã làm. Danh sách được lưu ngay trên trình duyệt của bạn (cùng nơi lưu tiến độ học), không gửi đi đâu cả. Hãy đặt mục tiêu đạt ít nhất 70% mỗi nhóm mỗi tuần thay vì cố hoàn hảo mọi ô.</p>' +
      '<h3 id="check-daily">Mỗi ngày</h3>' +
      checklist([
        ['d1', '<strong>Ôn thẻ đến hạn</strong> trên trang Ôn tập (tối thiểu 10 phút).'],
        ['d2', '<strong>Nghe – nhại</strong> ít nhất 5 câu tiếng Trung và đọc to theo.'],
        ['d3', '<strong>Học từ mới có ngữ cảnh:</strong> nghe, nhại, hiểu câu ví dụ, tự đặt 1 câu.'],
        ['d4', '<strong>Làm bài tập</strong> của bài học và đọc kỹ giải thích câu sai.'],
        ['d5', '<strong>Dùng tiếng Trung để nói hoặc viết</strong> 3–5 câu về bản thân / chủ đề đang học.'],
        ['d6', '<strong>Ghi chú 1 điều chưa chắc</strong> để hỏi hoặc tra cứu ở buổi sau.']
      ]) +
      '<h3 id="check-weekly">Mỗi tuần</h3>' +
      checklist([
        ['w1', '<strong>Làm một đề thi thử hoặc bài kiểm tra ngắn</strong> đúng thời gian quy định.'],
        ['w2', '<strong>Chép chính tả 2–3 đoạn ngắn</strong> và đối chiếu với bản gốc.'],
        ['w3', '<strong>Ghi âm 1 phút nói</strong> về một chủ đề, nghe lại và sửa 1 lỗi ưu tiên.'],
        ['w4', '<strong>Viết một đoạn 60–100 chữ</strong> (hoặc dài hơn theo cấp) và tự soát theo danh sách kiểm tra.'],
        ['w5', '<strong>Xem lại sổ lỗi</strong> và phân loại lỗi sai của tuần.'],
        ['w6', '<strong>Tổng kết tuần:</strong> đếm số ngày học, số thẻ đã ôn, điều chỉnh kế hoạch cho tuần sau.']
      ]) +
      '<div class="ex-actions" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
        '<span class="learn-note" id="method-check-progress" role="status" style="margin:0"></span>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="method-check-reset">Bỏ đánh dấu tất cả</button>' +
      '</div>' +
      callout('brand', 'Lời nhắc cuối cùng',
        '<p>Bạn không cần học thật nhiều trong một ngày. Bạn cần <strong>quay lại vào ngày mai</strong>. Hãy chọn một bài học trong <a href="hoc.html">Học HSK+</a>, hoàn thành nó, rồi để lịch ôn tập nhắc bạn quay lại. Mỗi ngày một chút, sau vài tháng bạn sẽ ngạc nhiên vì mình đã đi xa đến đâu.</p>' +
        '<p style="margin-top:10px"><a class="btn btn-primary" href="hoc.html">Vào Học HSK+ →</a> <a class="btn btn-ghost" href="luyen-tap.html" style="margin-left:6px">Ôn tập từ vựng</a></p>')
  );

  /* =========================================================
     Render + TOC + progress + checklist persistence
     ========================================================= */
  article.innerHTML = HTML;

  /* ---------- Checklist ---------- */
  var st = Learn.state();
  if (!st.method || typeof st.method !== 'object') st.method = {};
  var checks = article.querySelectorAll('input[data-method]');
  function updateCheckProgress() {
    var total = checks.length, done = 0;
    Array.prototype.forEach.call(checks, function (c) {
      if (c.checked) done++;
      var lbl = c.closest ? c.closest('.method-check') : null;
      if (lbl) lbl.classList.toggle('checked', c.checked);
    });
    var host = document.getElementById('method-check-progress');
    if (host) {
      var pct = total ? Math.round(done / total * 100) : 0;
      host.textContent = 'Đã đánh dấu ' + done + '/' + total + ' việc (' + pct + '%)' +
        (done === total && total ? ' — tuyệt vời, hãy duy trì nhé!' : '');
    }
  }
  Array.prototype.forEach.call(checks, function (c) {
    var id = c.getAttribute('data-method');
    c.checked = !!st.method[id];
    c.addEventListener('change', function () {
      var s = Learn.state();
      if (!s.method || typeof s.method !== 'object') s.method = {};
      if (c.checked) s.method[id] = true; else delete s.method[id];
      Learn.save();
      updateCheckProgress();
    });
  });
  updateCheckProgress();
  var resetBtn = document.getElementById('method-check-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      var s = Learn.state();
      s.method = {};
      Learn.save();
      Array.prototype.forEach.call(checks, function (c) { c.checked = false; });
      updateCheckProgress();
      if (H.toast) H.toast('Đã bỏ đánh dấu checklist.');
    });
  }

  /* ---------- TOC ---------- */
  var heads = article.querySelectorAll('h2[id], h3[id]');
  var tocHtml = '<h3>Mục lục</h3><nav aria-label="Mục lục nội dung">';
  var tocItems = [];
  Array.prototype.forEach.call(heads, function (h) {
    var id = h.getAttribute('id');
    var label = '';
    if (h.tagName === 'H2') {
      var clone = h.cloneNode(true);
      var no = clone.querySelector('.m-no'), zh = clone.querySelector('.m-zh');
      if (no) no.remove();
      if (zh) zh.remove();
      label = clone.textContent.trim();
      tocHtml += '<a href="#' + id + '">' + H.esc(label) + '</a>';
    } else {
      label = h.textContent.trim();
      tocHtml += '<a href="#' + id + '" class="sub">' + H.esc(label) + '</a>';
    }
    tocItems.push({ id: id, el: h, link: null });
  });
  tocHtml += '</nav>';
  tocHost.innerHTML = tocHtml;
  Array.prototype.forEach.call(tocHost.querySelectorAll('a'), function (a) {
    var target = a.getAttribute('href').slice(1);
    for (var i = 0; i < tocItems.length; i++) {
      if (tocItems[i].id === target) { tocItems[i].link = a; break; }
    }
  });

  /* ---------- Reading progress & active TOC ---------- */
  var bar = document.getElementById('method-progress-bar');
  var track = document.getElementById('method-progress-track');
  var pctText = document.getElementById('method-progress-pct');
  var ticking = false;
  function updateScroll() {
    ticking = false;
    var rect = article.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var top = rect.top + (window.pageYOffset || document.documentElement.scrollTop || 0);
    var total = article.offsetHeight - vh * 0.55;
    var seen = ((window.pageYOffset || document.documentElement.scrollTop || 0) + vh * 0.35 - top);
    var pct = 0;
    if (total > 0) pct = Math.max(0, Math.min(100, Math.round(seen / total * 100)));
    else if (seen >= 0) pct = 100;
    if (bar) bar.style.width = pct + '%';
    if (track) track.setAttribute('aria-valuenow', String(pct));
    if (pctText) pctText.textContent = pct + '%';

    var activeIdx = 0;
    for (var i = 0; i < tocItems.length; i++) {
      if (tocItems[i].el.getBoundingClientRect().top <= 140) activeIdx = i;
    }
    tocItems.forEach(function (it, i) {
      if (it.link) it.link.classList.toggle('active', i === activeIdx);
    });
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    var done = false;
    function run() {
      if (done) return;
      done = true;
      updateScroll();
    }
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    /* Dự phòng khi rAF bị hoãn (tab nền / trình duyệt headless): vẫn cập nhật tiến độ đọc. */
    setTimeout(run, 80);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateScroll();
})();

