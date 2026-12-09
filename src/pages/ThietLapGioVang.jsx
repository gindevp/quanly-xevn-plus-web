// Thiết lập giờ vàng — chuyển từ ThietLapGioVang.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './ThietLapGioVang.css?raw';
import AppNav from './AppNav.jsx';

const ABBR = { 'Nam Định': 'NĐ', 'Thái Bình': 'TB', 'Ninh Bình': 'NB', 'Việt Trì': 'VT', 'Phú Thọ': 'PT', 'Yên Bái': 'YB' };
const ROUTES = Object.fromEntries(Object.entries(ABBR).map(([r, a]) => [r, [a + ' - BC', a + ' - HĐ', a + ' - GA', 'BC - ' + a, 'HĐ - ' + a, 'GA - ' + a]]));
const SLOTS = ['05:00', '06:00', '07:00', '07:30', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];
const DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const C = (route, lots, slots, type, val, qty, days, on) => ({ route, lots, slots, type, val, qty, days, on });
const INIT = [
  C('Nam Định', ROUTES['Nam Định'].slice(), ['05:00', '06:00', '13:00', '17:00'], 'amt', 40000, 2, DAYS.slice(), true),
  C('Thái Bình', ['TB - GA', 'TB - HĐ', 'GA - TB'], ['05:00', '14:00'], 'pct', 20, 3, DAYS.slice(), true),
  C('Ninh Bình', ['NB - GA'], ['06:00', '12:00'], 'amt', 30000, 2, ['T2', 'T3', 'T4', 'T5', 'T6'], true),
  C('Việt Trì', ROUTES['Việt Trì'].slice(), ['05:00'], 'amt', 30000, 2, DAYS.slice(), false),
  C('Phú Thọ', [], [], 'amt', 0, 2, DAYS.slice(), false),
  C('Yên Bái', ROUTES['Yên Bái'].slice(), ['05:00', '13:00'], 'pct', 15, 2, DAYS.slice(), true)
];
const money = n => Number(n).toLocaleString('vi-VN') + 'đ';
const discOf = (t, v) => t === 'pct' ? 'Giảm ' + v + '%' : 'Giảm ' + money(v);
const daysTxt = d => d.length === 7 ? 'Hằng ngày' : d.length === 5 && d.indexOf('T7') < 0 && d.indexOf('CN') < 0 ? 'Ngày thường (T2–T6)' : d.join(', ');
const ready = c => c.lots.length && c.slots.length && c.val;

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { list: INIT, ed: null, toast: '' }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2400); };
    const open = c => this.setState({ ed: Object.assign({ tried: false }, JSON.parse(JSON.stringify(c))) });
    const rows = st.list.map((c, i) => { const ok = ready(c); return { stt: i + 1, route: c.route,
      lots: !c.lots.length ? 'Chưa cấu hình' : c.lots.length === ROUTES[c.route].length ? 'Tất cả lộ trình' : c.lots.join(', '),
      slots: c.slots.length ? c.slots.join(', ') : '—', discTxt: c.val ? discOf(c.type, c.val) : '—', discSub: c.val ? 'mỗi vé' : '',
      qty: ok ? c.qty : '—', qtySub: ok ? 'xe đầu khung' : '', daysTxt: daysTxt(c.days),
      rowCls: c.on ? '' : 'off', swCls: 'sw' + (c.on ? ' on' : ''), onAttr: c.on ? 'true' : 'false',
      toggle: () => {
        if (!c.on && !ok) { open(Object.assign({}, c, { on: true })); return; }
        this.setState({ list: st.list.map(x => x.route === c.route ? Object.assign({}, x, { on: !x.on }) : x) });
        flash((c.on ? 'Đã tắt' : 'Đã bật') + ' vé vàng tuyến ' + c.route);
      },
      edit: () => open(c) }; });

    const E = st.ed; let e = { show: false };
    if (E) {
      const set = o => this.setState({ ed: Object.assign({}, this.state.ed, o) });
      const togg = (key, v, order) => { const has = E[key].indexOf(v) >= 0; set({ [key]: order.filter(x => has ? (x !== v && E[key].indexOf(x) >= 0) : (x === v || E[key].indexOf(x) >= 0)) }); };
      const discMsg = !E.val ? 'Nhập mức giảm' : E.type === 'pct' && E.val >= 100 ? 'Phần trăm giảm phải nhỏ hơn 100' : '';
      const lotBad = !E.lots.length, slotBad = !E.slots.length, dayBad = false;
      const strict = E.on;
      const show = b => !!(E.tried && b);
      e = { show: true, route: E.route, swCls: 'sw' + (E.on ? ' on' : ''), onAttr: E.on ? 'true' : 'false', toggleOn: () => set({ on: !E.on }),
        disc: E.val ? (E.type === 'amt' ? Number(E.val).toLocaleString('vi-VN') : String(E.val)) : '', unit: E.type === 'amt' ? 'đ' : '%',
        onDisc: ev => set({ val: parseInt(String(ev.target.value).replace(/\D/g, ''), 10) || 0 }),
        discErr: show(discMsg) ? 'err' : '', discMsgOn: show(discMsg), discMsg,
        lots: ROUTES[E.route].map(l => { const on = E.lots.indexOf(l) >= 0; return { label: l, cls: 'day' + (on ? ' on' : ''), pressed: on ? 'true' : 'false', toggle: () => togg('lots', l, ROUTES[E.route]) }; }),
        allLots: () => set({ lots: ROUTES[E.route].slice() }), lotErr: show(lotBad) ? 'err' : '', lotMsgOn: show(lotBad),
        slots: SLOTS.map(s => { const on = E.slots.indexOf(s) >= 0; return { label: s, cls: 'day' + (on ? ' on' : ''), pressed: on ? 'true' : 'false', toggle: () => togg('slots', s, SLOTS) }; }),
        slotMsgOn: show(slotBad),
        types: [['amt', 'Số tiền'], ['pct', 'Phần trăm']].map(([k, l]) => ({ label: l, cls: k === E.type ? 'on' : '', sel: k === E.type ? 'true' : 'false', pick: () => set({ type: k, val: 0 }) })),
        qty: E.qty, qtyMin: E.qty <= 1, qtyMax: E.qty >= 11, inc: () => set({ qty: Math.min(11, E.qty + 1) }), dec: () => set({ qty: Math.max(1, E.qty - 1) }),
        days: DAYS.map(d => { const on = E.days.indexOf(d) >= 0; return { label: d, cls: 'day' + (on ? ' on' : ''), pressed: on ? 'true' : 'false', toggle: () => togg('days', d, DAYS) }; }),
        dayMsgOn: show(dayBad),
        preview: (E.on ? 'Đang bật · ' : 'Đang tắt · ') + (E.val ? discOf(E.type, E.val).toLowerCase() : 'chưa nhập mức giảm') + '/vé · ' + E.qty + ' vé mỗi khung giờ, dồn vào xe đầu tiên · áp dụng hằng ngày',
        close: () => this.setState({ ed: null }),
        save: () => {
          if (discMsg || lotBad || slotBad || dayBad) { set({ tried: true }); return; }
          const item = { route: E.route, lots: E.lots, slots: E.slots, type: E.type, val: E.val, qty: E.qty, days: E.days, on: E.on };
          this.setState({ list: st.list.map(c => c.route === E.route ? item : c), ed: null });
          flash('Đã lưu cấu hình vé vàng tuyến ' + E.route + (E.on ? ' (đang bật)' : ' (đang tắt)'));
        } };
    }
    return { rows, onCount: st.list.filter(c => c.on).length, total: st.list.length, e, toastOn: !!st.toast, toast: st.toast };
  }
}

const DEFAULTS = {};

export default function ThietLapGioVang(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Thiết lập giờ vàng" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <div>
              <h1 className="page-title">
                Thiết lập giờ vàng
              </h1>
              {" "}
              <p className="sumbar" style={$css("margin: 2px 0 0;")}>
                {"Mỗi tuyến có 1 cấu hình vé vàng, áp dụng hằng ngày. Đang bật "}
                <b>
                  {$T(v.onCount)}/{$T(v.total)}
                </b>
                {" tuyến."}
              </p>
            </div>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Cấu hình vé vàng theo tuyến
            </h2>
            {" "}
            <div className="scroll-x">
              {" "}
              <table className="m-table gv-table">
                <thead>
                  <tr>
                    <th className="stt">
                      STT
                    </th>
                    <th>
                      Tuyến
                    </th>
                    <th>
                      Lộ trình áp dụng
                    </th>
                    <th>
                      Khung giờ
                    </th>
                    <th>
                      Mức giảm
                    </th>
                    <th className="r">
                      Vé vàng / khung
                    </th>
                    <th>
                      Bật
                    </th>
                    <th className="act">
                      Tác vụ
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
                        <td className="nm">
                          <span className="gtag">
                            <span className="ms" aria-hidden="true">
                              confirmation_number
                            </span>
                            {"Tuyến "}{$T(r?.route)}
                          </span>
                        </td>
                        <td className="wrap">
                          {$T(r?.lots)}
                        </td>
                        <td className="wrap">
                          {$T(r?.slots)}
                        </td>
                        <td>
                          <span className="disc">
                            {$T(r?.discTxt)}
                          </span>
                          <span className="sub2">
                            {$T(r?.discSub)}
                          </span>
                        </td>
                        <td className="r">
                          {$T(r?.qty)}
                          <span className="sub2">
                            {$T(r?.qtySub)}
                          </span>
                        </td>
                        <td className="keep">
                          <button className={$A(r?.swCls)} role="switch" aria-checked={r?.onAttr} aria-label={`Bật vé vàng tuyến ${$T(r?.route)}`} onClick={r?.toggle}></button>
                        </td>
                        <td className="act keep">
                          <button className="icon-btn" title="Sửa cấu hình" aria-label={`Sửa cấu hình tuyến ${$T(r?.route)}`} onClick={r?.edit}>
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
          </section>
          {" "}
          {$B(v.e?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg big" role="dialog" aria-modal="true" aria-labelledby="gv-t">
                  {" "}
                  <div style={$css("display: flex; align-items: center; gap: 12px;")}>
                    {" "}
                    <h2 id="gv-t" style={$css("flex: 1;")}>
                      {"Vé vàng tuyến "}{$T(v.e?.route)}
                    </h2>
                    {" "}
                    <span style={$css("font: 500 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                      Bật cho tuyến
                    </span>
                    {" "}
                    <button className={$A(v.e?.swCls)} role="switch" aria-checked={v.e?.onAttr} aria-label="Bật vé vàng cho tuyến" onClick={v.e?.toggleOn}></button>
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
                    <div className={$A(`m-field span4 ${$T(v.e?.lotErr)}`)}>
                      <label>
                        Lộ trình áp dụng
                      </label>
                      {" "}
                      <div className="chips2" role="group" aria-label="Chọn lộ trình">
                        {$L(v.e?.lots).map((o, i_o) => (
                          <React.Fragment key={i_o}>
                            <button className={$A(o?.cls)} aria-pressed={o?.pressed} onClick={o?.toggle}>
                              {$T(o?.label)}
                            </button>
                          </React.Fragment>
                        ))}
                        <button className="lnk" onClick={v.e?.allLots}>
                          Chọn tất cả
                        </button>
                      </div>
                      {" "}
                      {$B(v.e?.lotMsgOn) && (
                        <>
                          <span className="sup" style={$css("color: var(--error);")}>
                            Chọn ít nhất 1 lộ trình
                          </span>
                        </>
                      )}
                      {" "}
                    </div>
                    {" "}
                    <div className="m-field span4">
                      <label>
                        Khung giờ áp dụng
                      </label>
                      {" "}
                      <div className="chips2" role="group" aria-label="Chọn khung giờ">
                        {$L(v.e?.slots).map((o, i_o) => (
                          <React.Fragment key={i_o}>
                            <button className={$A(o?.cls)} aria-pressed={o?.pressed} onClick={o?.toggle}>
                              {$T(o?.label)}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                      {" "}
                      {$B(v.e?.slotMsgOn) && (
                        <>
                          <span className="sup" style={$css("color: var(--error);")}>
                            Chọn ít nhất 1 khung giờ
                          </span>
                        </>
                      )}
                      {" "}
                    </div>
                    {" "}
                    <div className={$A(`m-field span2 ${$T(v.e?.discErr)}`)}>
                      <label>
                        Mức giảm
                      </label>
                      {" "}
                      <div className="row-inline">
                        <div className="segm" role="radiogroup" aria-label="Kiểu giảm giá">
                          {$L(v.e?.types).map((t, i_t) => (
                            <React.Fragment key={i_t}>
                              <button role="radio" className={$A(t?.cls)} aria-checked={t?.sel} onClick={t?.pick}>
                                {$T(t?.label)}
                              </button>
                            </React.Fragment>
                          ))}
                        </div>
                        {" "}
                        <div className="box">
                          <input inputMode="numeric" value={$T(v.e?.disc)} onInput={v.e?.onDisc} placeholder="0" aria-label="Mức giảm" style={$css("text-align: right;")} onChange={$noop} />
                          <span style={$css("color: var(--on-surface-variant);")}>
                            {$T(v.e?.unit)}
                          </span>
                        </div>
                      </div>
                      {" "}
                      {$B(v.e?.discMsgOn) && (
                        <>
                          <span className="sup">
                            {$T(v.e?.discMsg)}
                          </span>
                        </>
                      )}
                      {" "}
                    </div>
                    {" "}
                    <div className="m-field span2">
                      <label>
                        Số vé vàng mỗi khung giờ
                      </label>
                      {" "}
                      <div className="row-inline">
                        <div className="stepper">
                          <button aria-label="Giảm" disabled={$B(v.e?.qtyMin)} onClick={v.e?.dec}>
                            <span className="ms" aria-hidden="true">
                              remove
                            </span>
                          </button>
                          <span>
                            {$T(v.e?.qty)}
                          </span>
                          <button aria-label="Tăng" disabled={$B(v.e?.qtyMax)} onClick={v.e?.inc}>
                            <span className="ms" aria-hidden="true">
                              add
                            </span>
                          </button>
                        </div>
                        <span style={$css("font: 400 12px/16px var(--font-plain); color: var(--on-surface-variant);")}>
                          Dồn hết vào xe chạy đầu tiên của khung giờ, khách đặt trước được ưu tiên
                        </span>
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="preview span4">
                      <span className="ms" aria-hidden="true">
                        confirmation_number
                      </span>
                      <span>
                        {$T(v.e?.preview)}
                      </span>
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
                      Lưu cấu hình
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
