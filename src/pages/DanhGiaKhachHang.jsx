// Đánh giá khách hàng — chuyển từ DanhGiaKhachHang.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './DanhGiaKhachHang.css?raw';
import AppNav from './AppNav.jsx';

const POS = ['Đặt vé dễ dàng', 'Lái xe an toàn', 'App mượt mà', 'Tài xế thân thiện', 'CSKH tốt', 'Xe sạch sẽ', 'Đúng giờ'];
const NEG = ['Thái độ tài xế không tốt', 'Trễ giờ chạy', 'CSKH chậm', 'Tài xế phóng nhanh', 'Đón muộn', 'Xe có mùi'];
const ROUTES = ['Hà Nội → Ninh Bình', 'Việt Trì → Hà Nội', 'Hà Nội → Yên Bái', 'Nam Định → Hà Nội', 'Hà Nội → Nam Định', 'Thái Bình → Hà Nội', 'Hà Nội → Phú Thọ'];
const CMTS = { 1: ['Tài xế hôm nay đón khách muộn, hơn 9h mới đi từ văn phòng. Lái xe cần hạn chế phóng nhanh, giữ tốc độ vừa phải.', 'Gọi tổng đài mãi không ai nghe, xe đến muộn 40 phút.'], 2: ['Xe có mùi khó chịu, điều hoà yếu.', 'Đón muộn hơn hẹn 20 phút, không báo trước.'], 3: ['Ổn, nhưng xe đi hơi chậm.'], 4: ['Xe sạch, tài xế vui vẻ.'], 5: ['Rất hài lòng, sẽ đi tiếp lần sau!', 'Tài xế lái êm, đúng giờ.'] };
const rnd = (a, b) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); };
const DAYS = ['2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06', '2026-12-07', '2026-12-08'];
const PER_DAY = [24, 38, 41, 37, 40, 34, 16];
const LIST = []; let id = 0;
DAYS.forEach((d, di) => { for (let k = 0; k < PER_DAY[di]; k++) { id++;
  const r = rnd(id, 3); const star = r < 0.06 ? 1 : r < 0.085 ? 2 : r < 0.115 ? 3 : r < 0.14 ? 4 : 5;
  const span = di === DAYS.length - 1 ? 8 : 23; const hh = span - Math.floor(k * span / PER_DAY[di]), mm = Math.floor(rnd(id, 5) * 60);
  const tags = star >= 4 ? (rnd(id, 7) < 0.45 ? [POS[Math.floor(rnd(id, 8) * POS.length)], POS[Math.floor(rnd(id, 9) * POS.length)]].filter((v, i, a) => a.indexOf(v) === i) : []) : star <= 2 ? [NEG[Math.floor(rnd(id, 8) * NEG.length)]] : [];
  const hasCmt = star <= 3 || rnd(id, 11) < 0.12;
  const pre = rnd(id, 21) < 0.28;
  const tripDay = pre ? (DAYS[di + 1] || '2026-12-09') : di === 0 ? d : DAYS[di - (rnd(id, 13) < 0.7 ? 1 : 0)];
  const BOOK = ['Đặt vé dễ dàng', 'App mượt mà', 'CSKH tốt'], BOOKN = ['CSKH chậm'];
  if (pre) { tags.length = 0; if (star >= 4 && rnd(id, 22) < 0.6) tags.push(BOOK[Math.floor(rnd(id, 23) * BOOK.length)]); if (star <= 2) tags.push(BOOKN[0]); }
  LIST.push({ id, star, date: d, time: String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'), route: ROUTES[Math.floor(rnd(id, 2) * ROUTES.length)],
    tripDate: tripDay, pre, tripTime: ['06:00', '07:00', '09:00', '11:00', '13:00', '17:00'][Math.floor(rnd(id, 4) * 6)], tags,
    cmt: hasCmt ? (pre ? (star <= 2 ? 'Thanh toán xong 15 phút mới nhận được vé, gọi tổng đài không ai nghe.' : star === 3 ? 'Đặt vé được nhưng app hơi chậm.' : 'Đặt vé nhanh, chọn ghế dễ.') : CMTS[star][Math.floor(rnd(id, 12) * CMTS[star].length)]) : '', img: star <= 2 && rnd(id, 14) < 0.4 ? 1 + Math.floor(rnd(id, 15) * 3) : 0,
    phone: '09' + String(Math.floor(rnd(id, 16) * 1e8)).padStart(8, '0'), code: 'VE' + (930000 + id * 7) + '-0' + (1 + id % 4), times: rnd(id, 17) < 0.1 ? 2 + Math.floor(rnd(id, 18) * 3) : 1,
    reply: star <= 2 && rnd(id, 19) < 0.3 ? 'Xin lỗi anh/chị vì trải nghiệm chưa tốt…' : '' }); } });
LIST.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
const TPL0 = [
  ['Cảm ơn (4–5 sao)', 'XE Vietnam cảm ơn anh/chị đã tin tưởng sử dụng dịch vụ. Hẹn gặp lại anh/chị trên những chuyến đi tiếp theo!'],
  ['Xin lỗi (1–2 sao)', 'XE Vietnam thành thật xin lỗi vì trải nghiệm chưa tốt của anh/chị. Bộ phận CSKH sẽ liên hệ lại trong hôm nay để hỗ trợ.'],
  ['Trễ giờ', 'Chúng tôi xin lỗi vì chuyến xe khởi hành muộn. Nhà xe đã nhắc nhở điều hành và lái xe để không lặp lại.'],
  ['Góp ý tài xế', 'Cảm ơn góp ý của anh/chị. Nhà xe đã ghi nhận và trao đổi trực tiếp với lái xe.']];
const fmtD = s => s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4);
const PER = 8;
const D0 = '2026-12-02', D1 = '2026-12-08';

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { list: LIST, q: '', dFrom: D0, dTo: D1, star: '', when: '', cmt: '', img: '', rep: '', tag: '', bad: false, menu: null, page: 1, sel: [], rp: null, tpls: TPL0.map(t => t.slice()), tpOpen: false, toast: '' }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2600); };
    const q = st.q.trim().toLowerCase();
    const inRange = st.list.filter(r => (!st.dFrom || r.date >= st.dFrom) && (!st.dTo || r.date <= st.dTo));
    const base = inRange.filter(r => (!q || (r.phone + ' ' + r.code).toLowerCase().indexOf(q) >= 0)
      && (!st.cmt || (st.cmt === 'Có bình luận') === !!r.cmt) && (!st.img || (st.img === 'Có ảnh') === r.img > 0)
      && (!st.rep || (st.rep === 'Đã phản hồi') === !!r.reply) && (!st.when || (st.when === 'Trước chuyến đi') === r.pre) && (!st.tag || r.tags.indexOf(st.tag) >= 0));
    const starN = st.star ? Number(st.star[0]) : 0;
    const filtered = base.filter(r => (!starN || r.star === starN) && (!st.bad || r.star <= 2));
    const mk = (key, list, extra) => { const v = st[key]; return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
      toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
      clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState(Object.assign({ [key]: '', menu: null, page: 1 }, extra || {})); },
      opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState(Object.assign({ [key]: o === v ? '' : o, menu: null, page: 1 }, extra || {})) })) }; };
    // KPI on inRange
    const n = inRange.length, sum = inRange.reduce((a, r) => a + r.star, 0), avg = n ? sum / n : 0;
    const bad = inRange.filter(r => r.star <= 2), badOpen = bad.filter(r => !r.reply).length;
    const starsOf = v => [1, 2, 3, 4, 5].map(i => ({ cls: i <= Math.round(v) ? 'on' : '' }));
    const k = { total: n.toLocaleString('vi-VN'), avg: avg.toFixed(1).replace('.', ','), avgSub: 'Trên ' + n + ' đánh giá', avgStars: starsOf(avg),
      happy: n ? Math.round(inRange.filter(r => r.star >= 4).length / n * 100) + '%' : '—',
      bad: bad.length, badSub: badOpen ? badOpen + ' đánh giá chưa phản hồi' : 'Đã phản hồi hết',
      badCls: 'kc bad' + (st.bad ? ' on' : ''), badOn: st.bad ? 'true' : 'false', pickBad: () => this.setState({ bad: !st.bad, star: '', page: 1 }),
      img: inRange.filter(r => r.img).length, imgCls: 'kc' + (st.img === 'Có ảnh' ? ' on' : ''), imgOn: st.img === 'Có ảnh' ? 'true' : 'false',
      pickImg: () => this.setState({ img: st.img === 'Có ảnh' ? '' : 'Có ảnh', page: 1 }) };
    const COL = { 5: 'var(--success)', 4: 'color-mix(in srgb, var(--success) 60%, var(--success-container))', 3: 'var(--warning)', 2: 'color-mix(in srgb, var(--error) 65%, var(--error-container))', 1: 'var(--error)' };
    const dist = [5, 4, 3, 2, 1].map(s => { const c = inRange.filter(r => r.star === s).length, on = starN === s;
      return { s, n: c, p: n ? Math.round(c / n * 100) + '%' : '0%', w: 'width: ' + (n ? c / n * 100 : 0).toFixed(1) + '%; background: ' + COL[s] + ';', cls: 'sbar' + (on ? ' on' : ''), on: on ? 'true' : 'false',
        pick: () => this.setState({ star: on ? '' : s + ' sao', bad: false, page: 1 }) }; });
    const tc = {}; inRange.forEach(r => r.tags.forEach(t => { tc[t] = (tc[t] || 0) + 1; }));
    const tags = Object.keys(tc).sort((a, b) => tc[b] - tc[a]).map(t => ({ name: t, n: tc[t], on: st.tag === t ? 'true' : 'false', cls: 'tg ' + (NEG.indexOf(t) >= 0 ? 'neg' : 'pos') + (st.tag === t ? ' on' : ''),
      pick: () => this.setState({ tag: st.tag === t ? '' : t, page: 1 }) }));
    const days = DAYS.filter(d => (!st.dFrom || d >= st.dFrom) && (!st.dTo || d <= st.dTo));
    const perDay = days.map(d => { const l = inRange.filter(r => r.date === d); return { d, g: l.filter(r => r.star >= 3).length, r: l.filter(r => r.star <= 2).length }; });
    const maxDay = Math.max(1, ...perDay.map(x => x.g + x.r));
    const trend = perDay.map(x => ({ x: x.d.slice(8, 10) + '/' + x.d.slice(5, 7), h: 'height: ' + ((x.g + x.r) / maxDay * 100).toFixed(1) + '%;',
      g: 'height: ' + (x.g + x.r ? x.g / (x.g + x.r) * 100 : 0).toFixed(1) + '%;', r: 'height: ' + (x.g + x.r ? x.r / (x.g + x.r) * 100 : 0).toFixed(1) + '%;',
      tip: fmtD(x.d) + '\n' + (x.g + x.r) + ' đánh giá · ' + x.r + ' từ 1–2 sao' }));
    // table
    const nPages = Math.max(1, Math.ceil(filtered.length / PER)), pg = Math.min(st.page, nPages), start = (pg - 1) * PER;
    const pageRows = filtered.slice(start, start + PER);
    const openReply = ids => this.setState({ rp: { ids, text: '', tried: false } });
    const rows = pageRows.map(r => { const ck = st.sel.indexOf(r.id) >= 0; return {
      cls: r.star <= 2 ? 'low' : '', checked: ck, toggle: () => this.setState({ sel: ck ? st.sel.filter(x => x !== r.id) : st.sel.concat([r.id]) }),
      time: r.time, date: fmtD(r.date), when: r.pre ? 'Trước chuyến đi' : 'Sau chuyến đi', whenCls: 'wh ' + (r.pre ? 'pre' : 'post'), hasTimes: r.times > 1, times: r.times, route: r.route, trip: (r.pre ? 'Sẽ đi ' : 'Chuyến ') + r.tripTime + ' · ' + fmtD(r.tripDate),
      star: r.star, stars: starsOf(r.star), hasTags: r.tags.length > 0, tags: r.tags.map(t => ({ name: t, cls: 'tg sm ' + (NEG.indexOf(t) >= 0 ? 'neg' : 'pos') })),
      hasCmt: !!r.cmt, cmt: r.cmt, empty: !r.cmt && !r.tags.length, phone: r.phone, code: r.code, hasImg: r.img > 0, noImg: !r.img, img: r.img,
      replied: !!r.reply, notReplied: !r.reply, replyTxt: r.reply, reply: () => openReply([r.id]) }; });
    const pageIds = pageRows.map(r => r.id), allSel = pageIds.length > 0 && pageIds.every(x => st.sel.indexOf(x) >= 0);
    const R = st.rp; let rp = { show: false };
    if (R) { const one = R.ids.length === 1 ? st.list.find(x => x.id === R.ids[0]) : null;
      rp = { show: true, single: !!one, title: one ? 'Phản hồi khách ' + one.phone : 'Phản hồi ' + R.ids.length + ' đánh giá',
        meta: one ? one.star + ' sao · ' + (one.pre ? 'trước chuyến đi · ' : 'sau chuyến đi · ') + one.route + ' · gửi ' + one.time + ' ' + fmtD(one.date) : '', quote: one ? (one.cmt || one.tags.join(', ') || 'Không có nội dung') : '',
        tpls: st.tpls.map(t => ({ label: t[0], use: () => this.setState({ rp: Object.assign({}, R, { text: t[1] }) }) })),
        text: R.text, onText: ev => this.setState({ rp: Object.assign({}, R, { text: ev.target.value }) }), errOn: R.tried && !R.text.trim(),
        sendTxt: one ? 'Gửi phản hồi' : 'Gửi cho ' + R.ids.length + ' khách', close: () => this.setState({ rp: null }),
        send: () => { if (!R.text.trim()) { this.setState({ rp: Object.assign({}, R, { tried: true }) }); return; }
          this.setState({ list: st.list.map(x => R.ids.indexOf(x.id) >= 0 ? Object.assign({}, x, { reply: R.text }) : x), rp: null, sel: st.sel.filter(x => R.ids.indexOf(x) < 0) });
          flash('Đã gửi phản hồi tới ' + R.ids.length + ' khách qua app'); } }; }
    const tp = st.tpOpen ? { show: true, close: () => this.setState({ tpOpen: false }),
      items: st.tpls.map((t, i) => ({ label: t[0], text: t[1], onText: ev => this.setState({ tpls: st.tpls.map((x, j) => j === i ? [x[0], ev.target.value] : x) }) })) } : { show: false };
    return {
      q: st.q, onQ: ev => this.setState({ q: ev.target.value, page: 1 }),
      dFrom: st.dFrom, dTo: st.dTo, onFrom: ev => { const v = ev.target.value; this.setState({ dFrom: v, dTo: st.dTo && v > st.dTo ? v : st.dTo, page: 1 }); }, onTo: ev => this.setState({ dTo: ev.target.value, page: 1 }),
      f: { star: mk('star', ['5 sao', '4 sao', '3 sao', '2 sao', '1 sao'], { bad: false }), cmt: mk('cmt', ['Có bình luận', 'Không bình luận']), img: mk('img', ['Có ảnh', 'Không có ảnh']), rep: mk('rep', ['Chưa phản hồi', 'Đã phản hồi']), when: mk('when', ['Trước chuyến đi', 'Sau chuyến đi']) },
      closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.star || st.when || st.cmt || st.img || st.rep || st.tag || st.bad || st.dFrom !== D0 || st.dTo !== D1),
      clearAll: () => this.setState({ q: '', star: '', when: '', cmt: '', img: '', rep: '', tag: '', bad: false, dFrom: D0, dTo: D1, menu: null, page: 1 }),
      k, dist, tags, trend, rows, empty: rows.length === 0, total: filtered.length, from: filtered.length ? start + 1 : 0, to: start + rows.length,
      pages: Array.from({ length: nPages }, (_, i) => i + 1).filter(i => i === 1 || i === nPages || Math.abs(i - pg) <= 1).map(i => ({ n: i, cls: i === pg ? 'on' : '', cur: i === pg ? 'page' : 'false', go: () => this.setState({ page: i }) })),
      prevDis: pg <= 1, nextDis: pg >= nPages, prev: () => this.setState({ page: Math.max(1, pg - 1) }), next: () => this.setState({ page: Math.min(nPages, pg + 1) }),
      allSel, toggleAll: () => this.setState({ sel: allSel ? st.sel.filter(x => pageIds.indexOf(x) < 0) : st.sel.concat(pageIds.filter(x => st.sel.indexOf(x) < 0)) }),
      bulkOn: st.sel.length > 0, selN: st.sel.length, clearSel: () => this.setState({ sel: [] }), replyBulk: () => openReply(st.sel.slice()),
      openTpl: () => this.setState({ tpOpen: true }), rp, tp,
      exportX: () => flash('Đã xuất file DanhGiaKhachHang_' + st.dFrom.slice(8) + st.dFrom.slice(5, 7) + '-' + st.dTo.slice(8) + st.dTo.slice(5, 7) + '.xlsx'),
      toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function DanhGiaKhachHang(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Đánh giá khách hàng" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <div>
              <h1 className="page-title" style={$css("margin: 0;")}>
                Đánh giá khách hàng
              </h1>
              <span style={$css("font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                Đánh giá gửi từ app khách hàng · cập nhật theo thời gian gửi
              </span>
            </div>
            {" "}
            <button className="m-btn ghost" onClick={v.exportX}>
              <span className="ms" aria-hidden="true">
                download
              </span>
              Xuất Excel
            </button>
            {" "}
          </header>
          {" "}
          <div className="fbar" role="search" aria-label="Lọc đánh giá">
            {" "}
            <label className="fsearch">
              <span className="ms" aria-hidden="true">
                search
              </span>
              <input type="search" placeholder="SĐT, mã vé" aria-label="Tìm đánh giá" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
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
              <button className={$A(`fchip ${$T(v.f?.star?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.star?.open} onClick={v.f?.star?.toggle}>
                <span className="k">
                  Số sao
                </span>
                {$B(v.f?.star?.on) && (
                  <>
                    {": "}{$T(v.f?.star?.value)}
                    <span className="fx" role="button" aria-label="Bỏ lọc Số sao" onClick={v.f?.star?.clear}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </span>
                  </>
                )}
                {$B(v.f?.star?.off) && (
                  <>
                    <span className="ms" aria-hidden="true">
                      expand_more
                    </span>
                  </>
                )}
              </button>
              {" "}
              {$B(v.f?.star?.open) && (
                <>
                  {" "}
                  <div className="fback" onClick={v.closeMenus}></div>
                  {" "}
                  <div className="fmenu" role="listbox" aria-label="Số sao">
                    {" "}
                    {$L(v.f?.star?.opts).map((o, i_o) => (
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
              <button className={$A(`fchip ${$T(v.f?.when?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.when?.open} onClick={v.f?.when?.toggle}>
                <span className="k">
                  Thời điểm
                </span>
                {$B(v.f?.when?.on) && (
                  <>
                    {": "}{$T(v.f?.when?.value)}
                    <span className="fx" role="button" aria-label="Bỏ lọc Thời điểm" onClick={v.f?.when?.clear}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </span>
                  </>
                )}
                {$B(v.f?.when?.off) && (
                  <>
                    <span className="ms" aria-hidden="true">
                      expand_more
                    </span>
                  </>
                )}
              </button>
              {" "}
              {$B(v.f?.when?.open) && (
                <>
                  {" "}
                  <div className="fback" onClick={v.closeMenus}></div>
                  {" "}
                  <div className="fmenu" role="listbox" aria-label="Thời điểm">
                    {" "}
                    {$L(v.f?.when?.opts).map((o, i_o) => (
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
              <button className={$A(`fchip ${$T(v.f?.cmt?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.cmt?.open} onClick={v.f?.cmt?.toggle}>
                <span className="k">
                  Bình luận
                </span>
                {$B(v.f?.cmt?.on) && (
                  <>
                    {": "}{$T(v.f?.cmt?.value)}
                    <span className="fx" role="button" aria-label="Bỏ lọc Bình luận" onClick={v.f?.cmt?.clear}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </span>
                  </>
                )}
                {$B(v.f?.cmt?.off) && (
                  <>
                    <span className="ms" aria-hidden="true">
                      expand_more
                    </span>
                  </>
                )}
              </button>
              {" "}
              {$B(v.f?.cmt?.open) && (
                <>
                  {" "}
                  <div className="fback" onClick={v.closeMenus}></div>
                  {" "}
                  <div className="fmenu" role="listbox" aria-label="Bình luận">
                    {" "}
                    {$L(v.f?.cmt?.opts).map((o, i_o) => (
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
              <button className={$A(`fchip ${$T(v.f?.img?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.img?.open} onClick={v.f?.img?.toggle}>
                <span className="k">
                  Ảnh
                </span>
                {$B(v.f?.img?.on) && (
                  <>
                    {": "}{$T(v.f?.img?.value)}
                    <span className="fx" role="button" aria-label="Bỏ lọc Ảnh" onClick={v.f?.img?.clear}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </span>
                  </>
                )}
                {$B(v.f?.img?.off) && (
                  <>
                    <span className="ms" aria-hidden="true">
                      expand_more
                    </span>
                  </>
                )}
              </button>
              {" "}
              {$B(v.f?.img?.open) && (
                <>
                  {" "}
                  <div className="fback" onClick={v.closeMenus}></div>
                  {" "}
                  <div className="fmenu" role="listbox" aria-label="Ảnh">
                    {" "}
                    {$L(v.f?.img?.opts).map((o, i_o) => (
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
              <button className={$A(`fchip ${$T(v.f?.rep?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.rep?.open} onClick={v.f?.rep?.toggle}>
                <span className="k">
                  Phản hồi
                </span>
                {$B(v.f?.rep?.on) && (
                  <>
                    {": "}{$T(v.f?.rep?.value)}
                    <span className="fx" role="button" aria-label="Bỏ lọc Phản hồi" onClick={v.f?.rep?.clear}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </span>
                  </>
                )}
                {$B(v.f?.rep?.off) && (
                  <>
                    <span className="ms" aria-hidden="true">
                      expand_more
                    </span>
                  </>
                )}
              </button>
              {" "}
              {$B(v.f?.rep?.open) && (
                <>
                  {" "}
                  <div className="fback" onClick={v.closeMenus}></div>
                  {" "}
                  <div className="fmenu" role="listbox" aria-label="Phản hồi">
                    {" "}
                    {$L(v.f?.rep?.opts).map((o, i_o) => (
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
          <div className="kp">
            {" "}
            <div className="kc">
              <span className="kh">
                <span className="ms" aria-hidden="true">
                  reviews
                </span>
                Tổng đánh giá
              </span>
              <span className="kv">
                {$T(v.k?.total)}
              </span>
              <span className="ks">
                Trong khoảng ngày đã chọn
              </span>
            </div>
            {" "}
            <div className="kc">
              <span className="kh">
                <span className="ms" aria-hidden="true">
                  star
                </span>
                Điểm trung bình
              </span>
              <span className="kv">
                {$T(v.k?.avg)}
                <span style={$css("font: 400 14px/20px var(--font-plain); color: var(--on-surface-variant);")}>
                  {" / 5"}
                </span>
              </span>
              <span className="ks">
                {$T(v.k?.avgSub)}
              </span>
            </div>
            {" "}
            <div className="kc">
              <span className="kh">
                <span className="ms" aria-hidden="true">
                  sentiment_satisfied
                </span>
                Tỷ lệ hài lòng
              </span>
              <span className="kv">
                {$T(v.k?.happy)}
              </span>
              <span className="ks">
                Đánh giá từ 4 sao trở lên
              </span>
            </div>
            {" "}
            <button className={$A(v.k?.badCls)} onClick={v.k?.pickBad} aria-pressed={v.k?.badOn}>
              <span className="kh">
                <span className="ms" aria-hidden="true">
                  warning
                </span>
                Đánh giá 1 – 2 sao
              </span>
              <span className="kv">
                {$T(v.k?.bad)}
              </span>
              <span className="ks">
                {$T(v.k?.badSub)}
              </span>
            </button>
            {" "}
            <button className={$A(v.k?.imgCls)} onClick={v.k?.pickImg} aria-pressed={v.k?.imgOn}>
              <span className="kh">
                <span className="ms" aria-hidden="true">
                  photo_library
                </span>
                Có kèm ảnh
              </span>
              <span className="kv">
                {$T(v.k?.img)}
              </span>
              <span className="ks">
                Bấm để lọc đánh giá có ảnh
              </span>
            </button>
            {" "}
          </div>
          {" "}
          <div className="row2">
            {" "}
            <section className="pn" aria-labelledby="p-dist">
              {" "}
              <div className="pn-h">
                <h2 id="p-dist">
                  Phân bố theo số sao
                </h2>
                <span className="sp"></span>
                <span className="s">
                  Bấm 1 dòng để lọc
                </span>
              </div>
              {" "}
              <div className="dist">
                {" "}
                <div className="avgbox">
                  <b>
                    {$T(v.k?.avg)}
                  </b>
                  <span className="stars" role="img" aria-label={`Trung bình ${$T(v.k?.avg)} sao`}>
                    {$L(v.k?.avgStars).map((s, i_s) => (
                      <React.Fragment key={i_s}>
                        <span className={$A(s?.cls)}>
                          <span className="ms" aria-hidden="true">
                            star
                          </span>
                        </span>
                      </React.Fragment>
                    ))}
                  </span>
                  <span>
                    {$T(v.k?.total)}{" đánh giá"}
                  </span>
                </div>
                {" "}
                <div className="sbars">
                  {$L(v.dist).map((d, i_d) => (
                    <React.Fragment key={i_d}>
                      <button className={$A(d?.cls)} aria-pressed={d?.on} onClick={d?.pick}>
                        <span className="n">
                          {$T(d?.s)}
                          <span className="ms" aria-hidden="true">
                            star
                          </span>
                        </span>
                        <span className="tk">
                          <i style={$css(d?.w)}></i>
                        </span>
                        <span className="c">
                          {$T(d?.n)}
                        </span>
                        <span className="p">
                          {$T(d?.p)}
                        </span>
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className="pn" aria-labelledby="p-tag">
              {" "}
              <div className="pn-h">
                <h2 id="p-tag">
                  Phản hồi nổi bật
                </h2>
                <span className="sp"></span>
                <span className="s">
                  Bấm tag để lọc
                </span>
              </div>
              {" "}
              <div className="tags">
                {$L(v.tags).map((t, i_t) => (
                  <React.Fragment key={i_t}>
                    <button className={$A(t?.cls)} aria-pressed={t?.on} onClick={t?.pick}>
                      {$T(t?.name)}
                      <em>
                        ×{$T(t?.n)}
                      </em>
                    </button>
                  </React.Fragment>
                ))}
              </div>
              {" "}
              <div style={$css("display: flex; align-items: center; gap: 12px;")}>
                <span className="s" style={$css("font: 500 12px/16px var(--font-plain); color: var(--on-surface-variant);")}>
                  Số đánh giá theo ngày
                </span>
                <span className="lg2">
                  <i style={$css("background: var(--primary);")}></i>
                  3 – 5 sao
                </span>
                <span className="lg2">
                  <i style={$css("background: var(--error);")}></i>
                  1 – 2 sao
                </span>
              </div>
              {" "}
              <div className="trend">
                {$L(v.trend).map((t, i_t) => (
                  <React.Fragment key={i_t}>
                    <div className="tr" data-tip={$A(t?.tip)}>
                      <div className="bx" style={$css(t?.h)}>
                        <i className="g" style={$css(t?.g)}></i>
                        <i className="r" style={$css(t?.r)}></i>
                      </div>
                      <span>
                        {$T(t?.x)}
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
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <div style={$css("display: flex; align-items: center; gap: 10px;")}>
              <h2 id="t-list" style={$css("margin: 0; font: 600 15px/22px var(--font-plain);")}>
                Danh sách đánh giá
              </h2>
              <span style={$css("font: 400 13px/18px var(--font-plain); color: var(--on-surface-variant);")}>
                {$T(v.total)}{" kết quả · mới nhất trước"}
              </span>
              <span style={$css("flex: 1;")}></span>
              <button className="m-btn ghost" onClick={v.openTpl}>
                <span className="ms" aria-hidden="true">
                  edit_note
                </span>
                Mẫu phản hồi
              </button>
            </div>
            {" "}
            {$B(v.bulkOn) && (
              <>
                <div className="bulk">
                  <span>
                    {"Đã chọn "}{$T(v.selN)}{" đánh giá"}
                  </span>
                  <button className="m-btn text" onClick={v.clearSel} style={$css("height: 32px;")}>
                    Bỏ chọn
                  </button>
                  <span className="sp"></span>
                  <button className="m-btn filled" onClick={v.replyBulk}>
                    <span className="ms" aria-hidden="true">
                      send
                    </span>
                    Phản hồi hàng loạt
                  </button>
                </div>
              </>
            )}
            {" "}
            <div className="scroll-x">
              {" "}
              <table className="m-table dg-table">
                <thead>
                  <tr>
                    <th style={$css("width: 36px;")}>
                      <input type="checkbox" className="cb" checked={$B(v.allSel)} onChange={v.toggleAll} aria-label="Chọn tất cả đánh giá trên trang" />
                    </th>
                    <th>
                      Thời gian gửi
                    </th>
                    <th>
                      Thời điểm
                    </th>
                    <th>
                      Chuyến
                    </th>
                    <th>
                      Đánh giá
                    </th>
                    <th>
                      Nội dung
                    </th>
                    <th>
                      Khách
                    </th>
                    <th>
                      Ảnh
                    </th>
                    <th>
                      Phản hồi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$L(v.rows).map((r, i_r) => (
                    <React.Fragment key={i_r}>
                      <tr className={$A(r?.cls)}>
                        <td>
                          <input type="checkbox" className="cb" checked={$B(r?.checked)} onChange={r?.toggle} aria-label={`Chọn đánh giá của ${$T(r?.phone)}`} />
                        </td>
                        <td>
                          {$T(r?.time)}
                          <span className="sub">
                            {$T(r?.date)}
                          </span>
                          {$B(r?.hasTimes) && (
                            <>
                              <span className="when">
                                {"Lần "}{$T(r?.times)}
                              </span>
                            </>
                          )}
                        </td>
                        <td>
                          <span className={$A(r?.whenCls)}>
                            {$T(r?.when)}
                          </span>
                        </td>
                        <td>
                          <span className="main">
                            {$T(r?.route)}
                          </span>
                          <span className="sub">
                            {$T(r?.trip)}
                          </span>
                        </td>
                        <td>
                          <span className="stars" role="img" aria-label={`${$T(r?.star)} sao`}>
                            {$L(r?.stars).map((s, i_s) => (
                              <React.Fragment key={i_s}>
                                <span className={$A(s?.cls)}>
                                  <span className="ms" aria-hidden="true">
                                    star
                                  </span>
                                </span>
                              </React.Fragment>
                            ))}
                          </span>
                        </td>
                        <td className="wr">
                          {$B(r?.hasTags) && (
                            <>
                              <span className="tags">
                                {$L(r?.tags).map((t, i_t) => (
                                  <React.Fragment key={i_t}>
                                    <span className={$A(t?.cls)}>
                                      {$T(t?.name)}
                                    </span>
                                  </React.Fragment>
                                ))}
                              </span>
                            </>
                          )}
                          {$B(r?.hasCmt) && (
                            <>
                              <span className="cmt">
                                {$T(r?.cmt)}
                              </span>
                            </>
                          )}
                          {$B(r?.empty) && (
                            <>
                              <span className="none">
                                Không có nội dung
                              </span>
                            </>
                          )}
                        </td>
                        <td>
                          {$T(r?.phone)}
                          <span className="sub">
                            {$T(r?.code)}
                          </span>
                        </td>
                        <td>
                          {$B(r?.hasImg) && (
                            <>
                              <span className="ph">
                                <span className="ms" aria-hidden="true">
                                  image
                                </span>
                                {$T(r?.img)}{" ảnh"}
                              </span>
                            </>
                          )}
                          {$B(r?.noImg) && (
                            <>
                              <span className="none">
                                —
                              </span>
                            </>
                          )}
                        </td>
                        <td>
                          {$B(r?.replied) && (
                            <>
                              <span className="done" title={$A(r?.replyTxt)}>
                                <span className="ms" aria-hidden="true">
                                  check_circle
                                </span>
                                Đã phản hồi
                              </span>
                            </>
                          )}
                          {$B(r?.notReplied) && (
                            <>
                              <button className="rep" onClick={r?.reply}>
                                <span className="ms" aria-hidden="true">
                                  chat
                                </span>
                                Phản hồi
                              </button>
                            </>
                          )}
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
                  Không có đánh giá nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  {"Hiển thị "}{$T(v.from)}–{$T(v.to)}{" trên "}{$T(v.total)}{" đánh giá"}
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
          {$B(v.rp?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="rp-t" style={$css("max-width: 560px;")}>
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    <h2 id="rp-t" style={$css("flex: 1; margin: 0;")}>
                      {$T(v.rp?.title)}
                    </h2>
                    <button className="m-row-del" aria-label="Đóng" onClick={v.rp?.close}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                  {" "}
                  {$B(v.rp?.single) && (
                    <>
                      <div className="quote">
                        <span className="m">
                          {$T(v.rp?.meta)}
                        </span>
                        {$T(v.rp?.quote)}
                      </div>
                    </>
                  )}
                  {" "}
                  <div className="m-field">
                    <label>
                      Mẫu phản hồi
                    </label>
                    <div className="tpl">
                      {$L(v.rp?.tpls).map((t, i_t) => (
                        <React.Fragment key={i_t}>
                          <button onClick={t?.use}>
                            {$T(t?.label)}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  {" "}
                  <div className="m-field">
                    <label htmlFor="rp-x">
                      Nội dung gửi khách
                    </label>
                    <textarea id="rp-x" value={$T(v.rp?.text)} onInput={v.rp?.onText} placeholder="Nhập nội dung phản hồi…" onChange={$noop} />
                    {$B(v.rp?.errOn) && (
                      <>
                        <span className="sup" style={$css("color: var(--error);")}>
                          Nhập nội dung phản hồi
                        </span>
                      </>
                    )}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    <button className="m-btn ghost" onClick={v.rp?.close}>
                      Huỷ
                    </button>
                    <button className="m-btn filled" onClick={v.rp?.send}>
                      <span className="ms" aria-hidden="true">
                        send
                      </span>
                      {$T(v.rp?.sendTxt)}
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
          {$B(v.tp?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="tp-t" style={$css("max-width: 560px;")}>
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    <h2 id="tp-t" style={$css("flex: 1; margin: 0;")}>
                      Mẫu phản hồi
                    </h2>
                    <button className="m-row-del" aria-label="Đóng" onClick={v.tp?.close}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                  {" "}
                  {$L(v.tp?.items).map((t, i_t) => (
                    <React.Fragment key={i_t}>
                      <div className="m-field">
                        <label>
                          {$T(t?.label)}
                        </label>
                        <textarea style={$css("min-height: 64px;")} value={$T(t?.text)} onInput={t?.onText} onChange={$noop} />
                      </div>
                    </React.Fragment>
                  ))}
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    <button className="m-btn filled" onClick={v.tp?.close}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      Xong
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
