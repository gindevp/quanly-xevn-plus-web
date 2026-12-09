// Quản lý phương tiện — chuyển từ PhuongTien.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './PhuongTien.css?raw';
import AppNav from './AppNav.jsx';

const DRIVERS = [
  ['Phạm Thanh Bình', '0912 345 381'], ['Phạm Văn Vũ', '0983 220 120'], ['Trần Đình Thắng', '0904 118 552'],
  ['Nguyễn Văn Hùng', '0355 762 908'], ['Lê Quang Huy', '0977 431 216'], ['Đỗ Mạnh Cường', '0389 504 445'],
  ['Vũ Văn Toàn', '0936 650 027'], ['Hoàng Văn Nam', '0961 287 330'], ['Bùi Đức Anh', '0918 903 663'],
  ['Trịnh Văn Long', '0329 446 581'], ['Ngô Văn Sơn', '0868 115 774'], ['Đặng Quốc Việt', '0965 356 235']
];
const PHONE = Object.fromEntries(DRIVERS);
const BRANDS = ['Ford Transit', 'Hyundai Solati', 'Mercedes-Benz Sprinter', 'Toyota Hiace'];
const SEATS = ['9', '11', '16'];
const KINDS = ['Xe tuyến', 'Xe trung chuyển'];
const ROUTES = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
const STATUS = ['Đang hoạt động', 'Bảo dưỡng', 'Ngừng hoạt động'];
const ST_CLS = { 'Đang hoạt động': 'success', 'Bảo dưỡng': 'warning', 'Ngừng hoạt động': 'neutral' };
const INIT = [
  ['29E03223', 'Xe tuyến', 'Nam Định', 'Phạm Thanh Bình', '16', 'Ford Transit', 'Đang hoạt động'],
  ['29E03207', 'Xe tuyến', 'Nam Định', 'Phạm Văn Vũ', '16', 'Ford Transit', 'Đang hoạt động'],
  ['29E03463', 'Xe tuyến', 'Nam Định', 'Trần Đình Thắng', '16', 'Hyundai Solati', 'Đang hoạt động'],
  ['18B01526', 'Xe tuyến', 'Thái Bình', 'Nguyễn Văn Hùng', '16', 'Ford Transit', 'Đang hoạt động'],
  ['18B01874', 'Xe tuyến', 'Thái Bình', 'Lê Quang Huy', '11', 'Mercedes-Benz Sprinter', 'Đang hoạt động'],
  ['29E04112', 'Xe tuyến', 'Ninh Bình', 'Đỗ Mạnh Cường', '16', 'Hyundai Solati', 'Bảo dưỡng'],
  ['18B02033', 'Xe tuyến', 'Ninh Bình', 'Vũ Văn Toàn', '16', 'Ford Transit', 'Đang hoạt động'],
  ['29E04390', 'Xe trung chuyển', 'Việt Trì', 'Hoàng Văn Nam', '9', 'Mercedes-Benz Sprinter', 'Đang hoạt động'],
  ['18B02247', 'Xe tuyến', 'Việt Trì', 'Bùi Đức Anh', '16', 'Toyota Hiace', 'Đang hoạt động'],
  ['29E04518', 'Xe tuyến', 'Phú Thọ', '', '16', 'Ford Transit', 'Ngừng hoạt động'],
  ['18B02391', 'Xe trung chuyển', 'Phú Thọ', 'Trịnh Văn Long', '11', 'Hyundai Solati', 'Đang hoạt động'],
  ['29E04677', 'Xe tuyến', 'Yên Bái', 'Ngô Văn Sơn', '16', 'Ford Transit', 'Bảo dưỡng'],
  ['18B02560', 'Xe tuyến', 'Yên Bái', 'Đặng Quốc Việt', '16', 'Hyundai Solati', 'Đang hoạt động'],
  ['29E04802', 'Xe trung chuyển', 'Nam Định', '', '16', 'Toyota Hiace', 'Đang hoạt động']
].map(([plate, kind, route, driver, seats, brand, status], i) => ({ id: i + 1, plate, kind, route, driver, seats, brand, status }));
const PER = 10;

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { list: INIT, q: '', kind: '', route: '', brand: '', seats: '', st: '', menu: null, page: 1, edit: null, toast: '' };
  }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const digits = x => String(x || '').replace(/\D/g, '');
    const q = st.q.trim().toLowerCase(), qd = digits(st.q);
    const filtered = st.list.filter(v => {
      if (st.kind && v.kind !== st.kind) return false;
      if (st.route && v.route !== st.route) return false;
      if (st.brand && v.brand !== st.brand) return false;
      if (st.seats && v.seats !== st.seats.replace(' chỗ', '')) return false;
      if (st.st && v.status !== st.st) return false;
      if (q) {
        const hay = (v.plate + ' ' + v.driver).toLowerCase();
        const ph = digits(PHONE[v.driver]);
        if (hay.indexOf(q) < 0 && !(qd.length >= 3 && ph.indexOf(qd) >= 0)) return false;
      }
      return true;
    });
    const total = filtered.length, nPages = Math.max(1, Math.ceil(total / PER));
    const pg = Math.min(st.page, nPages), start = (pg - 1) * PER;
    const mk = (key, list) => {
      const v = st[key];
      return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
        toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
        clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ [key]: '', menu: null, page: 1 }); },
        opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState({ [key]: o === v ? '' : o, menu: null, page: 1 }) })) };
    };
    const flash = msg => { clearTimeout(this.tt); this.setState({ toast: msg }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2400); };
    const open = v => this.setState({ menu: null, edit: v ? { id: v.id, plate: v.plate, kind: v.kind, route: v.route, driver: v.driver, seats: v.seats, brand: v.brand, status: v.status, tried: false } : { id: 0, plate: '', kind: 'Xe tuyến', route: 'Nam Định', driver: '', seats: '16', brand: 'Ford Transit', status: 'Đang hoạt động', tried: false } });
    const rows = filtered.slice(start, start + PER).map((v, i) => ({
      stt: start + i + 1, plate: v.plate, kind: v.kind, route: v.route, seats: v.seats, brand: v.brand,
      driverText: v.driver || 'Chưa gán', drvCls: v.driver ? '' : 'muted', phoneText: PHONE[v.driver] || '—',
      status: v.status, stCls: ST_CLS[v.status], edit: () => open(v)
    }));

    const ed = st.edit;
    let e = { show: false };
    if (ed) {
      const set = o => this.setState({ edit: Object.assign({}, this.state.edit, o) });
      const norm = ed.plate.replace(/[\s.\-]/g, '').toUpperCase();
      const dup = norm && st.list.some(v => v.id !== ed.id && v.plate === norm);
      const plateMsg = !norm ? 'Nhập biển kiểm soát' : dup ? 'Biển số này đã có trong danh sách' : '';
      const ddm = (key, list, empty) => {
        const v = ed[key], openM = st.menu === 'e-' + key;
        const all = empty ? [''].concat(list) : list;
        const lab = o => !o ? empty : key === 'seats' ? o + ' chỗ' : o;
        return { text: lab(v), open: openM, boxCls: openM ? 'open' : '',
          toggle: () => this.setState({ menu: this.state.menu === 'e-' + key ? null : 'e-' + key }),
          opts: all.map(o => ({ label: lab(o), on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => { set({ [key]: o }); this.setState({ menu: null }); } })) };
      };
      e = {
        show: true, title: ed.id ? 'Sửa phương tiện ' + ed.plate : 'Thêm phương tiện',
        plate: ed.plate, onPlate: ev => set({ plate: ev.target.value }),
        plateErr: ed.tried && plateMsg ? 'err' : '', plateMsgOn: !!(ed.tried && plateMsg), plateMsg,
        status: ddm('status', STATUS), route: ddm('route', ROUTES), kind: ddm('kind', KINDS), brand: ddm('brand', BRANDS), seats: ddm('seats', SEATS),
        driver: ddm('driver', DRIVERS.map(d => d[0]), 'Chưa gán'),
        phone: PHONE[ed.driver] || '',
        close: () => this.setState({ edit: null, menu: null }),
        save: () => {
          if (plateMsg) { set({ tried: true }); return; }
          const item = { id: ed.id || Math.max(0, ...st.list.map(v => v.id)) + 1, plate: norm, kind: ed.kind, route: ed.route, driver: ed.driver, seats: ed.seats, brand: ed.brand, status: ed.status };
          const list = ed.id ? st.list.map(v => v.id === ed.id ? item : v) : st.list.concat([item]);
          this.setState({ list, edit: null, menu: null });
          flash(ed.id ? 'Đã lưu phương tiện ' + norm : 'Đã thêm phương tiện ' + norm);
        }
      };
    }
    return {
      q: st.q, onQ: ev => this.setState({ q: ev.target.value, page: 1 }),
      f: { kind: mk('kind', KINDS), route: mk('route', ROUTES), brand: mk('brand', BRANDS), seats: mk('seats', SEATS.map(s => s + ' chỗ')), st: mk('st', STATUS) },
      closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.kind || st.route || st.brand || st.seats || st.st),
      clearAll: () => this.setState({ q: '', kind: '', route: '', brand: '', seats: '', st: '', menu: null, page: 1 }),
      rows, empty: total === 0, total, from: total ? start + 1 : 0, to: Math.min(start + PER, total),
      pages: Array.from({ length: nPages }, (_, i) => ({ n: i + 1, cls: i + 1 === pg ? 'on' : '', cur: i + 1 === pg ? 'page' : 'false', go: () => this.setState({ page: i + 1 }) })),
      prevDis: pg <= 1, nextDis: pg >= nPages,
      prev: () => this.setState({ page: Math.max(1, pg - 1) }), next: () => this.setState({ page: Math.min(nPages, pg + 1) }),
      openAdd: () => open(null),
      e, toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function PhuongTien(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Quản lý phương tiện" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              Quản lý phương tiện
            </h1>
            {" "}
            <button className="m-btn filled" onClick={v.openAdd}>
              <span className="ms" aria-hidden="true">
                add
              </span>
              Thêm phương tiện
            </button>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách phương tiện
            </h2>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc phương tiện">
              {" "}
              <label className="fsearch">
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="Biển số, tên hoặc SĐT lái xe" aria-label="Tìm phương tiện" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
              </label>
              {" "}
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.kind?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.kind?.open} onClick={v.f?.kind?.toggle}>
                  <span className="k">
                    Loại xe
                  </span>
                  {$B(v.f?.kind?.on) && (
                    <>
                      {": "}{$T(v.f?.kind?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Loại xe" onClick={v.f?.kind?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.kind?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.kind?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Loại xe">
                      {" "}
                      {$L(v.f?.kind?.opts).map((o, i_o) => (
                        <React.Fragment key={i_o}>
                          <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                            {$T(o?.label)}
                            {$B(o?.on) && (
                              <>
                                <span className="ms" aria-hidden="true">
                                  check
                                </span>
                              </>
                            )}
                          </button>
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
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.route?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.route?.open} onClick={v.f?.route?.toggle}>
                  <span className="k">
                    Tuyến
                  </span>
                  {$B(v.f?.route?.on) && (
                    <>
                      {": "}{$T(v.f?.route?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Tuyến" onClick={v.f?.route?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.route?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.route?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Tuyến">
                      {" "}
                      {$L(v.f?.route?.opts).map((o, i_o) => (
                        <React.Fragment key={i_o}>
                          <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                            {$T(o?.label)}
                            {$B(o?.on) && (
                              <>
                                <span className="ms" aria-hidden="true">
                                  check
                                </span>
                              </>
                            )}
                          </button>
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
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.brand?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.brand?.open} onClick={v.f?.brand?.toggle}>
                  <span className="k">
                    Hãng xe
                  </span>
                  {$B(v.f?.brand?.on) && (
                    <>
                      {": "}{$T(v.f?.brand?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Hãng xe" onClick={v.f?.brand?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.brand?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.brand?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Hãng xe">
                      {" "}
                      {$L(v.f?.brand?.opts).map((o, i_o) => (
                        <React.Fragment key={i_o}>
                          <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                            {$T(o?.label)}
                            {$B(o?.on) && (
                              <>
                                <span className="ms" aria-hidden="true">
                                  check
                                </span>
                              </>
                            )}
                          </button>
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
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.seats?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.seats?.open} onClick={v.f?.seats?.toggle}>
                  <span className="k">
                    Số chỗ
                  </span>
                  {$B(v.f?.seats?.on) && (
                    <>
                      {": "}{$T(v.f?.seats?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Số chỗ" onClick={v.f?.seats?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.seats?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.seats?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Số chỗ">
                      {" "}
                      {$L(v.f?.seats?.opts).map((o, i_o) => (
                        <React.Fragment key={i_o}>
                          <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                            {$T(o?.label)}
                            {$B(o?.on) && (
                              <>
                                <span className="ms" aria-hidden="true">
                                  check
                                </span>
                              </>
                            )}
                          </button>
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
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.st?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.st?.open} onClick={v.f?.st?.toggle}>
                  <span className="k">
                    Trạng thái
                  </span>
                  {$B(v.f?.st?.on) && (
                    <>
                      {": "}{$T(v.f?.st?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Trạng thái" onClick={v.f?.st?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.st?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.st?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Trạng thái">
                      {" "}
                      {$L(v.f?.st?.opts).map((o, i_o) => (
                        <React.Fragment key={i_o}>
                          <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                            {$T(o?.label)}
                            {$B(o?.on) && (
                              <>
                                <span className="ms" aria-hidden="true">
                                  check
                                </span>
                              </>
                            )}
                          </button>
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
              {$B(v.anyActive) && (
                <>
                  <button className="m-btn text" onClick={v.clearAll} style={$css("height: 32px;")}>
                    Xoá lọc
                  </button>
                </>
              )}
              {" "}
            </div>
            {" "}
            <div className="scroll-x">
              {" "}
              <table className="m-table pt-table">
                <thead>
                  <tr>
                    <th className="stt">
                      STT
                    </th>
                    <th>
                      BKS
                    </th>
                    <th>
                      Loại xe
                    </th>
                    <th>
                      Tuyến
                    </th>
                    <th>
                      Lái xe
                    </th>
                    <th>
                      SĐT
                    </th>
                    <th className="c">
                      Số chỗ
                    </th>
                    <th>
                      Hãng xe
                    </th>
                    <th>
                      Trạng thái
                    </th>
                    <th className="act">
                      Tác vụ
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$L(v.rows).map((r, i_r) => (
                    <React.Fragment key={i_r}>
                      <tr>
                        <td className="stt">
                          {$T(r?.stt)}
                        </td>
                        <td className="plate">
                          {$T(r?.plate)}
                        </td>
                        <td>
                          {$T(r?.kind)}
                        </td>
                        <td>
                          {$T(r?.route)}
                        </td>
                        <td className={$A(r?.drvCls)}>
                          {$T(r?.driverText)}
                        </td>
                        <td className="muted">
                          {$T(r?.phoneText)}
                        </td>
                        <td className="c">
                          {$T(r?.seats)}
                        </td>
                        <td>
                          {$T(r?.brand)}
                        </td>
                        <td>
                          <span className={$A(`m-status ${$T(r?.stCls)}`)}>
                            {$T(r?.status)}
                          </span>
                        </td>
                        <td className="act">
                          <button className="icon-btn" aria-label={`Sửa ${$T(r?.plate)}`} title="Sửa" onClick={r?.edit}>
                            <span className="ms" aria-hidden="true">
                              edit
                            </span>
                          </button>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              {" "}
            </div>
            {" "}
            {$B(v.empty) && (
              <>
                <div className="empty-row">
                  Không có phương tiện nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  {"Hiển thị "}{$T(v.from)}–{$T(v.to)}{" trên "}{$T(v.total)}{" phương tiện"}
                </span>
                <button className="size">
                  10 / trang
                  <span className="ms" aria-hidden="true" style={$css("font-size: 18px;")}>
                    expand_more
                  </span>
                </button>
              </div>
              {" "}
              <div className="btns">
                {" "}
                <button className="pg" disabled={$B(v.prevDis)} aria-label="Trang trước" onClick={v.prev}>
                  <span className="ms" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                {" "}
                {$L(v.pages).map((p, i_p) => (
                  <React.Fragment key={i_p}>
                    <button className={$A(`pg ${$T(p?.cls)}`)} aria-current={p?.cur} onClick={p?.go}>
                      {$T(p?.n)}
                    </button>
                  </React.Fragment>
                ))}
                {" "}
                <button className="pg" disabled={$B(v.nextDis)} aria-label="Trang sau" onClick={v.next}>
                  <span className="ms" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          {$B(v.e?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="pt-t">
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <h2 id="pt-t" style={$css("flex: 1;")}>
                      {$T(v.e?.title)}
                    </h2>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.e?.close}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; flex-direction: column; gap: 16px;")}>
                    {" "}
                    <div className="g2">
                      {" "}
                      <div className={$A(`m-field ${$T(v.e?.plateErr)}`)}>
                        <label htmlFor="pt-bks">
                          Biển kiểm soát
                        </label>
                        <div className="box">
                          <input id="pt-bks" placeholder="VD: 29E03223" value={$T(v.e?.plate)} onInput={v.e?.onPlate} onChange={$noop} />
                        </div>
                        {$B(v.e?.plateMsgOn) && (
                          <>
                            <span className="sup">
                              {$T(v.e?.plateMsg)}
                            </span>
                          </>
                        )}
                      </div>
                      {" "}
                      <div className="m-field dd">
                        <label id="l-kind">
                          Loại xe
                        </label>
                        <button type="button" className={$A(`box ${$T(v.e?.kind?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.kind?.open} aria-labelledby="l-kind" onClick={v.e?.kind?.toggle}>
                          <span className="v">
                            {$T(v.e?.kind?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.e?.kind?.open) && (
                          <>
                            <div className="fback" onClick={v.closeMenus}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-kind">
                              {$L(v.e?.kind?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                                    {$T(o?.label)}
                                    {$B(o?.on) && (
                                      <>
                                        <span className="ms" aria-hidden="true">
                                          check
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="g2">
                      {" "}
                      <div className="m-field dd">
                        <label id="l-route">
                          Tuyến
                        </label>
                        <button type="button" className={$A(`box ${$T(v.e?.route?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.route?.open} aria-labelledby="l-route" onClick={v.e?.route?.toggle}>
                          <span className="v">
                            {$T(v.e?.route?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.e?.route?.open) && (
                          <>
                            <div className="fback" onClick={v.closeMenus}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-route">
                              {$L(v.e?.route?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                                    {$T(o?.label)}
                                    {$B(o?.on) && (
                                      <>
                                        <span className="ms" aria-hidden="true">
                                          check
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      <div className="m-field dd">
                        <label id="l-status">
                          Trạng thái
                        </label>
                        <button type="button" className={$A(`box ${$T(v.e?.status?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.status?.open} aria-labelledby="l-status" onClick={v.e?.status?.toggle}>
                          <span className="v">
                            {$T(v.e?.status?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.e?.status?.open) && (
                          <>
                            <div className="fback" onClick={v.closeMenus}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-status">
                              {$L(v.e?.status?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                                    {$T(o?.label)}
                                    {$B(o?.on) && (
                                      <>
                                        <span className="ms" aria-hidden="true">
                                          check
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="g2">
                      {" "}
                      <div className="m-field dd">
                        <label id="l-brand">
                          Hãng xe
                        </label>
                        <button type="button" className={$A(`box ${$T(v.e?.brand?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.brand?.open} aria-labelledby="l-brand" onClick={v.e?.brand?.toggle}>
                          <span className="v">
                            {$T(v.e?.brand?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.e?.brand?.open) && (
                          <>
                            <div className="fback" onClick={v.closeMenus}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-brand">
                              {$L(v.e?.brand?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                                    {$T(o?.label)}
                                    {$B(o?.on) && (
                                      <>
                                        <span className="ms" aria-hidden="true">
                                          check
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      <div className="m-field dd">
                        <label id="l-seats">
                          Số chỗ
                        </label>
                        <button type="button" className={$A(`box ${$T(v.e?.seats?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.seats?.open} aria-labelledby="l-seats" onClick={v.e?.seats?.toggle}>
                          <span className="v">
                            {$T(v.e?.seats?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.e?.seats?.open) && (
                          <>
                            <div className="fback" onClick={v.closeMenus}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-seats">
                              {$L(v.e?.seats?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                                    {$T(o?.label)}
                                    {$B(o?.on) && (
                                      <>
                                        <span className="ms" aria-hidden="true">
                                          check
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="g2">
                      {" "}
                      <div className="m-field dd">
                        <label id="l-driver">
                          Lái xe
                        </label>
                        <button type="button" className={$A(`box ${$T(v.e?.driver?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.driver?.open} aria-labelledby="l-driver" onClick={v.e?.driver?.toggle}>
                          <span className="v">
                            {$T(v.e?.driver?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.e?.driver?.open) && (
                          <>
                            <div className="fback" onClick={v.closeMenus}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-driver">
                              {$L(v.e?.driver?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                                    {$T(o?.label)}
                                    {$B(o?.on) && (
                                      <>
                                        <span className="ms" aria-hidden="true">
                                          check
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </React.Fragment>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      {" "}
                      <div className="m-field">
                        <label htmlFor="pt-sdt">
                          SĐT lái xe
                        </label>
                        <div className="box ro">
                          <input id="pt-sdt" readOnly={true} value={$T(v.e?.phone)} placeholder="Theo hồ sơ lái xe" onChange={$noop} />
                        </div>
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.e?.close}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.e?.save}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      Lưu
                    </button>
                    {" "}
                  </div>
                  {" "}
                </section>
                {" "}
              </div>
              {" "}
            </>
          )}
          {" "}
          {$B(v.toastOn) && (
            <>
              {" "}
              <div className="toast-wrap" role="status">
                <div className="toast">
                  <span className="ms" aria-hidden="true">
                    check_circle
                  </span>
                  {$T(v.toast)}
                </div>
              </div>
              {" "}
            </>
          )}
          {" "}
        </main>
        {" "}
      </div>
      {" "}
    </>
  );
}
