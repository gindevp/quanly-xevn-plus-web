// Danh sách khách trung chuyển — chuyển từ DanhSachKhachTC.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './DanhSachKhachTC.css?raw';
import AppNav from './AppNav.jsx';

const ROUTES = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
const ABBR = { 'Nam Định': 'NĐ', 'Thái Bình': 'TB', 'Ninh Bình': 'NB', 'Việt Trì': 'VT', 'Phú Thọ': 'PT', 'Yên Bái': 'YB' };
const LOTS = Object.fromEntries(Object.entries(ABBR).map(([r, a]) => [r, { don: [a + ' - GA', a + ' - HĐ', a + ' - BC'], tra: ['GA - ' + a, 'HĐ - ' + a, 'BC - ' + a] }]));
const AREAS = { 'Nam Định': ['TP Nam Định', 'Mỹ Lộc', 'Vụ Bản', 'Ý Yên'], 'Thái Bình': ['TP Thái Bình', 'Vũ Thư'], 'Ninh Bình': ['TP Ninh Bình', 'Hoa Lư'], 'Việt Trì': ['TP Việt Trì'], 'Phú Thọ': ['TX Phú Thọ'], 'Yên Bái': ['TP Yên Bái'] };
const TYPE = { don: 'Đón', tra: 'Trả' };
// [code, route, area, type, date, name, phone, grp, mainTime, lot, tc, tcTime, plate, status, addr, created]
const RAW = [
  ['VE930970-01', 'Nam Định', 'TP Nam Định', 'don', '2026-12-07', 'Nguyễn Thu Hà', '0912 *** 381', '', '06:00', 'NĐ - GA', 'TC-00206', '05:10', '18B03112', 'ok', '12 Trần Hưng Đạo, P. Bà Triệu', '06/12 15:20'],
  ['VE930970-03', 'Nam Định', 'TP Nam Định', 'don', '2026-12-07', 'Trần Văn Minh', '0983 *** 120', '', '06:00', 'NĐ - GA', 'TC-00206', '05:10', '18B03112', 'ok', 'KĐT Hoà Vượng, lô B4', '06/12 15:41'],
  ['VE930971-02', 'Nam Định', 'TP Nam Định', 'don', '2026-12-07', 'Lê Thị Hồng', '0868 *** 774', '', '06:00', 'NĐ - HĐ', 'TC-00208', '05:20', '18B03309', 'ok', 'Ngã tư Đông A, Lộc Hạ', '06/12 16:02'],
  ['VE930972-01', 'Nam Định', 'TP Nam Định', 'don', '2026-12-07', 'Phạm Quốc Bảo', '0904 *** 552', 'N2', '06:00', 'NĐ - BC', 'TC-00206', '05:10', '18B03112', 'ok', '45 Văn Cao, P. Năng Tĩnh', '06/12 16:30'],
  ['VE930972-02', 'Nam Định', 'TP Nam Định', 'don', '2026-12-07', 'Phạm Minh Đức', '0904 *** 552', 'N2', '06:00', 'NĐ - BC', 'TC-00206', '05:10', '18B03112', 'ok', '45 Văn Cao, P. Năng Tĩnh', '06/12 16:30'],
  ['VE930972-03', 'Nam Định', 'Mỹ Lộc', 'don', '2026-12-07', 'Vũ Thị Lan', '0389 *** 445', '', '06:00', 'NĐ - BC', 'TC-00208', '05:20', '18B03309', 'ok', 'Thị trấn Mỹ Lộc', '06/12 17:12'],
  ['VE930970-05', 'Nam Định', 'TP Nam Định', 'don', '2026-12-07', 'Đỗ Mai Anh', '0355 *** 908', '', '06:00', 'NĐ - GA', 'TC-00206', '05:10', '18B03112', 'ok', 'Chợ Rồng, Hà Thanh', '06/12 18:05'],
  ['VE931003-02', 'Nam Định', 'TP Nam Định', 'don', '2026-12-07', 'Đinh Công Sơn', '0329 *** 581', '', '07:00', 'NĐ - HĐ', 'TC-00209', '06:15', '18B03254', 'ok', 'Lộc Vượng, gần cầu Đò Quan', '06/12 19:40'],
  ['VE931001-04', 'Nam Định', 'Vụ Bản', 'don', '2026-12-07', 'Lý Thu Phương', '0918 *** 104', '', '07:00', 'NĐ - GA', 'TC-00209', '06:15', '18B03254', 'cancel', 'Vụ Bản, ngã ba Gôi', '06/12 20:11'],
  ['VE931102-02', 'Nam Định', 'Ý Yên', 'don', '2026-12-07', 'Mai Thị Hoa', '0975 *** 018', '', '08:00', 'NĐ - BC', 'TC-00210', '07:10', '18B03309', 'ok', 'Nam Vân, gần UBND xã', '06/12 21:03'],
  ['VE929801-01', 'Nam Định', 'TP Nam Định', 'tra', '2026-12-07', 'Kiều Văn Đạt', '0904 *** 390', '', '15:00', 'GA - NĐ', 'TC-00214', '17:00', '18B03112', 'ok', '17 Quang Trung, P. Quang Trung', '07/12 08:15'],
  ['VE929802-03', 'Nam Định', 'TP Nam Định', 'tra', '2026-12-07', 'Tạ Thị Ngân', '0386 *** 551', '', '15:00', 'HĐ - NĐ', 'TC-00214', '17:00', '18B03112', 'ok', 'KĐT Dệt May, P. Lộc Hạ', '07/12 09:02'],
  ['VE929803-01', 'Nam Định', 'Mỹ Lộc', 'tra', '2026-12-07', 'Vương Minh Khoa', '0972 *** 846', '', '15:00', 'BC - NĐ', 'TC-00214', '17:00', '18B03112', 'ok', 'Thị trấn Mỹ Lộc', '07/12 09:30'],
  ['VE929901-02', 'Nam Định', 'TP Nam Định', 'tra', '2026-12-07', 'Cao Văn Thịnh', '0868 *** 993', '', '17:00', 'GA - NĐ', 'TC-00215', '19:00', '', 'ok', 'Lộc An, gần chợ Viềng', '07/12 10:44'],
  ['VE940112-01', 'Thái Bình', 'TP Thái Bình', 'tra', '2026-12-07', 'Hà Văn Quyết', '0983 *** 662', '', '15:00', 'GA - TB', 'TC-00213', '16:55', '17B02218', 'ok', '28 Lý Bôn, P. Đề Thám', '07/12 07:58'],
  ['VE940113-02', 'Thái Bình', 'Vũ Thư', 'tra', '2026-12-07', 'Lương Thị Mai', '0356 *** 210', '', '15:00', 'GA - TB', 'TC-00213', '16:55', '17B02218', 'ok', 'Thị trấn Vũ Thư', '07/12 08:40'],
  ['VE950201-01', 'Ninh Bình', 'Hoa Lư', 'don', '2026-12-07', 'Trương Văn Nghĩa', '0913 *** 557', '', '14:00', 'NB - GA', 'TC-00211', '13:10', '35B01174', 'ok', 'Tràng An, Trường Yên', '07/12 06:12'],
  ['VE931201-01', 'Nam Định', 'TP Nam Định', 'don', '2026-12-08', 'Nguyễn Hữu Tài', '0912 *** 448', '', '06:00', 'NĐ - GA', 'TC-00216', '05:10', '', 'ok', '9 Hoàng Văn Thụ, P. Nguyễn Du', '07/12 14:20'],
  ['VE931202-01', 'Nam Định', 'Vụ Bản', 'don', '2026-12-08', 'Phùng Thị Yến', '0977 *** 305', '', '06:00', 'NĐ - HĐ', 'TC-00217', '05:20', '', 'ok', 'Thị trấn Gôi', '07/12 14:25'],
  ['VE931203-02', 'Nam Định', 'TP Nam Định', 'don', '2026-12-08', 'Đoàn Minh Châu', '0965 *** 871', '', '07:00', 'NĐ - BC', '', '', '', 'wait', '61 Hàn Thuyên, P. Vị Xuyên', '07/12 15:02']
];
const INIT = RAW.filter(r => r[10]).map(([code, route, area, type, date, name, phone, grp, mainTime, lot, tc, tcTime, plate, s, addr, created], i) => ({ id: i + 1, code, route, area, type, date, name, phone, grp, mainTime, lot, tc, tcTime, plate, s, addr, created }));
const statusOf = k => k.s === 'cancel' ? 'Đã huỷ' : 'Đã xếp xe TC';
const ST_CLS = { 'Đã xếp xe TC': 'm-status success', 'Chưa xếp xe TC': 'm-status warning', 'Đã huỷ': 'm-status neutral' };
const STS = ['Đã xếp xe TC', 'Đã huỷ'];
const dm = s => s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4);
const PER = 10;
const D0 = '2026-12-07', D1 = '2026-12-08';

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { q: '', dFrom: D0, dTo: D1, type: '', route: '', lot: '', st: '', menu: null, page: 1 }; }
  renderVals() {
    const st = this.state;
    const q = st.q.trim().toLowerCase(), qd = st.q.replace(/\D/g, '');
    const filtered = INIT.filter(k => (!st.dFrom || k.date >= st.dFrom) && (!st.dTo || k.date <= st.dTo) && (!st.type || TYPE[k.type] === st.type)
      && (!st.route || k.route === st.route) && (!st.lot || k.lot === st.lot) && (!st.st || statusOf(k) === st.st)
      && (!q || (k.code + ' ' + k.name).toLowerCase().indexOf(q) >= 0 || (qd.length >= 3 && k.phone.replace(/\D/g, '').indexOf(qd) >= 0)))
      .sort((a, b) => (a.date + a.mainTime + a.code) > (b.date + b.mainTime + b.code) ? 1 : -1);
    const mk = (key, list, extra) => { const v = st[key]; return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
      toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
      clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState(Object.assign({ [key]: '', menu: null, page: 1 }, extra || {})); },
      opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState(Object.assign({ [key]: o === v ? '' : o, menu: null, page: 1 }, extra || {})) })) }; };
    const rs = st.route ? [st.route] : ROUTES;
    const lotOpts = rs.reduce((a, r) => a.concat(st.type === 'Đón' ? LOTS[r].don : st.type === 'Trả' ? LOTS[r].tra : LOTS[r].don.concat(LOTS[r].tra)), []);
        const nPages = Math.max(1, Math.ceil(filtered.length / PER)), pg = Math.min(st.page, nPages), start = (pg - 1) * PER;
    const rows = filtered.slice(start, start + PER).map((k, i) => { const s = statusOf(k); return {
      stt: start + i + 1, code: k.code, area: k.area, route: 'Tuyến ' + k.route, st: s, stCls: ST_CLS[s], rowCls: s === 'Đã huỷ' ? 'done' : '',
      date: dm(k.date), name: k.name, phone: k.phone, grp: k.grp, hasGrp: !!k.grp, mainTime: k.mainTime, lot: k.lot,
      hasTc: !!k.tc, noTc: !k.tc, tcCode: k.tc, tcInfo: ' · ' + k.tcTime + ' · ' + (k.plate || 'chưa gán xe'),
      type: TYPE[k.type] + ' khách', typeIcon: k.type === 'don' ? 'login' : 'logout', addr: k.addr,
      createdT: k.created.slice(6), createdD: k.created.slice(0, 5) + '/2026' }; });
    return {
      q: st.q, onQ: ev => this.setState({ q: ev.target.value, page: 1 }),
      dFrom: st.dFrom, dTo: st.dTo, onFrom: ev => { const v = ev.target.value; this.setState({ dFrom: v, dTo: st.dTo && v > st.dTo ? v : st.dTo, page: 1 }); }, onTo: ev => this.setState({ dTo: ev.target.value, page: 1 }),
      f: { type: mk('type', ['Đón', 'Trả'], { lot: '' }), route: mk('route', ROUTES, { lot: '' }), lot: mk('lot', lotOpts), st: mk('st', STS) },
      closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.type || st.route || st.lot || st.st || st.dFrom !== D0 || st.dTo !== D1),
      clearAll: () => this.setState({ q: '', type: '', route: '', lot: '', st: '', dFrom: D0, dTo: D1, menu: null, page: 1 }),
      rows, empty: rows.length === 0, from: filtered.length ? start + 1 : 0, to: start + rows.length, total: filtered.length,
      pages: Array.from({ length: nPages }, (_, i) => ({ n: i + 1, cls: i + 1 === pg ? 'on' : '', cur: i + 1 === pg ? 'page' : 'false', go: () => this.setState({ page: i + 1 }) })),
      prevDis: pg <= 1, nextDis: pg >= nPages, prev: () => this.setState({ page: Math.max(1, pg - 1) }), next: () => this.setState({ page: Math.min(nPages, pg + 1) })
    };
  }
}

const DEFAULTS = {};

export default function DanhSachKhachTC(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Danh sách khách đã trung chuyển" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              Danh sách khách trung chuyển
            </h1>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách khách trung chuyển
            </h2>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc khách trung chuyển">
              {" "}
              <label className="fsearch">
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="Mã vé, tên, SĐT khách" aria-label="Tìm khách" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
              </label>
              {" "}
              <label className="fdate">
                <span className="ms" aria-hidden="true">
                  calendar_today
                </span>
                <input type="date" value={$T(v.dFrom)} onInput={v.onFrom} onChange={v.onFrom} aria-label="Từ ngày" />
                <span style={$css("color: var(--on-surface-variant);")}>
                  –
                </span>
                <input type="date" value={$T(v.dTo)} min={$A(v.dFrom)} onInput={v.onTo} onChange={v.onTo} aria-label="Đến ngày" />
              </label>
              {" "}
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.type?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.type?.open} onClick={v.f?.type?.toggle}>
                  <span className="k">
                    Loại TC
                  </span>
                  {$B(v.f?.type?.on) && (
                    <>
                      {": "}{$T(v.f?.type?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Loại TC" onClick={v.f?.type?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.type?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.type?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Loại TC">
                      {" "}
                      {$L(v.f?.type?.opts).map((o, i_o) => (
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
                <button className={$A(`fchip ${$T(v.f?.lot?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.lot?.open} onClick={v.f?.lot?.toggle}>
                  <span className="k">
                    Lộ trình
                  </span>
                  {$B(v.f?.lot?.on) && (
                    <>
                      {": "}{$T(v.f?.lot?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Lộ trình" onClick={v.f?.lot?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.lot?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.lot?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Lộ trình">
                      {" "}
                      {$L(v.f?.lot?.opts).map((o, i_o) => (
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
              <table className="m-table kh-table">
                <thead>
                  <tr>
                    <th className="stt">
                      STT
                    </th>
                    <th>
                      Mã vé
                    </th>
                    <th>
                      Lộ trình
                    </th>
                    <th>
                      Trạng thái
                    </th>
                    <th>
                      Ngày đi
                    </th>
                    <th>
                      Khách hàng
                    </th>
                    <th>
                      Thông tin chuyến
                    </th>
                    <th>
                      Điểm đón / trả
                    </th>
                    <th>
                      Ngày tạo
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$L(v.rows).map((r, i_r) => (
                    <React.Fragment key={i_r}>
                      <tr className={$A(r?.rowCls)}>
                        <td className="stt">
                          {$T(r?.stt)}
                        </td>
                        <td className="code">
                          {$T(r?.code)}
                        </td>
                        <td style={$css("font-weight: 600;")}>
                          {$T(r?.lot)}
                          <span className="sub2" style={$css("font-weight: 400;")}>
                            {$T(r?.route)}
                          </span>
                        </td>
                        <td className="keep">
                          <span className={$A(r?.stCls)}>
                            {$T(r?.st)}
                          </span>
                        </td>
                        <td className="tm">
                          {$T(r?.date)}
                        </td>
                        <td>
                          <span className="nm">
                            {$T(r?.name)}
                          </span>
                          {$B(r?.hasGrp) && (
                            <>
                              <span className="grp" title="Đi cùng nhóm">
                                {$T(r?.grp)}
                              </span>
                            </>
                          )}
                          <span className="sub2">
                            {$T(r?.phone)}
                          </span>
                        </td>
                        <td>
                          {"Chuyến chính "}
                          <span className="tm" style={$css("font-weight: 600;")}>
                            {$T(r?.mainTime)}
                          </span>
                          <span className="tc" style={$css("display: flex;")}>
                            <span className="ms" aria-hidden="true">
                              local_taxi
                            </span>
                            <b>
                              {$T(r?.tcCode)}
                            </b>
                            {$T(r?.tcInfo)}
                          </span>
                        </td>
                        <td className="addr">
                          <span className="type">
                            <span className="ms" aria-hidden="true">
                              {$T(r?.typeIcon)}
                            </span>
                            {$T(r?.type)}
                          </span>
                          <span className="sub2" style={$css("color: var(--on-surface);")}>
                            {$T(r?.addr)}
                          </span>
                        </td>
                        <td className="tm">
                          {$T(r?.createdT)}
                          <span className="sub2">
                            {$T(r?.createdD)}
                          </span>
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
                  Không có khách nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  {"Hiển thị "}{$T(v.from)}–{$T(v.to)}{" trên "}{$T(v.total)}{" khách"}
                </span>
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
        </main>
        {" "}
      </div>
      {" "}
    </>
  );
}
