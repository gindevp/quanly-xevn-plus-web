// Thiết lập tuyến & lộ trình — chuyển từ ThietLapTuyen.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './ThietLapTuyen.css?raw';
import AppNav from './AppNav.jsx';

// Danh mục điểm (khai báo ở màn Thiết lập điểm đón trả)
const AREA = {
  'Hà Nội': ['Giáp Bát', 'Bến xe Nước Ngầm', 'Hà Đông', 'Big C Thăng Long', 'Cầu Giấy', 'Mỹ Đình', 'Số 04 Thọ Tháp, Cầu Giấy', 'Sân bay Nội Bài'],
  'Nam Định': ['VP Nam Định', 'Mỹ Lộc', 'Ngã tư Hoà Vượng', 'Lộc Hạ', 'KS White Palace', 'Big C Nam Định', 'Chợ Rồng', 'Vụ Bản'],
  'Thái Bình': ['VP Thái Bình', 'Cầu Nhất, Vũ Thư', 'Bồ Xuyên', 'Phú Khánh', 'Vũ Phúc'],
  'Ninh Bình': ['VP Ninh Bình', 'Tam Cốc', 'Hoa Lư', 'Bến xe Ninh Bình'],
  'Việt Trì': ['VP Việt Trì', 'Bến xe Việt Trì', 'Nông Trang'],
  'Phú Thọ': ['VP Phú Thọ', 'Thị xã Phú Thọ', 'Lâm Thao'],
  'Yên Bái': ['VP Yên Bái', 'Bến xe Yên Bái', 'Văn Phú']
};
const P = (name, fee) => ({ name, fee: fee || 0 });
const NDP = [P('VP Nam Định'), P('Mỹ Lộc', 20000), P('Ngã tư Hoà Vượng'), P('Lộc Hạ'), P('KS White Palace', 20000)];
const lot = (id, name, from, to) => ({ id, name, from, to });
const HNS = { GA: [P('Giáp Bát'), P('Bến xe Nước Ngầm')], HĐ: [P('Hà Đông'), P('Mỹ Đình')], BC: [P('Big C Thăng Long'), P('Cầu Giấy')] };
const INIT = [
  { id: 1, name: 'Nam Định', short: 'NĐ', lots: [
    lot(11, 'NĐ - GA', NDP, [P('Giáp Bát'), P('Bến xe Nước Ngầm')]),
    lot(12, 'GA - NĐ', [P('Giáp Bát'), P('Bến xe Nước Ngầm')], NDP),
    lot(13, 'NĐ - HĐ', NDP, [P('Hà Đông'), P('Mỹ Đình')]),
    lot(14, 'HĐ - NĐ', [P('Hà Đông'), P('Mỹ Đình')], NDP),
    lot(15, 'NĐ - BC', NDP, [P('Big C Thăng Long'), P('Cầu Giấy'), P('Số 04 Thọ Tháp, Cầu Giấy'), P('Sân bay Nội Bài', 100000)]),
    lot(16, 'BC - NĐ', [P('Big C Thăng Long'), P('Cầu Giấy'), P('Sân bay Nội Bài', 100000)], NDP) ] },
  ...[['Thái Bình', 'TB', [P('VP Thái Bình'), P('Cầu Nhất, Vũ Thư'), P('Bồ Xuyên', 30000)]], ['Ninh Bình', 'NB', [P('VP Ninh Bình'), P('Tam Cốc', 20000)]], ['Việt Trì', 'VT', [P('VP Việt Trì'), P('Phù Ninh', 20000)]],
    ['Phú Thọ', 'PT', [P('VP Phú Thọ'), P('Thanh Ba', 30000)]], ['Yên Bái', 'YB', [P('VP Yên Bái'), P('Văn Yên', 40000)]]].map(([name, short, loc], i) => ({ id: i + 2, name, short,
    lots: ['GA', 'HĐ', 'BC'].reduce((a, d, k) => a.concat([lot((i + 2) * 10 + k * 2 + 1, short + ' - ' + d, loc, HNS[d]), lot((i + 2) * 10 + k * 2 + 2, d + ' - ' + short, HNS[d], loc)]), []) }))
];
const fmt = n => n ? Number(n).toLocaleString('vi-VN') : '';
const clone = o => JSON.parse(JSON.stringify(o));

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { data: INIT, rid: 1, lid: 11, drafts: {}, menu: null, dg: null, cf: null, toast: '', tried: false }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2400); };
    const route = st.data.find(r => r.id === st.rid) || st.data[0];
    const saved = route ? route.lots.find(l => l.id === st.lid) : null;
    const isDirty = l => !!st.drafts[l.id] && JSON.stringify(st.drafts[l.id]) !== JSON.stringify(l);
    const draft = saved ? (st.drafts[saved.id] || saved) : null;
    const setDraft = fn => { const d = clone(this.state.drafts[saved.id] || saved); fn(d); this.setState({ drafts: Object.assign({}, this.state.drafts, { [saved.id]: d }) }); };
    const routes = st.data.map(r => ({ name: r.name, lotTxt: r.lots.length + ' lộ trình', cls: 'it' + (r.id === route.id ? ' on' : ''), sel: r.id === route.id ? 'true' : 'false',
      dirty: r.lots.some(isDirty), pick: () => this.setState({ rid: r.id, lid: r.lots[0] ? r.lots[0].id : 0, menu: null, tried: false }) }));
    const lots = route ? route.lots.map(l => { const v = st.drafts[l.id] || l; return { name: v.name, ptTxt: v.from.length + ' điểm đón · ' + v.to.length + ' điểm trả',
      cls: 'it' + (saved && l.id === saved.id ? ' on' : ''), sel: saved && l.id === saved.id ? 'true' : 'false', dirty: isDirty(l), pick: () => this.setState({ lid: l.id, menu: null, tried: false }) }; }) : [];
    const areaOf = (lotName, side) => { const parts = lotName.split('-').map(x => x.trim()); const tok = side === 'from' ? parts[0] : parts[1] || ''; return tok === route.short ? route.name : 'Hà Nội'; };
    let d = { show: false, hide: true, don: {}, tra: {} };
    if (draft) {
      const nm = draft.name.trim();
      const nameMsg = !nm ? 'Nhập tên lộ trình' : route.lots.some(l => l.id !== saved.id && (st.drafts[l.id] || l).name.trim().toLowerCase() === nm.toLowerCase()) ? 'Tên lộ trình đã có trong tuyến' : '';
      const side = (key, k) => {
        const rows = draft[key];
        const used = rows.map(p => p.name);
        const pool = AREA[areaOf(draft.name || saved.name, key)] || [];
        const cands = pool.filter(n => used.indexOf(n) < 0);
        const none = rows.length === 0;
        return { n: rows.length, has: !none, none, emptyCls: 'pempty' + (none && st.tried ? ' err' : ''), open: st.menu === k,
          toggle: () => this.setState({ menu: this.state.menu === k ? null : k }),
          rows: rows.map((p, i) => ({ i: i + 1, name: p.name, fee: fmt(p.fee),
            onFee: e => { const v = parseInt(String(e.target.value).replace(/\D/g, ''), 10) || 0; setDraft(x => { x[key][i].fee = v; }); },
            remove: () => setDraft(x => { x[key].splice(i, 1); }) })),
          cands: cands.map(n => ({ name: n, pick: () => { setDraft(x => { x[key].push({ name: n, fee: 0 }); }); this.setState({ menu: null }); } })),
          noCand: cands.length === 0 };
      };
      const bad = !!nameMsg || draft.from.length === 0 || draft.to.length === 0;
      d = { show: true, hide: false, name: draft.name, onName: e => setDraft(x => { x.name = e.target.value; }),
        nameErr: st.tried && nameMsg ? 'err' : '', nameMsgOn: !!(st.tried && nameMsg), nameMsg,
        don: side('from', 'don'), tra: side('to', 'tra'), clean: !isDirty(saved),
        reset: () => { const dr = Object.assign({}, st.drafts); delete dr[saved.id]; this.setState({ drafts: dr, tried: false, menu: null }); },
        save: () => {
          if (bad) { this.setState({ tried: true }); return; }
          const v = clone(draft); v.name = nm;
          const data = st.data.map(r => r.id !== route.id ? r : Object.assign({}, r, { lots: r.lots.map(l => l.id === saved.id ? v : l) }));
          const dr = Object.assign({}, st.drafts); delete dr[saved.id];
          this.setState({ data, drafts: dr, tried: false, menu: null }); flash('Đã lưu lộ trình ' + nm);
        },
        del: () => this.setState({ cf: { kind: 'lot' } }) };
    }
    // dialogs
    const G = st.dg; let dg = { show: false };
    if (G) {
      const v = G.value.trim();
      const msg = !v ? (G.kind === 'lot' ? 'Nhập tên lộ trình' : 'Nhập tên tuyến') :
        G.kind === 'lot' ? (route.lots.some(l => (st.drafts[l.id] || l).name.trim().toLowerCase() === v.toLowerCase()) ? 'Tên lộ trình đã có trong tuyến' : '') :
        (st.data.some(r => r.id !== G.id && r.name.toLowerCase() === v.toLowerCase()) ? 'Tuyến này đã có' : '');
      const setG = o => this.setState({ dg: Object.assign({}, this.state.dg, o) });
      dg = { show: true, title: G.kind === 'lot' ? 'Thêm lộ trình · Tuyến ' + route.name : G.id ? 'Sửa tên tuyến' : 'Thêm tuyến',
        label: G.kind === 'lot' ? 'Tên lộ trình' : 'Tên tuyến', ph: G.kind === 'lot' ? 'VD: ' + route.short + ' - GA' : 'VD: Hải Dương',
        value: G.value, onInput: e => setG({ value: e.target.value, tried: false }), err: G.tried && msg ? 'err' : '', msgOn: !!(G.tried && msg), msg,
        okText: G.id ? 'Lưu' : 'Thêm', close: () => this.setState({ dg: null }),
        ok: () => {
          if (msg) { setG({ tried: true }); return; }
          if (G.kind === 'lot') {
            const id = Date.now() % 1e9;
            const data = st.data.map(r => r.id !== route.id ? r : Object.assign({}, r, { lots: r.lots.concat([{ id, name: v, from: [], to: [] }]) }));
            this.setState({ data, lid: id, dg: null, tried: false }); flash('Đã thêm lộ trình ' + v + ', hãy thêm điểm đón và điểm trả');
          } else if (G.id) {
            this.setState({ data: st.data.map(r => r.id === G.id ? Object.assign({}, r, { name: v }) : r), dg: null }); flash('Đã đổi tên tuyến thành ' + v);
          } else {
            const id = Math.max(...st.data.map(r => r.id)) + 1;
            const short = v.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 3);
            this.setState({ data: st.data.concat([{ id, name: v, short, lots: [] }]), rid: id, lid: 0, dg: null }); flash('Đã thêm tuyến ' + v);
          }
        } };
    }
    const C = st.cf; let cf = { show: false };
    if (C) {
      cf = C.kind === 'lot'
        ? { show: true, title: 'Xoá lộ trình ' + (saved ? saved.name : '') + '?', text: 'Các điểm đón, điểm trả và phụ phí đã cấu hình cho lộ này sẽ bị xoá theo.',
            no: () => this.setState({ cf: null }),
            yes: () => { const left = route.lots.filter(l => l.id !== saved.id); const data = st.data.map(r => r.id !== route.id ? r : Object.assign({}, r, { lots: left }));
              this.setState({ data, lid: left[0] ? left[0].id : 0, cf: null }); flash('Đã xoá lộ trình ' + saved.name); } }
        : { show: true, title: 'Xoá tuyến ' + route.name + '?', text: route.lots.length ? 'Tuyến đang có ' + route.lots.length + ' lộ trình. Xoá tuyến sẽ xoá luôn các lộ trình này.' : 'Tuyến chưa có lộ trình nào.',
            no: () => this.setState({ cf: null }),
            yes: () => { const data = st.data.filter(r => r.id !== route.id); const r0 = data[0]; this.setState({ data, rid: r0 ? r0.id : 0, lid: r0 && r0.lots[0] ? r0.lots[0].id : 0, cf: null }); flash('Đã xoá tuyến ' + route.name); } };
    }
    return {
      routes, lots, noLots: lots.length === 0, cur: { name: route ? route.name : '', lotTxt: (route ? route.lots.length : 0) + ' lộ trình' }, d, dg, cf,
      closeMenus: () => this.setState({ menu: null }),
      addRoute: () => this.setState({ dg: { kind: 'route', id: 0, value: '', tried: false } }),
      renameRoute: () => this.setState({ dg: { kind: 'route', id: route.id, value: route.name, tried: false } }),
      delRoute: () => this.setState({ cf: { kind: 'route' } }),
      addLot: () => this.setState({ dg: { kind: 'lot', id: 0, value: '', tried: false } }),
      toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function ThietLapTuyen(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Thiết lập tuyến & lộ trình" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              {"Thiết lập tuyến & lộ trình"}
            </h1>
            {" "}
          </header>
          {" "}
          <div className="tl">
            {" "}
            <section className="card" aria-labelledby="t-tuyen">
              {" "}
              <div className="ch">
                <h2 id="t-tuyen">
                  Tuyến
                </h2>
                <button className="m-btn text" onClick={v.addRoute} style={$css("height: 32px; padding: 0 10px;")}>
                  <span className="ms" aria-hidden="true">
                    add
                  </span>
                  Thêm
                </button>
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
                          {$T(r?.lotTxt)}
                        </span>
                      </span>
                      {$B(r?.dirty) && (
                        <>
                          <span className="dot" title="Có thay đổi chưa lưu"></span>
                        </>
                      )}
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
                    {$T(v.cur?.lotTxt)}
                  </span>
                </div>
                {" "}
                <div style={$css("display: flex; align-items: center;")}>
                  {" "}
                  <button className="icon-btn" title="Sửa tên tuyến" aria-label={`Sửa tên tuyến ${$T(v.cur?.name)}`} onClick={v.renameRoute}>
                    <span className="ms" aria-hidden="true">
                      edit
                    </span>
                  </button>
                  {" "}
                  <button className="icon-btn" title="Xoá tuyến" aria-label={`Xoá tuyến ${$T(v.cur?.name)}`} onClick={v.delRoute}>
                    <span className="ms" aria-hidden="true">
                      delete
                    </span>
                  </button>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="lst" role="listbox" aria-labelledby="t-lo">
                {" "}
                {$L(v.lots).map((l, i_l) => (
                  <React.Fragment key={i_l}>
                    {" "}
                    <button className={$A(l?.cls)} role="option" aria-selected={l?.sel} onClick={l?.pick}>
                      <span className="nm">
                        {$T(l?.name)}
                        <span className="s2">
                          {$T(l?.ptTxt)}
                        </span>
                      </span>
                      {$B(l?.dirty) && (
                        <>
                          <span className="dot" title="Có thay đổi chưa lưu"></span>
                        </>
                      )}
                    </button>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
                {$B(v.noLots) && (
                  <>
                    <div className="pempty">
                      Tuyến chưa có lộ trình nào.
                    </div>
                  </>
                )}
                {" "}
              </div>
              {" "}
              <button className="m-btn ghost" onClick={v.addLot} style={$css("height: 36px;")}>
                <span className="ms" aria-hidden="true">
                  add
                </span>
                Thêm lộ trình
              </button>
              {" "}
            </section>
            {" "}
            <section className="card" aria-label="Chi tiết lộ trình">
              {" "}
              {$B(v.d?.show) && (
                <>
                  {" "}
                  <div className="det">
                    {" "}
                    <div className="det-h">
                      {" "}
                      <div className={$A(`m-field ${$T(v.d?.nameErr)}`)}>
                        <label htmlFor="lo-ten">
                          Tên lộ trình
                        </label>
                        <div className="box">
                          <input id="lo-ten" value={$T(v.d?.name)} onInput={v.d?.onName} placeholder="VD: NĐ - GA" onChange={$noop} />
                        </div>
                        {$B(v.d?.nameMsgOn) && (
                          <>
                            <span className="sup">
                              {$T(v.d?.nameMsg)}
                            </span>
                          </>
                        )}
                      </div>
                      {" "}
                      <span style={$css("flex: 1;")}></span>
                      {" "}
                      <button className="icon-btn" title="Xoá lộ trình" aria-label={`Xoá lộ trình ${$T(v.d?.name)}`} onClick={v.d?.del} style={$css("margin-bottom: 2px;")}>
                        <span className="ms" aria-hidden="true">
                          delete
                        </span>
                      </button>
                      {" "}
                    </div>
                    {" "}
                    <div className="cols2">
                      {" "}
                      <section className="pbox" aria-labelledby="pb-don">
                        {" "}
                        <div className="pbox-h">
                          <span className="ms" aria-hidden="true">
                            near_me
                          </span>
                          <b id="pb-don">
                            Điểm đón
                          </b>
                          <span className="cnt">
                            {$T(v.d?.don?.n)}
                          </span>
                          <span className="sp"></span>
                          <div className="padd">
                            <button className="m-btn text" aria-haspopup="listbox" aria-expanded={v.d?.don?.open} onClick={v.d?.don?.toggle}>
                              <span className="ms" aria-hidden="true">
                                add
                              </span>
                              Thêm điểm đón
                            </button>
                            {$B(v.d?.don?.open) && (
                              <>
                                {" "}
                                <div className="fback" onClick={v.closeMenus}></div>
                                {" "}
                                <div className="fmenu" role="listbox" aria-label="Chọn điểm đón">
                                  {" "}
                                  {$L(v.d?.don?.cands).map((o, i_o) => (
                                    <React.Fragment key={i_o}>
                                      <button role="option" onClick={o?.pick}>
                                        {$T(o?.name)}
                                      </button>
                                    </React.Fragment>
                                  ))}
                                  {" "}
                                  {$B(v.d?.don?.noCand) && (
                                    <>
                                      <span style={$css("display: block; padding: 10px 12px; font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                                        Đã thêm hết các điểm của khu vực này.
                                      </span>
                                    </>
                                  )}
                                  {" "}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                        {" "}
                        {$B(v.d?.don?.has) && (
                          <>
                            <div className="prow-h">
                              <span></span>
                              <span>
                                Tên điểm
                              </span>
                              <span style={$css("text-align: right;")}>
                                Phụ phí
                              </span>
                              <span></span>
                            </div>
                          </>
                        )}
                        {" "}
                        <div className="plist">
                          {" "}
                          {$L(v.d?.don?.rows).map((p, i_p) => (
                            <React.Fragment key={i_p}>
                              {" "}
                              <div className="prow">
                                {" "}
                                <span className="i">
                                  {$T(p?.i)}
                                </span>
                                {" "}
                                <span className="n" title={$A(p?.name)}>
                                  {$T(p?.name)}
                                </span>
                                {" "}
                                <label className="fee">
                                  <input inputMode="numeric" placeholder="0" value={$T(p?.fee)} onInput={p?.onFee} aria-label={`Phụ phí ${$T(p?.name)}`} onChange={$noop} />
                                  <span>
                                    đ
                                  </span>
                                </label>
                                {" "}
                                <button className="rm" title="Bỏ điểm khỏi lộ" aria-label={`Bỏ ${$T(p?.name)} khỏi lộ trình`} onClick={p?.remove}>
                                  <span className="ms" aria-hidden="true">
                                    close
                                  </span>
                                </button>
                                {" "}
                              </div>
                              {" "}
                            </React.Fragment>
                          ))}
                          {" "}
                          {$B(v.d?.don?.none) && (
                            <>
                              <div className={$A(v.d?.don?.emptyCls)}>
                                Chưa có điểm nào. Lộ trình cần ít nhất 1 điểm đón.
                              </div>
                            </>
                          )}
                          {" "}
                        </div>
                        {" "}
                      </section>
                      {" "}
                      <section className="pbox" aria-labelledby="pb-tra">
                        {" "}
                        <div className="pbox-h">
                          <span className="ms" aria-hidden="true">
                            location_on
                          </span>
                          <b id="pb-tra">
                            Điểm trả
                          </b>
                          <span className="cnt">
                            {$T(v.d?.tra?.n)}
                          </span>
                          <span className="sp"></span>
                          <div className="padd">
                            <button className="m-btn text" aria-haspopup="listbox" aria-expanded={v.d?.tra?.open} onClick={v.d?.tra?.toggle}>
                              <span className="ms" aria-hidden="true">
                                add
                              </span>
                              Thêm điểm trả
                            </button>
                            {$B(v.d?.tra?.open) && (
                              <>
                                {" "}
                                <div className="fback" onClick={v.closeMenus}></div>
                                {" "}
                                <div className="fmenu" role="listbox" aria-label="Chọn điểm trả">
                                  {" "}
                                  {$L(v.d?.tra?.cands).map((o, i_o) => (
                                    <React.Fragment key={i_o}>
                                      <button role="option" onClick={o?.pick}>
                                        {$T(o?.name)}
                                      </button>
                                    </React.Fragment>
                                  ))}
                                  {" "}
                                  {$B(v.d?.tra?.noCand) && (
                                    <>
                                      <span style={$css("display: block; padding: 10px 12px; font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                                        Đã thêm hết các điểm của khu vực này.
                                      </span>
                                    </>
                                  )}
                                  {" "}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                        {" "}
                        {$B(v.d?.tra?.has) && (
                          <>
                            <div className="prow-h">
                              <span></span>
                              <span>
                                Tên điểm
                              </span>
                              <span style={$css("text-align: right;")}>
                                Phụ phí
                              </span>
                              <span></span>
                            </div>
                          </>
                        )}
                        {" "}
                        <div className="plist">
                          {" "}
                          {$L(v.d?.tra?.rows).map((p, i_p) => (
                            <React.Fragment key={i_p}>
                              {" "}
                              <div className="prow">
                                {" "}
                                <span className="i">
                                  {$T(p?.i)}
                                </span>
                                {" "}
                                <span className="n" title={$A(p?.name)}>
                                  {$T(p?.name)}
                                </span>
                                {" "}
                                <label className="fee">
                                  <input inputMode="numeric" placeholder="0" value={$T(p?.fee)} onInput={p?.onFee} aria-label={`Phụ phí ${$T(p?.name)}`} onChange={$noop} />
                                  <span>
                                    đ
                                  </span>
                                </label>
                                {" "}
                                <button className="rm" title="Bỏ điểm khỏi lộ" aria-label={`Bỏ ${$T(p?.name)} khỏi lộ trình`} onClick={p?.remove}>
                                  <span className="ms" aria-hidden="true">
                                    close
                                  </span>
                                </button>
                                {" "}
                              </div>
                              {" "}
                            </React.Fragment>
                          ))}
                          {" "}
                          {$B(v.d?.tra?.none) && (
                            <>
                              <div className={$A(v.d?.tra?.emptyCls)}>
                                Chưa có điểm nào. Lộ trình cần ít nhất 1 điểm trả.
                              </div>
                            </>
                          )}
                          {" "}
                        </div>
                        {" "}
                      </section>
                      {" "}
                    </div>
                    {" "}
                    <div className="det-f">
                      {" "}
                      <span className="hint">
                        {"Danh sách điểm lấy từ "}
                        <a href="#/ThietLapDiem">
                          Thiết lập điểm đón trả
                        </a>
                        {". Phụ phí để trống nghĩa là không thu thêm. Phụ phí ở đây "}
                        <b>
                          cộng thêm
                        </b>
                        {" vào phí phát sinh của điểm (nếu có)."}
                      </span>
                      {" "}
                      <button className="m-btn ghost" disabled={$B(v.d?.clean)} onClick={v.d?.reset}>
                        Huỷ thay đổi
                      </button>
                      {" "}
                      <button className="m-btn filled" disabled={$B(v.d?.clean)} onClick={v.d?.save}>
                        <span className="ms" aria-hidden="true">
                          check
                        </span>
                        Lưu lộ trình
                      </button>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </>
              )}
              {" "}
              {$B(v.d?.hide) && (
                <>
                  <div className="nolot">
                    Chọn hoặc thêm một lộ trình để cấu hình điểm đón, điểm trả.
                  </div>
                </>
              )}
              {" "}
            </section>
            {" "}
          </div>
          {" "}
          {$B(v.dg?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="tl-dg" style={$css("max-width: 420px;")}>
                  {" "}
                  <h2 id="tl-dg">
                    {$T(v.dg?.title)}
                  </h2>
                  {" "}
                  <div className={$A(`m-field ${$T(v.dg?.err)}`)}>
                    <label htmlFor="tl-in">
                      {$T(v.dg?.label)}
                    </label>
                    <div className="box">
                      <input id="tl-in" value={$T(v.dg?.value)} onInput={v.dg?.onInput} placeholder={$A(v.dg?.ph)} onChange={$noop} />
                    </div>
                    {$B(v.dg?.msgOn) && (
                      <>
                        <span className="sup">
                          {$T(v.dg?.msg)}
                        </span>
                      </>
                    )}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.dg?.close}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.dg?.ok}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      {$T(v.dg?.okText)}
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
          {$B(v.cf?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="tl-cf" style={$css("max-width: 440px;")}>
                  {" "}
                  <h2 id="tl-cf">
                    {$T(v.cf?.title)}
                  </h2>
                  {" "}
                  <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                    {$T(v.cf?.text)}
                  </p>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.cf?.no}>
                      Không xoá
                    </button>
                    {" "}
                    <button className="m-btn danger" onClick={v.cf?.yes}>
                      <span className="ms" aria-hidden="true">
                        delete
                      </span>
                      Xoá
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
