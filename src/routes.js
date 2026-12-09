// Danh sách màn: đường dẫn #/<tên> -> component

import BangTaiSuaChuyen from './pages/BangTaiSuaChuyen.jsx';
import BaoCaoTongHop from './pages/BaoCaoTongHop.jsx';
import DanhGiaKhachHang from './pages/DanhGiaKhachHang.jsx';
import DanhSachChuyenTC from './pages/DanhSachChuyenTC.jsx';
import DanhSachKhachTC from './pages/DanhSachKhachTC.jsx';
import DatHopDongForm from './pages/DatHopDongForm.jsx';
import DatHopDong from './pages/DatHopDong.jsx';
import HopDongDaDat from './pages/HopDongDaDat.jsx';
import HopDongHuyHoanTien from './pages/HopDongHuyHoanTien.jsx';
import LenhDieuXe from './pages/LenhDieuXe.jsx';
import Main from './pages/Main.jsx';
import NhanVien from './pages/NhanVien.jsx';
import NhomQuyen from './pages/NhomQuyen.jsx';
import PhienDangNhap from './pages/PhienDangNhap.jsx';
import PhuongTien from './pages/PhuongTien.jsx';
import ThietLapBangDieuChuyen from './pages/ThietLapBangDieuChuyen.jsx';
import ThietLapDiem from './pages/ThietLapDiem.jsx';
import ThietLapGioVang from './pages/ThietLapGioVang.jsx';
import ThietLapTuyen from './pages/ThietLapTuyen.jsx';
import XeTC from './pages/XeTC.jsx';

export const DEFAULT_ROUTE = 'Main';

export const ROUTES = {
  'BangTai-SuaChuyen': { title: "Sửa thông tin chuyến", component: BangTaiSuaChuyen },
  'BaoCaoTongHop': { title: "Báo cáo tổng hợp", component: BaoCaoTongHop },
  'DanhGiaKhachHang': { title: "Đánh giá khách hàng", component: DanhGiaKhachHang },
  'DanhSachChuyenTC': { title: "Danh sách chuyến trung chuyển", component: DanhSachChuyenTC },
  'DanhSachKhachTC': { title: "Danh sách khách trung chuyển", component: DanhSachKhachTC },
  'DatHopDong-Form': { title: "Form đặt hợp đồng", component: DatHopDongForm },
  'DatHopDong': { title: "Đặt hợp đồng", component: DatHopDong },
  'HopDongDaDat': { title: "Hợp đồng đã đặt", component: HopDongDaDat },
  'HopDongHuyHoanTien': { title: "Hợp đồng huỷ hoàn tiền", component: HopDongHuyHoanTien },
  'LenhDieuXe': { title: "Lệnh điều xe", component: LenhDieuXe },
  'Main': { title: "Bảng điều chuyến", component: Main },
  'NhanVien': { title: "Danh sách nhân viên", component: NhanVien },
  'NhomQuyen': { title: "Nhóm quyền", component: NhomQuyen },
  'PhienDangNhap': { title: "Phiên đăng nhập & thiết bị", component: PhienDangNhap },
  'PhuongTien': { title: "Quản lý phương tiện", component: PhuongTien },
  'ThietLapBangDieuChuyen': { title: "Thiết lập bảng điều chuyến", component: ThietLapBangDieuChuyen },
  'ThietLapDiem': { title: "Thiết lập điểm đón trả", component: ThietLapDiem },
  'ThietLapGioVang': { title: "Thiết lập giờ vàng", component: ThietLapGioVang },
  'ThietLapTuyen': { title: "Thiết lập tuyến & lộ trình", component: ThietLapTuyen },
  'XeTC': { title: "Xe trung chuyển", component: XeTC },
};
