# Tiếng Trung AnnaNguyen — Thi thử HSK 1 → 9 & Học HSK+ (HSK 3.0)

Website tĩnh (HTML + CSS + JavaScript thuần, **không cần build, không cần backend**) của **Tiếng Trung AnnaNguyen**. Dự án gồm hai phần chạy chung một thương hiệu:

1. **Kho thi thử HSK 1–9** (giữ nguyên luồng làm bài các trang cũ, mở rộng thêm bộ đề): làm đề theo cấp độ, chấm điểm, xem giải thích và lưu lịch sử.
2. **Học phần HSK+ (HSK 3.0)**: giao diện menu chọn mục, lộ trình 3 bậc – 9 cấp, 19 bài học có hướng dẫn, từ vựng, ngữ pháp, hội thoại, bài tập tương tác, kiểm tra trình độ 24 câu 7 dạng, ôn tập cách quãng (SRS) và cẩm nang phương pháp học.

Toàn bộ chạy offline, kể cả mở trực tiếp bằng `file://`. Chỉ cần đẩy lên GitHub và bật GitHub Pages là chạy.

## Tính năng thi thử HSK 1–9

- **9 cấp độ HSK** (HSK 1 → HSK 9), mỗi cấp có bộ câu hỏi riêng theo độ khó và từ vựng tương ứng.
- **27 bộ đề biến thể “Đề 2”** (3 bộ mỗi cấp, tổng 122 câu trắc nghiệm tự chấm): `listening2`, `vocab2`, `grammar2`, `reading2`, `translation2` tùy cấp. Các bộ này hiển thị cùng bộ đề gốc ở trang cấp độ, có tiến độ lưu riêng và **không** bị gom vào đề thi thử tổng hợp `full`.
- **Nhiều dạng bài tập ở mọi cấp độ**:
  - 听力 Nghe hiểu — audio đọc bằng giọng tiếng Trung (Web Speech API, không cần file mp3)
  - 拼音 Pinyin — chọn phiên âm đúng
  - 汉字 Chữ Hán — nhận diện chữ Hán
  - 词汇 Từ vựng — điền từ vào chỗ trống
  - 语法 Ngữ pháp — trật tự câu, cấu trúc trọng tâm
  - 阅读 Đọc hiểu — đoạn văn kèm câu hỏi
  - 成语 Thành ngữ, 近义词 Phân biệt gần nghĩa
  - 病句 Sửa lỗi câu
  - 翻译 Dịch thuật (Việt ↔ Trung)
  - 写作 Viết luận (có bài mẫu để tự chấm)
- **Đề thi thử tổng hợp** cho từng cấp, đếm ngược thời gian như thi thật, tự nộp khi hết giờ.
- **Chấm điểm tức thì**: điểm %, kết quả theo từng dạng bài, nhận xét Đạt/Chưa đạt (ngưỡng 60%).
- **Xem lại đáp án**: giải thích chi tiết từng câu, lọc câu sai / câu đúng, transcript câu nghe.
- **Luyện lại câu sai** chỉ với những câu làm sai trong lần vừa rồi.
- **Lưu tiến độ** (điểm cao nhất, lịch sử làm bài) trong `localStorage` — không cần tài khoản, không gửi dữ liệu đi đâu.
- **Giao diện sáng/tối**, **bật/tắt phiên âm**, điều hướng bằng bàn phím (`1–4` chọn đáp án, `←` `→` chuyển câu, `P` nghe lại), responsive trên điện thoại.

## Học HSK+ (HSK 3.0)

- **Trang học `hoc.html`** – giao diện **menu chọn mục** dễ thao tác:
  - Khu vực **menu học tập 8 ô** gồm 5 ô mở panel ngay trong trang (Tổng quan, Lộ trình HSK 3.0, Thư viện bài học, Kiểm tra trình độ, Cách học ở đây) và 3 ô mở trang liên quan (Ôn tập từ vựng, Phương pháp học, Thi thử HSK).
  - **5 panel** chuyển qua lại bằng click hoặc hash (`#overview`, `#roadmap`, `#library`, `#placement`, `#guide`; vẫn hỗ trợ neo cũ `#why`, `#how`, `#menu`), có nút **← Chọn mục khác** quay lại menu, hỗ trợ `hashchange`/`popstate` để nút Back của trình duyệt hoạt động.
  - **Tổng quan**: thẻ “Học tiếp” gợi ý bài kế tiếp, kết quả kiểm tra trình độ gần nhất và tiến độ theo từng nhóm cấp.
  - **Lộ trình 3 bậc – 9 cấp** tương tác (Sơ cấp HSK 1–3, Trung cấp HSK 4–6, Cao cấp HSK 7–9) kèm bảng khối lượng từ vựng, chữ Hán đọc/viết, ngữ pháp, ghi chú phân biệt HSK 3.0 với chuẩn cũ GF 0025-2021 và tiến độ học phần ở từng cấp.
  - **Thư viện bài học**: lọc theo cấp/nhóm cấp (8 chip: tất cả + 7 nhóm), hiển thị 19 bài kèm trạng thái hoàn thành và mở thẳng `bai-hoc.html?bai=…`.
  - **Cách học ở đây**: 6 nguyên tắc thiết kế học phần và 5 bước học một bài.
  - **Kiểm tra đầu vào 24 câu – 7 dạng câu**: chia 4 dải HSK 1–2 / 3–4 / 5–6 / 7–9, gồm Trắc nghiệm, Gõ pinyin, Điền từ, Sắp xếp câu, Chọn nhiều đáp án, Phát hiện lỗi ngữ pháp, Đọc hiểu. Chấm ngay sau từng câu kèm giải thích, xem lại câu sai, làm lại; thang gợi ý: ≤4 câu → HSK 1, ≤8 → HSK 2, ≤11 → HSK 3, ≤14 → HSK 4, ≤17 → HSK 5, ≤20 → HSK 6, >20 → HSK 7–9. Kết quả lưu vào máy và tương thích dữ liệu kiểm tra cũ (7/9 câu).
- **Bài học `bai-hoc.html?bai=<id>`** (ví dụ `bai-hoc.html?bai=1-0`):
  - Mục tiêu, thời lượng ước tính, hướng dẫn lý thuyết, mẹo ghi nhớ, từ vựng (chữ Hán – pinyin tô màu thanh điệu – nghĩa – ví dụ có audio), ngữ pháp (công thức, giải thích, ví dụ, lỗi thường gặp), hội thoại (nếu có).
  - **Bài tập tương tác 5 dạng**: trắc nghiệm, nghe chọn đáp án, điền từ, gõ pinyin, sắp xếp câu. Có giải thích sau mỗi câu, làm lại câu sai; đạt **≥ 70%** mới đánh dấu hoàn thành bài.
  - Công cụ chỉnh cỡ chữ đọc, nút in, mục lục neo trong bài, điều hướng bài trước/bài sau.
- **Ôn tập từ vựng `luyen-tap.html`**:
  - Hệ thống lặp lại cách quãng kiểu Leitner **7 hộp**: 10 phút → 1 ngày → 3 ngày → 7 ngày → 15 ngày → 30 ngày → 60 ngày.
  - Chọn phạm vi theo cấp (tất cả hoặc từng nhóm HSK 1, 2, 3, 4, 5, 6, 7–9) và số thẻ mỗi phiên (10/20/30).
  - **4 chế độ**: thẻ ghi nhớ (Chưa nhớ / Nhớ / Dễ), trắc nghiệm nghĩa, nghe chọn chữ Hán, gõ pinyin (không bắt buộc dấu).
  - Thống kê số từ đã học, đến hạn hôm nay, từ mới, độ chính xác; chuỗi ngày học; tổng kết phiên và ôn lại các từ chưa nhớ. Có tùy chọn ôn thêm thẻ chưa đến hạn khi thiếu thẻ.
- **Cẩm nang phương pháp `phuong-phap.html`**:
  - 11 mục nội dung: 4 trụ cột học tập, lộ trình 3 bậc, phát âm & thanh điệu, từ vựng & SRS, chữ Hán & bộ thủ, ngữ pháp, 4 kỹ năng, chiến lược thi HSK 3.0 (cấu trúc đề tham khảo), kế hoạch 30/45/60 phút mỗi ngày, câu hỏi thường gặp, checklist thực hành.
  - Mục lục tự sinh, thanh tiến độ đọc, mục đang đọc được đánh dấu; checklist tự lưu vào máy, có nút đặt lại.
- **Đồng bộ giao diện**: dùng chung header/footer, sáng/tối, ẩn/hiện pinyin, giọng đọc TTS; trên điện thoại có thanh điều hướng dưới (Học · Ôn tập · Phương pháp · Thi thử). Liên kết chéo giữa học phần mới và kho thi thử cũ được giữ ở cả header, footer và trang chủ.

## Nội dung hiện có

### Kho thi thử HSK 1–9

Tổng cộng **385 câu hỏi** trong kho (**379 câu tự chấm** + **6 bài viết tự luận** có bài mẫu), **11 dạng bài**:
- **263 câu của các bộ gốc** (257 câu tự chấm + 6 bài viết), giữ nguyên như trước khi nâng cấp.
- **122 câu thuộc 27 bộ biến thể “Đề 2”** (3 bộ mỗi cấp, tất cả đều trắc nghiệm tự chấm).

| Cấp độ | Từ vựng | Câu hỏi trong kho (gốc + Đề 2) | Các bộ đề gốc | Đề tổng hợp `full` (chỉ từ bộ gốc) |
| --- | --- | --- | --- | --- |
| HSK 1 | 150 | 42 (29 + 13) | Nghe · Từ vựng (Pinyin, Hán tự) · Ngữ pháp · Đọc hiểu | 29 |
| HSK 2 | 300 | 42 (29 + 13) | Nghe · Từ vựng (Pinyin, Hán tự) · Ngữ pháp · Đọc hiểu | 29 |
| HSK 3 | 600 | 42 (29 + 13) | Nghe · Từ vựng (Pinyin, Hán tự) · Ngữ pháp · Đọc hiểu | 29 |
| HSK 4 | 1 200 | 44 (30 + 14) | Nghe · Từ vựng · Ngữ pháp · Đọc hiểu · **Viết** | 30 (29 tự chấm + 1 bài viết) |
| HSK 5 | 2 500 | 45 (31 + 14) | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết** | 31 (30 tự chấm + 1 bài viết) |
| HSK 6 | 5 000 | 45 (31 + 14) | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết** | 31 (30 tự chấm + 1 bài viết) |
| HSK 7 | 7 000 | 41 (28 + 13) | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết luận** | 28 (27 tự chấm + 1 bài viết) |
| HSK 8 | 9 000 | 42 (28 + 14) | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết luận** | 28 (27 tự chấm + 1 bài viết) |
| HSK 9 | 11 000 | 42 (28 + 14) | Nghe · Từ vựng (thành ngữ, gần nghĩa) · Ngữ pháp (sửa lỗi câu) · Đọc hiểu · **Dịch** · **Viết luận** | 28 (27 tự chấm + 1 bài viết) |

Phân bổ **27 bộ biến thể mới (122 câu)** – hiển thị cùng bộ gốc ở trang cấp độ, lưu tiến độ riêng theo khóa `cấp:bộ-đề`:

| Cấp độ | Bộ biến thể “Đề 2” (số câu) | Tổng câu biến thể |
| --- | --- | --- |
| HSK 1–3 (mỗi cấp) | Nghe `listening2` 4 · Từ vựng `vocab2` 5 · Ngữ pháp `grammar2` 4 | 13 / cấp |
| HSK 4 | Từ vựng `vocab2` 4 · Ngữ pháp `grammar2` 4 · Đọc hiểu `reading2` 6 | 14 |
| HSK 5–6 (mỗi cấp) | Từ vựng `vocab2` 4 · Đọc hiểu `reading2` 6 · Dịch thuật `translation2` 4 | 14 / cấp |
| HSK 7 | Từ vựng `vocab2` 4 · Đọc hiểu `reading2` 5 · Dịch thuật `translation2` 4 | 13 |
| HSK 8–9 (mỗi cấp) | Từ vựng `vocab2` 4 · Đọc hiểu `reading2` 6 · Dịch thuật `translation2` 4 | 14 / cấp |

> Mỗi cấp còn có thêm bộ **Thi thử tổng hợp** (`full`) tính giờ như thi thật: gom toàn bộ câu tự chấm của **các bộ gốc** (không lấy câu từ bộ biến thể) và thêm bài viết tự chấm nếu cấp đó có. Điểm cao nhất lưu ở khóa `hsk.best.v1` dạng `cấp:bộ-đề` (mỗi bộ đề một khóa riêng); lịch sử làm bài lưu tối đa 40 lượt gần nhất trong `hsk.history.v1`.

### Học phần HSK+ (mới)

Hiện có **19 bài học**, **302 từ vựng** (kèm pinyin, nghĩa, ví dụ, mẹo nhớ) và **183 câu bài tập** (95 trắc nghiệm, 49 điền từ, 18 sắp xếp câu, 17 nghe chọn đáp án, 4 gõ pinyin).

| Nhóm | Số bài | Nội dung chính |
| --- | --- | --- |
| HSK 1 | 9 | Nhập môn Pinyin & thanh điệu; chào hỏi, giới thiệu bản thân; số đếm, ngày tháng, thời gian; gia đình; ăn uống & mua sắm; sở thích & sinh hoạt; nhà ở & vị trí; hỏi đường & phương tiện; ôn tập HSK 1 |
| HSK 2 | 3 | So sánh & miêu tả; kể trải nghiệm; sức khỏe, thời tiết & kế hoạch |
| HSK 3 | 3 | Bổ ngữ kết quả & xu hướng; câu 把, câu 被 & so sánh mở rộng; kết nối câu & trình bày ý kiến |
| HSK 4 | 1 | Lập luận & trình bày quan điểm |
| HSK 5 | 1 | Thành ngữ & sắc thái từ vựng |
| HSK 6 | 1 | Viết ứng dụng & nghị luận |
| HSK 7–9 | 1 | Dịch thuật & diễn ngôn học thuật |

> Đây là bộ bài học mẫu đang được biên soạn tiếp cho đủ các cấp; số liệu từ vựng, ngữ pháp và cấu trúc đề tham khảo đề cương HSK 3.0 công bố tháng 11/2025 (áp dụng từ tháng 7/2026), có thể được điều chỉnh — hãy kiểm tra thông báo chính thức của đơn vị tổ chức thi trước kỳ thi.

## Chạy thử trên máy

Không cần cài gì. Mở trực tiếp các file HTML bằng trình duyệt (hoặc chạy một static server bất kỳ):

| Trang | Mục đích |
| --- | --- |
| `index.html` | Trang chủ thi thử, chọn cấp độ, lịch sử làm bài |
| `level.html?level=1` | Danh sách bộ đề của một cấp (bộ gốc + bộ biến thể “Đề 2” + đề tổng hợp) |
| `exam.html?level=1&set=vocab` | Làm bài thi thử (đổi `set` thành `listening2`, `vocab2`, `grammar2`, `reading2`, `translation2` hoặc `full`) |
| `hoc.html` | Trang chủ học phần HSK+ dạng menu chọn mục: tổng quan, lộ trình, thư viện, kiểm tra trình độ, cách học |
| `hoc.html#library` | Mở thẳng một panel: `#overview`, `#roadmap`, `#library`, `#placement`, `#guide` (neo cũ `#why`, `#how` mở panel Cách học ở đây; `#menu` cuộn về menu) |
| `bai-hoc.html?bai=1-0` | Học một bài (bỏ `?bai=` sẽ mặc định bài `1-0`) |
| `luyen-tap.html` | Ôn tập từ vựng theo SRS |
| `phuong-phap.html` | Cẩm nang phương pháp học |

Nếu dùng static server:

```bash
# Python 3
python -m http.server 8000
# rồi mở http://localhost:8000
```

> Lưu ý: giọng đọc tiếng Trung phụ thuộc vào giọng TTS có sẵn trên thiết bị (Chrome/Edge trên Windows, macOS, Android thường có sẵn). Nếu máy không có giọng Trung, câu nghe sẽ tự hiện chữ Hán để đọc thay. Toàn bộ trang chạy được offline qua `file://`, không dùng CDN hay thư viện ngoài.

## Đưa lên GitHub Pages

### Cách 1 — Dùng giao diện web GitHub

1. Tạo repository mới trên GitHub, ví dụ `tieng-trung-annanguyen`.
2. Ở trang repo chọn **Add file → Upload files**, kéo thả toàn bộ thư mục dự án (gồm các file `.html`, thư mục `assets/`, file `.nojekyll`…). Lưu ý file `.nojekyll` là file ẩn, nếu trang web tải không đúng hãy tạo lại bằng tay (nội dung để trống).
3. Vào **Settings → Pages**.
4. Mục **Build and deployment → Source** chọn **Deploy from a branch**.
5. Chọn branch `main`, thư mục `/ (root)` → **Save**.
6. Sau 1–2 phút, website sẽ có tại `https://<tên-tài-khoản>.github.io/tieng-trung-annanguyen/`.

### Cách 2 — Dùng Git (dòng lệnh)

```bash
git init
git add .
git commit -m "Tieng Trung AnnaNguyen: HSK 1-9 mock tests + HSK+ learning"
git branch -M main
git remote add origin https://github.com/<tên-tài-khoản>/tieng-trung-annanguyen.git
git push -u origin main
```

Sau đó bật Pages như bước 3–6 ở trên.

> Nếu đặt repo tên `<tên-tài-khoản>.github.io` thì web sẽ chạy ngay ở địa chỉ gốc. Tất cả đường dẫn trong dự án đều là đường dẫn tương đối nên chạy được ở cả hai trường hợp.

## Cấu trúc thư mục

```
.
├── index.html              # Trang chủ thi thử: chọn cấp độ, dạng bài, lịch sử
├── level.html              # Trang chi tiết một cấp độ: các bộ đề
├── exam.html               # Trình làm bài thi thử (intro → làm bài → kết quả)
├── hoc.html                # Trang chủ học phần HSK+: menu 8 ô, 5 panel, kiểm tra trình độ 24 câu
├── bai-hoc.html            # Trang học một bài (đọc ?bai=<id>)
├── luyen-tap.html          # Ôn tập từ vựng SRS
├── phuong-phap.html        # Cẩm nang phương pháp học
├── assets/
│   ├── css/
│   │   ├── style.css       # Giao diện chung + trang thi thử, responsive, dark mode
│   │   └── learn.css       # Giao diện riêng học phần HSK+ (prefix learn-*, l-*, menu, panel, placement)
│   ├── js/
│   │   ├── core.js         # Tiện ích chung: storage, theme, TTS, header/footer, metadata bộ đề (SETS/SET_ORDER), buildFull
│   │   ├── home.js         # Trang chủ thi thử
│   │   ├── level.js        # Trang cấp độ: bộ đề gốc, bộ biến thể Đề 2 và đề tổng hợp
│   │   ├── exam.js         # Bộ máy thi: đếm giờ, chấm điểm, xem lại, luyện câu sai
│   │   ├── learn-core.js   # Lõi học phần: window.Learn (SRS, chấm bài, TTS, điều hướng, lưu kết quả)
│   │   ├── learn-home.js   # hoc.html: menu/panel/hash, tổng quan, lộ trình, thư viện, kiểm tra trình độ 24 câu
│   │   ├── lesson.js       # Trình học & chấm bài tập của bai-hoc.html
│   │   ├── practice.js     # Phiên ôn tập SRS của luyen-tap.html
│   │   └── method.js       # Nội dung + TOC + tiến độ đọc + checklist của phuong-phap.html
│   └── data/
│       ├── hsk1.js … hsk9.js      # Ngân hàng câu hỏi thi thử từng cấp độ (bộ gốc + bộ biến thể Đề 2)
│       └── lessons/
│           └── 1-0.js … 7-1.js    # 19 file bài học HSK+ (mỗi bài một file)
├── .nojekyll               # Bỏ qua Jekyll khi deploy GitHub Pages
├── LICENSE                 # MIT
└── README.md
```

## Thêm / sửa câu hỏi thi thử

Mỗi cấp độ nằm trong một file `assets/data/hskN.js`. Cấu trúc:

```js
window.HSK_DATA = window.HSK_DATA || {};
window.HSK_DATA[1] = {
  passages: {                    // đoạn văn dùng chung, tham chiếu bằng '@tên'
    p1: { zh: '…', py: '…phiên âm…' }
  },
  sets: {
    listening:  { questions: [ /* … */ ] },
    vocab:      { questions: [ /* … */ ] },
    grammar:    { questions: [ /* … */ ] },
    reading:    { questions: [ /* … */ ] },
    translation:{},              // tuỳ cấp độ
    writing:    {},              // tuỳ cấp độ
    // Bộ biến thể “Đề 2” (tuỳ cấp độ; không lọt vào full):
    listening2: { questions: [ /* … */ ] },
    vocab2:     { questions: [ /* … */ ] },
    grammar2:   { questions: [ /* … */ ] },
    reading2:   { questions: [ /* … */ ] },
    translation2: { questions: [ /* … */ ] }
  }
};
```

Các trường của một câu hỏi:

| Trường | Ý nghĩa |
| --- | --- |
| `t` | Loại câu: `listen`, `pinyin`, `hanzi`, `vocab`, `grammar`, `reading`, `idiom`, `synonym`, `translation`, `error`, `writing` |
| `q` | Đề bài (cho phép HTML, ví dụ `<span class="zh">…</span>`) |
| `o` | Mảng đáp án (có thể chứa HTML) |
| `k` | Chỉ số đáp án đúng (bắt đầu từ 0) |
| `e` | Giải thích đáp án |
| `a` | Câu tiếng Trung dùng cho audio (`listen`) |
| `p` | Đoạn văn: chuỗi trực tiếp hoặc `'@p1'` trỏ tới `passages.p1` |
| `pp` | Phiên âm đoạn văn (khi `p` là chuỗi trực tiếp) |
| `py` | Phiên âm của câu hỏi (hiện khi bật 拼音) |
| `m` | `1` nếu là câu tự luận (không tự chấm, không tính điểm) |
| `sample`, `min`, `ph` | Bài mẫu, yêu cầu độ dài, gợi ý cho câu `writing` |

Thêm bộ đề mới: thêm khóa vào `sets` (các khóa gốc: `listening`, `vocab`, `grammar`, `reading`, `translation`, `writing`; các khóa biến thể “Đề 2”: `listening2`, `vocab2`, `grammar2`, `reading2`, `translation2`). `full` **không** nằm trong `sets` mà luôn được tự sinh bởi `HSK.buildFull(level)` từ **6 bộ gốc** (cộng bài viết tự chấm nếu có); câu trong bộ biến thể không bao giờ lọt vào đề tổng hợp. Để bộ đề mới hiển thị đúng thứ tự ở `level.html`, thêm metadata vào `SETS` và khóa vào `SET_ORDER` trong `assets/js/core.js`; tiến độ lưu theo `cấp:khóa-bộ-đề` nên không ảnh hưởng dữ liệu cũ. Đáp án trắc nghiệm được đảo thứ tự ngẫu nhiên mỗi lần làm bài.

Meta cấp độ (tên, mô tả, màu, số từ vựng) nằm ở đầu `assets/js/core.js` trong `LEVELS`; thời gian làm đề tổng hợp nằm ở `FULL_MINUTES` trong `assets/js/exam.js`.

## Thêm / sửa bài học HSK+

- Mỗi bài là một file trong `assets/data/lessons/<id>.js`, gán vào `window.HSK_LESSONS['<id>']`. Hiện có 19 file từ `1-0.js` đến `7-1.js`.
- Trang `bai-hoc.html`, `luyen-tap.html`, `hoc.html` nạp **tường minh** từng file bài học bằng thẻ `<script src="assets/data/lessons/…">` (không dùng `fetch` để vẫn chạy được qua `file://`). Khi thêm bài mới, hãy thêm thẻ `<script>` vào cả ba trang trước thẻ script xử lý (`lesson.js`, `practice.js`, `learn-home.js`).
- Các trường chính của một bài:
  - `id`, `level`, `order`, `kind`, `title`, `zh`, `goal`, `minutes`, `objectives[]`.
  - `guide`: mảng `{ h, p }` (tiêu đề mục và HTML lý thuyết).
  - `memory[]`: mẹo nhớ; `vocab[]`: `{ w, py, vi, pos, tip, ex: { zh, py, vi } }`.
  - `grammar[]`: `{ title, pattern, explain, examples: [{ zh, py, vi }], mistake }`.
  - `dialogue`: `null` hoặc `{ … lines: [{ who, zh, py, vi }] }`.
  - `exercises[]`: mỗi câu có `type`, `q`, `explain` và dữ liệu tùy dạng:
    - `choice`: `options[]`, `answer` (chỉ số đáp án đúng)
    - `listen`: `audio` (chữ Hán đọc bằng TTS), `options[]`, `answer`
    - `fill`: `accept[]`, `answer`, có thể có `hint`, `zh`
    - `pinyin`: `show`, `answer`, `explain`
    - `order`: `tokens[]`, `accept[0]` (câu đúng), `explain`
- Nội dung bài học và thuật toán chấm nằm ở `assets/js/learn-core.js` (`window.Learn`: SRS, `checkAnswer`, `checkPinyin`, `normZh/tonePinyin`, TTS…); giao diện riêng của học phần nằm ở `assets/css/learn.css`.

## Ghi chú kỹ thuật

- **Không phụ thuộc thư viện ngoài**, không gọi mạng, không analytics — chạy tốt offline, kể cả mở bằng `file://`.
- **Audio** dùng `window.speechSynthesis` với giọng `zh-CN`; tự chọn giọng Trung nếu máy có nhiều giọng.
- **Dữ liệu thi thử** nằm trong `localStorage` của trình duyệt: `hsk.best.v1` (điểm cao nhất), `hsk.history.v1` (lịch sử làm bài), `hsk.prefs.v1` (giao diện sáng/tối, pinyin, tốc độ đọc).
- **Dữ liệu học phần HSK+** nằm trong `localStorage`: `hsk.learn.v1` (bài đã hoàn thành, tiến độ SRS từng từ, thống kê ngày học, chuỗi ngày, kết quả kiểm tra trình độ 24 câu dạng `{score,total,level,ts,version:2}` — vẫn đọc được kết quả kiểm tra cũ 7/9 câu, checklist phương pháp) và `hsk.learn.readfs.v1` (cỡ chữ đọc trong bài học).
- **Điều hướng panel ở `hoc.html`**: chuyển panel bằng click hoặc hash (`#overview`, `#roadmap`, `#library`, `#placement`, `#guide`, ánh xạ `#why`/`#how` → `guide`, `#menu` → `overview` và cuộn về menu); dùng `history.pushState` khi có hỗ trợ, fallback `location.hash`, lắng nghe `hashchange`/`popstate`; nút **← Chọn mục khác** quay lại menu. Mở `hoc.html#library` luôn đặt lại bộ lọc về “Tất cả”.
- Nút **“Xóa dữ liệu”** ở trang chủ sẽ xóa điểm cao nhất, lịch sử làm bài và tiến độ học HSK+ (`hsk.learn.v1`); không xóa tùy chọn giao diện/cỡ chữ.
- Nội dung câu hỏi thi thử và bài học HSK+ được biên soạn theo khung từ vựng – ngữ pháp từng cấp HSK; đây là tài liệu học tập tham khảo, không phải đề thi chính thức.

## Giấy phép

MIT — xem [LICENSE](LICENSE).
