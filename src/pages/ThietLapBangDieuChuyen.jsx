// Thiết lập bảng điều chuyến — chuyển từ ThietLapBangDieuChuyen.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './ThietLapBangDieuChuyen.css?raw';
import AppNav from './AppNav.jsx';

const TIMES = Array.from({ length: 48 }, (_, i) => String(Math.floor(i / 2)).padStart(2, '0') + ':' + (i % 2 ? '30' : '00'));
const FREQS = [30, 60];
const fTxt = f => 'Mỗi ' + (f < 60 ? f + ' phút' : f % 60 ? Math.floor(f / 60) + 'h' + (f % 60) : (f / 60) + ' tiếng');
const toM = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const toT = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const cnt = (c, t) => c.ov && c.ov[t] !== undefined ? c.ov[t] : c.def;
const sumOf = c => gen(c).reduce((a, t) => a + cnt(c, t), 0);
const gen = c => { const out = []; if (toM(c.end) < toM(c.start)) return out; for (let m = toM(c.start); m <= toM(c.end); m += c.freq) out.push(toT(m)); return out; };
const L = (name, start, end, freq, def, ov) => ({ name, start, end, freq, def, ov: ov || {} });
const INIT = [
  { name: 'Nam Định', lots: [L('NĐ - BC', '04:00', '19:00', 60, 2), L('NĐ - HĐ', '04:30', '18:30', 60, 1), L('NĐ - GA', '04:00', '19:00', 60, 2), L('BC - NĐ', '06:00', '21:00', 60, 2), L('HĐ - NĐ', '06:30', '20:30', 60, 1), L('GA - NĐ', '06:00', '21:00', 60, 2)] },
  ...[['Thái Bình', 'TB'], ['Ninh Bình', 'NB'], ['Việt Trì', 'VT'], ['Phú Thọ', 'PT'], ['Yên Bái', 'YB']].map(([name, a], i) => ({ name, lots: [
    L(a + ' - BC', '04:30', '18:30', 60, 1), L(a + ' - HĐ', '05:00', '18:00', 60, 1), L(a + ' - GA', '04:30', '18:30', 60, 1),
    L('BC - ' + a, '06:30', '20:30', 60, 1), L('HĐ - ' + a, '07:00', '20:00', 60, 1), L('GA - ' + a, '06:30', '20:30', 60, 1)] }))
];
const slotView = c => gen(c).map(t => { const k = cnt(c, t), ov = c.ov && c.ov[t] !== undefined && c.ov[t] !== c.def; return { t, k, cls: 'slot' + (ov ? ' ov' : ''), cars: Array.from({ length: k }, (_, i) => ({ i })), n: k ? k + ' lốt' : 'Không sinh' }; });

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { data: INIT, ri: 0, li: 0, ed: null, menu: null, toast: '', adv: 45, advEd: null }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2400); };
    const route = st.data[st.ri], lot = route.lots[st.li] || route.lots[0];
    const routes = st.data.map((r, i) => ({ name: r.name, sub: r.lots.length + ' lộ trình · ' + r.lots.reduce((a, l) => a + sumOf(l), 0) + ' lốt/ngày',
      cls: 'it' + (i === st.ri ? ' on' : ''), sel: i === st.ri ? 'true' : 'false', pick: () => this.setState({ ri: i, li: 0 }) }));
    const open = i => this.setState({ menu: null, ed: Object.assign({ idx: i, others: [] }, route.lots[i], { ov: Object.assign({}, route.lots[i].ov) }) });
    const lots = route.lots.map((l, i) => { const n = gen(l).length; return { stt: i + 1, name: l.name, start: l.start, end: l.end, freq: fTxt(l.freq), def: l.def, nSlots: n, total: sumOf(l),
      cls: i === st.li ? 'sel' : '', pick: () => this.setState({ li: i }), edit: ev => { if (ev && ev.stopPropagation) ev.stopPropagation(); this.setState({ li: i }); open(i); } }; });
    const pt = gen(lot);
    const pvs = slotView(lot);
    const pv = { name: lot.name, sub: pt.length + ' khung giờ · ' + sumOf(lot) + ' lốt tự sinh mỗi ngày', slots: pvs, hasOv: pvs.some(x => x.cls !== 'slot') };

    const E = st.ed; let e = { show: false };
    if (E) {
      const set = o => this.setState({ ed: Object.assign({}, this.state.ed, o) });
      const dd = (key, list, label, val) => { const isOpen = st.menu === 'e-' + key; return { text: label(E[key]), open: isOpen, boxCls: isOpen ? 'open' : '',
        toggle: () => this.setState({ menu: isOpen ? null : 'e-' + key }),
        opts: list.map(o => ({ label: label(o), on: o === E[key], cls: o === E[key] ? 'on' : '', sel: o === E[key] ? 'true' : 'false', pick: () => { set({ [key]: o }); this.setState({ menu: null }); } })) }; };
      const t = gen(E);
      const err = toM(E.end) <= toM(E.start) ? 'Giờ kết thúc phải sau giờ bắt đầu' : '';
      const otherLots = route.lots.map((l, i) => ({ l, i })).filter(x => x.i !== E.idx);
      e = { show: true, name: E.name,
        start: dd('start', TIMES, x => x), end: dd('end', TIMES, x => x), freq: dd('freq', FREQS, fTxt),
        def: E.def, defMin: E.def <= 0, defMax: E.def >= 10, inc: () => set({ def: Math.min(10, E.def + 1) }), dec: () => set({ def: Math.max(0, E.def - 1) }),
        errOn: !!err, err, sum: err ? '—' : t.length + ' khung giờ · ' + sumOf(E) + ' lốt tự sinh mỗi ngày',
        slots: err ? [] : slotView(E),
        others: otherLots.map(x => { const on = E.others.indexOf(x.i) >= 0; return { label: x.l.name, cls: 'day' + (on ? ' on' : ''), pressed: on ? 'true' : 'false',
          toggle: () => set({ others: on ? E.others.filter(k => k !== x.i) : E.others.concat([x.i]) }) }; }),
        allOthers: () => set({ others: otherLots.map(x => x.i) }),
        saveTxt: E.others.length ? 'Lưu cho ' + (E.others.length + 1) + ' lộ' : 'Lưu cấu hình',
        close: () => this.setState({ ed: null, menu: null }),
        save: () => {
          if (err) return;
          const cfg = { start: E.start, end: E.end, freq: E.freq, def: E.def, ov: {} };
          const data = st.data.map((r, ri) => ri !== st.ri ? r : Object.assign({}, r, { lots: r.lots.map((l, i) => i === E.idx || E.others.indexOf(i) >= 0 ? Object.assign({}, l, cfg, { ov: Object.assign({}, cfg.ov) }) : l) }));
          this.setState({ data, ed: null, menu: null });
          flash('Đã lưu cấu hình ' + (E.others.length ? (E.others.length + 1) + ' lộ trình' : 'lộ ' + E.name) + ' · áp dụng ngay hôm nay');
        } };
    }
    const A = st.advEd;
    const aErr = A === null ? '' : !A.val ? 'Nhập số ngày' : A.val > 365 ? 'Tối đa 365 ngày' : '';
    const a = A === null ? { show: false } : { show: true, val: A.val || '', onVal: ev => this.setState({ advEd: { val: parseInt(String(ev.target.value).replace(/\D/g, ''), 10) || 0, tried: A.tried } }),
      errOn: !!(A.tried && aErr), errCls: A.tried && aErr ? 'err' : '', err: aErr, close: () => this.setState({ advEd: null }),
      save: () => { if (aErr) { this.setState({ advEd: { val: A.val, tried: true } }); return; } this.setState({ adv: A.val, advEd: null }); flash('Đã đổi: sinh lốt trước ' + A.val + ' ngày'); } };
    return { adv: { days: st.adv, edit: () => this.setState({ advEd: { val: st.adv, tried: false } }) }, a, routes, cur: { name: route.name, sub: route.lots.length + ' lộ trình · bấm 1 dòng để xem trước' }, lots, pv, e,
      closeMenus: () => this.setState({ menu: null }), toastOn: !!st.toast, toast: st.toast };
  }
}

const DEFAULTS = {};

export default function ThietLapBangDieuChuyen(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Thiết lập bảng điều chuyến" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              Thiết lập bảng điều chuyến
            </h1>
            {" "}
            <div className="adv">
              <span className="ms" aria-hidden="true" style={$css("font-size: 18px;")}>
                event_upcoming
              </span>
              <span>
                {"Sinh lốt trước "}
                <b>
                  {$T(v.adv?.days)}{" ngày"}
                </b>
                {" cho tất cả tuyến"}
              </span>
              <button className="icon-btn" title="Sửa" aria-label="Sửa số ngày sinh lốt trước" onClick={v.adv?.edit}>
                <span className="ms" aria-hidden="true">
                  edit
                </span>
              </button>
            </div>
            {" "}
          </header>
          {" "}
          <div className="bd">
            {" "}
            <section className="card" aria-labelledby="t-tuyen">
              {" "}
              <div className="ch">
                <h2 id="t-tuyen">
                  Tuyến
                </h2>
              </div>
              {" "}
              <div className="lst" role="listbox" aria-labelledby="t-tuyen">
                {" "}
                {$L(v.routes).map((r, i_r) => (
                  <React.Fragment key={i_r}>
                    {" "}
                    <button className={$A(r?.cls)} role="option" aria-selected={r?.sel} onClick={r?.pick}>
                      <span className="nm">
                        {$T(r?.name)}
                        <span className="s2">
                          {$T(r?.sub)}
                        </span>
                      </span>
                    </button>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className="card" aria-labelledby="t-lo">
              {" "}
              <div className="ch">
                {" "}
                <div style={$css("min-width: 0; display: flex; flex-direction: column;")}>
                  <h2 id="t-lo">
                    {"Tuyến "}{$T(v.cur?.name)}
                  </h2>
                  <span className="sub">
                    {$T(v.cur?.sub)}
                  </span>
                </div>
                {" "}
              </div>
              {" "}
              <div className="scroll-x">
                {" "}
                <table className="m-table bd-table">
                  <thead>
                    <tr>
                      <th className="stt">
                        STT
                      </th>
                      <th>
                        Lộ trình
                      </th>
                      <th>
                        Giờ bắt đầu
                      </th>
                      <th>
                        Giờ kết thúc
                      </th>
                      <th>
                        Tần suất mở lốt
                      </th>
                      <th className="r">
                        Lốt mặc định / khung
                      </th>
                      <th className="r">
                        Số khung giờ
                      </th>
                      <th className="r">
                        Lốt tự sinh / ngày
                      </th>
                      <th className="act">
                        Tác vụ
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {$L(v.lots).map((l, i_l) => (
                      <React.Fragment key={i_l}>
                        <tr className={$A(l?.cls)} onClick={l?.pick}>
                          <td className="stt">
                            {$T(l?.stt)}
                          </td>
                          <td className="lo">
                            {$T(l?.name)}
                          </td>
                          <td className="tm">
                            {$T(l?.start)}
                          </td>
                          <td className="tm">
                            {$T(l?.end)}
                          </td>
                          <td>
                            {$T(l?.freq)}
                          </td>
                          <td className="r">
                            {$T(l?.def)}
                          </td>
                          <td className="r">
                            {$T(l?.nSlots)}
                          </td>
                          <td className="r">
                            {$T(l?.total)}
                          </td>
                          <td className="act">
                            <button className="icon-btn" title="Sửa" aria-label={`Sửa cấu hình ${$T(l?.name)}`} onClick={l?.edit}>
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
              <div className="pv" aria-label="Xem trước bảng điều chuyến">
                {" "}
                <div className="pv-h">
                  {"Xem trước lộ "}{$T(v.pv?.name)}{" trên bảng điều chuyến"}
                  <span className="sub">
                    {$T(v.pv?.sub)}
                  </span>
                </div>
                {" "}
                <div className="slots">
                  {" "}
                  {$L(v.pv?.slots).map((s, i_s) => (
                    <React.Fragment key={i_s}>
                      {" "}
                      <div className={$A(s?.cls)}>
                        <b>
                          {$T(s?.t)}
                        </b>
                        <div className="cars">
                          {$L(s?.cars).map((c, i_c) => (
                            <React.Fragment key={i_c}>
                              <span className="car"></span>
                            </React.Fragment>
                          ))}
                        </div>
                        <span className="n">
                          {$T(s?.n)}
                        </span>
                      </div>
                      {" "}
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </div>
          {" "}
          {$B(v.e?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg big" role="dialog" aria-modal="true" aria-labelledby="bd-t">
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <h2 id="bd-t" style={$css("flex: 1;")}>
                      {"Cấu hình lộ "}{$T(v.e?.name)}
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
                  <div className="g3">
                    {" "}
                    <div className="m-field dd">
                      <label id="l-start">
                        Giờ bắt đầu
                      </label>
                      <button type="button" className={$A(`box ${$T(v.e?.start?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.start?.open} aria-labelledby="l-start" onClick={v.e?.start?.toggle}>
                        <span className="v">
                          {$T(v.e?.start?.text)}
                        </span>
                        <span className="ms" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                      {$B(v.e?.start?.open) && (
                        <>
                          <div className="fback" onClick={v.closeMenus}></div>
                          <div className="fmenu" role="listbox" aria-labelledby="l-start">
                            {$L(v.e?.start?.opts).map((o, i_o) => (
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
                      <label id="l-end">
                        Giờ kết thúc
                      </label>
                      <button type="button" className={$A(`box ${$T(v.e?.end?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.end?.open} aria-labelledby="l-end" onClick={v.e?.end?.toggle}>
                        <span className="v">
                          {$T(v.e?.end?.text)}
                        </span>
                        <span className="ms" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                      {$B(v.e?.end?.open) && (
                        <>
                          <div className="fback" onClick={v.closeMenus}></div>
                          <div className="fmenu" role="listbox" aria-labelledby="l-end">
                            {$L(v.e?.end?.opts).map((o, i_o) => (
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
                      <label id="l-freq">
                        Tần suất mở lốt
                      </label>
                      <button type="button" className={$A(`box ${$T(v.e?.freq?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.freq?.open} aria-labelledby="l-freq" onClick={v.e?.freq?.toggle}>
                        <span className="v">
                          {$T(v.e?.freq?.text)}
                        </span>
                        <span className="ms" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                      {$B(v.e?.freq?.open) && (
                        <>
                          <div className="fback" onClick={v.closeMenus}></div>
                          <div className="fmenu" role="listbox" aria-labelledby="l-freq">
                            {$L(v.e?.freq?.opts).map((o, i_o) => (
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
                    <div className="m-field span3">
                      <label>
                        Số lốt tự sinh mặc định mỗi khung giờ
                      </label>
                      {" "}
                      <div style={$css("display: flex; align-items: center; gap: 10px;")}>
                        <div className="stepper">
                          <button aria-label="Giảm" disabled={$B(v.e?.defMin)} onClick={v.e?.dec}>
                            <span className="ms" aria-hidden="true">
                              remove
                            </span>
                          </button>
                          <span>
                            {$T(v.e?.def)}
                          </span>
                          <button aria-label="Tăng" disabled={$B(v.e?.defMax)} onClick={v.e?.inc}>
                            <span className="ms" aria-hidden="true">
                              add
                            </span>
                          </button>
                        </div>
                        {" "}
                        <span className="hint">
                          Lốt tự sinh là thẻ xe chưa gán BKS và lái xe, vẫn đặt vé vào được. Điều hành gán xe sau trên bảng điều chuyến.
                        </span>
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {$B(v.e?.errOn) && (
                      <>
                        <span className="errtxt span3">
                          {$T(v.e?.err)}
                        </span>
                      </>
                    )}
                    {" "}
                    <div className="span3 legend" style={$css("color: var(--on-surface-variant);")}>
                      <span className="ms" aria-hidden="true" style={$css("font-size: 16px;")}>
                        info
                      </span>
                      Áp dụng ngay từ hôm nay. Lốt đã có khách đặt giữ nguyên, chỉ thay đổi các lốt còn trống.
                    </div>
                    {" "}
                    <div className="m-field span3">
                      <label>
                        {"Xem trước · "}{$T(v.e?.sum)}
                      </label>
                      {" "}
                      <div className="slots">
                        {$L(v.e?.slots).map((s, i_s) => (
                          <React.Fragment key={i_s}>
                            <div className={$A(s?.cls)}>
                              <b>
                                {$T(s?.t)}
                              </b>
                              <div className="cars">
                                {$L(s?.cars).map((c, i_c) => (
                                  <React.Fragment key={i_c}>
                                    <span className="car"></span>
                                  </React.Fragment>
                                ))}
                              </div>
                              <span className="n">
                                {$T(s?.n)}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="m-field span3">
                      <label>
                        {"Áp dụng cấu hình này cho cả lộ khác "}
                        <span style={$css("font-weight: 400; color: var(--on-surface-variant);")}>
                          (không bắt buộc)
                        </span>
                      </label>
                      {" "}
                      <div className="chips2" role="group" aria-label="Chọn lộ áp dụng thêm">
                        {$L(v.e?.others).map((o, i_o) => (
                          <React.Fragment key={i_o}>
                            <button className={$A(o?.cls)} aria-pressed={o?.pressed} onClick={o?.toggle}>
                              {$T(o?.label)}
                            </button>
                          </React.Fragment>
                        ))}
                        <button className="lnk" onClick={v.e?.allOthers}>
                          Chọn tất cả
                        </button>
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
                      {$T(v.e?.saveTxt)}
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
          {$B(v.a?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="adv-t" style={$css("max-width: 420px;")}>
                  {" "}
                  <h2 id="adv-t">
                    Sinh lốt trước bao nhiêu ngày?
                  </h2>
                  {" "}
                  <div className={$A(`m-field ${$T(v.a?.errCls)}`)}>
                    <label htmlFor="adv-n">
                      Số ngày
                    </label>
                    <div className="box">
                      <input id="adv-n" inputMode="numeric" value={$T(v.a?.val)} onInput={v.a?.onVal} style={$css("text-align: right;")} onChange={$noop} />
                      <span style={$css("color: var(--on-surface-variant);")}>
                        ngày
                      </span>
                    </div>
                    {" "}
                    {$B(v.a?.errOn) && (
                      <>
                        <span className="sup">
                          {$T(v.a?.err)}
                        </span>
                      </>
                    )}
                  </div>
                  {" "}
                  <p className="hint" style={$css("margin: 0;")}>
                    {"Hệ thống luôn sinh sẵn lốt cho "}{$T(v.a?.val)}{" ngày tới, áp dụng cho tất cả tuyến, để tổng đài đặt vé trước."}
                  </p>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.a?.close}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.a?.save}>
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
