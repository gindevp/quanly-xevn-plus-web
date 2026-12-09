// Phiên đăng nhập & thiết bị — chuyển từ PhienDangNhap.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './PhienDangNhap.css?raw';
import AppNav from './AppNav.jsx';

const INIT = [
  ['Nguyễn Hữu Đức', '01668', 'Điều hành', 'Chrome', 'Windows', 'adae8495', '113.190.28.145', '12:10:18 3/12/2026', 'pending'],
  ['Trần Thị Mai Hương', '01542', 'Tổng đài', 'Edge', 'Windows', '7f3c21b9', '14.232.71.20', '11:58:40 3/12/2026', 'pending'],
  ['Phạm Thanh Bình', '02031', 'Lái xe', 'Safari', 'iOS', 'c91d07ee', '27.72.104.9', '11:42:05 3/12/2026', 'pending'],
  ['Vũ Thị Hạnh', '01377', 'Kế toán', 'Chrome', 'macOS', '5b8e44a0', '171.224.180.33', '10:15:27 3/12/2026', 'pending'],
  ['Nguyễn Thị Lan', '01560', 'Tổng đài', 'Chrome', 'Windows', 'e204fa61', '113.190.28.145', '08:02:11 3/12/2026', 'approved'],
  ['Nguyễn Hữu Đức', '01668', 'Điều hành', 'Chrome', 'Windows', '41c0d2aa', '113.190.30.12', '07:58:20 1/12/2026', 'approved'],
  ['Phạm Minh Tuấn', '01402', 'Điều hành', 'Chrome', 'Windows', '9a1b3c77', '42.114.36.201', '07:45:59 3/12/2026', 'approved'],
  ['Đỗ Văn Khánh', '01418', 'Điều hành', 'Chrome', 'Android', '3e6d90f2', '116.96.45.12', '19:21:03 2/12/2026', 'approved'],
  ['Phạm Văn Vũ', '02044', 'Lái xe', 'Chrome', 'Android', 'b7c2e815', '27.67.190.88', '05:30:42 2/12/2026', 'approved'],
  ['Hoàng Thị Ngọc', '01391', 'Kế toán', 'Firefox', 'Windows', '0d4f6a2c', '14.162.9.77', '14:12:36 1/12/2026', 'approved'],
  ['Lê Thu Trang', '01577', 'Tổng đài', 'Chrome', 'Windows', '6c90ab13', '103.199.4.50', '22:48:09 30/11/2026', 'rejected']
].map(([name, code, role, browser, os, dev, ip, time, status], i) => ({ id: i + 1, name, code, role, browser, os, dev, ip, time, status }));
const TABS = [['pending', 'Chờ duyệt', 'Yêu cầu lúc'], ['approved', 'Đã duyệt', 'Duyệt lúc'], ['rejected', 'Đã từ chối', 'Từ chối lúc']];
const ICON = { iOS: 'smartphone', Android: 'smartphone' };
const NOW = '14:36:12 3/12/2026';
const kindOf = v => (v.os === 'iOS' || v.os === 'Android') ? 'mobile' : 'web';
const KIND = { web: 'Máy tính', mobile: 'Điện thoại' };

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { list: INIT, tab: 'pending', q: '', revoke: null, toast: '', prev: null }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = (msg, prev) => { clearTimeout(this.tt); this.setState({ toast: msg, prev: prev || null }); this.tt = setTimeout(() => this.setState({ toast: '', prev: null }), 4000); };
    const setStatus = (ids, status) => st.list.map(v => ids.indexOf(v.id) >= 0 ? Object.assign({}, v, { status, time: NOW }) : v);
    const oldOf = v => st.list.find(o => o.id !== v.id && o.status === 'approved' && o.code === v.code && kindOf(o) === kindOf(v));
    const approveIds = ids => { const olds = ids.map(i => oldOf(st.list.find(v => v.id === i))).filter(Boolean).map(o => o.id);
      return st.list.map(v => ids.indexOf(v.id) >= 0 ? Object.assign({}, v, { status: 'approved', time: NOW }) : olds.indexOf(v.id) >= 0 ? Object.assign({}, v, { status: 'rejected', time: NOW, replaced: true }) : v); };
    const q = st.q.trim().toLowerCase();
    const match = v => !q || (v.name + ' ' + v.code + ' ' + v.ip).toLowerCase().indexOf(q) >= 0;
    const tab = TABS.find(t => t[0] === st.tab);
    const rows = st.list.filter(v => v.status === st.tab && match(v)).map(v => ({
      name: v.name, code: v.code, role: v.role, browser: v.browser, os: v.os, dev: v.dev, ip: v.ip, time: v.time,
      icon: ICON[v.os] || 'computer', kindTxt: KIND[kindOf(v)] + (v.replaced ? ' · đã bị thay bằng thiết bị mới' : ''),
      replaceOn: v.status !== 'approved' && !!oldOf(v), replaceTxt: oldOf(v) ? KIND[kindOf(v)].toLowerCase() + ' đang dùng (' + oldOf(v).browser + ' · ' + oldOf(v).os + ')' : '',
      pending: v.status === 'pending', approved: v.status === 'approved', rejected: v.status === 'rejected',
      approve: () => { const before = st.list, o = oldOf(v); this.setState({ list: approveIds([v.id]) }); flash('Đã duyệt thiết bị của ' + v.name + (o ? ', thu hồi ' + KIND[kindOf(o)].toLowerCase() + ' cũ' : ''), before); },
      reject: () => { const before = st.list; this.setState({ list: setStatus([v.id], 'rejected') }); flash('Đã từ chối thiết bị của ' + v.name, before); },
      revoke: () => this.setState({ revoke: v })
    }));
    const pend = st.list.filter(v => v.status === 'pending' && match(v));
    const rv = st.revoke;
    return {
      q: st.q, onQ: e => this.setState({ q: e.target.value }),
      tabs: TABS.map(([k, n]) => ({ name: n, n: st.list.filter(v => v.status === k && match(v)).length, cls: k === st.tab ? 'on' : '', sel: k === st.tab ? 'true' : 'false', pick: () => this.setState({ tab: k }) })),
      timeHead: tab[2], rows, empty: rows.length === 0,
      emptyText: q ? 'Không có thiết bị nào khớp tìm kiếm.' : st.tab === 'pending' ? 'Không có yêu cầu đăng nhập nào đang chờ duyệt.' : 'Chưa có thiết bị nào.',
      canBulk: st.tab === 'pending' && pend.length > 1, pendingN: pend.length,
      approveAll: () => { const before = st.list; this.setState({ list: approveIds(pend.map(v => v.id)) }); flash('Đã duyệt ' + pend.length + ' thiết bị', before); },
      x: rv ? { show: true, name: rv.name, device: rv.browser + ' · ' + rv.os,
        no: () => this.setState({ revoke: null }),
        yes: () => { this.setState({ list: setStatus([rv.id], 'rejected'), revoke: null }); flash('Đã thu hồi thiết bị của ' + rv.name); } } : { show: false },
      toastOn: !!st.toast, toast: st.toast, undoOn: !!st.prev,
      undo: () => { clearTimeout(this.tt); this.setState({ list: st.prev, toast: '', prev: null }); }
    };
  }
}

const DEFAULTS = {};

export default function PhienDangNhap(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Phiên đăng nhập & thiết bị" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              {"Phiên đăng nhập & thiết bị"}
            </h1>
            {" "}
            <span style={$css("display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px; border-radius: var(--corner-full); background: var(--surface-container-lowest); border: 1px solid var(--outline-variant); font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
              <span className="ms" aria-hidden="true" style={$css("font-size: 18px;")}>
                devices
              </span>
              {"Mỗi tài khoản dùng tối đa "}
              <b style={$css("color: var(--on-surface);")}>
                1 máy tính + 1 điện thoại
              </b>
            </span>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách thiết bị
            </h2>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc thiết bị">
              {" "}
              <label className="fsearch">
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="Tên, mã nhân viên hoặc IP" aria-label="Tìm thiết bị" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
              </label>
              {" "}
              {$B(v.canBulk) && (
                <>
                  <div className="bulk">
                    <button className="b-ok" onClick={v.approveAll}>
                      Duyệt tất cả ({$T(v.pendingN)})
                    </button>
                  </div>
                </>
              )}
              {" "}
            </div>
            {" "}
            <div className="ftabs" role="tablist" aria-label="Trạng thái thiết bị">
              {" "}
              {$L(v.tabs).map((t, i_t) => (
                <React.Fragment key={i_t}>
                  {" "}
                  <button role="tab" className={$A(t?.cls)} aria-selected={t?.sel} onClick={t?.pick}>
                    {$T(t?.name)}
                    <span className="n">
                      {$T(t?.n)}
                    </span>
                  </button>
                  {" "}
                </React.Fragment>
              ))}
              {" "}
            </div>
            {" "}
            <div className="scroll-x">
              {" "}
              <table className="m-table dv-table">
                <thead>
                  <tr>
                    <th>
                      Tài khoản
                    </th>
                    <th>
                      Thiết bị
                    </th>
                    <th>
                      {$T(v.timeHead)}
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
                        <td className="acc">
                          <a href="#/NhanVien">
                            {$T(r?.name)}
                          </a>
                          <span className="meta">
                            {$T(r?.code)}{" · "}{$T(r?.role)}
                          </span>
                        </td>
                        <td>
                          <div className="dev">
                            <span className="ico" aria-hidden="true">
                              <span className="ms">
                                {$T(r?.icon)}
                              </span>
                            </span>
                            <span>
                              <span className="nm">
                                {$T(r?.browser)}{" · "}{$T(r?.os)}
                              </span>
                              <span className="meta">
                                {$T(r?.kindTxt)}{" · Mã "}{$T(r?.dev)}{"… · IP gần nhất "}{$T(r?.ip)}
                              </span>
                              {$B(r?.replaceOn) && (
                                <>
                                  <span className="meta" style={$css("color: var(--warning); font-weight: 500;")}>
                                    {"Duyệt sẽ thay "}{$T(r?.replaceTxt)}
                                  </span>
                                </>
                              )}
                            </span>
                          </div>
                        </td>
                        <td className="tm">
                          {$T(r?.time)}
                        </td>
                        <td className="act">
                          {" "}
                          {$B(r?.pending) && (
                            <>
                              <span className="acts">
                                <button className="b-no" onClick={r?.reject}>
                                  Từ chối
                                </button>
                                <button className="b-ok" onClick={r?.approve}>
                                  Duyệt
                                </button>
                              </span>
                            </>
                          )}
                          {" "}
                          {$B(r?.approved) && (
                            <>
                              <span className="acts">
                                <button className="b-no" onClick={r?.revoke}>
                                  Thu hồi
                                </button>
                              </span>
                            </>
                          )}
                          {" "}
                          {$B(r?.rejected) && (
                            <>
                              <span className="acts">
                                <button className="b-ok" onClick={r?.approve}>
                                  Duyệt lại
                                </button>
                              </span>
                            </>
                          )}
                          {" "}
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
                  {$T(v.emptyText)}
                </div>
              </>
            )}
            {" "}
          </section>
          {" "}
          {$B(v.x?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dv-x" style={$css("max-width: 440px;")}>
                  {" "}
                  <h2 id="dv-x">
                    Thu hồi thiết bị?
                  </h2>
                  {" "}
                  <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                    <b style={$css("color: var(--on-surface);")}>
                      {$T(v.x?.name)}
                    </b>
                    {" sẽ bị đăng xuất khỏi "}{$T(v.x?.device)}. Lần đăng nhập sau trên thiết bị này cần được duyệt lại.
                  </p>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.x?.no}>
                      Không
                    </button>
                    {" "}
                    <button className="m-btn danger" onClick={v.x?.yes}>
                      Thu hồi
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
                  {$B(v.undoOn) && (
                    <>
                      <button onClick={v.undo} style={$css("margin-left: 8px; border: 0; background: none; color: var(--inverse-primary); font: 600 13px/18px var(--font-plain); cursor: pointer; pointer-events: auto;")}>
                        Hoàn tác
                      </button>
                    </>
                  )}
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
