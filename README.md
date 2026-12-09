# X.E Việt Nam – Web quản lý điều vận & đặt vé (bản React)

Bản React của thiết kế **VTHK – Redesign quản lý XE Vietnam**, dựng theo design system **CPN – Material 3**.
Mọi màn chạy được: giao diện, dữ liệu mẫu và các thao tác (đặt vé, sửa, huỷ, lọc, mở hộp thoại…) giống hệt bản thiết kế trên canvas.

- Canvas thiết kế (xem và bấm thử): https://claude.ai/artifact/JGzjYUJ6D2eSQKavu3FMWi
- Màn hình mục tiêu: **1366 × 768**. Các màn danh sách và báo cáo dài thì cuộn dọc.

> Đây là **prototype giao diện**. Dữ liệu là dữ liệu mẫu nằm ngay trong từng màn, chưa có API. Khi triển khai, giữ giao diện và hành vi,
> thay phần dữ liệu mẫu bằng dữ liệu thật.

## Chạy thử

Cần Node.js 18 trở lên.

```bash
npm install
npm run dev        # chạy tại http://localhost:5173
npm run build      # build ra thư mục dist/ (web tĩnh, đặt lên server nào cũng chạy)
npm run preview    # xem thử bản build
```

Điều hướng bằng hash: `#/Main`, `#/DatHopDong`, ... (không cần cấu hình server).

Thư mục `dist/` trong gói là bản build sẵn. Muốn xem nhanh thì đặt thư mục này lên một server tĩnh bất kỳ, ví dụ `npx serve dist`.

## Cấu trúc thư mục

```
public/
  ds/cpn-m3/components/bundle.css   CSS component của design system CPN – Material 3 (m-btn, m-field, m-table, m-status…)
  ds/cpn-m3/tokens.json             Token gốc của design system (màu, chữ, bo góc, đổ bóng)
  theme.css                         Biến màu/chữ theme sáng dùng chung (--primary, --surface-…, --corner-…)
  nav.css                           Sidebar (rail nền xanh, menu xổ)
  logo-xe.png, logo-xe-mark.png     Logo đầy đủ / biểu tượng logo
src/
  main.jsx, App.jsx                 Khởi động app, điều hướng theo hash
  routes.js                         Bảng đường dẫn -> màn
  dc/runtime.js                     Runtime nhỏ: state đồng bộ cho từng màn + hàm phụ cho template
  pages/<Màn>.jsx                   Mỗi màn 1 file
  pages/<Màn>.css                   CSS riêng của màn (chỉ nạp khi màn đang mở)
  pages/AppNav.jsx                  Sidebar dùng chung cho mọi màn
design-source/                      File thiết kế gốc (.dc.html) để đối chiếu, không dùng khi chạy
```

### Đọc một file màn

Mỗi file `pages/<Màn>.jsx` có 3 phần:

1. **Dữ liệu mẫu và hằng số** (đầu file): danh sách tuyến, lộ, xe, khách, vé… Đây là phần cần thay bằng API.
2. **`class Component extends DCLogic`**: toàn bộ state và xử lý của màn.
   - `this.state` / `this.setState(...)`: state của màn, cập nhật đồng bộ (đọc lại ngay được sau khi set).
   - `renderVals()`: tính mọi thứ màn cần hiển thị và trả về một object gồm dữ liệu và các hàm xử lý sự kiện (`onClick`, `onChange`…).
3. **JSX** (cuối file): giao diện. Biến `v` là object `renderVals()` trả về.
   - `$L(list).map(...)`: lặp danh sách.
   - `$B(x) && (...)`: hiện khi điều kiện đúng.
   - `$T(x)`: in giá trị (null thành rỗng).
   - `$css("...")`: đổi chuỗi style sang object.

Có thể tách dần mỗi màn thành component nhỏ và hook theo quy ước của dự án. Giữ class CSS và token màu để giao diện không đổi.

## Danh sách màn

| Nhóm sidebar | Màn | Đường dẫn | File |
|---|---|---|---|
| Vận hành | Bảng điều chuyến | `#/Main` | `Main.jsx` |
| Vận hành | Lệnh điều xe | `#/LenhDieuXe` | `LenhDieuXe.jsx` |
| Hợp đồng | Đặt hợp đồng (sơ đồ ghế) | `#/DatHopDong` | `DatHopDong.jsx` |
| Hợp đồng | Hợp đồng đã đặt | `#/HopDongDaDat` | `HopDongDaDat.jsx` |
| Xe TC | Xe trung chuyển (xếp chuyến) | `#/XeTC` | `XeTC.jsx` |
| Xe TC | Danh sách chuyến trung chuyển | `#/DanhSachChuyenTC` | `DanhSachChuyenTC.jsx` |
| Xe TC | Danh sách khách đã trung chuyển | `#/DanhSachKhachTC` | `DanhSachKhachTC.jsx` |
| Báo cáo | Báo cáo tổng hợp (biểu đồ + bảng, xuất .xlsx) | `#/BaoCaoTongHop` | `BaoCaoTongHop.jsx` |
| Phương tiện | Quản lý phương tiện | `#/PhuongTien` | `PhuongTien.jsx` |
| Nhân viên | Danh sách nhân viên | `#/NhanVien` | `NhanVien.jsx` |
| Nhân viên | Nhóm quyền | `#/NhomQuyen` | `NhomQuyen.jsx` |
| Nhân viên | Phiên đăng nhập & thiết bị | `#/PhienDangNhap` | `PhienDangNhap.jsx` |
| Khách hàng | Đánh giá khách hàng | `#/DanhGiaKhachHang` | `DanhGiaKhachHang.jsx` |
| Khách hàng | Hợp đồng huỷ hoàn tiền | `#/HopDongHuyHoanTien` | `HopDongHuyHoanTien.jsx` |
| Thiết lập | Thiết lập bảng điều chuyến | `#/ThietLapBangDieuChuyen` | `ThietLapBangDieuChuyen.jsx` |
| Thiết lập | Thiết lập tuyến & lộ trình | `#/ThietLapTuyen` | `ThietLapTuyen.jsx` |
| Thiết lập | Thiết lập giờ vàng | `#/ThietLapGioVang` | `ThietLapGioVang.jsx` |
| Thiết lập | Thiết lập điểm đón trả | `#/ThietLapDiem` | `ThietLapDiem.jsx` |
| (mẫu) | Hộp sửa thông tin chuyến | `#/BangTai-SuaChuyen` | `BangTaiSuaChuyen.jsx` |
| (mẫu) | Form đặt hợp đồng (bản cũ) | `#/DatHopDong-Form` | `DatHopDongForm.jsx` |

Các mục báo cáo khác trong sidebar (lượt chạy lái xe, lượt chạy xe…) chưa có màn và sẽ được bổ sung sau.

## Giao diện & token

- Màu chính **#274EA1** (`--primary`). Cam thương hiệu **#FA7603** (`--tertiary-container`). Thành công **#376934** (`--success`).
  Màu nhạt dùng các token `*-container`. Không dùng mã màu cứng ngoài token.
- Font **Inter**. Icon **Material Symbols Outlined**, nạp từ Google Fonts trong `index.html`. Nếu môi trường không ra được internet thì tự host 2 font này.
- Nền khung app dùng `--surface-container`. Thẻ và bảng nền trắng (`--surface-container-lowest`).
- Sidebar dạng rail 72px, nền xanh `--primary`. Rê chuột hoặc focus vào nhóm thì xổ menu con.

## Quy tắc nghiệp vụ đã chốt

**Mạng tuyến**
- 6 tuyến, mỗi tuyến 6 lộ (đi và về với BC / HĐ / GA).
- Màn đặt vé xem từng lộ một.
- Khung giờ có cả khung lẻ 30 phút (07:30…).

**Đặt vé (Đặt hợp đồng)**
- Chỉ đặt được bằng cách **chọn đích danh 1 ghế** trên sơ đồ xe. Không có danh sách "chưa xếp xe".
- Đặt cho nhóm nhiều khách: khách đầu vào ghế được chọn, các khách sau vào các ghế trống kế tiếp **trên cùng xe**. Số khách tối đa bằng số ghế trống của xe.
- Số ghế và cách xếp hàng theo xe (cấu hình ở Phương tiện): hàng 4 ghế, xe từ 9 chỗ trở xuống thì hàng 3. Chuyến chưa gán xe tính 11 chỗ mặc định.
- Vé vàng chỉ dồn vào xe đầu của khung. Xe hết chỗ nghĩa là đã bán hết.
- **Thanh toán:** Lái xe thu tiền mặt / Chuyển khoản / Đại lý đã thu / Văn phòng đã thu.
  - Chọn *Chuyển khoản* thì vé ở trạng thái **Chưa nhận chuyển khoản (Chưa TT)** cho đến khi tiền về, sau đó là *Đã chuyển khoản (Đã TT)*.
  - Công nợ đại lý tính là đã thanh toán.
- **Menu ⋮ của từng xe:**
  - *Chốt khách*: so số khách trên sơ đồ với số khách thực tế nhập tay, báo khớp hoặc lệch. Sau khi chốt, thẻ xe gắn tag "Đã chốt N khách".
  - *Auto call*: gọi tự động cho khách trên xe.
  - *Tạo cảnh báo*: hiện dải cảnh báo màu cam đỏ trên thẻ xe, gỡ được.
  - *In giấy đi đường*: chỉ khi xe đã gán.
  - *Khoá chuyến*: không nhận đặt thêm, vé đã đặt giữ nguyên, mở khoá lại được.
- Xếp xe: chuyển khách giữa các xe trong khung. Khách sang xe mới vào ghế trống. Không lưu được nếu còn khách chưa có xe.

**Giờ vàng (Thiết lập giờ vàng)**
- Cấu hình theo tuyến, bật/tắt cho cả tuyến, áp dụng hằng ngày.
- Chọn lộ và khung giờ.
- Mức giảm theo số tiền hoặc phần trăm.
- Số vé vàng mỗi khung từ 1 đến 11, dồn vào xe đầu, ưu tiên khách đặt trước.

**Bảng điều chuyến (Thiết lập)**
- Mỗi lộ có giờ bắt đầu, giờ kết thúc, tần suất mở lốt (30 phút hoặc 1 tiếng) và số lốt mặc định mỗi khung.
- Lốt được sinh trước **45 ngày** (thiết lập được).
- Thay đổi áp dụng ngay từ hôm nay. Có thể áp dụng cấu hình cho các lộ khác.

**Lệnh điều xe**
- Chỉ áp dụng cho xe tuyến. Chọn biển số thì tự điền tuyến và tài xế.
- Không cho trùng giờ của cùng xe hoặc cùng tài xế.
- Kết thúc lệnh thì xe tự quay về tuyến cũ.
- Người có quyền thì được tạo lệnh.

**Xe trung chuyển**
- Điều hành tự sắp xếp, không chặn trùng giờ. Huỷ chuyến TC có hoàn tác.
- *Danh sách chuyến TC*: chỉ xem. Trạng thái: Chờ xuất bến / Đã huỷ. Chuyến chưa gán thì gán ở màn Xe TC.
- *Danh sách khách TC*: chỉ hiện khách đã được xếp chuyến TC.

**Huỷ & hoàn tiền**
- Huỷ trước giờ chạy **N tiếng** thì hoàn 100%, sau đó không hoàn. Mặc định N = 4, thiết lập được từ 1 đến 72.
- Số tiền hoàn bằng số tiền khách đã chuyển khoản thực tế, không tính phần giảm giá.
- Nguồn khách: Tổng đài, Mobile app, các đại lý.
- Xuất file chuyển tiền hàng loạt. Bỏ qua các vé chưa có tài khoản nhận hoàn.

**Báo cáo tổng hợp**
- Xem theo Tháng / Khoảng ngày / Năm, lọc theo tuyến. Có dạng biểu đồ và dạng bảng. Xuất file **.xlsx** (bộ ghi xlsx viết tay trong `BaoCaoTongHop.jsx`).
- *Ngày công TC* = tổng số ngày đi làm của các tài xế.
- *HSLĐ* = bình quân khách/lượt ÷ 11.
- Kỳ đang chạy dở thì so sánh theo bình quân ngày.

**Nhân viên & bảo mật**
- Nhân viên tự đặt mật khẩu ở lần đăng nhập đầu.
- Có vai trò *Lái xe TC*.
- Mỗi tài khoản được dùng **1 máy tính + 1 điện thoại**. Duyệt thiết bị mới thì thay thiết bị cùng loại.

**Đánh giá khách hàng**
- Đánh giá đến từ app khách, gồm 2 thời điểm: ngay sau khi đặt vé (trước chuyến đi) và sau chuyến đi.
- Có phản hồi từng đánh giá, phản hồi hàng loạt và mẫu phản hồi.

## Phần đang giả lập / chưa chốt

- **Thời gian "hiện tại" là giả lập.** Màn đặt vé đặt giờ hiện tại là 11:57 ngày 20/11/2026 (prop `now` của `DatHopDong`). Báo cáo lấy hôm nay là 07/12/2026.
- **In giấy đi đường, Auto call, xuất file chuyển tiền** hiện chỉ hiện thông báo. Mẫu giấy đi đường và kịch bản cuộc gọi chưa có.
- **Chưa chốt:**
  - chuyển vé sang khung khác có phải chọn ghế ở khung mới không;
  - cách xác nhận đã nhận tiền chuyển khoản (đối soát tự động hay bấm tay);
  - chốt khách bị lệch có bắt buộc ghi lý do không;
  - cảnh báo có gửi cho lái xe hoặc khách không;
  - khoá chuyến có chặn sửa, huỷ, chuyển vé không.
