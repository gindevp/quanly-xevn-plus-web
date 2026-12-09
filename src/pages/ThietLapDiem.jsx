// Thiết lập điểm đón trả — chuyển từ ThietLapDiem.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './ThietLapDiem.css?raw';
import AppNav from './AppNav.jsx';

const PROVS = ['Hà Nội', 'Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
const CENTER = { 'Hà Nội': [21.0285, 105.8542], 'Nam Định': [20.4388, 106.1621], 'Thái Bình': [20.4463, 106.3366], 'Ninh Bình': [20.2506, 105.9745], 'Việt Trì': [21.3227, 105.4019], 'Phú Thọ': [21.4011, 105.2280], 'Yên Bái': [21.7229, 104.9113] };
const KINDS = ['Tại văn phòng', 'Tại điểm hẹn', 'Tận nhà'];
const MODES = ['Không áp dụng', 'Hàng ngày', 'Hàng tuần', 'Ngày cụ thể'];
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const STEPS = Array.from({ length: 48 }, (_, i) => String(Math.floor(i / 2)).padStart(2, '0') + ':' + (i % 2 ? '30' : '00'));
const R = (name, kind, prov, dist, x, y, fee, rule) => ({ name, kind, prov, dist, x, y, fee: fee || 0, rule: rule || { mode: 'Không áp dụng', days: [], date: '', from: '22:00', to: '05:00' } });
const INIT = [
  R('Số 31A Nguyễn Quốc Trị, Yên Hoà', 'Tại văn phòng', 'Hà Nội', 'Cầu Giấy', .38, .44),
  R('Giáp Bát', 'Tại điểm hẹn', 'Hà Nội', 'Hoàng Mai', .55, .78),
  R('Bến xe Nước Ngầm', 'Tại điểm hẹn', 'Hà Nội', 'Hoàng Mai', .58, .86),
  R('Hà Đông', 'Tại điểm hẹn', 'Hà Nội', 'Hà Đông', .22, .7),
  R('Big C Thăng Long', 'Tại điểm hẹn', 'Hà Nội', 'Cầu Giấy', .34, .5),
  R('Mỹ Đình', 'Tại điểm hẹn', 'Hà Nội', 'Nam Từ Liêm', .26, .4),
  R('Sân bay Nội Bài', 'Tại điểm hẹn', 'Hà Nội', 'Sóc Sơn', .5, .08, 100000, { mode: 'Hàng ngày', days: [], date: '', from: '23:00', to: '04:30' }),
  R('VP Nam Định', 'Tại văn phòng', 'Nam Định', 'TP Nam Định', .5, .5),
  R('Mỹ Lộc', 'Tận nhà', 'Nam Định', 'Mỹ Lộc', .3, .3, 20000),
  R('Ngã tư Hoà Vượng', 'Tại điểm hẹn', 'Nam Định', 'TP Nam Định', .6, .4),
  R('KS White Palace', 'Tại điểm hẹn', 'Nam Định', 'TP Nam Định', .55, .55, 20000, { mode: 'Hàng tuần', days: ['CN'], date: '', from: '06:00', to: '09:00' }),
  R('VP Thái Bình', 'Tại văn phòng', 'Thái Bình', 'TP Thái Bình', .5, .5),
  R('Bồ Xuyên', 'Tận nhà', 'Thái Bình', 'TP Thái Bình', .45, .4, 30000),
  R('Tam Cốc', 'Tại điểm hẹn', 'Ninh Bình', 'Hoa Lư', .4, .65, 20000, { mode: 'Ngày cụ thể', days: [], date: '2026-12-24', from: '00:00', to: '23:30' })
].map((p, i) => Object.assign({ id: i + 1 }, p));
const PER = 10;
const toLatLng = (prov, x, y) => { const c = CENTER[prov] || CENTER['Hà Nội']; return [(c[0] + (0.5 - y) * 0.04).toFixed(5), (c[1] + (x - 0.5) * 0.06).toFixed(5)]; };
const ruleTxt = r => r.mode === 'Không áp dụng' ? '—' : (r.mode === 'Hàng ngày' ? 'Hàng ngày' : r.mode === 'Hàng tuần' ? 'Hàng tuần: ' + r.days.join(', ') : 'Ngày ' + r.date.split('-').reverse().join('/')) + ' · ' + r.from + '–' + r.to;

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { list: INIT, q: '', prov: '', kind: '', menu: null, page: 1, ed: null, del: null, toast: '' }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2400); };
    const q = st.q.trim().toLowerCase();
    const filtered = st.list.filter(p => (!st.prov || p.prov === st.prov) && (!st.kind || p.kind === st.kind) && (!q || (p.name + ' ' + p.dist).toLowerCase().indexOf(q) >= 0));
    const total = filtered.length, nPages = Math.max(1, Math.ceil(total / PER)), pg = Math.min(st.page, nPages), start = (pg - 1) * PER;
    const mk = (key, list) => { const v = st[key]; return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
      toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
      clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ [key]: '', menu: null, page: 1 }); },
      opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState({ [key]: o === v ? '' : o, menu: null, page: 1 }) })) }; };
    const open = p => this.setState({ menu: null, ed: p ? Object.assign({ tried: false, latTxt: '', lngTxt: '' }, JSON.parse(JSON.stringify(p))) : { id: 0, name: '', kind: 'Tại điểm hẹn', prov: 'Hà Nội', dist: '', x: null, y: null, fee: 0, rule: { mode: 'Không áp dụng', days: [], date: '', from: '22:00', to: '05:00' }, tried: false } });
    const rows = filtered.slice(start, start + PER).map((p, i) => { const ll = toLatLng(p.prov, p.x, p.y); return { stt: start + i + 1, name: p.name, kind: p.kind, prov: p.prov, dist: p.dist,
      gps: ll[0] + ', ' + ll[1], feeTxt: p.fee ? p.fee.toLocaleString('vi-VN') + 'đ' : '—', ruleTxt: ruleTxt(p.rule), edit: () => open(p), del: () => this.setState({ del: p }) }; });

    const E = st.ed; let e = { show: false, err: {}, msg: {}, msgOn: {}, on: {} };
    if (E) {
      const set = o => this.setState({ ed: Object.assign({}, this.state.ed, o) });
      const setRule = o => set({ rule: Object.assign({}, this.state.ed.rule, o) });
      const hasPos = E.x !== null && E.x !== undefined;
      const ll = hasPos ? toLatLng(E.prov, E.x, E.y) : ['', ''];
      const nm = E.name.trim();
      const msg = { name: !nm ? 'Nhập tên điểm đón trả' : st.list.some(p => p.id !== E.id && p.name.toLowerCase() === nm.toLowerCase()) ? 'Điểm này đã có trong danh sách' : '',
        dist: E.dist.trim() ? '' : 'Nhập quận/huyện', lat: hasPos ? '' : 'Chọn vị trí trên bản đồ', lng: '', fee: '' };
      const daysBad = E.rule.mode === 'Hàng tuần' && E.rule.days.length === 0;
      const dateBad = E.rule.mode === 'Ngày cụ thể' && !E.rule.date;
      const ddm = (key, list, get, put) => { const v = get(), openM = st.menu === 'e-' + key;
        return { text: v, open: openM, boxCls: openM ? 'open' : '', toggle: () => this.setState({ menu: this.state.menu === 'e-' + key ? null : 'e-' + key }),
          opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => { put(o); this.setState({ menu: null }); } })) }; };
      const keys = ['name', 'dist', 'lat', 'lng', 'fee'];
      e = { show: true, title: E.id ? 'Sửa điểm đón trả' : 'Thêm điểm đón trả',
        name: E.name, dist: E.dist, lat: ll[0], lng: ll[1], fee: E.fee ? E.fee.toLocaleString('vi-VN') : '',
        on: { name: ev => set({ name: ev.target.value }), dist: ev => set({ dist: ev.target.value }),
          lat: () => {}, lng: () => {}, fee: ev => set({ fee: parseInt(String(ev.target.value).replace(/\D/g, ''), 10) || 0 }) },
        err: Object.fromEntries(keys.map(k => [k, E.tried && msg[k] ? 'err' : ''])), msgOn: Object.fromEntries(keys.map(k => [k, !!(E.tried && msg[k])])), msg,
        kind: ddm('kind', KINDS, () => E.kind, o => set({ kind: o })),
        prov: ddm('prov', PROVS, () => E.prov, o => set({ prov: o })),
        mode: ddm('mode', MODES, () => E.rule.mode, o => setRule({ mode: o })),
        tFrom: ddm('tFrom', STEPS, () => E.rule.from, o => setRule({ from: o })),
        tTo: ddm('tTo', STEPS, () => E.rule.to, o => setRule({ to: o })),
        isNone: E.rule.mode === 'Không áp dụng', notNone: E.rule.mode !== 'Không áp dụng', isDaily: E.rule.mode === 'Hàng ngày', isWeekly: E.rule.mode === 'Hàng tuần', isDate: E.rule.mode === 'Ngày cụ thể',
        days: DAYS.map(d => { const on = E.rule.days.indexOf(d) >= 0; return { label: d, cls: 'day' + (on ? ' on' : ''), pressed: on ? 'true' : 'false',
          toggle: () => setRule({ days: on ? E.rule.days.filter(x => x !== d) : DAYS.filter(x => x === d || E.rule.days.indexOf(x) >= 0) }) }; }),
        daysMsgOn: !!(E.tried && (daysBad || dateBad)),
        date: E.rule.date, onDate: ev => setRule({ date: ev.target.value }),
        hasPin: hasPos, pinStyle: hasPos ? 'left: ' + (E.x * 100).toFixed(1) + '%; top: ' + (E.y * 100).toFixed(1) + '%;' : '',
        mapTip: hasPos ? 'Bấm chỗ khác để đổi vị trí' : 'Bấm lên bản đồ để đặt vị trí',
        onMap: ev => { const t = ev.currentTarget, b = t.getBoundingClientRect(); const x = Math.min(1, Math.max(0, (ev.clientX - b.left) / b.width)), y = Math.min(1, Math.max(0, (ev.clientY - b.top) / b.height)); set({ x, y }); },
        close: () => this.setState({ ed: null, menu: null }),
        save: () => {
          if (Object.keys(msg).some(k => msg[k]) || daysBad || dateBad) { set({ tried: true }); return; }
          const item = { id: E.id || Math.max(0, ...st.list.map(p => p.id)) + 1, name: nm, kind: E.kind, prov: E.prov, dist: E.dist.trim(), x: E.x, y: E.y, fee: E.fee, rule: E.rule };
          this.setState({ list: E.id ? st.list.map(p => p.id === E.id ? item : p) : st.list.concat([item]), ed: null, menu: null });
          flash(E.id ? 'Đã lưu điểm ' + nm : 'Đã thêm điểm ' + nm);
        } };
    }
    const D = st.del;
    const x = D ? { show: true, name: D.name, text: 'Các lộ trình đang dùng điểm này sẽ không còn hiện điểm này khi đặt vé. Không thể hoàn tác.',
      no: () => this.setState({ del: null }), yes: () => { this.setState({ list: st.list.filter(p => p.id !== D.id), del: null }); flash('Đã xoá điểm ' + D.name); } } : { show: false };
    return {
      q: st.q, onQ: ev => this.setState({ q: ev.target.value, page: 1 }),
      f: { prov: mk('prov', PROVS), kind: mk('kind', KINDS) }, closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.prov || st.kind), clearAll: () => this.setState({ q: '', prov: '', kind: '', menu: null, page: 1 }),
      rows, empty: total === 0, total, from: total ? start + 1 : 0, to: Math.min(start + PER, total),
      pages: Array.from({ length: nPages }, (_, i) => ({ n: i + 1, cls: i + 1 === pg ? 'on' : '', cur: i + 1 === pg ? 'page' : 'false', go: () => this.setState({ page: i + 1 }) })),
      prevDis: pg <= 1, nextDis: pg >= nPages, prev: () => this.setState({ page: Math.max(1, pg - 1) }), next: () => this.setState({ page: Math.min(nPages, pg + 1) }),
      openAdd: () => open(null), e, x, toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function ThietLapDiem(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Thiết lập điểm đón trả" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              Thiết lập điểm đón trả
            </h1>
            {" "}
            <button className="m-btn filled" onClick={v.openAdd}>
              <span className="ms" aria-hidden="true">
                add_location_alt
              </span>
              Thêm điểm đón trả
            </button>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách điểm đón trả
            </h2>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc điểm đón trả">
              {" "}
              <label className="fsearch">
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="Tên điểm hoặc quận/huyện" aria-label="Tìm điểm đón trả" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
              </label>
              {" "}
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.prov?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.prov?.open} onClick={v.f?.prov?.toggle}>
                  <span className="k">
                    Tỉnh/thành phố
                  </span>
                  {$B(v.f?.prov?.on) && (
                    <>
                      {": "}{$T(v.f?.prov?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Tỉnh/thành phố" onClick={v.f?.prov?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.prov?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.prov?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Tỉnh/thành phố">
                      {" "}
                      {$L(v.f?.prov?.opts).map((o, i_o) => (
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
                <button className={$A(`fchip ${$T(v.f?.kind?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.kind?.open} onClick={v.f?.kind?.toggle}>
                  <span className="k">
                    Đón trả tại
                  </span>
                  {$B(v.f?.kind?.on) && (
                    <>
                      {": "}{$T(v.f?.kind?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Đón trả tại" onClick={v.f?.kind?.clear}>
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
                    <div className="fmenu" role="listbox" aria-label="Đón trả tại">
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
              <table className="m-table dd-table">
                <thead>
                  <tr>
                    <th className="stt">
                      STT
                    </th>
                    <th>
                      Tên điểm đón trả
                    </th>
                    <th>
                      Đón trả tại
                    </th>
                    <th>
                      Tỉnh/thành phố
                    </th>
                    <th>
                      Quận/huyện
                    </th>
                    <th>
                      Toạ độ GPS
                    </th>
                    <th className="r">
                      Phí phát sinh
                    </th>
                    <th>
                      Không đón/trả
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
                        <td className="nm">
                          {$T(r?.name)}
                        </td>
                        <td>
                          {$T(r?.kind)}
                        </td>
                        <td>
                          {$T(r?.prov)}
                        </td>
                        <td>
                          {$T(r?.dist)}
                        </td>
                        <td className="gps">
                          {$T(r?.gps)}
                        </td>
                        <td className="fee">
                          {$T(r?.feeTxt)}
                        </td>
                        <td className="rule">
                          {$T(r?.ruleTxt)}
                        </td>
                        <td className="act">
                          <button className="icon-btn" title="Sửa" aria-label={`Sửa ${$T(r?.name)}`} onClick={r?.edit}>
                            <span className="ms" aria-hidden="true">
                              edit
                            </span>
                          </button>
                          <button className="icon-btn del" title="Xoá" aria-label={`Xoá ${$T(r?.name)}`} onClick={r?.del}>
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
                  Không có điểm đón trả nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  {"Hiển thị "}{$T(v.from)}–{$T(v.to)}{" trên "}{$T(v.total)}{" điểm"}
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
                <section className="dlg big" role="dialog" aria-modal="true" aria-labelledby="dd-t">
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <h2 id="dd-t" style={$css("flex: 1;")}>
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
                  <div className="g4">
                    {" "}
                    <div className={$A(`m-field span4 ${$T(v.e?.err?.name)}`)}>
                      <label htmlFor="dd-ten">
                        Tên điểm đón trả
                      </label>
                      <div className="box">
                        <input id="dd-ten" placeholder="VD: Số 31A Nguyễn Quốc Trị, Yên Hoà, Hà Nội" value={$T(v.e?.name)} onInput={v.e?.on?.name} onChange={$noop} />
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
                    <div className="m-field dd ">
                      <label id="l-kind">
                        Đón trả tại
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
                    <div className="m-field dd ">
                      <label id="l-prov">
                        Tỉnh/thành phố
                      </label>
                      <button type="button" className={$A(`box ${$T(v.e?.prov?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.prov?.open} aria-labelledby="l-prov" onClick={v.e?.prov?.toggle}>
                        <span className="v">
                          {$T(v.e?.prov?.text)}
                        </span>
                        <span className="ms" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                      {$B(v.e?.prov?.open) && (
                        <>
                          <div className="fback" onClick={v.closeMenus}></div>
                          <div className="fmenu" role="listbox" aria-labelledby="l-prov">
                            {$L(v.e?.prov?.opts).map((o, i_o) => (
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
                    <div className={$A(`m-field  ${$T(v.e?.err?.dist)}`)}>
                      <label htmlFor="dd-qh">
                        Quận/huyện
                      </label>
                      <div className="box">
                        <input id="dd-qh" placeholder="VD: Cầu Giấy" value={$T(v.e?.dist)} onInput={v.e?.on?.dist} onChange={$noop} />
                      </div>
                      {$B(v.e?.msgOn?.dist) && (
                        <>
                          <span className="sup">
                            {$T(v.e?.msg?.dist)}
                          </span>
                        </>
                      )}
                    </div>
                    <div></div>
                    {" "}
                    <div className={$A(`m-field  ${$T(v.e?.err?.lat)}`)}>
                      <label htmlFor="dd-lat">
                        Latitude GPS
                      </label>
                      <div className="box">
                        <input id="dd-lat" placeholder="VD: 21.0285" value={$T(v.e?.lat)} onInput={v.e?.on?.lat} onChange={$noop} />
                      </div>
                      {$B(v.e?.msgOn?.lat) && (
                        <>
                          <span className="sup">
                            {$T(v.e?.msg?.lat)}
                          </span>
                        </>
                      )}
                    </div>
                    <div className={$A(`m-field  ${$T(v.e?.err?.lng)}`)}>
                      <label htmlFor="dd-lng">
                        Longitude GPS
                      </label>
                      <div className="box">
                        <input id="dd-lng" placeholder="VD: 105.8542" value={$T(v.e?.lng)} onInput={v.e?.on?.lng} onChange={$noop} />
                      </div>
                      {$B(v.e?.msgOn?.lng) && (
                        <>
                          <span className="sup">
                            {$T(v.e?.msg?.lng)}
                          </span>
                        </>
                      )}
                    </div>
                    {" "}
                    <div className="span2" style={$css("display: flex; align-items: flex-end; padding-bottom: 8px; font: 400 12px/16px var(--font-plain); color: var(--on-surface-variant);")}>
                      Bấm lên bản đồ để chọn vị trí, toạ độ sẽ tự điền.
                    </div>
                    {" "}
                    <div className="map span4" role="button" tabIndex="0" aria-label="Bản đồ chọn vị trí điểm đón trả" onClick={v.e?.onMap}>
                      {" "}
                      <span className="lake" aria-hidden="true"></span>
                      <span className="park" aria-hidden="true"></span>
                      {" "}
                      {$B(v.e?.hasPin) && (
                        <>
                          <span className="pin" style={$css(v.e?.pinStyle)}>
                            <span className="ms" aria-hidden="true">
                              location_on
                            </span>
                          </span>
                        </>
                      )}
                      {" "}
                      <span className="tip">
                        {$T(v.e?.mapTip)}
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div className={$A(`m-field  ${$T(v.e?.err?.fee)}`)}>
                      <label htmlFor="dd-phi">
                        Phí phát sinh thêm
                      </label>
                      <div className="box">
                        <input id="dd-phi" placeholder="0" value={$T(v.e?.fee)} onInput={v.e?.on?.fee} onChange={$noop} />
                      </div>
                      {$B(v.e?.msgOn?.fee) && (
                        <>
                          <span className="sup">
                            {$T(v.e?.msg?.fee)}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="span2 muted" style={$css("align-self: end;")}>
                      đ / khách · để trống nếu không thu thêm
                    </div>
                    <div></div>
                    {" "}
                    <div className="sec span4">
                      Cấu hình không đón/trả
                    </div>
                    {" "}
                    <div className="m-field dd ">
                      <label id="l-mode">
                        Áp dụng theo
                      </label>
                      <button type="button" className={$A(`box ${$T(v.e?.mode?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.mode?.open} aria-labelledby="l-mode" onClick={v.e?.mode?.toggle}>
                        <span className="v">
                          {$T(v.e?.mode?.text)}
                        </span>
                        <span className="ms" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                      {$B(v.e?.mode?.open) && (
                        <>
                          <div className="fback" onClick={v.closeMenus}></div>
                          <div className="fmenu" role="listbox" aria-labelledby="l-mode">
                            {$L(v.e?.mode?.opts).map((o, i_o) => (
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
                    <div className="m-field span2">
                      <label>
                        Ngày áp dụng
                      </label>
                      {" "}
                      {$B(v.e?.isWeekly) && (
                        <>
                          <div className="days" role="group" aria-label="Chọn thứ">
                            {$L(v.e?.days).map((d, i_d) => (
                              <React.Fragment key={i_d}>
                                <button className={$A(d?.cls)} aria-pressed={d?.pressed} onClick={d?.toggle}>
                                  {$T(d?.label)}
                                </button>
                              </React.Fragment>
                            ))}
                          </div>
                        </>
                      )}
                      {" "}
                      {$B(v.e?.isDate) && (
                        <>
                          <div className="box">
                            <input type="date" value={$T(v.e?.date)} onInput={v.e?.onDate} onChange={v.e?.onDate} aria-label="Ngày không đón trả" />
                          </div>
                        </>
                      )}
                      {" "}
                      {$B(v.e?.isDaily) && (
                        <>
                          <span className="muted">
                            Áp dụng tất cả các ngày
                          </span>
                        </>
                      )}
                      {" "}
                      {$B(v.e?.isNone) && (
                        <>
                          <span className="muted">
                            Đón trả bình thường, không giới hạn
                          </span>
                        </>
                      )}
                      {" "}
                      {$B(v.e?.daysMsgOn) && (
                        <>
                          <span className="sup" style={$css("color: var(--error);")}>
                            Chọn ít nhất 1 ngày
                          </span>
                        </>
                      )}
                      {" "}
                    </div>
                    {" "}
                    <div className="m-field">
                      <label>
                        Giờ áp dụng
                      </label>
                      {" "}
                      {$B(v.e?.notNone) && (
                        <>
                          <div className="trange">
                            <div className="m-field dd">
                              <button type="button" className={$A(`box ${$T(v.e?.tFrom?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.tFrom?.open} aria-labelledby="l-tFrom" onClick={v.e?.tFrom?.toggle}>
                                <span className="v">
                                  {$T(v.e?.tFrom?.text)}
                                </span>
                                <span className="ms" aria-hidden="true">
                                  expand_more
                                </span>
                              </button>
                              {$B(v.e?.tFrom?.open) && (
                                <>
                                  <div className="fback" onClick={v.closeMenus}></div>
                                  <div className="fmenu" role="listbox" aria-labelledby="l-tFrom">
                                    {$L(v.e?.tFrom?.opts).map((o, i_o) => (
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
                            <span aria-hidden="true">
                              –
                            </span>
                            <div className="m-field dd">
                              <button type="button" className={$A(`box ${$T(v.e?.tTo?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.tTo?.open} aria-labelledby="l-tTo" onClick={v.e?.tTo?.toggle}>
                                <span className="v">
                                  {$T(v.e?.tTo?.text)}
                                </span>
                                <span className="ms" aria-hidden="true">
                                  expand_more
                                </span>
                              </button>
                              {$B(v.e?.tTo?.open) && (
                                <>
                                  <div className="fback" onClick={v.closeMenus}></div>
                                  <div className="fmenu" role="listbox" aria-labelledby="l-tTo">
                                    {$L(v.e?.tTo?.opts).map((o, i_o) => (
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
                      {$B(v.e?.isNone) && (
                        <>
                          <span className="muted">
                            —
                          </span>
                        </>
                      )}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.e?.close}>
                      Quay lại
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.e?.save}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      Lưu thông tin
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
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dd-x" style={$css("max-width: 440px;")}>
                  {" "}
                  <h2 id="dd-x">
                    {"Xoá điểm "}{$T(v.x?.name)}?
                  </h2>
                  {" "}
                  <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                    {$T(v.x?.text)}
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
                      Xoá điểm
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
