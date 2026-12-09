// Danh sách nhân viên — chuyển từ NhanVien.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './NhanVien.css?raw';
import AppNav from './AppNav.jsx';

const ROLES = ['Quản trị hệ thống', 'Điều hành', 'Tổng đài', 'Kế toán', 'Lái xe', 'Lái xe TC'];
const STATUS = ['Đang hoạt động', 'Tạm khoá'];
const ROUTES = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
const ST_CLS = { 'Đang hoạt động': 'success', 'Tạm khoá': 'neutral' };
const INIT = [
  ['Nguyễn Văn Quản', '0912 000 111', 'admin', 'Quản trị hệ thống', 'Đang hoạt động'],
  ['Trần Thị Mai Hương', '0965 112 358', 'huongttm', 'Tổng đài', 'Đang hoạt động'],
  ['Nguyễn Thị Lan', '0983 664 205', 'lannt', 'Tổng đài', 'Đang hoạt động'],
  ['Lê Thu Trang', '0904 771 930', 'tranglt', 'Tổng đài', 'Tạm khoá'],
  ['Phạm Minh Tuấn', '0355 248 617', 'tuanpm', 'Điều hành', 'Đang hoạt động'],
  ['Đỗ Văn Khánh', '0977 902 344', 'khanhdv', 'Điều hành', 'Đang hoạt động'],
  ['Vũ Thị Hạnh', '0389 315 772', 'hanhvt', 'Kế toán', 'Đang hoạt động'],
  ['Phạm Thanh Bình', '0912 345 381', 'binhpt', 'Lái xe', 'Đang hoạt động', 'Nam Định'],
  ['Phạm Văn Vũ', '0983 220 120', 'vupv', 'Lái xe', 'Đang hoạt động', 'Nam Định'],
  ['Trần Đình Thắng', '0904 118 552', 'thangtd', 'Lái xe', 'Đang hoạt động', 'Thái Bình'],
  ['Nguyễn Văn Hùng', '0355 762 908', 'hungnv', 'Lái xe', 'Tạm khoá', 'Ninh Bình'],
  ['Lê Minh Quân', '0912 664 102', 'quanlm', 'Lái xe TC', 'Đang hoạt động', ''],
  ['Trần Văn Tiến', '0983 551 247', 'tientv', 'Lái xe TC', 'Đang hoạt động', ''],
  ['Hoàng Thị Ngọc', '0936 480 219', 'ngocht', 'Kế toán', 'Đang hoạt động']
].map(([name, phone, acc, role, status, route], i) => ({ id: i + 1, name, phone, acc, role, status, route: route || '' }));
const PER = 10;

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { list: INIT, q: '', role: '', st: '', menu: null, page: 1, edit: null, del: null, toast: '' };
  }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const digits = x => String(x || '').replace(/\D/g, '');
    const q = st.q.trim().toLowerCase(), qd = digits(st.q);
    const filtered = st.list.filter(v => {
      if (st.role && v.role !== st.role) return false;
      if (st.st && v.status !== st.st) return false;
      if (q) {
        const hay = (v.name + ' ' + v.acc).toLowerCase();
        if (hay.indexOf(q) < 0 && !(qd.length >= 3 && digits(v.phone).indexOf(qd) >= 0)) return false;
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
    const open = v => this.setState({ menu: null, edit: v ? Object.assign({ tried: false }, v) : { id: 0, name: '', phone: '', acc: '', role: 'Tổng đài', status: 'Đang hoạt động', route: '', tried: false } });
    const rows = filtered.slice(start, start + PER).map((v, i) => ({
      stt: start + i + 1, name: v.name, phone: v.phone, acc: v.acc, role: v.role, route: v.route, hasRoute: v.role === 'Lái xe' && !!v.route,
      status: v.status, stCls: ST_CLS[v.status],
      edit: () => open(v), del: () => this.setState({ del: v, menu: null })
    }));

    const ed = st.edit;
    let e = { show: false, err: {}, msgOn: {}, msg: {}, on: {} };
    if (ed) {
      const set = o => this.setState({ edit: Object.assign({}, this.state.edit, o) });
      const acc = ed.acc.trim().toLowerCase(), ph = digits(ed.phone);
      const msg = {
        name: ed.name.trim() ? '' : 'Nhập tên nhân viên',
        phone: !ph ? 'Nhập số điện thoại' : (ph.length < 10 || ph.length > 11) ? 'Số điện thoại chưa đúng' : '',
        acc: !acc ? 'Nhập tên tài khoản' : /\s/.test(acc) ? 'Tên tài khoản không có dấu cách' : st.list.some(v => v.id !== ed.id && v.acc === acc) ? 'Tên tài khoản đã tồn tại' : ''
      };
      const isDriver = ed.role === 'Lái xe', routeBad = isDriver && !ed.route;
      const bad = routeBad || Object.keys(msg).some(k => msg[k]);
      const ddm = (key, list) => {
        const v = ed[key], openM = st.menu === 'e-' + key;
        return { text: v, open: openM, boxCls: openM ? 'open' : '',
          toggle: () => this.setState({ menu: this.state.menu === 'e-' + key ? null : 'e-' + key }),
          opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => { set({ [key]: o }); this.setState({ menu: null }); } })) };
      };
      const keys = ['name', 'phone', 'acc'];
      e = {
        show: true, isNew: !ed.id, title: ed.id ? 'Sửa nhân viên' : 'Thêm nhân viên',
        name: ed.name, phone: ed.phone, acc: ed.acc,
        on: Object.fromEntries(keys.map(k => [k, ev => set({ [k]: ev.target.value })])),
        err: Object.fromEntries(keys.map(k => [k, ed.tried && msg[k] ? 'err' : ''])),
        msgOn: Object.fromEntries(keys.map(k => [k, !!(ed.tried && msg[k])])),
        msg,
        role: ddm('role', ROLES), status: ddm('status', STATUS),
        isDriver, notDriver: !isDriver, routeErr: ed.tried && routeBad ? 'err' : '', routeMsgOn: !!(ed.tried && routeBad),
        route: (() => { const r = ddm('route', ROUTES); if (!ed.route) r.text = 'Chọn tuyến'; return r; })(),
        close: () => this.setState({ edit: null, menu: null }),
        save: () => {
          if (bad) { set({ tried: true }); return; }
          const item = { id: ed.id || Math.max(0, ...st.list.map(v => v.id)) + 1, name: ed.name.trim(), phone: ed.phone.trim(), acc, role: ed.role, status: ed.status, route: isDriver ? ed.route : '' };
          const list = ed.id ? st.list.map(v => v.id === ed.id ? item : v) : st.list.concat([item]);
          this.setState({ list, edit: null, menu: null });
          flash(ed.id ? 'Đã lưu nhân viên ' + item.name : 'Đã thêm nhân viên ' + item.name);
        }
      };
    }
    const dv = st.del;
    const x = dv ? {
      show: true, name: dv.name, acc: dv.acc,
      no: () => this.setState({ del: null }),
      yes: () => { this.setState({ list: st.list.filter(v => v.id !== dv.id), del: null }); flash('Đã xoá nhân viên ' + dv.name); }
    } : { show: false };
    return {
      q: st.q, onQ: ev => this.setState({ q: ev.target.value, page: 1 }),
      f: { role: mk('role', ROLES), st: mk('st', STATUS) },
      closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.role || st.st),
      clearAll: () => this.setState({ q: '', role: '', st: '', menu: null, page: 1 }),
      rows, empty: total === 0, total, from: total ? start + 1 : 0, to: Math.min(start + PER, total),
      pages: Array.from({ length: nPages }, (_, i) => ({ n: i + 1, cls: i + 1 === pg ? 'on' : '', cur: i + 1 === pg ? 'page' : 'false', go: () => this.setState({ page: i + 1 }) })),
      prevDis: pg <= 1, nextDis: pg >= nPages,
      prev: () => this.setState({ page: Math.max(1, pg - 1) }), next: () => this.setState({ page: Math.min(nPages, pg + 1) }),
      openAdd: () => open(null),
      e, x, toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function NhanVien(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Danh sách nhân viên" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              Danh sách nhân viên
            </h1>
            {" "}
            <button className="m-btn filled" onClick={v.openAdd}>
              <span className="ms" aria-hidden="true">
                person_add
              </span>
              Thêm nhân viên
            </button>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách nhân viên
            </h2>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc nhân viên">
              {" "}
              <label className="fsearch">
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="Tên, SĐT hoặc tên tài khoản" aria-label="Tìm nhân viên" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
              </label>
              {" "}
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.role?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.role?.open} onClick={v.f?.role?.toggle}>
                  <span className="k">
                    Nhóm quyền
                  </span>
                  {$B(v.f?.role?.on) && (
                    <>
                      {": "}{$T(v.f?.role?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Nhóm quyền" onClick={v.f?.role?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.role?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.role?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Nhóm quyền">
                      {" "}
                      {$L(v.f?.role?.opts).map((o, i_o) => (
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
              <table className="m-table nv-table">
                <thead>
                  <tr>
                    <th className="stt">
                      STT
                    </th>
                    <th>
                      Tên nhân viên
                    </th>
                    <th>
                      SĐT
                    </th>
                    <th>
                      Tên tài khoản
                    </th>
                    <th>
                      Nhóm quyền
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
                        <td className="name">
                          {$T(r?.name)}
                        </td>
                        <td className="muted">
                          {$T(r?.phone)}
                        </td>
                        <td className="acc">
                          {$T(r?.acc)}
                        </td>
                        <td>
                          {$T(r?.role)}
                          {$B(r?.hasRoute) && (
                            <>
                              <span className="sub">
                                {"Tuyến "}{$T(r?.route)}
                              </span>
                            </>
                          )}
                        </td>
                        <td>
                          <span className={$A(`m-status ${$T(r?.stCls)}`)}>
                            {$T(r?.status)}
                          </span>
                        </td>
                        <td className="act">
                          <button className="icon-btn" aria-label={`Sửa ${$T(r?.name)}`} title="Sửa" onClick={r?.edit}>
                            <span className="ms" aria-hidden="true">
                              edit
                            </span>
                          </button>
                          <button className="icon-btn del" aria-label={`Xoá ${$T(r?.name)}`} title="Xoá" onClick={r?.del}>
                            <span className="ms" aria-hidden="true">
                              delete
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
                  Không có nhân viên nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  {"Hiển thị "}{$T(v.from)}–{$T(v.to)}{" trên "}{$T(v.total)}{" nhân viên"}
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
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="nv-t">
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <h2 id="nv-t" style={$css("flex: 1;")}>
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
                    <div className={$A(`m-field ${$T(v.e?.err?.name)}`)}>
                      <label htmlFor="nv-ten">
                        Tên nhân viên
                      </label>
                      <div className="box">
                        <input id="nv-ten" placeholder="Nhập họ tên" value={$T(v.e?.name)} onInput={v.e?.on?.name} onChange={$noop} />
                      </div>
                      {$B(v.e?.msgOn?.name) && (
                        <>
                          <span className="sup">
                            {$T(v.e?.msg?.name)}
                          </span>
                        </>
                      )}
                    </div>
                    {" "}
                    <div className="g2">
                      {" "}
                      <div className={$A(`m-field ${$T(v.e?.err?.phone)}`)}>
                        <label htmlFor="nv-sdt">
                          Số điện thoại
                        </label>
                        <div className="box">
                          <input id="nv-sdt" placeholder="VD: 0912 345 678" value={$T(v.e?.phone)} onInput={v.e?.on?.phone} onChange={$noop} />
                        </div>
                        {$B(v.e?.msgOn?.phone) && (
                          <>
                            <span className="sup">
                              {$T(v.e?.msg?.phone)}
                            </span>
                          </>
                        )}
                      </div>
                      <div className={$A(`m-field ${$T(v.e?.err?.acc)}`)}>
                        <label htmlFor="nv-tk">
                          Tên tài khoản
                        </label>
                        <div className="box">
                          <input id="nv-tk" placeholder="VD: huongttm" value={$T(v.e?.acc)} onInput={v.e?.on?.acc} onChange={$noop} />
                        </div>
                        {$B(v.e?.msgOn?.acc) && (
                          <>
                            <span className="sup">
                              {$T(v.e?.msg?.acc)}
                            </span>
                          </>
                        )}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="g2">
                      {" "}
                      <div className="m-field dd">
                        <label id="l-role">
                          Nhóm quyền
                        </label>
                        <button type="button" className={$A(`box ${$T(v.e?.role?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.role?.open} aria-labelledby="l-role" onClick={v.e?.role?.toggle}>
                          <span className="v">
                            {$T(v.e?.role?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.e?.role?.open) && (
                          <>
                            <div className="fback" onClick={v.closeMenus}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-role">
                              {$L(v.e?.role?.opts).map((o, i_o) => (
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
                      {$B(v.e?.isDriver) && (
                        <>
                          <div className={$A(`m-field dd ${$T(v.e?.routeErr)}`)}>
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
                            {$B(v.e?.routeMsgOn) && (
                              <>
                                <span className="sup">
                                  Lái xe phải thuộc một tuyến
                                </span>
                              </>
                            )}
                          </div>
                        </>
                      )}
                      {" "}
                      {$B(v.e?.notDriver) && (
                        <>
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
                        </>
                      )}
                      {" "}
                    </div>
                    {" "}
                    {$B(v.e?.isDriver) && (
                      <>
                        <div className="g2">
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
                        </div>
                      </>
                    )}
                    {" "}
                  </div>
                  {" "}
                  {$B(v.e?.isNew) && (
                    <>
                      <div style={$css("display: flex; gap: 8px; padding: 10px 12px; border-radius: var(--corner-medium); background: var(--surface-container-low); font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                        <span className="ms" aria-hidden="true" style={$css("font-size: 18px;")}>
                          key
                        </span>
                        <span>
                          Không cần đặt mật khẩu. Nhân viên tự đặt mật khẩu ở lần đăng nhập đầu tiên bằng tên tài khoản này.
                        </span>
                      </div>
                    </>
                  )}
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
          {$B(v.x?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="nv-x" style={$css("max-width: 420px;")}>
                  {" "}
                  <h2 id="nv-x">
                    {"Xoá nhân viên "}{$T(v.x?.name)}?
                  </h2>
                  {" "}
                  <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                    {"Tài khoản "}
                    <b style={$css("color: var(--on-surface);")}>
                      {$T(v.x?.acc)}
                    </b>
                    {" sẽ không đăng nhập được nữa. Không thể hoàn tác thao tác này."}
                  </p>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.x?.no}>
                      Không xoá
                    </button>
                    {" "}
                    <button className="m-btn danger" onClick={v.x?.yes}>
                      <span className="ms" aria-hidden="true">
                        delete
                      </span>
                      Xoá nhân viên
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
