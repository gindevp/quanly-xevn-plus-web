// Lệnh điều xe — chuyển từ LenhDieuXe.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './LenhDieuXe.css?raw';
import AppNav from './AppNav.jsx';

const NOW = '2026-12-07T13:45';
const ROUTES = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
const DRIVERS = [
  ['Phạm Thanh Bình', '0912 345 381'], ['Phạm Văn Vũ', '0983 220 120'], ['Trần Đình Thắng', '0904 118 552'],
  ['Nguyễn Văn Hùng', '0355 762 908'], ['Lê Quang Huy', '0977 431 216'], ['Đỗ Mạnh Cường', '0389 504 445'],
  ['Vũ Văn Toàn', '0936 650 027'], ['Hoàng Văn Nam', '0961 287 330'], ['Bùi Đức Anh', '0918 903 663'],
  ['Trịnh Văn Long', '0329 446 581'], ['Ngô Văn Sơn', '0868 115 774'], ['Đặng Quốc Việt', '0965 356 235']
];
const PHONE = Object.fromEntries(DRIVERS);
const VEH = [
  ['29E03223', 'Nam Định', 'Phạm Thanh Bình'], ['29E03207', 'Nam Định', 'Phạm Văn Vũ'], ['29E03463', 'Nam Định', 'Trần Đình Thắng'],
  ['18B01526', 'Thái Bình', 'Nguyễn Văn Hùng'], ['18B01874', 'Thái Bình', 'Lê Quang Huy'], ['18B02033', 'Ninh Bình', 'Vũ Văn Toàn'],
  ['18B02247', 'Việt Trì', 'Bùi Đức Anh'], ['18B02560', 'Yên Bái', 'Đặng Quốc Việt'], ['29E04112', 'Ninh Bình', 'Đỗ Mạnh Cường']
].map(([plate, route, driver]) => ({ plate, route, driver }));
const VBY = Object.fromEntries(VEH.map(v => [v.plate, v]));
const O = (id, plate, driver, to, start, end, cancelled) => ({ id, code: 'LĐX-' + String(id).padStart(4, '0'), plate, driver, from: VBY[plate].route, to, start, end, cancelled: !!cancelled });
const INIT = [
  O(128, '29E03223', 'Phạm Thanh Bình', 'Thái Bình', '2026-12-07T05:00', '2026-12-07T21:00'),
  O(127, '29E03463', 'Trần Đình Thắng', 'Ninh Bình', '2026-12-07T12:00', '2026-12-08T12:00'),
  O(129, '18B01874', 'Lê Quang Huy', 'Nam Định', '2026-12-08T05:00', '2026-12-10T21:00'),
  O(130, '18B02247', 'Bùi Đức Anh', 'Phú Thọ', '2026-12-09T06:00', '2026-12-09T18:00'),
  O(131, '29E03207', 'Ngô Văn Sơn', 'Yên Bái', '2026-12-12T04:30', '2026-12-14T20:00'),
  O(125, '18B02033', 'Vũ Văn Toàn', 'Nam Định', '2026-12-05T05:00', '2026-12-06T21:00'),
  O(124, '18B01526', 'Nguyễn Văn Hùng', 'Việt Trì', '2026-12-03T06:00', '2026-12-03T20:00'),
  O(126, '18B02560', 'Đặng Quốc Việt', 'Phú Thọ', '2026-12-06T05:00', '2026-12-07T21:00', true)
];
const statusOf = o => o.cancelled ? 'Đã huỷ' : o.end <= NOW ? 'Đã kết thúc' : o.start <= NOW ? 'Đang hiệu lực' : 'Sắp tới';
const ST_CLS = { 'Đang hiệu lực': 'm-status success', 'Sắp tới': 'm-status info', 'Đã kết thúc': 'm-status neutral', 'Đã huỷ': 'm-status neutral' };
const TABS = ['Tất cả', 'Đang hiệu lực', 'Sắp tới', 'Đã kết thúc', 'Đã huỷ'];
const tm = s => s ? s.slice(11, 16) : '';
const dm = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : '';
const full = s => tm(s) + ' ' + dm(s);
const overlap = (a, b) => a.start < b.end && b.start < a.end;

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { list: INIT, tab: 'Tất cả', q: '', from: '', to: '', menu: null, ed: null, conf: null, toast: '' }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2600); };
    const live = st.list.filter(o => !o.cancelled);
    const q = st.q.trim().toLowerCase();
    const base = st.list.filter(o => (!st.from || o.from === st.from) && (!st.to || o.to === st.to) && (!q || (o.plate + ' ' + o.driver + ' ' + o.code).toLowerCase().indexOf(q) >= 0));
    const order = { 'Đang hiệu lực': 0, 'Sắp tới': 1, 'Đã kết thúc': 2, 'Đã huỷ': 3 };
    const filtered = base.filter(o => st.tab === 'Tất cả' || statusOf(o) === st.tab)
      .sort((a, b) => order[statusOf(a)] - order[statusOf(b)] || (statusOf(a) === 'Sắp tới' ? (a.start < b.start ? -1 : 1) : (a.start > b.start ? -1 : 1)));
    const mk = (key, list) => { const v = st[key]; return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
      toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
      clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ [key]: '', menu: null }); },
      opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState({ [key]: o === v ? '' : o, menu: null }) })) }; };
    const tabs = TABS.map(t => ({ label: t, n: t === 'Tất cả' ? base.length : base.filter(o => statusOf(o) === t).length, cls: t === st.tab ? 'on' : '', sel: t === st.tab ? 'true' : 'false', pick: () => this.setState({ tab: t }) }));
    const open = o => this.setState({ menu: null, ed: o ? Object.assign({ tried: false }, o) : { id: 0, plate: '', driver: '', from: '', to: '', start: '', end: '', tried: false } });
    const rows = filtered.map((o, i) => { const s = statusOf(o); return { stt: i + 1, code: o.code, plate: o.plate, driver: o.driver, phone: PHONE[o.driver] || '',
      from: o.from, to: o.to, startT: tm(o.start), startD: dm(o.start), endT: tm(o.end), endD: dm(o.end), st: s, stCls: ST_CLS[s],
      rowCls: s === 'Đã kết thúc' || s === 'Đã huỷ' ? 'done' : '',
      canEdit: s === 'Sắp tới' || s === 'Đang hiệu lực', canStop: s === 'Đang hiệu lực', canCancel: s === 'Sắp tới',
      edit: () => open(o), stop: () => this.setState({ conf: { kind: 'stop', o } }), cancel: () => this.setState({ conf: { kind: 'cancel', o } }) }; });

    const E = st.ed; let e = { show: false };
    if (E) {
      const set = o => this.setState({ ed: Object.assign({}, this.state.ed, o) });
      const running = E.id && statusOf(E) === 'Đang hiệu lực';
      const ddm = (key, list, onPick, ph) => { const isOpen = st.menu === 'e-' + key; return { text: E[key] || ph, open: isOpen, boxCls: isOpen ? 'open' : '',
        toggle: () => this.setState({ menu: isOpen ? null : 'e-' + key }),
        opts: list.map(o => ({ label: o.label, on: o.v === E[key], cls: o.v === E[key] ? 'on' : '', sel: o.v === E[key] ? 'true' : 'false', pick: () => { onPick(o.v); this.setState({ menu: null }); } })) }; };
      const others = live.filter(o => o.id !== E.id);
      let err = '';
      if (E.tried) {
        if (!E.plate || !E.driver || !E.to || !E.start || !E.end) err = 'Điền đủ BKS, tài xế, tuyến tăng cường và thời gian.';
        else if (E.end <= E.start) err = 'Thời gian kết thúc phải sau thời gian bắt đầu.';
        else if (!E.id && E.start < NOW) err = 'Thời gian bắt đầu phải từ bây giờ trở đi.';
      }
      if (!err && E.plate && E.start && E.end && E.end > E.start) {
        const c = others.find(o => o.plate === E.plate && overlap(o, E));
        const d = others.find(o => o.driver === E.driver && overlap(o, E));
        if (c) err = 'Xe ' + E.plate + ' đã có lệnh ' + c.code + ' sang tuyến ' + c.to + ' (' + full(c.start) + ' – ' + full(c.end) + ') trùng thời gian.';
        else if (d) err = 'Tài xế ' + E.driver + ' đã có lệnh ' + d.code + ' trùng thời gian.';
      }
      const ready = E.plate && E.to && E.start && E.end && E.end > E.start;
      e = { show: true, title: E.id ? 'Sửa lệnh ' + E.code : 'Tạo lệnh điều xe',
        plate: Object.assign(ddm('plate', VEH.map(v => ({ v: v.plate, label: v.plate + ' · ' + v.route })), v => set({ plate: v, from: VBY[v].route, driver: VBY[v].driver, to: E.to === VBY[v].route ? '' : E.to }), 'Chọn xe'), running ? { toggle: () => {} } : {}),
        fromTxt: E.from || '—',
        driver: ddm('driver', DRIVERS.map(([n]) => ({ v: n, label: n })), v => set({ driver: v }), 'Chọn tài xế'), phone: E.driver ? PHONE[E.driver] : '—',
        to: ddm('to', ROUTES.filter(r => r !== E.from).map(r => ({ v: r, label: r })), v => set({ to: v }), 'Chọn tuyến'),
        start: E.start, end: E.end, onStart: ev => set({ start: ev.target.value }), onEnd: ev => set({ end: ev.target.value }),
        startErr: E.tried && !E.start ? 'err' : '', endErr: E.tried && (!E.end || (E.start && E.end <= E.start)) ? 'err' : '',
        errOn: !!err, err,
        noteOn: !!ready && !err, note: ready ? 'Từ ' + full(E.start) + ' đến ' + full(E.end) + ', xe ' + E.plate + ' rời bảng điều chuyến tuyến ' + E.from + ' và hiện trên bảng điều chuyến tuyến ' + E.to + '. Hết thời gian, xe tự quay về tuyến ' + E.from + '.' : '',
        saveTxt: E.id ? 'Lưu lệnh' : 'Tạo lệnh',
        close: () => this.setState({ ed: null, menu: null }),
        save: () => {
          if (!E.tried) { set({ tried: true }); }
          const bad = !E.plate || !E.driver || !E.to || !E.start || !E.end || E.end <= E.start || (!E.id && E.start < NOW) ||
            others.some(o => (o.plate === E.plate || o.driver === E.driver) && overlap(o, E));
          if (bad) { set({ tried: true }); return; }
          const id = E.id || Math.max(...st.list.map(o => o.id)) + 1;
          const item = Object.assign({}, E, { id, code: 'LĐX-' + String(id).padStart(4, '0'), cancelled: false }); delete item.tried;
          this.setState({ list: E.id ? st.list.map(o => o.id === E.id ? item : o) : [item].concat(st.list), ed: null, menu: null });
          flash(E.id ? 'Đã lưu lệnh ' + item.code : 'Đã tạo lệnh ' + item.code + ': ' + item.plate + ' sang tuyến ' + item.to);
        } };
    }
    const C = st.conf;
    const x = !C ? { show: false } : C.kind === 'stop'
      ? { show: true, title: 'Kết thúc sớm lệnh ' + C.o.code + '?', body: 'Xe ' + C.o.plate + ' quay về tuyến ' + C.o.from + ' ngay bây giờ. Các vé đã đặt trên xe ở tuyến ' + C.o.to + ' cần được xếp lại sang xe khác.',
          yesTxt: 'Kết thúc ngay', icon: 'stop_circle', btnCls: 'm-btn filled', no: () => this.setState({ conf: null }),
          yes: () => { this.setState({ list: st.list.map(o => o.id === C.o.id ? Object.assign({}, o, { end: NOW }) : o), conf: null }); flash('Đã kết thúc lệnh ' + C.o.code + ', xe ' + C.o.plate + ' về tuyến ' + C.o.from); } }
      : { show: true, title: 'Huỷ lệnh ' + C.o.code + '?', body: 'Xe ' + C.o.plate + ' sẽ không sang tuyến ' + C.o.to + ' (' + full(C.o.start) + ' – ' + full(C.o.end) + ') và giữ nguyên ở tuyến ' + C.o.from + '.',
          yesTxt: 'Huỷ lệnh', icon: 'delete', btnCls: 'm-btn danger', no: () => this.setState({ conf: null }),
          yes: () => { this.setState({ list: st.list.map(o => o.id === C.o.id ? Object.assign({}, o, { cancelled: true }) : o), conf: null }); flash('Đã huỷ lệnh ' + C.o.code); } };
    return {
      tabs, q: st.q, onQ: ev => this.setState({ q: ev.target.value }),
      f: { from: mk('from', ROUTES), to: mk('to', ROUTES) }, closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.from || st.to), clearAll: () => this.setState({ q: '', from: '', to: '', menu: null }),
      rows, empty: rows.length === 0, openAdd: () => open(null), e, x, toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function LenhDieuXe(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Lệnh điều xe" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              Lệnh điều xe
            </h1>
            {" "}
            <button className="m-btn filled" onClick={v.openAdd}>
              <span className="ms" aria-hidden="true">
                add
              </span>
              Tạo lệnh điều xe
            </button>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách lệnh điều xe
            </h2>
            {" "}
            <div className="tabs2" role="tablist" aria-label="Trạng thái lệnh">
              {" "}
              {$L(v.tabs).map((t, i_t) => (
                <React.Fragment key={i_t}>
                  <button role="tab" className={$A(t?.cls)} aria-selected={t?.sel} onClick={t?.pick}>
                    {$T(t?.label)}
                    <span className="cnt">
                      {$T(t?.n)}
                    </span>
                  </button>
                </React.Fragment>
              ))}
              {" "}
            </div>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc lệnh điều xe">
              {" "}
              <label className="fsearch">
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="BKS, tài xế, mã lệnh" aria-label="Tìm lệnh" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
              </label>
              {" "}
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.from?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.from?.open} onClick={v.f?.from?.toggle}>
                  <span className="k">
                    Từ tuyến
                  </span>
                  {$B(v.f?.from?.on) && (
                    <>
                      {": "}{$T(v.f?.from?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Từ tuyến" onClick={v.f?.from?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.from?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.from?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Từ tuyến">
                      {" "}
                      {$L(v.f?.from?.opts).map((o, i_o) => (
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
                <button className={$A(`fchip ${$T(v.f?.to?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.to?.open} onClick={v.f?.to?.toggle}>
                  <span className="k">
                    Đến tuyến
                  </span>
                  {$B(v.f?.to?.on) && (
                    <>
                      {": "}{$T(v.f?.to?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Đến tuyến" onClick={v.f?.to?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.to?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.to?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Đến tuyến">
                      {" "}
                      {$L(v.f?.to?.opts).map((o, i_o) => (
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
              <table className="m-table lx-table">
                <thead>
                  <tr>
                    <th className="stt">
                      STT
                    </th>
                    <th>
                      Mã lệnh
                    </th>
                    <th>
                      BKS
                    </th>
                    <th>
                      Tài xế
                    </th>
                    <th>
                      Điều chuyển
                    </th>
                    <th>
                      Bắt đầu
                    </th>
                    <th>
                      Kết thúc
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
                      <tr className={$A(r?.rowCls)}>
                        <td className="stt">
                          {$T(r?.stt)}
                        </td>
                        <td className="code">
                          {$T(r?.code)}
                        </td>
                        <td className="plate">
                          {$T(r?.plate)}
                        </td>
                        <td>
                          {$T(r?.driver)}
                          <span className="sub2">
                            {$T(r?.phone)}
                          </span>
                        </td>
                        <td>
                          <span className="mv">
                            <span className="from">
                              {$T(r?.from)}
                            </span>
                            <span className="ms" aria-hidden="true">
                              arrow_forward
                            </span>
                            <span className="to">
                              {$T(r?.to)}
                            </span>
                          </span>
                        </td>
                        <td className="tm">
                          {$T(r?.startT)}
                          <span className="sub2">
                            {$T(r?.startD)}
                          </span>
                        </td>
                        <td className="tm">
                          {$T(r?.endT)}
                          <span className="sub2">
                            {$T(r?.endD)}
                          </span>
                        </td>
                        <td className="keep">
                          <span className={$A(r?.stCls)}>
                            {$T(r?.st)}
                          </span>
                        </td>
                        <td className="act keep">
                          {" "}
                          {$B(r?.canEdit) && (
                            <>
                              <button className="icon-btn" title="Sửa" aria-label={`Sửa lệnh ${$T(r?.code)}`} onClick={r?.edit}>
                                <span className="ms" aria-hidden="true">
                                  edit
                                </span>
                              </button>
                            </>
                          )}
                          {" "}
                          {$B(r?.canStop) && (
                            <>
                              <button className="icon-btn" title="Kết thúc sớm" aria-label={`Kết thúc sớm lệnh ${$T(r?.code)}`} onClick={r?.stop}>
                                <span className="ms" aria-hidden="true">
                                  stop_circle
                                </span>
                              </button>
                            </>
                          )}
                          {" "}
                          {$B(r?.canCancel) && (
                            <>
                              <button className="icon-btn del" title="Huỷ lệnh" aria-label={`Huỷ lệnh ${$T(r?.code)}`} onClick={r?.cancel}>
                                <span className="ms" aria-hidden="true">
                                  delete
                                </span>
                              </button>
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
                  Không có lệnh điều xe nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
          </section>
          {" "}
          {$B(v.e?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg big" role="dialog" aria-modal="true" aria-labelledby="lx-t">
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <h2 id="lx-t" style={$css("flex: 1;")}>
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
                    <div className="m-field dd span2">
                      <label id="l-plate">
                        Biển kiểm soát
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
                    {" "}
                    <div className="m-field ro span2">
                      <label>
                        Tuyến đang gán
                      </label>
                      <div className="box">
                        <span>
                          {$T(v.e?.fromTxt)}
                        </span>
                      </div>
                    </div>
                    {" "}
                    <div className="m-field dd span2">
                      <label id="l-driver">
                        Tài xế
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
                    <div className="m-field ro span2">
                      <label>
                        SĐT tài xế
                      </label>
                      <div className="box">
                        <span>
                          {$T(v.e?.phone)}
                        </span>
                      </div>
                    </div>
                    {" "}
                    <div className="m-field dd span2">
                      <label id="l-to">
                        Tăng cường sang tuyến
                      </label>
                      <button type="button" className={$A(`box ${$T(v.e?.to?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.to?.open} aria-labelledby="l-to" onClick={v.e?.to?.toggle}>
                        <span className="v">
                          {$T(v.e?.to?.text)}
                        </span>
                        <span className="ms" aria-hidden="true">
                          expand_more
                        </span>
                      </button>
                      {$B(v.e?.to?.open) && (
                        <>
                          <div className="fback" onClick={v.closeMenus}></div>
                          <div className="fmenu" role="listbox" aria-labelledby="l-to">
                            {$L(v.e?.to?.opts).map((o, i_o) => (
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
                    <div className="span2"></div>
                    {" "}
                    <div className={$A(`m-field span2 ${$T(v.e?.startErr)}`)}>
                      <label htmlFor="lx-s">
                        Thời gian bắt đầu
                      </label>
                      <div className="box">
                        <input id="lx-s" type="datetime-local" step="1800" value={$T(v.e?.start)} onInput={v.e?.onStart} onChange={v.e?.onStart} />
                      </div>
                    </div>
                    {" "}
                    <div className={$A(`m-field span2 ${$T(v.e?.endErr)}`)}>
                      <label htmlFor="lx-e">
                        Thời gian kết thúc
                      </label>
                      <div className="box">
                        <input id="lx-e" type="datetime-local" step="1800" value={$T(v.e?.end)} onInput={v.e?.onEnd} onChange={v.e?.onEnd} />
                      </div>
                    </div>
                    {" "}
                    {$B(v.e?.errOn) && (
                      <>
                        <div className="errbox span4">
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
                    {$B(v.e?.noteOn) && (
                      <>
                        <div className="note span4">
                          <span className="ms" aria-hidden="true">
                            info
                          </span>
                          <span>
                            {$T(v.e?.note)}
                          </span>
                        </div>
                      </>
                    )}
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
          {$B(v.x?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="lx-x" style={$css("max-width: 460px;")}>
                  {" "}
                  <h2 id="lx-x">
                    {$T(v.x?.title)}
                  </h2>
                  {" "}
                  <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                    {$T(v.x?.body)}
                  </p>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.x?.no}>
                      Không
                    </button>
                    {" "}
                    <button className={$A(v.x?.btnCls)} onClick={v.x?.yes}>
                      <span className="ms" aria-hidden="true">
                        {$T(v.x?.icon)}
                      </span>
                      {$T(v.x?.yesTxt)}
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
