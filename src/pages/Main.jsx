// Bảng điều chuyến — chuyển từ Main.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './Main.css?raw';
import AppNav from './AppNav.jsx';

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { prov: 'Nam Định', tab: 'Nam Định', open: {}, all: false, extra: {}, toast: '', ov: {}, del: {}, dlg: null, draft: null, confirmDel: false }; }
  renderVals() {
    const provs = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
    const routes = [['NĐ - BC','Nam Định → Big C'],['NĐ - HĐ','Nam Định → Hà Đông'],['NĐ - GA','Nam Định → Giáp Bát'],['BC - NĐ','Big C → Nam Định'],['HĐ - NĐ','Hà Đông → Nam Định'],['GA - NĐ','Giáp Bát → Nam Định']];
    const plates = ['29B30595','29B30723','29B30768','29B30798','29D58872','29E03207','29E03223','29E03463','29E03468','29B30034','29B30211','29B30456','29E03512','29E03590'];
    const load = [3,6,9,8,5,3,2,2,3,2,3,4,6,8,9,7,4,2];
    const LIMIT = 99;
    const DRIVERS = {'29B30595':'Trần Ngọc Ánh','29B30723':'Trần Ngọc Ánh','29B30768':'Nguyễn Văn Hải','29B30798':'Lê Minh Tuấn','29D58872':'Đỗ Văn Hùng','29E03207':'Phạm Văn Vũ','29E03223':'Phạm Thanh Bình','29E03463':'Trần Đình Thắng','29E03468':'Nguyễn Thế Anh','29B30034':'Vũ Quang Huy','29B30211':'Hoàng Văn Nam','29B30456':'Bùi Đức Long','29E03512':'Ngô Văn Sơn','29E03590':'Đinh Quốc Toàn'};
    const open = this.state.open, all = this.state.all;
    const hours = []; for (let h = 5; h <= 22; h++) hours.push({ label: (h < 10 ? '0' : '') + h + ':00', alt: h % 2 ? '' : 'alt' });
    let pi = 0;
    const rows = routes.map((rt, r) => {
      let rTrips = 0, rPax = 0;
      const cells = hours.map((hh, hi) => {
        const n = (hi + r) % 2 ? 0 : 2 + (((hi >> 1) + r) % 2);
        const trips = [];
        let cpax = 0;
        const key0 = r + '-' + hi, ext = this.state.extra[key0] || 0;
        const raw = [];
        for (let i = 0; i < n; i++) {
          const m = Math.round((i * 60 / n) / 5) * 5;
          const has = (r + hi * 2 + i * 3) % 5 !== 0;
          raw.push({ id: key0 + '-' + i, time: hh.label.slice(0, 3) + (m < 10 ? '0' : '') + m, plate: has ? plates[(pi++) % plates.length] : '', driver: '',
            cnt: has ? (r * 5 + hi * 3 + i * 4) % 12 : 1 + (r * 3 + hi + i) % 6, code: String(795900 + r * 400 + hi * 20 + i), sleep: false, isNew: false });
          raw[raw.length - 1].driver = raw[raw.length - 1].plate ? (DRIVERS[raw[raw.length - 1].plate] || '') : '';
        }
        for (let x = 0; x < ext; x++) raw.push({ id: key0 + '-n' + x, time: hh.label, plate: '', driver: '', cnt: 0, code: String(799000 + r * 400 + hi * 20 + x), sleep: false, isNew: true });
        raw.forEach(t => {
          if (this.state.del[t.id]) return;
          const o = Object.assign({}, t, this.state.ov[t.id] || {});
          const has = !!o.plate;
          cpax += o.cnt;
          const tr = { route: rt[0], hour: hh.label };
          trips.push({ time: o.time, plate: has ? o.plate.slice(-4) : '—', driver: o.driver ? o.driver.split(' ').slice(-1)[0] : '', driverFull: o.driver, count: String(o.cnt),
            cls: (has ? '' : 'empty ') + (o.cnt >= 11 ? 'full ' : '') + (o.isNew && !has ? 'new' : ''),
            aria: 'Chuyến ' + o.time + ', ' + (has ? 'xe ' + o.plate : 'chưa gán xe') + (o.driver ? ', lái xe ' + o.driver : '') + ', ' + o.cnt + ' trên 11 khách',
            open: () => { const c = Object.assign({}, t, this.state.ov[t.id] || {}); this.setState({ dlg: { id: t.id, mode: 'edit', base: t, route: rt[0], full: rt[1], hour: hh.label }, draft: { plate: c.plate, driver: c.driver, time: c.time, sleep: c.sleep, reason: '' }, confirmDel: false }); } });
        });
        rTrips += trips.length; rPax += cpax;
        const key = r + '-' + hi;
        const exp = all || !!open[key];
        const hasMore = n > LIMIT && !all;
        return {
          n, pax: cpax, alt: hh.alt, hour: hh.label,
          add: () => { const ex = Object.assign({}, this.state.extra); ex[key0] = (ex[key0] || 0) + 1; this.setState({ extra: ex, toast: 'Đã thêm 1 xe vào khung ' + hh.label + ' · ' + rt[0] + ', chưa gán xe và lái xe' }); clearTimeout(this.tt); this.tt = setTimeout(() => this.setState({ toast: '' }), 2800); },
          shown: exp ? trips : trips.slice(0, LIMIT),
          hasMore, exp: exp ? 'true' : 'false',
          moreLabel: exp ? 'Thu gọn' : '+' + (n - LIMIT) + ' chuyến',
          toggle: () => this.setState({ open: Object.assign({}, open, { [key]: !open[key] }) })
        };
      });
      return { name: rt[0], full: rt[1], trips: rTrips, pax: rPax, cells, z: (r % 2 ? 'z' : '') + (r >= 3 ? ' ret' : '') };
    });
    const ROUTES = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
    const FLEET = [
      ['29E03207', 'Phạm Văn Vũ', '0916 796 662', 'Nam Định'], ['29E03223', 'Phạm Thanh Bình', '0862 323 677', 'Nam Định'],
      ['29E03463', 'Trần Đình Thắng', '0362 532 585', 'Nam Định'], ['29E03468', 'Nguyễn Thế Anh', '0898 745 130', 'Nam Định'],
      ['29B30595', 'Trần Ngọc Ánh', '0974 201 336', 'Nam Định'], ['29B30034', '-', '-', 'Nam Định'],
      ['18B01526', 'Nguyễn Văn Hùng', '0355 762 908', 'Thái Bình'], ['18B01874', 'Lê Quang Huy', '0977 431 216', 'Thái Bình'], ['29B30723', 'Đỗ Văn Lâm', '0912 640 118', 'Thái Bình'],
      ['29E04112', 'Đỗ Mạnh Cường', '0389 504 445', 'Ninh Bình'], ['18B02033', 'Vũ Văn Toàn', '0936 650 027', 'Ninh Bình'],
      ['29E04390', 'Hoàng Văn Nam', '0961 287 330', 'Việt Trì'], ['18B02247', 'Bùi Đức Anh', '0918 903 663', 'Việt Trì'],
      ['18B02391', 'Trịnh Văn Long', '0329 446 581', 'Phú Thọ'], ['29B30768', 'Lương Văn Đức', '0867 225 914', 'Phú Thọ'],
      ['29E04677', 'Ngô Văn Sơn', '0868 115 774', 'Yên Bái'], ['18B02560', 'Đặng Quốc Việt', '0965 356 235', 'Yên Bái']
    ];
    const tab = ROUTES.indexOf(this.state.tab) >= 0 ? this.state.tab : ROUTES[0];
    // Lượt chạy trong ngày (dữ liệu mẫu): mỗi lái xe 1–4 lượt, chạy đi – về theo cặp lộ trình của tuyến
    const ABBR = { 'Nam Định': 'NĐ', 'Thái Bình': 'TB', 'Ninh Bình': 'NB', 'Việt Trì': 'VT', 'Phú Thọ': 'PT', 'Yên Bái': 'YB' };
    const DEST = ['GA', 'HĐ', 'BC'];
    const RUNS_N = [3, 2, 4, 1, 2, 3, 4, 2, 1, 3, 2, 4, 3, 1, 2, 3, 2];
    const runsOf = (v, idx) => {
      if (v[1] === '-') return null;
      const n = RUNS_N[idx % RUNS_N.length], a = ABBR[v[3]], by = {}, order = [];
      for (let k = 0; k < n; k++) {
        const d = DEST[(idx + (idx % 2 ? Math.floor(k / 2) : 0)) % DEST.length];
        const lot = k % 2 === 0 ? a + ' - ' + d : d + ' - ' + a;
        if (!by[lot]) { by[lot] = 0; order.push(lot); }
        by[lot]++;
      }
      return { n, by, order, pax: n * 8 + (idx % 4) };
    };
    const fleet = FLEET.filter(v => v[3] === tab).map((v, i) => {
      const sp = runsOf(v, FLEET.indexOf(v));
      return { stt: i + 1, plate: v[0], driver: v[1], phone: v[2], runs: sp ? sp.n : 0, hasRuns: !!sp,
        runList: sp ? sp.order.map(k => ({ k, n: sp.by[k] })) : [], hasRunList: !!sp, noRunList: !sp,
        runsTxt: sp ? String(sp.n) : '-', paxTxt: sp ? String(sp.pax) : '-' };
    });

    const D = this.state.dlg;
    let dv = {};
    if (D) {
      const cur = Object.assign({}, D.base, this.state.ov[D.id] || {});
      const dr = this.state.draft || { plate: cur.plate, driver: cur.driver, time: cur.time, sleep: cur.sleep, reason: '' };
      const setDr = patch => this.setState({ draft: Object.assign({}, dr, patch) });
      const close = () => this.setState({ dlg: null, draft: null, confirmDel: false });
      const toast = msg => { this.setState({ toast: msg }); clearTimeout(this.tt); this.tt = setTimeout(() => this.setState({ toast: '' }), 2800); };
      const driverOf = p => DRIVERS[p] || '';
      const phoneOf = d => ({ 'Phạm Văn Vũ': '0916 796 662', 'Phạm Thanh Bình': '0862 323 677', 'Trần Đình Thắng': '0362 532 585', 'Nguyễn Thế Anh': '0898 745 130' })[d] || '-';
      dv = {
        isView: D.mode === 'view', isEdit: D.mode === 'edit', code: cur.code, route: D.route, full: D.full, hour: D.hour,
        title: cur.plate ? cur.plate : 'Chưa gán xe',
        plate: cur.plate || 'Chưa gán xe', driver: cur.driver || 'Chưa gán lái xe', phone: cur.driver ? phoneOf(cur.driver) : '-',
        time: cur.time, pax: cur.cnt + ' / 11 khách', left: Math.max(0, 11 - cur.cnt) ? 'Còn ' + (11 - cur.cnt) + ' chỗ' : 'Đầy chỗ',
        sleep: cur.sleep ? 'Có' : 'Không', isNew: !!cur.isNew,
        stLabel: cur.plate ? 'Đã gán xe' : 'Chưa gán xe', stCls: cur.plate ? 'success' : 'warning',
        dPlate: dr.plate, dDriver: dr.driver, dTime: dr.time, dSleep: !!dr.sleep, dReason: dr.reason,
        plateOpts: [{ v: '', label: 'Chưa gán xe' }].concat(plates.map(p => ({ v: p, label: p + (DRIVERS[p] ? ' · ' + DRIVERS[p] : '') }))).map(o => ({ v: o.v, label: o.label, sel: o.v === dr.plate })),
        driverOpts: [''].concat(Array.from(new Set(Object.values(DRIVERS)))).map(d => ({ v: d, label: d || 'Chưa gán lái xe', sel: d === dr.driver })),
        onPlate: e => { const p = e.target.value; setDr({ plate: p, driver: p ? (dr.driver && dr.plate ? driverOf(p) || dr.driver : driverOf(p) || dr.driver) : dr.driver }); },
        onDriver: e => setDr({ driver: e.target.value }),
        onTime: e => setDr({ time: e.target.value }),
        onSleep: e => setDr({ sleep: e.target.checked }),
        onReason: e => setDr({ reason: e.target.value }),
        close,
        edit: () => this.setState({ dlg: Object.assign({}, D, { mode: 'edit' }), draft: { plate: cur.plate, driver: cur.driver, time: cur.time, sleep: cur.sleep, reason: '' } }),
        cancelEdit: close,
        save: () => { const ov = Object.assign({}, this.state.ov, { [D.id]: { plate: dr.plate, driver: dr.driver, time: dr.time || cur.time, sleep: !!dr.sleep } }); this.setState({ ov, dlg: null, draft: null }); toast('Đã lưu chuyến ' + cur.code); },
        askDel: () => this.setState({ confirmDel: true }), noDel: () => this.setState({ confirmDel: false }), confirmDel: this.state.confirmDel,
        doDel: () => { this.setState({ del: Object.assign({}, this.state.del, { [D.id]: true }), dlg: null, draft: null, confirmDel: false }); toast('Đã xoá chuyến ' + cur.code + ' khỏi khung ' + D.hour); }
      };
    }
    return {
      dlgOpen: !!D, d: dv,
      province: this.state.prov,
      provOpen: !!this.state.provOpen, toggleProv: () => this.setState({ provOpen: !this.state.provOpen }),
      provinces: ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Yên Bái', 'Phú Thọ', 'Việt Trì'].map(p => ({ name: p, on: p === this.state.prov, cls: p === this.state.prov ? 'on' : '', sel: p === this.state.prov ? 'true' : 'false', pick: () => this.setState({ prov: p, provOpen: false }) })),
      hours, rows,
      hasToast: !!this.state.toast, toast: this.state.toast,
      expandAll: all, toggleAll: () => this.setState({ all: !all }),
      tabs: ROUTES.map(r => ({ name: r, n: FLEET.filter(v => v[3] === r).length, cls: r === tab ? 'on' : '', sel: r === tab ? 'true' : 'false', pick: () => this.setState({ tab: r }) })),
      fleet, tabName: tab, fleetN: fleet.length, fleetFrom: fleet.length ? 1 : 0, fleetEmpty: fleet.length === 0
    };
  }
}

const DEFAULTS = {};

export default function Main(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Bảng điều chuyến" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header className="topbar">
            {" "}
            <h1 className="page-title">
              Bảng điều chuyến
            </h1>
            {" "}
            <div className="prov-wrap">
              {" "}
              <button className="pill" aria-haspopup="listbox" aria-expanded={v.provOpen} onClick={v.toggleProv}>
                <span className="ms" aria-hidden="true">
                  map
                </span>
                {$T(v.province)}
                <span className="ms" aria-hidden="true">
                  expand_more
                </span>
              </button>
              {" "}
              {$B(v.provOpen) && (
                <>
                  {" "}
                  <div className="prov-back" onClick={v.toggleProv}></div>
                  {" "}
                  <div className="prov-menu" role="listbox" aria-label="Chọn tuyến">
                    {" "}
                    {$L(v.provinces).map((p, i_p) => (
                      <React.Fragment key={i_p}>
                        {" "}
                        <button role="option" className={$A(p?.cls)} aria-selected={p?.sel} onClick={p?.pick}>
                          <span>
                            {$T(p?.name)}
                          </span>
                          {$B(p?.on) && (
                            <>
                              <span className="ms" aria-hidden="true">
                                check
                              </span>
                            </>
                          )}
                        </button>
                        {" "}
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
            <button className="pill">
              <span className="ms" aria-hidden="true">
                calendar_today
              </span>
              20/11/2026
            </button>
            {" "}
            <button className="pill">
              <span className="ms" aria-hidden="true">
                schedule
              </span>
              Cả ngày
              <span className="ms" aria-hidden="true">
                expand_more
              </span>
            </button>
            {" "}
            <span style={$css("flex: 1;")}></span>
            {" "}
          </header>
          {" "}
          <section className="card" aria-label="Lịch chạy theo lộ trình" style={$css("padding: 4px 0 8px;")}>
            {" "}
            <div className="board-scroll">
              {" "}
              <div className="board">
                {" "}
                <div className="brow headr">
                  {" "}
                  <div className="route">
                    Lộ trình
                  </div>
                  {" "}
                  {$L(v.hours).map((h, i_h) => (
                    <React.Fragment key={i_h}>
                      <div className="h">
                        {$T(h?.label)}
                      </div>
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                {$L(v.rows).map((r, i_r) => (
                  <React.Fragment key={i_r}>
                    {" "}
                    <div className={$A(`brow ${$T(r?.z)}`)}>
                      {" "}
                      <div className="route" style={$css("opacity: 1")}>
                        {$T(r?.name)}
                      </div>
                      {" "}
                      {$L(r?.cells).map((c, i_c) => (
                        <React.Fragment key={i_c}>
                          {" "}
                          <div className="cell">
                            {" "}
                            {$L(c?.shown).map((s, i_s) => (
                              <React.Fragment key={i_s}>
                                {" "}
                                <button className={$A(`trip ${$T(s?.cls)}`)} onClick={s?.open} aria-label={s?.aria}>
                                  <span className="p">
                                    <b>
                                      {$T(s?.plate)}
                                    </b>
                                    <span className="dr" title={$A(s?.driverFull)}>
                                      {$T(s?.driver)}
                                    </span>
                                  </span>
                                  <span className="c">
                                    {$T(s?.count)}
                                  </span>
                                </button>
                                {" "}
                              </React.Fragment>
                            ))}
                            {" "}
                            <button className="add-trip" onClick={c?.add} aria-label={`Thêm xe khung ${$T(c?.hour)}, lộ ${$T(r?.name)}`} title={$A(`Thêm xe vào khung ${$T(c?.hour)}`)}>
                              <span className="ms" aria-hidden="true">
                                add
                              </span>
                            </button>
                            {" "}
                          </div>
                          {" "}
                        </React.Fragment>
                      ))}
                      {" "}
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
          <section className="card" aria-labelledby="t-fleet" style={$css("display: flex; flex-direction: column; gap: 10px;")}>
            {" "}
            <div style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px;")}>
              {" "}
              <h2 id="t-fleet" className="card-title">
                Xe và lái xe trong ngày
              </h2>
              {" "}
              <div className="m-field" style={$css("flex: 0 1 320px; min-width: 220px;")}>
                {" "}
                <label htmlFor="q-fleet" style={$css("position: absolute; left: -9999px;")}>
                  Tìm xe hoặc lái xe
                </label>
                {" "}
                <div className="box" style={$css("border-radius: var(--corner-full); border-color: transparent; background: var(--surface-container-low);")}>
                  <span className="ms" aria-hidden="true">
                    search
                  </span>
                  <input id="q-fleet" placeholder="Tìm biển số, lái xe, SĐT" />
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="tabs" role="tablist" aria-label="Tuyến">
              {" "}
              {$L(v.tabs).map((t, i_t) => (
                <React.Fragment key={i_t}>
                  {" "}
                  <button role="tab" className={$A(t?.cls)} aria-selected={t?.sel} onClick={t?.pick}>
                    {$T(t?.name)}
                    <span className="count">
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
              <table className="m-table">
                <thead>
                  <tr>
                    <th>
                      STT
                    </th>
                    <th>
                      Biển kiểm soát
                    </th>
                    <th>
                      Tên lái xe
                    </th>
                    <th>
                      Số điện thoại
                    </th>
                    <th>
                      Thông tin lượt chạy
                    </th>
                    <th className="r">
                      Big C
                    </th>
                    <th className="r">
                      Hà Đông
                    </th>
                    <th className="r">
                      GA
                    </th>
                    <th className="r">
                      Tổng lượt
                    </th>
                    <th className="r">
                      Tổng khách
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$L(v.fleet).map((v, i_v) => (
                    <React.Fragment key={i_v}>
                      <tr>
                        <td>
                          {$T(v?.stt)}
                        </td>
                        <td>
                          <span className="main">
                            {$T(v?.plate)}
                          </span>
                        </td>
                        <td>
                          <span className="drv-n">
                            {$T(v?.driver)}
                            {$B(v?.hasRuns) && (
                              <>
                                <span className="runs" title={$A(`${$T(v?.runs)} lượt chạy trong ngày`)}>
                                  {$T(v?.runs)}
                                </span>
                              </>
                            )}
                          </span>
                        </td>
                        <td>
                          {$T(v?.phone)}
                        </td>
                        <td className="runinfo">
                          {$B(v?.hasRunList) && (
                            <>
                              {$L(v?.runList).map((x, i_x) => (
                                <React.Fragment key={i_x}>
                                  <span className="ri">
                                    {$T(x?.k)}
                                    <b className="runs">
                                      {$T(x?.n)}
                                    </b>
                                  </span>
                                </React.Fragment>
                              ))}
                            </>
                          )}
                          {$B(v?.noRunList) && (
                            <>
                              -
                            </>
                          )}
                        </td>
                        <td className="r">
                          -
                        </td>
                        <td className="r">
                          -
                        </td>
                        <td className="r">
                          -
                        </td>
                        <td className="r">
                          {$T(v?.runsTxt)}
                        </td>
                        <td className="r">
                          {$T(v?.paxTxt)}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
              {" "}
            </div>
            {" "}
            {$B(v.fleetEmpty) && (
              <>
                <div style={$css("padding: 20px; text-align: center; font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                  {"Chưa có xe nào được gán cho tuyến "}{$T(v.tabName)}.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  {"Hiển thị "}{$T(v.fleetFrom)}–{$T(v.fleetN)}{" trên "}{$T(v.fleetN)}{" xe"}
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
                <button className="pg" disabled={true} aria-label="Trang trước">
                  <span className="ms" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                {" "}
                <button className="pg on" aria-current="page">
                  1
                </button>
                {" "}
                <button className="pg" disabled={true} aria-label="Trang sau">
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
          {$B(v.hasToast) && (
            <>
              {" "}
              <div className="toast-wrap">
                <div className="m-toast" role="status">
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
          {$B(v.dlgOpen) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="d-t">
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <div style={$css("flex: 1; display: flex; flex-direction: column; gap: 6px;")}>
                      {" "}
                      <h2 id="d-t">
                        {$T(v.d?.title)}
                      </h2>
                      {" "}
                      <div style={$css("display: flex; flex-wrap: wrap; gap: 6px;")}>
                        {" "}
                        <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                          {$T(v.d?.route)}{" · Khung "}{$T(v.d?.hour)}
                        </span>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.d?.close}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  {$B(v.d?.isView) && (
                    <>
                      {" "}
                      <div className="m-view-grid" style={$css("grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px;")}>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Biển kiểm soát
                          </span>
                          <span className="v">
                            {$T(v.d?.plate)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Lái xe
                          </span>
                          <span className="v">
                            {$T(v.d?.driver)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            SĐT lái xe
                          </span>
                          <span className="v">
                            {$T(v.d?.phone)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Giờ chạy thật
                          </span>
                          <span className="v">
                            {$T(v.d?.time)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Số khách
                          </span>
                          <span className="v">
                            {$T(v.d?.pax)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Chỗ trống
                          </span>
                          <span className="v">
                            {$T(v.d?.left)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Lộ trình
                          </span>
                          <span className="v">
                            {$T(v.d?.full)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Ngủ Hà Nội
                          </span>
                          <span className="v">
                            {$T(v.d?.sleep)}
                          </span>
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div style={$css("display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px;")}>
                        {" "}
                        <button className="m-btn ghost" onClick={v.d?.close}>
                          Đóng
                        </button>
                        {" "}
                        <button className="m-btn filled" onClick={v.d?.edit}>
                          <span className="ms" aria-hidden="true">
                            edit
                          </span>
                          Sửa
                        </button>
                        {" "}
                      </div>
                      {" "}
                    </>
                  )}
                  {" "}
                  {$B(v.d?.isEdit) && (
                    <>
                      {" "}
                      <div style={$css("display: flex; flex-direction: column; gap: 16px;")}>
                        {" "}
                        <div className="g2">
                          {" "}
                          <div className="m-field">
                            <label htmlFor="e-bks">
                              Biển kiểm soát
                            </label>
                            <div className="box">
                              <select id="e-bks" onChange={v.d?.onPlate} value={$T(($L(v.d?.plateOpts).find((o) => $B(o.sel)) || {}).v)}>
                                {$L(v.d?.plateOpts).map((o, i_o) => (
                                  <React.Fragment key={i_o}>
                                    <option value={$A(o?.v)}>
                                      {$T(o?.label)}
                                    </option>
                                  </React.Fragment>
                                ))}
                              </select>
                              <span className="ms" aria-hidden="true">
                                expand_more
                              </span>
                            </div>
                          </div>
                          {" "}
                          <div className="m-field">
                            <label htmlFor="e-lx">
                              Lái xe
                            </label>
                            <div className="box">
                              <select id="e-lx" onChange={v.d?.onDriver} value={$T(($L(v.d?.driverOpts).find((o) => $B(o.sel)) || {}).v)}>
                                {$L(v.d?.driverOpts).map((o, i_o) => (
                                  <React.Fragment key={i_o}>
                                    <option value={$A(o?.v)}>
                                      {$T(o?.label)}
                                    </option>
                                  </React.Fragment>
                                ))}
                              </select>
                              <span className="ms" aria-hidden="true">
                                expand_more
                              </span>
                            </div>
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div className="m-field">
                          <label htmlFor="e-gio">
                            Giờ chạy thật
                          </label>
                          <div className="box">
                            <input id="e-gio" type="time" value={$T(v.d?.dTime)} onChange={v.d?.onTime} />
                          </div>
                          <span className="sup">
                            {"Giờ cột "}{$T(v.d?.hour)}. Có thể chỉnh giờ chạy thật đến từng phút.
                          </span>
                        </div>
                        {" "}
                        <label className="m-switch-row">
                          <input type="checkbox" className="m-switch" checked={$B(v.d?.dSleep)} onChange={v.d?.onSleep} />
                          Ngủ Hà Nội
                        </label>
                        {" "}
                        <div className="m-field">
                          <label htmlFor="e-ld">
                            Lý do thay đổi
                          </label>
                          <div className="box">
                            <input id="e-ld" placeholder="Nhập lý do" value={$T(v.d?.dReason)} onChange={v.d?.onReason} />
                          </div>
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div style={$css("display: flex; align-items: center; gap: 8px; padding-top: 4px;")}>
                        {" "}
                        <button className="m-text-danger" onClick={v.d?.askDel} style={$css("display: inline-flex; align-items: center; gap: 6px; height: 40px;")}>
                          <span className="ms" aria-hidden="true" style={$css("font-size: 18px;")}>
                            delete
                          </span>
                          Xoá chuyến
                        </button>
                        {" "}
                        <span style={$css("flex: 1;")}></span>
                        {" "}
                        <button className="m-btn ghost" onClick={v.d?.cancelEdit}>
                          Huỷ
                        </button>
                        {" "}
                        <button className="m-btn filled" onClick={v.d?.save}>
                          <span className="ms" aria-hidden="true">
                            check
                          </span>
                          Lưu
                        </button>
                        {" "}
                      </div>
                      {" "}
                    </>
                  )}
                  {" "}
                </section>
                {" "}
                {$B(v.d?.confirmDel) && (
                  <>
                    {" "}
                    <div className="scrim" style={$css("z-index: 45;")}>
                      {" "}
                      <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="d-x" style={$css("max-width: 420px;")}>
                        {" "}
                        <h2 id="d-x">
                          {"Xoá chuyến "}{$T(v.d?.code)}?
                        </h2>
                        {" "}
                        <p style={$css("margin: 0; color: var(--on-surface-variant);")}>
                          {"Chuyến "}{$T(v.d?.time)}{" của lộ "}{$T(v.d?.route)}{" sẽ bị xoá khỏi bảng tài. Khách đã đặt trên chuyến cần được xếp sang chuyến khác."}
                        </p>
                        {" "}
                        <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                          {" "}
                          <button className="m-btn ghost" onClick={v.d?.noDel}>
                            Không xoá
                          </button>
                          {" "}
                          <button className="m-btn danger" onClick={v.d?.doDel}>
                            Xoá chuyến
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
