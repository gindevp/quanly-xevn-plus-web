// Danh sách chuyến trung chuyển — chuyển từ DanhSachChuyenTC.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './DanhSachChuyenTC.css?raw';
import AppNav from './AppNav.jsx';

const NOW = '2026-12-07T15:00';
const ROUTES = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
const ABBR = { 'Nam Định': 'NĐ', 'Thái Bình': 'TB', 'Ninh Bình': 'NB', 'Việt Trì': 'VT', 'Phú Thọ': 'PT', 'Yên Bái': 'YB' };
const LOTS = Object.fromEntries(Object.entries(ABBR).map(([r, a]) => [r, { don: [a + ' - GA', a + ' - HĐ', a + ' - BC'], tra: ['GA - ' + a, 'HĐ - ' + a, 'BC - ' + a] }]));
const VEHS = [
  { plate: '18B03112', driver: 'Lê Minh Quân', seats: 9 }, { plate: '18B03187', driver: 'Trần Văn Tiến', seats: 9 },
  { plate: '18B03254', driver: 'Đào Văn Hải', seats: 9 }, { plate: '18B03309', driver: 'Nguyễn Đức Mạnh', seats: 16 },
  { plate: '17B02218', driver: 'Phạm Văn Lực', seats: 9 }, { plate: '35B01174', driver: 'Vũ Đình Khải', seats: 9 }
];
const VBY = Object.fromEntries(VEHS.map(v => [v.plate, v]));
const PHONE = { 'Lê Minh Quân': '0912 664 102', 'Trần Văn Tiến': '0983 551 247', 'Đào Văn Hải': '0868 302 915', 'Nguyễn Đức Mạnh': '0355 918 460', 'Phạm Văn Lực': '0916 220 431', 'Vũ Đình Khải': '0974 813 562' };
const DRIVERS = Object.keys(PHONE);
const NAMES = ['Nguyễn Thu Hà', 'Trần Văn Minh', 'Lê Thị Hồng', 'Phạm Quốc Bảo', 'Đỗ Mai Anh', 'Hoàng Đức Long', 'Vũ Thị Lan', 'Bùi Văn Tú', 'Ngô Thanh Thảo', 'Phạm Hải Yến', 'Phan Thu Trang', 'Đinh Công Sơn'];
const ADDR = ['12 Trần Hưng Đạo, P. Bà Triệu', 'KĐT Hoà Vượng, lô B4', 'Ngã tư Đông A, Lộc Hạ', '45 Văn Cao, P. Năng Tĩnh', 'Chợ Rồng, Hà Thanh', 'Big C Nam Định, Lê Hồng Phong', 'Thị trấn Mỹ Lộc', '88 Điện Biên, P. Cửa Bắc'];
// [id, route, type, date, time, pax, plate, status, created]
const RAW = [
  [215, 'Nam Định', 'tra', '2026-12-07', '19:00', 4, '', '', '07/12 14:01'],
  [214, 'Nam Định', 'tra', '2026-12-07', '17:00', 6, '18B03112', '', '07/12 13:40'],
  [213, 'Thái Bình', 'tra', '2026-12-07', '16:55', 3, '17B02218', '', '07/12 11:22'],
  [212, 'Nam Định', 'don', '2026-12-07', '14:30', 5, '18B03187', 'run', '07/12 10:05'],
  [211, 'Ninh Bình', 'don', '2026-12-07', '13:10', 2, '35B01174', 'done', '07/12 09:48'],
  [210, 'Nam Định', 'don', '2026-12-07', '07:10', 7, '18B03309', 'done', '06/12 21:15'],
  [209, 'Nam Định', 'don', '2026-12-07', '06:15', 4, '18B03254', 'done', '06/12 20:50'],
  [208, 'Nam Định', 'don', '2026-12-07', '05:20', 9, '18B03309', 'done', '06/12 20:31'],
  [207, 'Thái Bình', 'don', '2026-12-07', '05:15', 3, '', 'cancel', '06/12 19:02'],
  [206, 'Nam Định', 'don', '2026-12-07', '05:10', 6, '18B03112', 'done', '06/12 18:44'],
  [216, 'Nam Định', 'don', '2026-12-08', '05:10', 5, '', '', '07/12 14:20'],
  [217, 'Nam Định', 'don', '2026-12-08', '05:20', 3, '', '', '07/12 14:25']
];
const INIT = RAW.map(([id, route, type, date, time, pax, plate, s, created]) => ({ id, code: 'TC-' + String(id).padStart(5, '0'), route, type, lot: LOTS[route][type][id % LOTS[route][type].length], date, time, pax, plate,
  driver: plate ? VBY[plate].driver : '', s, created }));
const statusOf = t => t.s === 'cancel' ? 'Đã huỷ' : 'Chờ xuất bến';
const ST_CLS = { 'Chờ xuất bến': 'm-status info', 'Đã huỷ': 'm-status neutral' };
const STS = ['Chờ xuất bến', 'Đã huỷ'];
const TYPE = { don: 'Đón', tra: 'Trả' };
const dm = s => s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4);
const PER = 10;
const toM = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { list: INIT, q: '', dFrom: '2026-12-07', dTo: '2026-12-08', route: '', type: '', lot: '', asg: '', menu: null, page: 1, ed: null, pax: null, del: null, toast: '' }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2600); };
    const q = st.q.trim().toLowerCase();
    const filtered = st.list.filter(t => (!st.dFrom || t.date >= st.dFrom) && (!st.dTo || t.date <= st.dTo) && (!st.route || t.route === st.route) && (!st.type || TYPE[t.type] === st.type)
      && (!st.lot || t.lot === st.lot) && (!st.asg || (st.asg === 'Đã gán' ? !!t.plate : !t.plate && t.s !== 'cancel')) && (!q || (t.code + ' ' + t.plate + ' ' + t.driver).toLowerCase().indexOf(q) >= 0))
      .sort((a, b) => (a.date + a.time) < (b.date + b.time) ? 1 : -1);
    const mk = (key, list) => { const v = st[key]; return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
      toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
      clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ [key]: '', menu: null, page: 1 }); },
      opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState({ [key]: o === v ? '' : o, menu: null, page: 1 }) })) }; };
    const lotOpts = (st.route ? [st.route] : ROUTES).reduce((a, r) => a.concat(st.type === 'Đón' ? LOTS[r].don : st.type === 'Trả' ? LOTS[r].tra : LOTS[r].don.concat(LOTS[r].tra)), []);
    const fRoute = mk('route', ROUTES); fRoute.opts.forEach(o => { o.pick = () => this.setState({ route: o.on ? '' : o.label, lot: '', menu: null, page: 1 }); });
    const fType = mk('type', ['Đón', 'Trả']); fType.opts.forEach(o => { o.pick = () => this.setState({ type: o.on ? '' : o.label, lot: '', menu: null, page: 1 }); });
    const nPages = Math.max(1, Math.ceil(filtered.length / PER)), pg = Math.min(st.page, nPages), start = (pg - 1) * PER;
    const open = t => this.setState({ menu: null, ed: Object.assign({ tried: false }, t) });
    const rows = filtered.slice(start, start + PER).map((t, i) => { const s = statusOf(t), can = s !== 'Đã huỷ'; return {
      stt: start + i + 1, code: t.code, route: t.route, lot: t.lot, type: TYPE[t.type], typeIcon: t.type === 'don' ? 'login' : 'logout', time: t.time, date: dm(t.date), pax: t.pax,
      assigned: !!t.plate, unassigned: !t.plate, plate: t.plate, driver: t.driver, phone: PHONE[t.driver] || '',
      st: s, stCls: ST_CLS[s], rowCls: s === 'Đã huỷ' ? 'done' : '', canEdit: can, noEdit: !can,
      createdT: t.created.slice(6), createdD: t.created.slice(0, 5) + '/2026',
      edit: () => open(t), cancel: () => this.setState({ del: t }), showPax: () => this.setState({ pax: t }) }; });

    const E = st.ed; let e = { show: false };
    if (E) {
      const set = o => this.setState({ ed: Object.assign({}, this.state.ed, o) });
      const ddm = (key, list, onPick, ph) => { const isOpen = st.menu === 'e-' + key; return { text: E[key] || ph, open: isOpen, boxCls: isOpen ? 'open' : '',
        toggle: () => this.setState({ menu: isOpen ? null : 'e-' + key }),
        opts: list.map(o => ({ label: o.label, on: o.v === E[key], cls: o.v === E[key] ? 'on' : '', sel: o.v === E[key] ? 'true' : 'false', pick: () => { onPick(o.v); this.setState({ menu: null }); } })) }; };
      const others = st.list.filter(t => t.id !== E.id && t.date === E.date && t.plate && t.s !== 'cancel');
      const near = t => Math.abs(toM(t.time) - toM(E.time)) < 40;
      let err = '';
      if (E.plate && !E.driver) err = 'Chọn lái xe cho xe ' + E.plate + '.';
      else if (E.plate && E.pax > VBY[E.plate].seats) err = 'Xe ' + E.plate + ' chỉ có ' + VBY[E.plate].seats + ' chỗ, chuyến có ' + E.pax + ' khách.';
      else if (E.plate) { const c = others.find(t => t.plate === E.plate && near(t)) || others.find(t => t.driver === E.driver && near(t));
        if (c) err = (c.plate === E.plate ? 'Xe ' + E.plate : 'Lái xe ' + E.driver) + ' đang chạy chuyến ' + c.code + ' lúc ' + c.time + ', quá gần giờ chuyến này.'; }
      e = { show: true, title: 'Chuyến ' + E.code, sub: E.route + ' · ' + E.lot + ' · ' + TYPE[E.type] + ' · ' + dm(E.date),
        time: E.time, onTime: ev => set({ time: ev.target.value || E.time }),
        plate: ddm('plate', VEHS.map(v => ({ v: v.plate, label: v.plate + ' · ' + v.seats + ' chỗ' })), v => set({ plate: v, driver: VBY[v].driver }), 'Chưa gán'),
        driver: ddm('driver', DRIVERS.map(d => ({ v: d, label: d })), v => set({ driver: v }), 'Chưa gán'),
        phone: E.driver ? PHONE[E.driver] : '—', cap: E.pax + ' khách' + (E.plate ? ' / ' + VBY[E.plate].seats + ' chỗ' : ''),
        errOn: !!(E.tried && err), err, canUnassign: !!E.plate, unassign: () => set({ plate: '', driver: '' }),
        close: () => this.setState({ ed: null, menu: null }),
        save: () => {
          if (err) { set({ tried: true }); return; }
          const item = Object.assign({}, E); delete item.tried;
          this.setState({ list: st.list.map(t => t.id === E.id ? item : t), ed: null, menu: null });
          flash(item.plate ? 'Đã gán ' + item.plate + ' · ' + item.driver + ' cho chuyến ' + item.code : 'Đã lưu chuyến ' + item.code + ' (chưa gán xe)');
        } };
    }
    const P = st.pax;
    const p = P ? { show: true, code: P.code, sub: P.route + ' · ' + P.lot + ' · ' + TYPE[P.type] + ' ' + P.time + ' ' + dm(P.date) + ' · ' + P.pax + ' khách',
      list: Array.from({ length: P.pax }, (_, i) => { const k = (P.id * 3 + i) % NAMES.length; return { i: i + 1, name: NAMES[k], phone: '09' + (10 + k) + ' *** ' + (100 + k * 37), main: P.type === 'don' ? String(Number(P.time.slice(0, 2)) + 1).padStart(2, '0') + ':00' : '15:00', addr: ADDR[(P.id + i) % ADDR.length], addrLbl: P.type === 'don' ? 'Địa chỉ đón' : 'Địa chỉ trả' }; }),
      close: () => this.setState({ pax: null }) } : { show: false };
    const D = st.del;
    const x = D ? { show: true, code: D.code, pax: D.pax, no: () => this.setState({ del: null }),
      yes: () => { this.setState({ list: st.list.map(t => t.id === D.id ? Object.assign({}, t, { s: 'cancel' }) : t), del: null }); flash('Đã huỷ chuyến ' + D.code); } } : { show: false };
    return {
      q: st.q, onQ: ev => this.setState({ q: ev.target.value, page: 1 }),
      dFrom: st.dFrom, dTo: st.dTo, onFrom: ev => { const v = ev.target.value; this.setState({ dFrom: v, dTo: st.dTo && v > st.dTo ? v : st.dTo, page: 1 }); }, onTo: ev => this.setState({ dTo: ev.target.value, page: 1 }),
      f: { type: fType, route: fRoute, lot: mk('lot', lotOpts), asg: mk('asg', ['Đã gán', 'Chưa gán']) }, closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.route || st.type || st.lot || st.asg || st.dFrom !== '2026-12-07' || st.dTo !== '2026-12-08'),
      clearAll: () => this.setState({ q: '', route: '', type: '', lot: '', asg: '', dFrom: '2026-12-07', dTo: '2026-12-08', menu: null, page: 1 }),
      rows, empty: rows.length === 0, from: filtered.length ? start + 1 : 0, to: start + rows.length, total: filtered.length,
      pages: Array.from({ length: nPages }, (_, i) => ({ n: i + 1, cls: i + 1 === pg ? 'on' : '', cur: i + 1 === pg ? 'page' : 'false', go: () => this.setState({ page: i + 1 }) })),
      prevDis: pg <= 1, nextDis: pg >= nPages, prev: () => this.setState({ page: Math.max(1, pg - 1) }), next: () => this.setState({ page: Math.min(nPages, pg + 1) }),
      e, p, x, toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function DanhSachChuyenTC(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Danh sách chuyến trung chuyển" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              Danh sách chuyến trung chuyển
            </h1>
            {" "}
            <a className="m-btn ghost" href="#/XeTC" style={$css("text-decoration: none;")}>
              <span className="ms" aria-hidden="true">
                local_taxi
              </span>
              Gom khách vào xe TC
            </a>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách chuyến trung chuyển
            </h2>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc chuyến trung chuyển">
              {" "}
              <label className="fsearch">
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="Mã chuyến, BKS, lái xe" aria-label="Tìm chuyến" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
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
                <button className={$A(`fchip ${$T(v.f?.asg?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.asg?.open} onClick={v.f?.asg?.toggle}>
                  <span className="k">
                    Gán xe
                  </span>
                  {$B(v.f?.asg?.on) && (
                    <>
                      {": "}{$T(v.f?.asg?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Gán xe" onClick={v.f?.asg?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.asg?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.asg?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Gán xe">
                      {" "}
                      {$L(v.f?.asg?.opts).map((o, i_o) => (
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
              <table className="m-table ct-table">
                <thead>
                  <tr>
                    <th className="stt">
                      STT
                    </th>
                    <th>
                      Mã chuyến
                    </th>
                    <th>
                      Tuyến · Lộ trình
                    </th>
                    <th>
                      Loại TC
                    </th>
                    <th>
                      Thời gian đi
                    </th>
                    <th>
                      Số khách
                    </th>
                    <th>
                      Biển số
                    </th>
                    <th>
                      Lái xe
                    </th>
                    <th>
                      Trạng thái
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
                        <td>
                          {$T(r?.route)}
                          <span className="sub2">
                            {$T(r?.lot)}
                          </span>
                        </td>
                        <td>
                          <span className="type">
                            <span className="ms" aria-hidden="true">
                              {$T(r?.typeIcon)}
                            </span>
                            {$T(r?.type)}
                          </span>
                        </td>
                        <td className="tm">
                          {$T(r?.time)}
                          <span className="sub2">
                            {$T(r?.date)}
                          </span>
                        </td>
                        <td className="keep">
                          <button className="paxbtn" title="Xem danh sách khách" onClick={r?.showPax}>
                            <span className="ms" aria-hidden="true">
                              group
                            </span>
                            {$T(r?.pax)}
                          </button>
                        </td>
                        {$B(r?.assigned) && (
                          <>
                            <td className="plate">
                              {$T(r?.plate)}
                            </td>
                            <td>
                              {$T(r?.driver)}
                              <span className="sub2">
                                {$T(r?.phone)}
                              </span>
                            </td>
                          </>
                        )}
                        {$B(r?.unassigned) && (
                          <>
                            <td colSpan="2" className="keep">
                              <span className="none">
                                {"Chưa gán xe & lái xe"}
                              </span>
                              {$B(r?.canEdit) && (
                                <>
                                  {" · "}
                                  <a href="#/XeTC" style={$css("color: var(--primary); font: 500 13px/18px var(--font-plain);")}>
                                    Gán ở màn Xe TC
                                  </a>
                                </>
                              )}
                            </td>
                          </>
                        )}
                        <td className="keep">
                          <span className={$A(r?.stCls)}>
                            {$T(r?.st)}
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
                  Không có chuyến trung chuyển nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  {"Hiển thị "}{$T(v.from)}–{$T(v.to)}{" trên "}{$T(v.total)}{" chuyến"}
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
          {$B(v.e?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="ct-t" style={$css("max-width: 560px;")}>
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <div style={$css("flex: 1;")}>
                      <h2 id="ct-t" style={$css("margin: 0;")}>
                        {$T(v.e?.title)}
                      </h2>
                      <span style={$css("font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                        {$T(v.e?.sub)}
                      </span>
                    </div>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.e?.close}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div className="g2">
                    {" "}
                    <div className="m-field">
                      <label htmlFor="ct-time">
                        Giờ chạy
                      </label>
                      <div className="box">
                        <input id="ct-time" type="time" step="300" value={$T(v.e?.time)} onInput={v.e?.onTime} onChange={v.e?.onTime} />
                      </div>
                    </div>
                    {" "}
                    <div></div>
                    {" "}
                    <div className="m-field dd">
                      <label id="l-plate">
                        Biển số xe TC
                      </label>
                      <button type="button" className={$A(`box ${$T(v.e?.plate?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.plate?.open} aria-labelledby="l-plate" onClick={v.e?.plate?.toggle}>
                        <span className="v">
                          {$T(v.e?.plate?.text)}
                        </span>
                        <span className="ms" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                      {$B(v.e?.plate?.open) && (
                        <>
                          <div className="fback" onClick={v.closeMenus}></div>
                          <div className="fmenu" role="listbox" aria-labelledby="l-plate">
                            {$L(v.e?.plate?.opts).map((o, i_o) => (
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
                    <div className="m-field ro">
                      <label>
                        SĐT lái xe
                      </label>
                      <div className="box">
                        <span>
                          {$T(v.e?.phone)}
                        </span>
                      </div>
                    </div>
                    {" "}
                    <div className="m-field ro">
                      <label>
                        Số khách / số chỗ
                      </label>
                      <div className="box">
                        <span>
                          {$T(v.e?.cap)}
                        </span>
                      </div>
                    </div>
                    {" "}
                    {$B(v.e?.errOn) && (
                      <>
                        <div className="errbox span2">
                          <span className="ms" aria-hidden="true">
                            error
                          </span>
                          <span>
                            {$T(v.e?.err)}
                          </span>
                        </div>
                      </>
                    )}
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: space-between; gap: 8px; padding-top: 4px;")}>
                    {" "}
                    {$B(v.e?.canUnassign) && (
                      <>
                        <button className="m-btn text" onClick={v.e?.unassign}>
                          Bỏ gán xe
                        </button>
                      </>
                    )}
                    <span></span>
                    {" "}
                    <div style={$css("display: flex; gap: 8px;")}>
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
                    </div>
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
          {$B(v.p?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="ct-p" style={$css("max-width: 600px;")}>
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <div style={$css("flex: 1;")}>
                      <h2 id="ct-p" style={$css("margin: 0;")}>
                        {"Khách chuyến "}{$T(v.p?.code)}
                      </h2>
                      <span style={$css("font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                        {$T(v.p?.sub)}
                      </span>
                    </div>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.p?.close}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div className="plist">
                    {$L(v.p?.list).map((k, i_k) => (
                      <React.Fragment key={i_k}>
                        <div className="prow">
                          <span className="i">
                            {$T(k?.i)}
                          </span>
                          <span>
                            <b>
                              {$T(k?.name)}
                            </b>
                            <span className="s">
                              {$T(k?.phone)}{" · chuyến chính "}{$T(k?.main)}
                            </span>
                          </span>
                          <span>
                            {$T(k?.addr)}
                            <span className="s">
                              {$T(k?.addrLbl)}
                            </span>
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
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
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="ct-x" style={$css("max-width: 440px;")}>
                  {" "}
                  <h2 id="ct-x">
                    {"Huỷ chuyến "}{$T(v.x?.code)}?
                  </h2>
                  {" "}
                  <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                    {$T(v.x?.pax)}{" khách trên chuyến sẽ quay lại danh sách chờ trung chuyển để gom vào chuyến khác."}
                  </p>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.x?.no}>
                      Không
                    </button>
                    {" "}
                    <button className="m-btn danger" onClick={v.x?.yes}>
                      <span className="ms" aria-hidden="true">
                        delete
                      </span>
                      Huỷ chuyến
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
