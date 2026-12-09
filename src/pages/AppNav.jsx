// Menu chính — chuyển từ AppNav.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React, { useEffect, useRef } from 'react';
import { logout } from '../api/authApi.js';
import { getAuthUser } from '../api/authStorage.js';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './AppNav.css?raw';

/** Pointer drag-to-scroll for the mobile nav task strip. */
function useDragScroll(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let active = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    let pointerId = null;

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return; // native touch pan
      active = true;
      moved = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.classList.add('is-dragging');
      try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    };
    const onPointerMove = (e) => {
      if (!active || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      el.scrollLeft = startLeft - dx;
      if (moved) e.preventDefault();
    };
    const end = (e) => {
      if (!active || (e && e.pointerId !== pointerId)) return;
      active = false;
      el.classList.remove('is-dragging');
      try { if (pointerId != null) el.releasePointerCapture(pointerId); } catch { /* ignore */ }
      pointerId = null;
      if (moved) {
        // swallow the click that would fire after a drag
        const swallow = (ev) => { ev.preventDefault(); ev.stopPropagation(); el.removeEventListener('click', swallow, true); };
        el.addEventListener('click', swallow, true);
      }
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', end);
      el.removeEventListener('pointercancel', end);
    };
  }, [ref]);
}

const NAV = [
  ['Quản lý vận hành', 'Vận hành', 'directions_bus', [['table_view','Bảng điều chuyến','Main.dc.html'],['send','Lệnh điều xe','LenhDieuXe.dc.html']]],
  ['Hợp đồng', 'Hợp đồng', 'confirmation_number', [['add_card','Đặt hợp đồng','DatHopDong.dc.html'],['receipt_long','Hợp đồng đã đặt','HopDongDaDat.dc.html']]],
  ['Xe TC', 'Xe TC', 'local_taxi', [['local_taxi','Xe trung chuyển','XeTC.dc.html'],['route','Danh sách chuyến trung chuyển','DanhSachChuyenTC.dc.html'],['transfer_within_a_station','Danh sách khách đã trung chuyển','DanhSachKhachTC.dc.html']], 'XeTC.dc.html'],
  ['Báo cáo', 'Báo cáo', 'description', [['monitoring','Báo cáo tổng hợp','BaoCaoTongHop.dc.html'],['person','Báo cáo lượt chạy lái xe'],['directions_car','Báo cáo lượt chạy xe'],['article','Báo cáo lượt chạy và lượt rỗng xe'],['show_chart','Thống kê doanh thu, lượng HĐ'],['leaderboard','Thống kê doanh thu theo tuyến'],['event_note','Thống kê doanh thu theo lịch trình']]],
  ['Quản lý phương tiện', 'Phương tiện', 'airport_shuttle', [], 'PhuongTien.dc.html'],
  ['Nhân viên', 'Nhân viên', 'group', [['badge','Danh sách nhân viên','NhanVien.dc.html'],['admin_panel_settings','Nhóm quyền','NhomQuyen.dc.html'],['devices','Phiên đăng nhập & thiết bị','PhienDangNhap.dc.html']], 'NhanVien.dc.html'],
  ['Khách hàng', 'Khách hàng', 'support_agent', [['reviews','Đánh giá khách hàng','DanhGiaKhachHang.dc.html'],['currency_exchange','Hợp đồng huỷ hoàn tiền','HopDongHuyHoanTien.dc.html']], 'DanhGiaKhachHang.dc.html'],
  ['Thiết lập hệ thống', 'Thiết lập', 'settings', [['edit_calendar','Thiết lập bảng điều chuyến','ThietLapBangDieuChuyen.dc.html'],['alt_route','Thiết lập tuyến & lộ trình','ThietLapTuyen.dc.html'],['schedule','Thiết lập giờ vàng','ThietLapGioVang.dc.html'],['pin_drop','Thiết lập điểm đón trả','ThietLapDiem.dc.html']]],
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { open: null }; this.timer = null; }
  componentDidMount() {
    this.onDown = (e) => { if (this.state.open === 'acct' && !(e.target.closest && e.target.closest('.nav-acct'))) this.setState({ open: null }); };
    document.addEventListener('mousedown', this.onDown);
  }
  componentWillUnmount() { clearTimeout(this.timer); document.removeEventListener('mousedown', this.onDown); }
  renderVals() {
    const active = this.props.active ?? 'Bảng điều chuyến', open = this.state.open;
    const cancel = () => { clearTimeout(this.timer); this.timer = null; };
    const closeSoon = () => { cancel(); this.timer = setTimeout(() => this.setState({ open: null }), 180); };
    const closeAll = () => { cancel(); this.setState({ open: null }); };
    return {
      hasOpen: open !== null, closeAll,
      acctOpen: open === 'acct', acctCls: 'nav-head' + (open === 'acct' ? ' open' : ''),
      acctToggle: () => { cancel(); this.setState({ open: open === 'acct' ? null : 'acct' }); },
      acctKey: (e) => { if (e.key === 'Escape') closeAll(); },
      leave: () => { if (window.innerWidth > 760) closeSoon(); },
      nav: NAV.map(([cap, short, icon, items, href], i) => {
        const has = cap === active || items.some((x) => x[1] === active), isOpen = items.length > 0 && open === i;
        return {
          cap, short, icon, isOpen, isLink: !!href, isMenu: !href, href: href || '#', current: href && has ? 'page' : 'false',
          cls: 'nav-head' + (has ? ' on' : '') + (isOpen ? ' open' : ''),
          iconCls: 'ms' + (has ? ' fill' : ''),
          enter: () => { if (!items.length) { if (this.state.open !== null) closeAll(); return; } if (window.innerWidth > 760) { cancel(); if (this.state.open !== i) this.setState({ open: i }); } },
          open: () => { if (!items.length) return; cancel(); if (this.state.open !== i) this.setState({ open: i }); },
          blur: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) closeSoon(); },
          key: (e) => { if (e.key === 'Escape') closeAll(); },
          items: items.map(([ic, label, href]) => ({
            icon: ic, label, href: href || '#', current: label === active ? 'page' : 'false',
            cls: 'nav-item' + (label === active ? ' on' : ''),
            iconCls: 'ms' + (label === active ? ' fill' : ''),
          })),
        };
      }),
    };
  }
}

const DEFAULTS = {"active": "Bảng điều chuyến"};

export default function AppNav(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  const scrollRef = useRef(null);
  useDragScroll(scrollRef);
  const user = getAuthUser();
  const displayName = user?.username || 'admin';
  const initials = (displayName.slice(0, 2) || 'AD').toUpperCase();
  function onLogout(e) {
    e.preventDefault();
    e.stopPropagation();
    logout();
  }
  return (
    <>
      <style>{styles}</style>
      {" "}
      <nav className="side rail theme-light" aria-label="Điều hướng chính" style={$css("height: 100%; min-height: 100%; font-family: Inter, 'Noto Sans', system-ui, sans-serif; color: var(--on-surface);")}>
        {" "}
        <a className="brand" href="#/Main" aria-label="X.E Việt Nam, về Bảng điều chuyến">
          <img src="logo-xe.png" alt="X.E Việt Nam" />
        </a>
        {" "}
        <a className="create-btn" href="#/DatHopDong" aria-label="Đặt hợp đồng">
          <span className="ms" aria-hidden="true">
            add
          </span>
          <span className="side-text">
            Đặt hợp đồng
          </span>
        </a>
        {" "}
        {$B(v.hasOpen) && (
          <>
            <div className="menu-back nav-back" onClick={v.closeAll}></div>
          </>
        )}
        {" "}
        <div className="nav-scroll" ref={scrollRef}>
          {" "}
          {$L(v.nav).map((g, i_g) => (
            <React.Fragment key={i_g}>
              {" "}
              <div className="nav-group" onMouseEnter={g?.enter} onMouseLeave={v.leave} onFocus={g?.open} onBlur={g?.blur} onKeyDown={g?.key}>
                {" "}
                {$B(g?.isLink) && (
                  <>
                    <a className={$A(g?.cls)} href={$A($R(g?.href))} aria-label={g?.cap} aria-expanded={g?.isOpen} aria-current={g?.current} title={$A(g?.cap)} style={$css("text-decoration: none;")}>
                      <span className="nav-pill" aria-hidden="true">
                        <span className={$A(g?.iconCls)}>
                          {$T(g?.icon)}
                        </span>
                      </span>
                      <span className="nav-short">
                        {$T(g?.short)}
                      </span>
                    </a>
                  </>
                )}
                {" "}
                {$B(g?.isMenu) && (
                  <>
                    <button className={$A(g?.cls)} aria-haspopup="true" aria-expanded={g?.isOpen} aria-label={g?.cap} onClick={g?.open}>
                      <span className="nav-pill" aria-hidden="true">
                        <span className={$A(g?.iconCls)}>
                          {$T(g?.icon)}
                        </span>
                      </span>
                      <span className="nav-short">
                        {$T(g?.short)}
                      </span>
                    </button>
                  </>
                )}
                {" "}
                {$B(g?.isOpen) && (
                  <>
                    {" "}
                    <div className="nav-fly">
                      {" "}
                      <div className="nav-fly-title">
                        {$T(g?.cap)}
                      </div>
                      {" "}
                      {$L(g?.items).map((l, i_l) => (
                        <React.Fragment key={i_l}>
                          {" "}
                          <a className={$A(l?.cls)} href={$A($R(l?.href))} aria-current={l?.current}>
                            <span className={$A(l?.iconCls)} aria-hidden="true">
                              {$T(l?.icon)}
                            </span>
                            <span>
                              {$T(l?.label)}
                            </span>
                          </a>
                          {" "}
                        </React.Fragment>
                      ))}
                      {" "}
                    </div>
                    {" "}
                  </>
                )}
                {" "}
              </div>
              {" "}
            </React.Fragment>
          ))}
          {" "}
        </div>
        {" "}
        <div className="nav-acct" onKeyDown={v.acctKey}>
          {" "}
          <button type="button" className="nav-logout" aria-label="Đăng xuất" title="Đăng xuất" onClick={onLogout}>
            <span className="ms" aria-hidden="true">
              logout
            </span>
            <span className="nav-logout-label">
              Đăng xuất
            </span>
          </button>
          {" "}
          <button className={$A(v.acctCls)} aria-haspopup="menu" aria-expanded={v.acctOpen} aria-label={`Tài khoản ${displayName}`} onClick={v.acctToggle}>
            <span className="acct-av" aria-hidden="true">
              {initials}
            </span>
            <span className="nav-short">
              {displayName}
            </span>
          </button>
          {" "}
          {$B(v.acctOpen) && (
            <>
              {" "}
              <div className="nav-fly acct-fly" role="menu" aria-label="Tài khoản">
                {" "}
                <div className="acct-head">
                  <span className="acct-av" aria-hidden="true">
                    {initials}
                  </span>
                  <span style={$css("min-width: 0;")}>
                    <span style={$css("display: block; font-weight: 600;")}>
                      {displayName}
                    </span>
                    <span style={$css("display: block; font-size: 12px; line-height: 16px; color: var(--on-surface-variant);")}>
                      Tổng đài
                    </span>
                  </span>
                </div>
                {" "}
                <div className="acct-sep" role="separator"></div>
                {" "}
                <button type="button" role="menuitem" className="acct-item" onClick={onLogout} style={$css("width: 100%; border: 0; background: none; cursor: pointer; text-align: left;")}>
                  <span className="ms" aria-hidden="true">
                    logout
                  </span>
                  Đăng xuất
                </button>
                {" "}
              </div>
              {" "}
            </>
          )}
          {" "}
        </div>
        {" "}
      </nav>
      {" "}
    </>
  );
}
