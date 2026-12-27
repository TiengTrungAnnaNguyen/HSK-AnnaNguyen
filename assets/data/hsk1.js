/* =========================================================
   HSK 1 — 150 từ · Nhập môn
   Schema: t=type, q=prompt, o=options, k=answer index, e=explanation,
           a=audio text, p=passage, pp=passage pinyin, m=manual, sample=bài mẫu
   ========================================================= */
window.HSK_DATA = window.HSK_DATA || {};

window.HSK_DATA[1] = {
  passages: {
    p1: {
      zh: '我叫王小雨，我是中国人。我家有四口人：爸爸、妈妈、哥哥和我。我爸爸是老师，我妈妈是医生。我哥哥今年二十岁，他是大学生。',
      py: 'Wǒ jiào Wáng Xiǎoyǔ, wǒ shì Zhōngguó rén. Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ. Wǒ bàba shì lǎoshī, wǒ māma shì yīshēng. Wǒ gēge jīnnián èrshí suì, tā shì dàxuéshēng.'
    },
    p2: {
      zh: '今天星期天，天气很好。我和朋友去商店买东西。我买了一个苹果，他买了两本书。下午我们回家吃饭。',
      py: 'Jīntiān xīngqītiān, tiānqì hěn hǎo. Wǒ hé péngyou qù shāngdiàn mǎi dōngxi. Wǒ mǎi le yí ge píngguǒ, tā mǎi le liǎng běn shū. Xiàwǔ wǒmen huí jiā chīfàn.'
    }
  },
  sets: {
    listening: {
      questions: [
        { t: 'listen', a: '你好！我叫王明。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Anh ấy tên là Vương Minh.', 'Anh ấy là giáo viên.', 'Anh ấy đến từ Trung Quốc.', 'Anh ấy hai mươi lăm tuổi.'],
          k: 0, e: '我叫王明 = Tôi tên là Vương Minh. 叫 dùng để giới thiệu tên.' },
        { t: 'listen', a: '今天星期天，天气很好。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Hôm nay chủ nhật, thời tiết đẹp.', 'Hôm nay thứ bảy, trời mưa.', 'Ngày mai là chủ nhật.', 'Hôm nay trời rất lạnh.'],
          k: 0, e: '星期天 = chủ nhật; 天气很好 = thời tiết rất đẹp.' },
        { t: 'listen', a: '苹果多少钱一斤？', q: 'Nghe và chọn nội dung đúng.',
          o: ['Táo bao nhiêu tiền một cân?', 'Bạn có thích ăn táo không?', 'Táo này rất ngon.', 'Tôi muốn mua hai cân táo.'],
          k: 0, e: '多少钱 = bao nhiêu tiền; 一斤 = một cân (500g).' },
        { t: 'listen', a: '对不起，我不知道。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Xin lỗi, tôi không biết.', 'Không sao, tôi biết.', 'Xin lỗi, tôi đến muộn.', 'Cảm ơn, tôi hiểu rồi.'],
          k: 0, e: '对不起 = xin lỗi; 不知道 = không biết.' },
        { t: 'listen', a: '请再说一遍，好吗？', q: 'Nghe và chọn nội dung đúng.',
          o: ['Xin hãy nói lại một lần nữa.', 'Bạn nói rất đúng.', 'Tôi không hiểu tiếng Trung.', 'Chúng ta đi thôi.'],
          k: 0, e: '再说一遍 = nói lại một lần nữa; 好吗？= được không?' },
        { t: 'listen', a: '我爸爸是医生，我妈妈是老师。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Bố là bác sĩ, mẹ là giáo viên.', 'Bố là giáo viên, mẹ là bác sĩ.', 'Bố mẹ đều là bác sĩ.', 'Bố mẹ đều là giáo viên.'],
          k: 0, e: '医生 = bác sĩ; 老师 = giáo viên.' },
        { t: 'listen', a: '我们下午三点在学校见。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Chúng ta gặp nhau ở trường lúc 3 giờ chiều.', 'Chúng ta học ở trường lúc 3 giờ.', 'Trường học đóng cửa lúc 3 giờ.', 'Buổi chiều tôi ở nhà.'],
          k: 0, e: '下午三点 = 3 giờ chiều; 在学校见 = gặp ở trường.' },
        { t: 'listen', a: '他会说汉语，也会说英语。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Anh ấy biết nói tiếng Trung và tiếng Anh.', 'Anh ấy chỉ biết tiếng Trung.', 'Anh ấy đang học tiếng Anh.', 'Anh ấy không biết tiếng Trung.'],
          k: 0, e: '会 = biết (kỹ năng); 也 = cũng.' }
      ]
    },
    vocab: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">你好</span>',
          o: ['nǐ hǎo', 'nǐ hào', 'ní hǎo', 'nì hǎo'], k: 0,
          e: '你好 đọc là nǐ hǎo: 你 thanh 3 + 好 thanh 3. Hai thanh 3 liền nhau, âm đầu đọc gần thanh 2.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">谢谢</span>',
          o: ['xiè xie', 'xiē xiē', 'xiè xiē', 'xiě xie'], k: 0,
          e: '谢谢 = xiè xie. Âm tiết thứ hai đọc nhẹ (thanh nhẹ), không đọc thanh 4 đầy đủ.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">汉语</span>',
          o: ['Hànyǔ', 'Hànyù', 'Hānyǔ', 'Hànyou'], k: 0,
          e: '汉语 = Hànyǔ: 汉 hàn (thanh 4) + 语 yǔ (thanh 3).' },
        { t: 'hanzi', q: 'Từ nào có nghĩa là “nước”?',
          o: ['水', '木', '火', '土'], k: 0,
          e: '水 shuǐ = nước; 木 mù = gỗ; 火 huǒ = lửa; 土 tǔ = đất.' },
        { t: 'hanzi', q: 'Chọn chữ Hán đúng cho số “ba”',
          o: ['三', '二', '四', '五'], k: 0,
          e: '三 sān = 3; 二 èr = 2; 四 sì = 4; 五 wǔ = 5.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “mẹ”',
          o: ['妈妈', '爸爸', '哥哥', '姐姐'], k: 0,
          e: '妈妈 māma = mẹ; 爸爸 bàba = bố; 哥哥 gēge = anh trai; 姐姐 jiějie = chị gái.' },
        { t: 'vocab', q: '我___中国人。', o: ['是', '有', '在', '叫'], k: 0,
          e: 'Câu “A 是 B” dùng 是 để giới thiệu: 我是中国人 = Tôi là người Trung Quốc.' },
        { t: 'vocab', q: '他___一本书。', o: ['有', '是', '在', '很'], k: 0,
          e: '有 = có: 他有一本书 = Anh ấy có một quyển sách.' },
        { t: 'vocab', q: '你___哪儿？', o: ['在', '是', '有', '叫'], k: 0,
          e: '在 + địa điểm dùng để hỏi/vị trí: 你在哪儿？= Bạn ở đâu?' }
      ]
    },
    grammar: {
      questions: [
        { t: 'grammar', q: 'Sắp xếp thành câu đúng: “Tôi ăn cơm.”',
          o: ['我吃饭。', '我饭吃。', '饭吃我。', '吃饭我。'], k: 0,
          e: 'Trật tự cơ bản: Chủ ngữ + Động từ + Tân ngữ → 我 + 吃 + 饭.' },
        { t: 'grammar', q: 'Câu nào đúng để hỏi “Bạn tên là gì?”',
          o: ['你叫什么名字？', '你名字叫什么？', '叫什么你名字？', '你叫名字什么？'], k: 0,
          e: 'Cấu trúc: 你 + 叫 + 什么名字？' },
        { t: 'grammar', q: 'Chọn lượng từ đúng: 一___书',
          o: ['本', '个', '只', '张'], k: 0,
          e: '书 dùng lượng từ 本: 一本书 = một quyển sách. 只 dùng cho động vật, 张 cho vật mỏng phẳng.' },
        { t: 'grammar', q: 'Câu nào đúng: “Anh ấy là bạn của tôi.”',
          o: ['他是我的朋友。', '他是我朋友是。', '他是朋友我的。', '我的朋友是他吗。'], k: 0,
          e: 'Sở hữu: 我 + 的 + 朋友 = bạn của tôi.' },
        { t: 'grammar', q: 'Điền từ: 今天___热。',
          o: ['很', '是', '在', '的'], k: 0,
          e: 'Tính từ làm vị ngữ thường có 很: 今天很热 = Hôm nay rất nóng.' },
        { t: 'grammar', q: 'Câu phủ định đúng của “我是老师” là:',
          o: ['我不是老师。', '我不老师是。', '我没是老师。', '我是老师不。'], k: 0,
          e: 'Phủ định 是 bằng 不是: 我不是老师 = Tôi không phải giáo viên.' }
      ]
    },
    reading: {
      questions: [
        { t: 'reading', p: '@p1', q: '小雨是哪国人？',
          o: ['Trung Quốc', 'Mỹ', 'Anh', 'Nhật Bản'], k: 0,
          e: 'Câu đầu: 我是中国人 → cô ấy là người Trung Quốc.' },
        { t: 'reading', p: '@p1', q: 'Nhà cô ấy có mấy người?',
          o: ['Bốn người', 'Ba người', 'Năm người', 'Hai người'], k: 0,
          e: '我家有四口人 = nhà tôi có bốn người.' },
        { t: 'reading', p: '@p1', q: 'Mẹ cô ấy làm nghề gì?',
          o: ['Bác sĩ', 'Giáo viên', 'Học sinh', 'Nông dân'], k: 0,
          e: '我妈妈是医生 = mẹ tôi là bác sĩ.' },
        { t: 'reading', p: '@p2', q: 'Hôm nay là thứ mấy?',
          o: ['Chủ nhật', 'Thứ bảy', 'Thứ hai', 'Thứ sáu'], k: 0,
          e: '今天星期天 = hôm nay là chủ nhật.' },
        { t: 'reading', p: '@p2', q: 'Họ đến đâu để mua đồ?',
          o: ['Cửa hàng', 'Trường học', 'Bệnh viện', 'Nhà hàng'], k: 0,
          e: '去商店买东西 = đến cửa hàng mua đồ.' },
        { t: 'reading', p: '@p2', q: 'Anh ấy đã mua gì?',
          o: ['Hai quyển sách', 'Một quả táo', 'Hai quả táo', 'Một quyển sách'], k: 0,
          e: '他买了两本书 = anh ấy mua hai quyển sách. (Người nói mua một quả táo.)' }
      ]
    },
    listening2: {
      questions: [
        { t: 'listen', a: '星期六上午我们去公园，下午在家做作业。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Sáng thứ Bảy đến công viên, chiều ở nhà làm bài tập.', 'Cả ngày thứ Bảy ở nhà làm bài tập.', 'Chủ nhật đi công viên.', 'Chiều thứ Bảy đi mua sách.'],
          k: 0, e: '星期六上午 = sáng thứ Bảy; 去公园 = đến công viên; 下午 = buổi chiều.' },
        { t: 'listen', a: '请问，火车站在哪儿？', q: 'Người nói muốn biết gì?',
          o: ['Vị trí ga tàu.', 'Giá vé tàu.', 'Giờ tàu chạy.', 'Tên người lái tàu.'],
          k: 0, e: '在哪儿 = ở đâu (hỏi vị trí); 火车站 = ga tàu.' },
        { t: 'listen', a: '今天太热了，我们喝点儿冰水吧。', q: 'Người nói đề nghị gì?',
          o: ['Uống chút nước đá vì trời nóng.', 'Đi mua áo mùa đông.', 'Uống trà nóng.', 'Ở nhà đóng cửa.'],
          k: 0, e: '太热了 = nóng quá; 冰水 = nước đá; 吧 dùng để đề nghị.' },
        { t: 'listen', a: '我妹妹今年五岁，她喜欢小猫。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Em gái tôi năm tuổi, thích mèo con.', 'Em trai tôi năm tuổi, thích chó con.', 'Chị gái tôi mười lăm tuổi.', 'Em gái tôi thích ăn táo.'],
          k: 0, e: '妹妹 = em gái; 五岁 = năm tuổi; 小猫 = mèo con.' }
      ]
    },
    vocab2: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">妈妈</span>',
          o: ['māma', 'mámá', 'mǎma', 'màma'], k: 0,
          e: '妈妈 = māma: 妈 mā (thanh 1), âm tiết thứ hai đọc nhẹ.' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">对不起</span>',
          o: ['duìbuqǐ', 'duìbùqǐ', 'duìbuqì', 'duìbúqǐ'], k: 0,
          e: '对不起 = duìbuqǐ: 对 duì (thanh 4) + 不 bu (nhẹ) + 起 qǐ (thanh 3).' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “bạn bè”',
          o: ['朋友', '朋有', '明友', '用友'], k: 0,
          e: '朋友 péngyou = bạn bè. Chữ thứ hai là 友 (bạn), không phải 有.' },
        { t: 'vocab', q: '我___学校学习汉语。',
          o: ['在', '是', '有', '叫'], k: 0,
          e: '在 + nơi chốn + động từ = làm gì ở đâu: 我在学校学习汉语 = tôi học tiếng Trung ở trường.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “ngày mai”',
          o: ['明天', '明大', '名天', '朋天'], k: 0,
          e: '明天 míngtiān = ngày mai: 明 míng + 天 tiān.' }
      ]
    },
    grammar2: {
      questions: [
        { t: 'grammar', q: 'Câu nào đúng: “Tôi không uống cà phê.”',
          o: ['我不喝咖啡。', '我不咖啡喝。', '我咖啡不喝。', '不我喝咖啡。'], k: 0,
          e: 'Phủ định bằng 不 đứng trước động từ: 不喝 = không uống.' },
        { t: 'grammar', q: 'Điền từ: 我___学生，他___是学生。',
          o: ['是…也', '有…也', '是…都', '在…也'], k: 0,
          e: '是 = là; 也 đứng trước 是 để nói “cũng”: 他也是学生 = anh ấy cũng là học sinh.' },
        { t: 'grammar', q: 'Chọn lượng từ đúng: 两___老师',
          o: ['个', '本', '只', '张'], k: 0,
          e: 'Lượng từ 个 dùng cho người: 两个老师 = hai giáo viên. 本 dùng cho sách, 只 cho con vật, 张 cho vật mỏng.' },
        { t: 'grammar', q: 'Câu nào đúng: “Mẹ tôi là bác sĩ.”',
          o: ['我妈妈是医生。', '我妈妈医生是。', '我妈妈有医生。', '我妈妈在医生。'], k: 0,
          e: 'Câu “A 是 B”: 我妈妈 + 是 + 医生 = mẹ tôi là bác sĩ.' }
      ]
    },
    listening3: {
      questions: [
        { t: 'listen', a: '我家有三口人：爸爸、妈妈和我。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Nhà tôi có ba người: bố, mẹ và tôi.', 'Nhà tôi có bốn người.', 'Tôi có một người anh trai.', 'Bố mẹ tôi đều là giáo viên.'],
          k: 0, e: '三口人 = ba người; 爸爸、妈妈和我 = bố, mẹ và tôi.' },
        { t: 'listen', a: '现在十点半。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Bây giờ là 10 giờ 30.', 'Bây giờ là 10 giờ 15.', 'Bây giờ là 12 giờ 30.', 'Bây giờ là 10 giờ kém 15.'],
          k: 0, e: '十点 = 10 giờ; 半 = nửa (30 phút): 十点半 = 10 giờ 30.' },
        { t: 'listen', a: '我想喝水。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Tôi muốn uống nước.', 'Tôi muốn ăn cơm.', 'Tôi muốn mua hoa.', 'Tôi muốn đi ngủ.'],
          k: 0, e: '喝 = uống; 水 = nước; 想 = muốn.' },
        { t: 'listen', a: '今天很冷，请多穿点儿衣服。', q: 'Nghe và chọn nội dung đúng.',
          o: ['Hôm nay lạnh, hãy mặc thêm quần áo.', 'Hôm nay nóng, hãy cởi áo ra.', 'Hôm nay mưa, hãy mang ô.', 'Hôm nay đẹp, hãy đi chơi.'],
          k: 0, e: '冷 = lạnh; 多穿点儿衣服 = mặc thêm chút áo; 请… = hãy/xin hãy…' }
      ]
    },
    vocab3: {
      questions: [
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">中国</span>',
          o: ['Zhōngguó', 'Zhōngguō', 'Zhòngguó', 'Zōngguó'], k: 0,
          e: '中国 = Zhōngguó: 中 zhōng (thanh 1) + 国 guó (thanh 2).' },
        { t: 'pinyin', q: 'Chọn phiên âm đúng của <span class="zh">老师</span>',
          o: ['lǎoshī', 'lǎoshí', 'láoshī', 'lǎoshì'], k: 0,
          e: '老师 = lǎoshī: 老 lǎo (thanh 3) + 师 shī (thanh 1).' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “học sinh”',
          o: ['学生', '学习', '先生', '学校'], k: 0,
          e: '学生 xuésheng = học sinh; 学习 = học tập; 先生 = thầy/ông; 学校 = trường học.' },
        { t: 'hanzi', q: 'Chọn chữ Hán có nghĩa là “tháng”',
          o: ['月', '日', '年', '天'], k: 0,
          e: '月 yuè = tháng; 日 rì = ngày; 年 nián = năm; 天 tiān = ngày/trời.' },
        { t: 'vocab', q: '他___一个弟弟，没有妹妹。',
          o: ['有', '是', '在', '叫'], k: 0,
          e: '有 = có: 他有一个弟弟 = anh ấy có một em trai; 没有妹妹 = không có em gái.' }
      ]
    },
    grammar3: {
      questions: [
        { t: 'grammar', q: 'Câu nào đúng: “Tôi không đói.”',
          o: ['我不饿。', '不我饿。', '我饿不。', '我没饿。'], k: 0,
          e: 'Phủ định tính từ bằng 不 đặt trước tính từ: 不饿 = không đói.' },
        { t: 'grammar', q: 'Chọn lượng từ đúng: 一___桌子',
          o: ['张', '本', '只', '件'], k: 0,
          e: '桌子 dùng lượng từ 张 (vật mỏng, phẳng); 本 dùng cho sách; 只 cho con vật; 件 cho áo, việc.' },
        { t: 'grammar', q: 'Điền từ: 你___中国人吗？',
          o: ['是', '有', '在', '叫'], k: 0,
          e: 'Câu hỏi “A 是 B 吗？”: 你是中国人吗？= Bạn là người Trung Quốc phải không?' },
        { t: 'grammar', q: 'Câu nào đúng để hỏi “Bạn có khỏe không?”',
          o: ['你好吗？', '你吗好？', '吗你好？', '你好不吗？'], k: 0,
          e: '你好吗？= Bạn có khỏe không? 吗 đặt ở cuối câu để tạo câu hỏi.' }
      ]
    }
  }
};
