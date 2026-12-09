// Hợp đồng huỷ hoàn tiền — chuyển từ HopDongHuyHoanTien.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './HopDongHuyHoanTien.css?raw';
import AppNav from './AppNav.jsx';

const BANKS = ['Vietcombank', 'MB Bank', 'Techcombank', 'BIDV', 'VietinBank', 'Agribank', 'ACB', 'VPBank', 'TPBank', 'Sacombank'];
const SRCS = ['Tổng đài', 'Mobile app', 'Đại lý Hoàng Long', 'Đại lý An Phát'];
// [code, lot, goDate, goTime, pick, drop, name, yob, phone, src, amt, pay, bank, acc, owner, cxDate, cxTime, cxBy, exported]
const RAW = [
  ['VE930412-01', 'Thái Bình → Hà Nội', '2026-12-03', '10:30', 'Trung chuyển TP Thái Bình', 'Sân bóng số 3 Tú Mỡ, Trung Hoà, HN', 'Hồ Ngọc Hạnh', 2003, '0355 349 605', 'Mobile app', 150000, 'CK', 'MB Bank', '0355349605', 'HO NGOC HANH', '2026-12-02', '09:39', 'Khách huỷ trên app', ''],
  ['VE930433-02', 'Hà Nội → Ninh Bình', '2026-12-03', '11:00', '88 Trương Công Giai, P. Cầu Giấy, HN', 'Trung chuyển trong TP Ninh Bình', 'Phạm Thị Ngọc Anh', 2008, '0369 189 189', 'Mobile app', 150000, 'CK', 'Vietcombank', '1369189189', 'PHAM THI NGOC ANH', '2026-12-02', '10:09', 'Khách huỷ trên app', ''],
  ['VE930501-01', 'Nam Định → Hà Nội', '2026-12-04', '06:00', '45 Văn Cao, P. Năng Tĩnh, Nam Định', 'Bến xe Giáp Bát, HN', 'Trần Quốc Việt', 1995, '0912 778 204', 'Tổng đài', 180000, 'CK', 'Techcombank', '19033667788012', 'TRAN QUOC VIET', '2026-12-03', '14:22', 'Tổng đài · Linh', '2026-12-04 08:15'],
  ['VE930522-03', 'Hà Nội → Nam Định', '2026-12-05', '17:00', 'Big C Thăng Long, HN', 'KĐT Hoà Vượng, Nam Định', 'Nguyễn Thu Trang', 1999, '0983 102 557', 'Mobile app', 180000, 'CK', '', '', '', '2026-12-04', '20:41', 'Khách huỷ trên app', ''],
  ['VE930538-01', 'Việt Trì → Hà Nội', '2026-12-05', '07:00', 'Bến xe Việt Trì', 'Mỹ Đình, HN', 'Lê Văn Bình', 1988, '0977 330 118', 'Mobile app', 160000, 'CK', 'BIDV', '21510000887766', 'LE VAN BINH', '2026-12-04', '22:03', 'Khách huỷ trên app', '2026-12-05 09:30'],
  ['VE930560-02', 'Hà Nội → Yên Bái', '2026-12-06', '13:00', 'Mỹ Đình, HN', 'TP Yên Bái', 'Đỗ Thị Mai', 2001, '0868 455 210', 'Đại lý Hoàng Long', 230000, 'CK', 'VietinBank', '108866123456', 'DO THI MAI', '2026-12-05', '18:10', 'Đại lý Hoàng Long', ''],
  ['VE930577-01', 'Hà Nội → Ninh Bình', '2026-12-07', '09:00', '12 Láng Hạ, Đống Đa, HN', 'Phố cổ Hoa Lư, Ninh Bình', 'Vũ Minh Tuấn', 1992, '0904 662 391', 'Mobile app', 300000, 'CK', 'ACB', '9988776655', 'VU MINH TUAN', '2026-12-06', '07:55', 'Khách huỷ trên app', ''],
  ['VE930590-04', 'Nam Định → Hà Nội', '2026-12-07', '05:20', 'Thị trấn Mỹ Lộc, Nam Định', 'Royal City, Thanh Xuân, HN', 'Bùi Thị Lan', 1985, '0389 004 455', 'Tổng đài', 180000, 'CK', 'Agribank', '2900205123456', 'BUI THI LAN', '2026-12-06', '21:47', 'Tổng đài · Hà', ''],
  ['VE930611-01', 'Thái Bình → Hà Nội', '2026-12-08', '06:30', 'Vũ Thư, Thái Bình', 'Times City, Hai Bà Trưng, HN', 'Ngô Đức Huy', 1997, '0936 220 774', 'Mobile app', 150000, 'CK', 'VPBank', '177889900', 'NGO DUC HUY', '2026-12-07', '19:02', 'Khách huỷ trên app', ''],
  ['VE930630-02', 'Hà Nội → Phú Thọ', '2026-12-09', '15:00', 'Mỹ Đình, HN', 'TX Phú Thọ', 'Hoàng Thị Yến', 2000, '0965 118 902', 'Mobile app', 200000, 'CK', 'TPBank', '00012345678', 'HOANG THI YEN', '2026-12-08', '07:41', 'Khách huỷ trên app', '']
];
const DISC = { 'VE930433-02': 30000, 'VE930577-01': 50000, 'VE930611-01': 20000 };
const INIT = RAW.map((r, i) => { const [code, lot, goD, goT, pick, drop, name, yob, phone, src, amt, pay, bank, acc, owner, cxD, cxT, cxBy, ex] = r; const disc = DISC[code] || 0; return { id: i + 1, code, lot, goD, goT, pick, drop, name, yob, phone, src, price: amt + disc, disc, amt, pay, bank, acc, owner, cxD, cxT, cxBy, ex }; });
const money = n => Number(n).toLocaleString('vi-VN') + 'đ';
const fmtD = s => s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4);
const PER = 8, D0 = '2026-12-02', D1 = '2026-12-08';
const stripVN = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toUpperCase();

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { list: INIT, q: '', dFrom: D0, dTo: D1, dGo: '', st: '', src: '', menu: null, page: 1, sel: [], ed: null, conf: null, toast: '', polH: 4, polEd: null }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2800); };
    const q = stripVN(st.q.trim()), qd = st.q.replace(/\D/g, '');
    const filtered = st.list.filter(r => (!st.dFrom || r.cxD >= st.dFrom) && (!st.dTo || r.cxD <= st.dTo) && (!st.dGo || r.goD === st.dGo)
      && (!st.st || (st.st === 'Đã xuất') === !!r.ex) && (!st.src || r.src === st.src)
      && (!q || stripVN(r.code + ' ' + r.name).indexOf(q) >= 0 || (qd.length >= 3 && r.phone.replace(/\D/g, '').indexOf(qd) >= 0)))
      .sort((a, b) => (b.cxD + b.cxT).localeCompare(a.cxD + a.cxT));
    const mk = (key, list) => { const v = st[key]; return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
      toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
      clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ [key]: '', menu: null, page: 1 }); },
      opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState({ [key]: o === v ? '' : o, menu: null, page: 1 }) })) }; };
    const sumA = l => l.reduce((a, r) => a + r.amt, 0);
    const wait = filtered.filter(r => !r.ex), done = filtered.filter(r => r.ex);
    const s = { n: filtered.length, amt: money(sumA(filtered)), wait: wait.length + ' · ' + money(sumA(wait)), done: done.length + ' · ' + money(sumA(done)) };
    const nPages = Math.max(1, Math.ceil(filtered.length / PER)), pg = Math.min(st.page, nPages), start = (pg - 1) * PER;
    const pageRows = filtered.slice(start, start + PER);
    const rows = pageRows.map(r => { const ck = st.sel.indexOf(r.id) >= 0; return {
      code: r.code, lot: r.lot, goT: r.goT, goD: fmtD(r.goD), pick: r.pick, drop: r.drop, name: r.name, phone: r.phone, yob: r.yob, src: r.src,
      amt: money(r.amt), pay: r.disc ? 'Giá ' + money(r.price) + ' · giảm ' + money(r.disc) : 'Khách đã chuyển khoản', hasBank: !!r.acc, noBank: !r.acc, bank: r.bank, acc: r.acc, owner: r.owner, canEdit: !r.ex,
      cxT: r.cxT, cxD: fmtD(r.cxD), cxBy: r.cxBy, st: r.ex ? 'Đã xuất' : 'Chưa xuất', stCls: r.ex ? 'm-status success' : 'm-status warning',
      stSub: r.ex ? r.ex.slice(11) + ' ' + fmtD(r.ex.slice(0, 10)) : (r.acc ? 'Sẵn sàng chuyển' : 'Thiếu tài khoản'),
      canSel: !r.ex, checked: ck, toggle: () => this.setState({ sel: ck ? st.sel.filter(x => x !== r.id) : st.sel.concat([r.id]) }),
      edit: () => this.setState({ menu: null, ed: { id: r.id, bank: r.bank, acc: r.acc, owner: r.owner, tried: false } }) }; });
    const selIds = pageRows.filter(r => !r.ex).map(r => r.id), allSel = selIds.length > 0 && selIds.every(x => st.sel.indexOf(x) >= 0);
    const selRows = st.list.filter(r => st.sel.indexOf(r.id) >= 0);
    const E = st.ed; let e = { show: false };
    if (E) { const r = st.list.find(x => x.id === E.id); const set = o => this.setState({ ed: Object.assign({}, this.state.ed, o) });
      const isOpen = st.menu === 'e-bank';
      const err = !E.bank ? 'Chọn ngân hàng' : !/^\d{6,19}$/.test(E.acc) ? 'Số tài khoản gồm 6–19 chữ số' : !E.owner.trim() ? 'Nhập tên chủ tài khoản' : '';
      e = { show: true, sub: r.code + ' · ' + r.name,
        bank: { text: E.bank || 'Chọn ngân hàng', open: isOpen, boxCls: isOpen ? 'open' : '', toggle: () => this.setState({ menu: isOpen ? null : 'e-bank' }),
          opts: BANKS.map(b => ({ label: b, on: b === E.bank, cls: b === E.bank ? 'on' : '', sel: b === E.bank ? 'true' : 'false', pick: () => { set({ bank: b }); this.setState({ menu: null }); } })) },
        acc: E.acc, onAcc: ev => set({ acc: ev.target.value.replace(/\D/g, '') }), owner: E.owner, onOwner: ev => set({ owner: stripVN(ev.target.value) }),
        accErr: E.tried && !/^\d{6,19}$/.test(E.acc) ? 'err' : '', ownErr: E.tried && !E.owner.trim() ? 'err' : '',
        amt: money(r.amt), name: r.name, errOn: !!(E.tried && err), err,
        close: () => this.setState({ ed: null, menu: null }),
        save: () => { if (err) { set({ tried: true }); return; }
          this.setState({ list: st.list.map(x => x.id === E.id ? Object.assign({}, x, { bank: E.bank, acc: E.acc, owner: E.owner.trim() }) : x), ed: null, menu: null });
          flash('Đã lưu tài khoản nhận hoàn của ' + r.name); } }; }
    const askExport = ids => { const l = st.list.filter(r => ids.indexOf(r.id) >= 0 && !r.ex); this.setState({ conf: { ids: l.map(r => r.id) } }); };
    const C = st.conf; let x = { show: false };
    if (C) { const l = st.list.filter(r => C.ids.indexOf(r.id) >= 0), ok = l.filter(r => r.acc), miss = l.length - ok.length;
      x = { show: true, n: ok.length, amt: money(sumA(ok)), skipOn: miss > 0, skip: miss + ' hợp đồng chưa có tài khoản nhận hoàn nên không được đưa vào file.', no: () => this.setState({ conf: null }),
        yes: () => { if (!ok.length) { this.setState({ conf: null }); flash('Không có hợp đồng nào đủ thông tin tài khoản'); return; }
          const now = '2026-12-08 ' + '09:05', okIds = ok.map(r => r.id);
          this.setState({ list: st.list.map(r => okIds.indexOf(r.id) >= 0 ? Object.assign({}, r, { ex: now }) : r), conf: null, sel: st.sel.filter(i => okIds.indexOf(i) < 0) });
          flash('Đã xuất file ChuyenTienHoan_08-12-2026.xlsx · ' + ok.length + ' hợp đồng · ' + money(sumA(ok))); } }; }
    const PE = st.polEd, pBad = PE !== null && !(PE.v >= 1 && PE.v <= 72);
    const pd = PE === null ? { show: false } : { show: true, val: PE.v || '', onVal: ev => this.setState({ polEd: { v: parseInt(String(ev.target.value).replace(/\D/g, ''), 10) || 0, tried: PE.tried } }),
      errOn: !!(PE.tried && pBad), errCls: PE.tried && pBad ? 'err' : '', close: () => this.setState({ polEd: null }),
      save: () => { if (pBad) { this.setState({ polEd: { v: PE.v, tried: true } }); return; } this.setState({ polH: PE.v, polEd: null }); flash('Đã đổi chính sách: huỷ trước ' + PE.v + ' tiếng được hoàn 100%'); } };
    return {
      pol: { h: st.polH, edit: () => this.setState({ polEd: { v: st.polH, tried: false } }) }, pd,
      s, q: st.q, onQ: ev => this.setState({ q: ev.target.value, page: 1 }),
      dFrom: st.dFrom, dTo: st.dTo, onFrom: ev => { const v = ev.target.value; this.setState({ dFrom: v, dTo: st.dTo && v > st.dTo ? v : st.dTo, page: 1 }); }, onTo: ev => this.setState({ dTo: ev.target.value, page: 1 }),
      dGo: st.dGo, onGo: ev => this.setState({ dGo: ev.target.value, page: 1 }),
      f: { st: mk('st', ['Chưa xuất', 'Đã xuất']), src: mk('src', SRCS) }, closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.st || st.src || st.dGo || st.dFrom !== D0 || st.dTo !== D1),
      clearAll: () => this.setState({ q: '', st: '', src: '', dGo: '', dFrom: D0, dTo: D1, menu: null, page: 1 }),
      rows, empty: rows.length === 0, total: filtered.length, from: filtered.length ? start + 1 : 0, to: start + rows.length,
      pages: Array.from({ length: nPages }, (_, i) => ({ n: i + 1, cls: i + 1 === pg ? 'on' : '', cur: i + 1 === pg ? 'page' : 'false', go: () => this.setState({ page: i + 1 }) })),
      prevDis: pg <= 1, nextDis: pg >= nPages, prev: () => this.setState({ page: Math.max(1, pg - 1) }), next: () => this.setState({ page: Math.min(nPages, pg + 1) }),
      allSel, toggleAll: () => this.setState({ sel: allSel ? st.sel.filter(i => selIds.indexOf(i) < 0) : st.sel.concat(selIds.filter(i => st.sel.indexOf(i) < 0)) }),
      bulkOn: st.sel.length > 0, selN: st.sel.length, selAmt: money(sumA(selRows)), clearSel: () => this.setState({ sel: [] }),
      exportPaySel: () => askExport(st.sel), exportPayAll: () => askExport(filtered.map(r => r.id)),
      exportX: () => flash('Đã xuất file HopDongHuyHoanTien_' + st.dFrom.slice(8) + st.dFrom.slice(5, 7) + '-' + st.dTo.slice(8) + st.dTo.slice(5, 7) + '.xlsx'),
      e, x, toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function HopDongHuyHoanTien(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Hợp đồng huỷ hoàn tiền" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <div>
              <h1 className="page-title" style={$css("margin: 0;")}>
                Hợp đồng huỷ hoàn tiền
              </h1>
              <span style={$css("font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                Vé đã thanh toán bị huỷ, cần chuyển khoản hoàn tiền cho khách
              </span>
            </div>
            {" "}
            <div style={$css("display: flex; gap: 8px; align-items: center;")}>
              <span style={$css("display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 6px 0 14px; border-radius: var(--corner-full); background: var(--surface-container-lowest); border: 1px solid var(--outline-variant); font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                <span className="ms" aria-hidden="true" style={$css("font-size: 18px;")}>
                  policy
                </span>
                {"Huỷ trước giờ chạy "}
                <b style={$css("color: var(--on-surface);")}>
                  {$T(v.pol?.h)}{" tiếng"}
                </b>
                : hoàn 100%, sau đó không hoàn
                <button className="icon-btn" title="Sửa chính sách" aria-label="Sửa thời gian được hoàn tiền" onClick={v.pol?.edit}>
                  <span className="ms" aria-hidden="true">
                    edit
                  </span>
                </button>
              </span>
              <button className="m-btn ghost" onClick={v.exportX}>
                <span className="ms" aria-hidden="true">
                  download
                </span>
                Xuất Excel
              </button>
              <button className="m-btn filled" onClick={v.exportPayAll}>
                <span className="ms" aria-hidden="true">
                  account_balance
                </span>
                Xuất file chuyển tiền
              </button>
            </div>
            {" "}
          </header>
          {" "}
          <div className="sum">
            {" "}
            <div className="sm">
              <span className="ic p">
                <span className="ms" aria-hidden="true">
                  event_busy
                </span>
              </span>
              <div>
                <span>
                  Hợp đồng huỷ có hoàn
                </span>
                <b>
                  {$T(v.s?.n)}
                </b>
              </div>
            </div>
            {" "}
            <div className="sm">
              <span className="ic s">
                <span className="ms" aria-hidden="true">
                  payments
                </span>
              </span>
              <div>
                <span>
                  Tổng tiền cần hoàn
                </span>
                <b>
                  {$T(v.s?.amt)}
                </b>
              </div>
            </div>
            {" "}
            <div className="sm">
              <span className="ic w">
                <span className="ms" aria-hidden="true">
                  pending_actions
                </span>
              </span>
              <div>
                <span>
                  Chưa xuất chuyển tiền
                </span>
                <b>
                  {$T(v.s?.wait)}
                </b>
              </div>
            </div>
            {" "}
            <div className="sm">
              <span className="ic g">
                <span className="ms" aria-hidden="true">
                  task_alt
                </span>
              </span>
              <div>
                <span>
                  Đã xuất chuyển tiền
                </span>
                <b>
                  {$T(v.s?.done)}
                </b>
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách hợp đồng huỷ hoàn tiền
            </h2>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc hợp đồng huỷ">
              {" "}
              <label className="fsearch" style={$css("min-width: 300px;")}>
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="Mã vé, SĐT, tên khách đi hoặc khách đặt" aria-label="Tìm hợp đồng" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
              </label>
              {" "}
              <label className="fdate" title="Thời gian huỷ">
                <span style={$css("color: var(--on-surface-variant);")}>
                  Huỷ
                </span>
                <input type="date" value={$T(v.dFrom)} onInput={v.onFrom} onChange={v.onFrom} aria-label="Huỷ từ ngày" />
                <span style={$css("color: var(--on-surface-variant);")}>
                  –
                </span>
                <input type="date" value={$T(v.dTo)} min={$A(v.dFrom)} onInput={v.onTo} onChange={v.onTo} aria-label="Huỷ đến ngày" />
              </label>
              {" "}
              <label className="fdate">
                <span style={$css("color: var(--on-surface-variant);")}>
                  Ngày đi
                </span>
                <input type="date" value={$T(v.dGo)} onInput={v.onGo} onChange={v.onGo} aria-label="Ngày đi" />
              </label>
              {" "}
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.st?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.st?.open} onClick={v.f?.st?.toggle}>
                  <span className="k">
                    Trạng thái xuất
                  </span>
                  {$B(v.f?.st?.on) && (
                    <>
                      {": "}{$T(v.f?.st?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Trạng thái xuất" onClick={v.f?.st?.clear}>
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
                    <div className="fmenu" role="listbox" aria-label="Trạng thái xuất">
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
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.src?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.src?.open} onClick={v.f?.src?.toggle}>
                  <span className="k">
                    Nguồn khách
                  </span>
                  {$B(v.f?.src?.on) && (
                    <>
                      {": "}{$T(v.f?.src?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Nguồn khách" onClick={v.f?.src?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
                      </span>
                    </>
                  )}
                  {$B(v.f?.src?.off) && (
                    <>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </>
                  )}
                </button>
                {" "}
                {$B(v.f?.src?.open) && (
                  <>
                    {" "}
                    <div className="fback" onClick={v.closeMenus}></div>
                    {" "}
                    <div className="fmenu" role="listbox" aria-label="Nguồn khách">
                      {" "}
                      {$L(v.f?.src?.opts).map((o, i_o) => (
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
            {$B(v.bulkOn) && (
              <>
                <div className="bulk">
                  <span>
                    {"Đã chọn "}{$T(v.selN)}{" hợp đồng · "}{$T(v.selAmt)}
                  </span>
                  <button className="m-btn text" onClick={v.clearSel} style={$css("height: 32px;")}>
                    Bỏ chọn
                  </button>
                  <span className="sp"></span>
                  <button className="m-btn filled" onClick={v.exportPaySel}>
                    <span className="ms" aria-hidden="true">
                      account_balance
                    </span>
                    Xuất file chuyển tiền
                  </button>
                </div>
              </>
            )}
            {" "}
            <div className="scroll-x">
              {" "}
              <table className="m-table hh-table">
                <thead>
                  <tr>
                    <th style={$css("width: 36px;")}>
                      <input type="checkbox" className="cb" checked={$B(v.allSel)} onChange={v.toggleAll} aria-label="Chọn tất cả hợp đồng chưa xuất trên trang" />
                    </th>
                    <th>
                      Vé · Lộ trình
                    </th>
                    <th>
                      Ngày đi
                    </th>
                    <th>
                      Điểm đón / trả
                    </th>
                    <th>
                      Khách đi
                    </th>
                    <th className="r">
                      Số tiền hoàn
                      <span style={$css("display: block; font-weight: 400;")}>
                        = số khách đã CK
                      </span>
                    </th>
                    <th>
                      Tài khoản nhận hoàn
                    </th>
                    <th>
                      Huỷ lúc
                    </th>
                    <th>
                      Trạng thái
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$L(v.rows).map((r, i_r) => (
                    <React.Fragment key={i_r}>
                      <tr>
                        <td>
                          {$B(r?.canSel) && (
                            <>
                              <input type="checkbox" className="cb" checked={$B(r?.checked)} onChange={r?.toggle} aria-label={`Chọn vé ${$T(r?.code)}`} />
                            </>
                          )}
                        </td>
                        <td>
                          <span className="main">
                            {$T(r?.code)}
                          </span>
                          <span className="sub">
                            {$T(r?.lot)}
                          </span>
                        </td>
                        <td>
                          {$T(r?.goT)}
                          <span className="sub">
                            {$T(r?.goD)}
                          </span>
                        </td>
                        <td className="wr">
                          <span className="pt">
                            <em>
                              Đón
                            </em>
                            {$T(r?.pick)}
                          </span>
                          <span className="pt">
                            <em>
                              Trả
                            </em>
                            {$T(r?.drop)}
                          </span>
                        </td>
                        <td>
                          <span className="main">
                            {$T(r?.name)}
                          </span>
                          <span className="sub">
                            {$T(r?.phone)}{" · "}{$T(r?.yob)}
                          </span>
                          <span className="src" style={$css("margin-top: 4px;")}>
                            {$T(r?.src)}
                          </span>
                        </td>
                        <td className="r">
                          <span className="money">
                            {$T(r?.amt)}
                          </span>
                          <span className="sub">
                            {$T(r?.pay)}
                          </span>
                        </td>
                        <td>
                          {$B(r?.hasBank) && (
                            <>
                              <div className="bank">
                                <div>
                                  <span className="bn">
                                    {$T(r?.bank)}
                                  </span>
                                  <span className="ac">
                                    {$T(r?.acc)}
                                  </span>
                                  <span className="ow">
                                    {$T(r?.owner)}
                                  </span>
                                </div>
                                {$B(r?.canEdit) && (
                                  <>
                                    <button className="icon-btn" title="Sửa tài khoản" aria-label={`Sửa tài khoản nhận hoàn vé ${$T(r?.code)}`} onClick={r?.edit}>
                                      <span className="ms" aria-hidden="true">
                                        edit
                                      </span>
                                    </button>
                                  </>
                                )}
                              </div>
                            </>
                          )}
                          {$B(r?.noBank) && (
                            <>
                              <button className="m-btn text" style={$css("height: 30px; padding: 0 8px; color: var(--error);")} onClick={r?.edit}>
                                <span className="ms" aria-hidden="true">
                                  add
                                </span>
                                Nhập tài khoản
                              </button>
                            </>
                          )}
                        </td>
                        <td className="cx">
                          {$T(r?.cxT)}
                          <span className="sub">
                            {$T(r?.cxD)}
                          </span>
                          <span className="sub">
                            {$T(r?.cxBy)}
                          </span>
                        </td>
                        <td>
                          <span className={$A(r?.stCls)}>
                            {$T(r?.st)}
                          </span>
                          <span className="sub">
                            {$T(r?.stSub)}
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
                  Không có hợp đồng huỷ nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  {"Hiển thị "}{$T(v.from)}–{$T(v.to)}{" trên "}{$T(v.total)}{" hợp đồng"}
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
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="bk-t" style={$css("max-width: 520px;")}>
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    <div style={$css("flex: 1;")}>
                      <h2 id="bk-t" style={$css("margin: 0;")}>
                        Tài khoản nhận hoàn tiền
                      </h2>
                      <span style={$css("font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                        {$T(v.e?.sub)}
                      </span>
                    </div>
                    <button className="m-row-del" aria-label="Đóng" onClick={v.e?.close}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                  {" "}
                  <div className="g2">
                    {" "}
                    <div className="span2">
                      <div className="m-field dd">
                        <label id="l-bank">
                          Ngân hàng
                        </label>
                        <button type="button" className={$A(`box ${$T(v.e?.bank?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.e?.bank?.open} aria-labelledby="l-bank" onClick={v.e?.bank?.toggle}>
                          <span className="v">
                            {$T(v.e?.bank?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.e?.bank?.open) && (
                          <>
                            <div className="fback" onClick={v.closeMenus}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-bank">
                              {$L(v.e?.bank?.opts).map((o, i_o) => (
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
                    {" "}
                    <div className={$A(`m-field ${$T(v.e?.accErr)}`)}>
                      <label htmlFor="bk-acc">
                        Số tài khoản
                      </label>
                      <div className="box">
                        <input id="bk-acc" inputMode="numeric" value={$T(v.e?.acc)} onInput={v.e?.onAcc} placeholder="Nhập số tài khoản" onChange={$noop} />
                      </div>
                    </div>
                    {" "}
                    <div className={$A(`m-field ${$T(v.e?.ownErr)}`)}>
                      <label htmlFor="bk-own">
                        Chủ tài khoản
                      </label>
                      <div className="box">
                        <input id="bk-own" value={$T(v.e?.owner)} onInput={v.e?.onOwner} placeholder="VIET HOA KHONG DAU" onChange={$noop} />
                      </div>
                    </div>
                    {" "}
                    <div className="m-field ro">
                      <label>
                        Số tiền hoàn
                      </label>
                      <div className="box">
                        <span>
                          {$T(v.e?.amt)}
                        </span>
                      </div>
                    </div>
                    {" "}
                    <div className="m-field ro">
                      <label>
                        Khách đi
                      </label>
                      <div className="box">
                        <span>
                          {$T(v.e?.name)}
                        </span>
                      </div>
                    </div>
                    {" "}
                    {$B(v.e?.errOn) && (
                      <>
                        <div className="info span2" style={$css("background: var(--error-container); color: var(--on-error-container);")}>
                          <span className="ms" aria-hidden="true">
                            error
                          </span>
                          {$T(v.e?.err)}
                        </div>
                      </>
                    )}
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    <button className="m-btn ghost" onClick={v.e?.close}>
                      Huỷ
                    </button>
                    <button className="m-btn filled" onClick={v.e?.save}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      Lưu
                    </button>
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
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="x-t" style={$css("max-width: 480px;")}>
                  {" "}
                  <h2 id="x-t">
                    {"Xuất file chuyển tiền "}{$T(v.x?.n)}{" hợp đồng?"}
                  </h2>
                  {" "}
                  <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                    {"Tổng "}
                    <b style={$css("color: var(--on-surface);")}>
                      {$T(v.x?.amt)}
                    </b>
                    {". File Excel dùng để chuyển khoản hàng loạt qua ngân hàng. Các hợp đồng này sẽ chuyển sang trạng thái "}
                    <b style={$css("color: var(--on-surface);")}>
                      Đã xuất
                    </b>
                    .
                  </p>
                  {" "}
                  {$B(v.x?.skipOn) && (
                    <>
                      <div className="info">
                        <span className="ms" aria-hidden="true">
                          info
                        </span>
                        {$T(v.x?.skip)}
                      </div>
                    </>
                  )}
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    <button className="m-btn ghost" onClick={v.x?.no}>
                      Huỷ
                    </button>
                    <button className="m-btn filled" onClick={v.x?.yes}>
                      <span className="ms" aria-hidden="true">
                        download
                      </span>
                      Xuất file
                    </button>
                  </div>
                  {" "}
                </section>
                {" "}
              </div>
              {" "}
            </>
          )}
          {" "}
          {$B(v.pd?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="pd-t" style={$css("max-width: 440px;")}>
                  {" "}
                  <h2 id="pd-t">
                    Chính sách hoàn tiền khi huỷ vé
                  </h2>
                  {" "}
                  <div className={$A(`m-field ${$T(v.pd?.errCls)}`)}>
                    <label htmlFor="pd-h">
                      Huỷ trước giờ xe chạy tối thiểu
                    </label>
                    <div className="box">
                      <input id="pd-h" inputMode="numeric" value={$T(v.pd?.val)} onInput={v.pd?.onVal} style={$css("text-align: right;")} onChange={$noop} />
                      <span style={$css("color: var(--on-surface-variant);")}>
                        tiếng
                      </span>
                    </div>
                    {$B(v.pd?.errOn) && (
                      <>
                        <span className="sup">
                          Nhập từ 1 đến 72 tiếng
                        </span>
                      </>
                    )}
                  </div>
                  {" "}
                  <div className="info">
                    <span className="ms" aria-hidden="true">
                      info
                    </span>
                    <span>
                      {"Huỷ trước "}{$T(v.pd?.val)}{" tiếng so với giờ xe chạy: hoàn 100% số tiền khách đã chuyển khoản. Huỷ trong vòng "}{$T(v.pd?.val)}{" tiếng trước giờ chạy: không hoàn."}
                    </span>
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    <button className="m-btn ghost" onClick={v.pd?.close}>
                      Huỷ
                    </button>
                    <button className="m-btn filled" onClick={v.pd?.save}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      Lưu
                    </button>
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
