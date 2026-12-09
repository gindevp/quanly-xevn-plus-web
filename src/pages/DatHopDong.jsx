// Đặt hợp đồng — chuyển từ DatHopDong.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './DatHopDong.css?raw';
import AppNav from './AppNav.jsx';

const PEOPLE = [
  ['Nguyễn Thu Hà','0912 *** 381','VP Nam Định','Big C Thăng Long','Đã chuyển khoản','success','Tổng đài X.E','','Mang 1 vali lớn'],
  ['Trần Văn Minh','0983 *** 120','Ngã tư Hoà Vượng','Big C Thăng Long','Chưa nhận chuyển khoản','warning','Tổng đài X.E','',''],
  ['Lê Thị Hồng','0868 *** 774','VP Nam Định','Cầu Giấy','Đại lý đã thu','success','Đại lý Mỹ Lộc','Đặt hộ: Lê Văn Hải · 0904 *** 118',''],
  ['Phạm Quốc Bảo','0904 *** 552','Mỹ Lộc','Big C Thăng Long','Văn phòng đã thu','success','Tổng đài X.E','','Gọi trước 15 phút'],
  ['Đỗ Mai Anh','0355 *** 908','VP Nam Định','Mỹ Đình','Lái xe thu tiền mặt','success','Tổng đài X.E','Đặt hộ: Đỗ Văn Tùng · 0912 *** 004','Đi cùng 1 trẻ em'],
  ['Hoàng Đức Long','0977 *** 216','Ngã tư Hoà Vượng','Cầu Giấy','Đã chuyển khoản','success','Tổng đài X.E','',''],
  ['Vũ Thị Lan','0389 *** 445','Lộc Hạ','Big C Thăng Long','Đã chuyển khoản','success','Đại lý Hoà Vượng','',''],
  ['Bùi Văn Tú','0936 *** 027','VP Nam Định','Mỹ Đình','Chưa nhận chuyển khoản','warning','Tổng đài X.E','','Đón tại cổng chợ'],
  ['Ngô Thanh Thảo','0961 *** 330','Mỹ Lộc','Cầu Giấy','Văn phòng đã thu','success','Tổng đài X.E','',''],
  ['Đinh Công Sơn','0847 *** 672','Lộc Hạ','Big C Thăng Long','Lái xe thu tiền mặt','success','Tổng đài X.E','Đặt hộ: Đinh Thị Hoa · 0386 *** 551',''],
  ['Trịnh Văn Hải','0912 *** 207','VP Nam Định','Big C Thăng Long','Đã chuyển khoản','success','Tổng đài X.E','',''],
  ['Lương Thị Nga','0975 *** 618','Mỹ Lộc','Mỹ Đình','Chưa nhận chuyển khoản','warning','Vexere','',''],
  ['Cao Minh Tuấn','0388 *** 940','Ngã tư Hoà Vượng','Big C Thăng Long','Đã chuyển khoản','success','Tổng đài X.E','','Gọi khi tới ngã tư'],
  ['Phan Thu Trang','0866 *** 115','VP Nam Định','Cầu Giấy','Văn phòng đã thu','success','Tổng đài X.E','',''],
  ['Phan Văn Khoa','0866 *** 116','VP Nam Định','Cầu Giấy','Văn phòng đã thu','success','Tổng đài X.E','',''],
  ['Đặng Hữu Phước','0934 *** 452','Lộc Hạ','Mỹ Đình','Lái xe thu tiền mặt','success','Tổng đài X.E','',''],
  ['Mai Thị Hạnh','0357 *** 803','Mỹ Lộc','Big C Thăng Long','Đại lý đã thu','success','Đại lý Mỹ Lộc','',''],
  ['Tạ Quang Vinh','0904 *** 321','VP Nam Định','Mỹ Đình','Đã chuyển khoản','success','Vexere','',''],
  ['Hồ Ngọc Lan','0979 *** 664','Ngã tư Hoà Vượng','Cầu Giấy','Lái xe thu tiền mặt','success','Tổng đài X.E','',''],
  ['Kiều Văn Đạt','0389 *** 057','Lộc Hạ','Big C Thăng Long','Đã chuyển khoản','success','Tổng đài X.E','',''],
  ['Nghiêm Thị Thu','0868 *** 290','VP Nam Định','Big C Thăng Long','Lái xe thu tiền mặt','success','Tổng đài X.E','',''],
  ['Lâm Gia Bảo','0915 *** 733','Mỹ Lộc','Cầu Giấy','Đã chuyển khoản','success','Vexere','','']
];
const EXTRA = {
  'Nguyễn Thu Hà': { year: 1994, staff: 'Nguyễn Thị Lan' },
  'Trần Văn Minh': { year: 1988, staff: 'Trần Thị Mai Hương' },
  'Lê Thị Hồng': { year: 1979, staff: 'Nguyễn Thị Lan' },
  'Phạm Quốc Bảo': { year: 1991, staff: 'Trần Thị Mai Hương', group: 'N2' },
  'Đỗ Mai Anh': { year: 1996, staff: 'Nguyễn Thị Lan', child: 'Đỗ Bảo Ngọc 2021' },
  'Hoàng Đức Long': { year: 1985, staff: 'Trần Thị Mai Hương', group: 'N2' },
  'Vũ Thị Lan': { year: 1999, staff: 'Nguyễn Thị Lan' },
  'Bùi Văn Tú': { year: 1972, staff: 'Trần Thị Mai Hương' },
  'Ngô Thanh Thảo': { year: 2001, staff: 'Nguyễn Thị Lan' },
  'Đinh Công Sơn': { year: 1990, staff: 'Trần Thị Mai Hương' },
  'Phạm Hải Yến': { year: 2000, staff: 'Trần Thị Mai Hương', group: 'N1', child: 'Gia Huy 2022', amount: 150000 },
  'Phan Thu Trang': { year: 1993, staff: 'Nguyễn Thị Lan', group: 'N3' },
  'Phan Văn Khoa': { year: 1990, staff: 'Nguyễn Thị Lan', group: 'N3' },
  'Phạm Minh Đức': { year: 1998, staff: 'Trần Thị Mai Hương', group: 'N1', amount: 150000 }
};
const CASE = [
  ['Phạm Hải Yến','0965356235','KS White Palace đường Phạm Thế Hiển','Số 04 Thọ Tháp, phường Cầu Giấy, HN','Chưa nhận chuyển khoản','warning','Vexere','','Khách không muốn ngồi hàng cuối','23653625','17-case-1'],
  ['Phạm Minh Đức','0965356236','KS White Palace đường Phạm Thế Hiển','Số 04 Thọ Tháp, phường Cầu Giấy, HN','Lái xe thu tiền mặt','success','Vexere','','-','23653626','17-case-2']
];
const VEH = [['29E03223','Phạm Thanh Bình','0862 323 677',11],['29E03207','Phạm Văn Vũ','0916 796 662',9],['29E03463','Trần Đình Thắng','0362 532 585',11],['29E03468','Nguyễn Thế Anh','0898 745 130',9],['29B30595','Trần Ngọc Ánh','-',11]];
const PAYS = [['receipt','Lái xe thu tiền mặt','Lái xe thu tiền mặt','success'],['account_balance','Chuyển khoản','Chưa nhận chuyển khoản','warning'],['storefront','Đại lý đã thu','Đại lý đã thu','success'],['home_work','Văn phòng đã thu','Văn phòng đã thu','success']];
const LOTS = ['GA - NĐ','NĐ - GA','NĐ - HĐ','HĐ - NĐ','NĐ - BC','BC - NĐ'];
const DEF = 11;

const SLOTS = ['05:00','06:00','06:30','07:00','07:30','08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00'];
function buildHour(h, lotIdx) {
  const i = h, label = SLOTS[h];
  const n = (i * 7 + lotIdx) % 6 === 0 ? 0 : 1 + ((i * 5 + lotIdx) % 3);
  const trips = [];
  let pi = (i * 7 + lotIdx * 3) % PEOPLE.length;
  for (let t = 0; t < n; t++) {
    const assigned = (i + t + lotIdx) % 4 !== 3;
    const v = VEH[(i + t * 2 + lotIdx) % VEH.length];
    const seats = assigned ? v[3] : DEF;
    const cnt = assigned ? Math.min(seats, 3 + (i * 3 + t * 5 + lotIdx) % (seats - 1)) : 0;
    const rows = [];
    for (let k = 0; k < cnt; k++) { rows.push(PEOPLE[pi % PEOPLE.length].concat(['VE' + (930900 + i * 40 + t * 12 + k), h + '-' + t + '-' + k])); pi++; }
    trips.push({ assigned, v, seats, time: label, code: String(930970 + i * 9 + t), rows, open: (t + i) % 5 !== 4 });
  }
  if (label === '17:00') {
    const mk = (cnt, off) => { const r = []; for (let k = 0; k < cnt; k++) r.push(PEOPLE[(off + k) % PEOPLE.length].concat(['VE' + (930970 + off * 10 + k), '17-' + off + '-' + k])); return r; };
    trips.length = 0;
    trips.push({ assigned: true, v: VEH[0], seats: 11, time: '17:00', code: '930970', rows: CASE.concat(mk(8, 0)), open: true });
    trips.push({ assigned: true, v: VEH[1], seats: 9, time: '17:00', code: '930971', rows: mk(9, 10), open: false });
    trips.push({ assigned: false, v: VEH[2], seats: DEF, time: '17:00', code: '930972', rows: [], open: true });
    return { h, hour: label, gold: 2, trips, wait: [] };
  }
  const waitN = 0;
  const wait = [];
  for (let k = 0; k < waitN; k++) { wait.push(PEOPLE[pi % PEOPLE.length].concat(['VE' + (931500 + i * 10 + k), h + '-w-' + k])); pi++; }
  const gold = n ? [0, 0, 1, 0, 2, 0, 0][(i * 3 + lotIdx) % 7] : 0;
  return { h, hour: label, trips, wait, gold };
}

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { hour: SLOTS.indexOf('17:00'), lot: 4, chot: {}, gone: {}, dlg: null, target: null, moveTo: null, toast: '', extra: {}, added: {}, edits: {}, exById: {}, bk: null, seq: 0, logs: {}, viewId: null, assign: {}, arr: null, prov: 'Nam Định', provOpen: false }; }
  renderVals() {
    const st = this.state;
    const fmt = v => v.toLocaleString('vi-VN').replace(/,/g, '.') + 'đ';
    const stamp = () => { const base = (this.props.now ?? '11:57').split(':').map(Number); this.tick = (this.tick || 0) + 1; const m = base[0] * 60 + base[1] + this.tick; const p = x => (x < 10 ? '0' : '') + x; return p(Math.floor(m / 60) % 24) + ':' + p(m % 60) + ' · 20/11/2026'; };
    const addLog = (logs, id, text) => Object.assign({}, logs, { [id]: [{ at: stamp(), who: 'admin', what: text }].concat(logs[id] || []) });
    const hours = SLOTS.map((_, si) => buildHour(si, st.lot));
    const live = rows => rows.filter(r => !st.gone[r[10]]).map(r => st.edits[r[10]] || r);
    const addedOf = x => st.added[x.h] || [];
    const stats = H => {
      const cap = H.trips.reduce((a, t) => a + t.seats, 0);
      const booked = H.trips.reduce((a, t) => a + live(t.rows).length, 0) + live(H.wait).length + live(addedOf(H)).length + (st.extra[H.h] || 0);
      return { cap, booked, left: Math.max(0, cap - booked) };
    };
    const NOW = this.props.now ?? '11:57';
    const isPast = x => x.hour < NOW;
    const SEL = (hours[st.hour].trips.length ? hours[st.hour] : (hours.find(x => x.trips.length && !isPast(x)) || hours.find(x => x.trips.length))).h;
    const slots = hours.filter(x => x.trips.length).map(H => {
      const s = stats(H), n = H.trips.length;
      const none = n === 0, past = isPast(H);
      return {
        hasFree: !past && !none, hour: H.hour, gold: H.gold, hasGold: H.gold > 0, trips: none ? 'Không có xe' : n + ' xe',
        free: none || past ? '' : (s.left ? 'còn ' + s.left : 'hết chỗ'),
        pct: s.cap ? Math.round(s.booked * 100 / s.cap) : 0,
        cls: (none ? 'none ' : '') + (past && !none ? 'past ' : '') + (s.cap && !s.left && !past ? 'full ' : '') + (H.h === SEL ? 'on' : ''),
        sel: H.h === SEL ? 'true' : 'false',
        aria: 'Khung ' + H.hour + (past ? ', đã chạy' : '') + (none ? ', không có xe' : ', ' + n + ' xe, còn ' + s.left + ' trên ' + s.cap + ' chỗ') + (H.gold ? ', có ' + H.gold + ' slot vé vàng' : ''),
        pick: () => { if (!none) this.setState({ hour: H.h, bsel: {} }); }
      };
    });
    const H = hours[st.hour].trips.length ? hours[st.hour] : (hours.find(x => x.trips.length && !isPast(x)) || hours.find(x => x.trips.length));
    const S = stats(H);
    const toRow = (r, seat, trip) => {
      const id = r[10], done = !!st.chot[id], ex = st.exById[id] || EXTRA[r[0]] || {};
      return {
        name: r[0], phone: r[1], from: r[2], to: r[3], pay: r[4], payCls: r[5], source: r[6], booker: r[7], hasBooker: !!r[7], note: r[8] || '-', hasNote: !!r[8] && r[8] !== '-', code: r[9],
        amount: fmt(ex.amount || 160000), priceTxt: fmt((ex.amount || 160000) - (ex.fee || 0)), feeTxt: ex.fee ? fmt(ex.fee) : '-', year: ex.year || '', staff: ex.staff || '-',
        hasGroup: !!ex.group, group: ex.group || '', hasChild: !!ex.child, child: ex.child || '',
        hasSeat: !!seat, seat: seat ? (seat < 10 ? '0' : '') + seat : '', tel: 'tel:' + r[1].replace(/[^0-9]/g, ''),
        chotCls: done ? 'done' : '', chotPressed: done ? 'true' : 'false', chotIcon: done ? 'check_circle' : 'how_to_reg', chotLabel: done ? 'Đã lên xe' : 'Chốt',
        id, trip: trip ? (trip.assigned ? trip.v[0] + ' · ' + trip.v[1] : 'Chưa gán xe') : 'Chưa xếp xe', tripCode: trip ? trip.code : '-',
        view: () => this.setState({ dlg: 'view', viewId: id }),
        groupTxt: ex.group || '-', childTxt: ex.child || '-', bookerTxt: r[7] ? r[7].replace(/^Đặt hộ: /, '') : '-',
        toggleChot: () => this.setState({ chot: Object.assign({}, st.chot, { [id]: !done }) }),
        cancel: () => this.setState({ dlg: 'cancel', target: { ids: [id], list: [{ id, code: r[9], name: r[0], phone: r[1] }] } }),
        move: () => this.setState({ dlg: 'move', moveTo: null, target: { ids: [id], list: [{ id, code: r[9], name: r[0], phone: r[1] }] } }),
        checked: !!(st.bsel || {})[id], rowCls: (st.bsel || {})[id] ? 'rsel' : '', ptCls: '',
        toggleSel: () => this.setState({ bsel: Object.assign({}, this.state.bsel || {}, { [id]: !(this.state.bsel || {})[id] }) }),
        edit: () => this.setState({ dlg: 'book', bk: { editId: id, editRow: r, n: 1, cur: 0, err: false,
          guests: [{ phone: r[1], name: r[0], year: String(ex.year || ''), from: r[2], to: r[3], note: r[8] === '-' ? '' : r[8], hasChild: !!ex.child, childName: ex.child ? ex.child.replace(/\s\d{4}$/, '') : '', childYear: ex.child ? (ex.child.match(/\d{4}$/) || [''])[0] : '', fee: String(ex.fee || 0) }],
          src: r[6] === 'Đại lý Mỹ Lộc' || r[6] === 'Đại lý Hoà Vượng' ? 'Đại lý' : r[6], proxy: !!r[7], proxyName: r[7] ? r[7].replace(/^Đặt hộ: /, '').split(' · ')[0] : '', proxyPhone: r[7] ? (r[7].split(' · ')[1] || '') : '',
          pay: Math.max(0, PAYS.findIndex(p => p[2] === r[4] || (r[4] === 'Đã chuyển khoản' && p[1] === 'Chuyển khoản'))), price: String((ex.amount || 160000) - (ex.fee || 0)), group: ex.group || '' } })
      };
    };
    const WAIT = H.trips.length;
    const rawAll = []; H.trips.forEach((t, i) => t.rows.forEach(r => rawAll.push([r, i]))); H.wait.concat(addedOf(H)).forEach(r => rawAll.push([r, WAIT]));
    const posOf = (r, orig) => (st.assign[r[10]] !== undefined ? st.assign[r[10]] : orig);
    const bucketRaw = []; for (let i = 0; i <= WAIT; i++) bucketRaw.push([]);
    rawAll.forEach(([r, o]) => bucketRaw[posOf(r, o)].push(r));
    // Sơ đồ 11 ghế: 3 hàng căn trái — 4 · 4 · 3
    // Sơ đồ theo số chỗ của xe (khai báo ở Phương tiện): 4 ghế mỗi hàng, xe ≤ 9 chỗ 3 ghế mỗi hàng
    const layoutOf = n => { const per = n <= 9 ? 3 : 4, out = []; for (let i = 1; i <= n; i += per) out.push(Array.from({ length: Math.min(per, n - i + 1) }, (_, k) => i + k)); return out; };
    // Ghế vé vàng của khung: 17:00 có 1 ghế đã đặt (01) và 1 ghế còn trống (11) trên xe đầu; khung khác lấy các ghế đầu của xe đầu
    const goldSeats = gi => gi !== 0 || !H.gold ? [] : (H.hour === '17:00' ? [1, 11] : Array.from({ length: H.gold }, (_, k) => k + 1));
    const stopE = e => { if (e && e.stopPropagation) e.stopPropagation(); };
    // Mỗi vé gắn với 1 ghế cụ thể (seatOf); vé cũ chưa có số ghế thì lấp lần lượt các ghế còn trống
    const seatMap = (rows, nSeat) => { const m = {}, so = st.seatOf || {}, used = new Set(); rows.forEach(r => { const x = so[r.id]; if (x && x <= nSeat && !m[x]) { m[x] = r; used.add(r); } }); let c = 1; rows.forEach(r => { if (used.has(r)) return; while (m[c]) c++; if (c <= nSeat) m[c] = r; }); return m; };
    const seatCols = (rows, gi, nSeat) => { const sm = seatMap(rows, nSeat), t = H.trips[gi], freeL = []; for (let x = 1; x <= nSeat; x++) if (!sm[x]) freeL.push(x); return layoutOf(nSeat).map(col => ({ cells: col.map(c => {
      if (c === 'drv') return { cls: 'seat drv', isDriver: true, title: 'Tài xế' };
      if (c === 'blank') return { cls: 'seat blank' };
      if (c === 'aisle') return { cls: 'seat aisle', isAisle: true };
      const r = sm[c], num = (c < 10 ? '0' : '') + c, gold = goldSeats(gi).indexOf(c) >= 0;
      const lk = !!(st.locked || {})[t.code];
      if (!r && lk) return { cls: 'seat free lk' + (gold ? ' gold-seat' : ''), isFree: true, isGold: gold, num, freeIcon: 'lock', freeText: '', title: 'Ghế ' + num + ' – chuyến đã khoá, không nhận đặt vé', click: () => showToast('Chuyến ' + t.code + ' đã khoá, mở khoá để đặt vé') };
      if (!r) return { cls: 'seat free' + (gold ? ' gold-seat' : ''), isFree: true, isGold: gold, num, freeIcon: 'add', freeText: '', title: 'Ghế ' + num + (gold ? ' – vé vàng còn trống' : ' trống') + ' – bấm để đặt vé', click: () => this.setState({ dlg: 'book', bk: { seat: { gi, bus: t.assigned ? t.v[0] : 'Chưa gán xe', free: [c].concat(freeL.filter(x => x > c), freeL.filter(x => x < c)) }, editId: null, n: 1, cur: 0, err: false, guests: [blankGuest()], src: 'Tổng đài X.E', proxy: false, proxyName: '', proxyPhone: '', pay: 0, price: '160000', group: '' } }) };
      const paid = r.payCls !== 'warning';
      return Object.assign({}, r, { paidText: paid ? 'Đã TT' : 'Chưa TT', paidCls: paid ? 'paid' : 'unpaid', cls: 'seat taken' + (r.checked ? ' on' : '') + r.ptCls + (gold ? ' gold-seat' : ''), isTaken: true, isGold: gold, num,
        title: 'Ghế ' + num + (gold ? ' (vé vàng)' : '') + ' · ' + r.name + ' · ' + r.from + ' → ' + r.to + ' · ' + r.pay,
        click: r.view,
        edit: e => { stopE(e); r.edit(); }, move: e => { stopE(e); r.move(); }, cancel: e => { stopE(e); r.cancel(); } });
    }) })); };
    const groups = H.trips.map((t, gi) => {
      const rows = live(bucketRaw[gi]).map((r, k) => toRow(r, k + 1, t)), n = rows.length;
      return {
        isTrip: true, isWait: false, openHist: () => this.setState({ dlg: 'hist', histIdx: gi }),
        locked: !!(st.locked || {})[t.code], menuOpen: st.menu === t.code, menuExp: st.menu === t.code ? 'true' : 'false',
        toggleMenu: () => this.setState({ menu: this.state.menu === t.code ? null : t.code }), closeMenu: () => this.setState({ menu: null }),
        warn: () => this.setState({ menu: null, dlg: 'warn', xa: { gi, text: '', err: false } }),
        chotDone: !!(st.chotK || {})[t.code], chotN: ((st.chotK || {})[t.code] || {}).n, chotLabel: (st.chotK || {})[t.code] ? 'Chốt lại khách' : 'Chốt khách',
        chot: () => this.setState({ menu: null, dlg: 'chot', xa: { gi, actual: (st.chotK || {})[t.code] ? String(st.chotK[t.code].n) : '', err: false } }),
        noCall: n === 0, call: () => { if (!n) return; this.setState({ menu: null, dlg: 'call', xa: { gi } }); },
        noPrint: !t.assigned, printTip: t.assigned ? '' : 'Gán xe và lái xe trước khi in giấy đi đường',
        print: () => { if (!t.assigned) return; this.setState({ menu: null }); showToast('Đang in giấy đi đường xe ' + t.v[0] + ' · chuyến ' + t.code); },
        lock: () => this.setState({ menu: null, dlg: 'lock', xa: { gi } }),
        lockIcon: (st.locked || {})[t.code] ? 'lock_open' : 'lock', lockLabel: (st.locked || {})[t.code] ? 'Mở khoá chuyến' : 'Khoá chuyến', lockCls: (st.locked || {})[t.code] ? '' : 'dang',
        warns: ((st.warns || {})[t.code] || []).map((w, wi) => ({ text: w.text, at: w.at, remove: () => { const all = Object.assign({}, this.state.warns || {}); all[t.code] = (all[t.code] || []).filter((_, k) => k !== wi); this.setState({ warns: all }); showToast('Đã gỡ cảnh báo'); } })),
        icon: t.assigned ? 'airport_shuttle' : 'help',
        vcls: t.assigned ? '' : 'unset',
        title: t.assigned ? t.v[0] : 'Chưa gán xe',
        status: t.open ? 'Đang mở' : 'Đã khoá', stCls: t.open ? 'success' : 'warning',
        driver: t.assigned ? t.v[1] : '-', phone: t.assigned ? t.v[2] : '-', time: t.time, code: t.code,
        load: n + ' / ' + t.seats + (t.assigned ? ' khách' : ' khách · ' + DEF + ' chỗ mặc định'),
        pct: Math.round(n * 100 / t.seats),
        rows, hasRows: n > 0, hasList: false, empty: false, cols: seatCols(rows, gi, t.seats || 11), over: n > (t.seats || 11), overN: n - (t.seats || 11),
        emptyText: t.assigned ? 'Chưa có khách nào được xếp vào xe này.' : 'Chuyến chưa gán xe nên đang tính ' + DEF + ' chỗ mặc định. Chưa có khách được xếp.'
      };
    });
    const wrows = live(bucketRaw[WAIT]).map(r => toRow(r, 0, null));
    const tallyRows = (rows, k) => { const m = new Map(); rows.forEach(r => m.set(r[k], (m.get(r[k]) || 0) + 1)); return Array.from(m.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };
    groups.forEach(g => { g.pts = [['from', 'Đón', 'near_me'], ['to', 'Trả', 'location_on']].map(([k, label, icon]) => ({ label, icon,
      items: tallyRows(g.rows, k).map(([name, n]) => ({ name, n, title: (k === 'from' ? 'Đón tại ' : 'Trả tại ') + name + ': ' + n + ' khách' })) })); });
    const bsel = st.bsel || {};
    groups.forEach(g => {
      const ids = g.rows.map(r => r.id);
      g.allSel = ids.length > 0 && ids.every(i => bsel[i]);
      g.toggleAll = () => { const nb = Object.assign({}, this.state.bsel || {}); const on = !g.allSel; ids.forEach(i => { nb[i] = on; }); this.setState({ bsel: nb }); };
    });
    const allRowsNow = []; groups.forEach(g => g.rows.forEach(r => allRowsNow.push(r)));
    const selRows = allRowsNow.filter(r => bsel[r.id]);
    const T0 = st.target || { ids: [], list: [] };
    const target = Object.assign({}, T0, { n: T0.list.length, multi: T0.list.length > 1, single: T0.list.length === 1,
      code: T0.list[0] ? T0.list[0].code : '', name: T0.list[0] ? T0.list[0].name : '', phone: T0.list[0] ? T0.list[0].phone : '',
      names: T0.list.map(x => x.name).join(', ') });
    const moveOpts = hours.filter(x => x.h !== SEL && x.trips.length && !isPast(x)).map(x => {
      const s = stats(x), off = s.left < Math.max(1, (st.target && st.target.list ? st.target.list.length : 1));
      return { hour: x.hour, free: s.left < 1 ? 'Hết chỗ' : off ? 'Chỉ còn ' + s.left : 'Còn ' + s.left + ' chỗ', off, cls: st.moveTo === x.h ? 'on' : '', sel: st.moveTo === x.h ? 'true' : 'false', pick: () => this.setState({ moveTo: x.h }) };
    });
    const showToast = msg => { this.setState({ toast: msg }); clearTimeout(this.tt); this.tt = setTimeout(() => this.setState({ toast: '' }), 2600); };

    const blankGuest = () => ({ phone: '', name: '', year: '', from: '', to: '', note: '', fee: '0', hasChild: false, childName: '', childYear: '' });
    const b = st.bk;
    const setBk = patch => this.setState({ bk: Object.assign({}, this.state.bk, patch) });
    const setG = (k, val) => { const cur = this.state.bk; const gs = cur.guests.slice(); gs[cur.cur] = Object.assign({}, gs[cur.cur], { [k]: val }); this.setState({ bk: Object.assign({}, cur, { guests: gs }) }); };
    const REQ = ['phone', 'name', 'year', 'from', 'to'];
    const gErr = g => REQ.some(k => !String(g[k] || '').trim());
    let bk = { e: {}, g: blankGuest(), on: {}, tabs: [], pays: [] };
    if (b) {
      const g = b.guests[b.cur];
      const num = x => parseInt(String(x || '').replace(/\D/g, '') || '0', 10);
      const fee = b.guests.reduce((a, x) => a + num(x.fee), 0);
      const price = parseInt(String(b.price).replace(/\D/g, '') || '0', 10);
      const e = {}; REQ.forEach(k => { e[k] = b.err && !String(g[k] || '').trim() ? 'error' : ''; });
      const on = {}; Object.keys(blankGuest()).forEach(k => { on[k] = ev => setG(k, k === 'hasChild' ? ev.target.checked : ev.target.value); });
      bk = {
        title: b.editId ? 'Sửa vé ' + b.editRow[9] : 'Đặt vé' + (b.seat ? ' · ' + b.seat.bus + ' · ghế ' + b.seat.free.slice(0, b.n).map(x => (x < 10 ? '0' : '') + x).join(', ') : ''), isNew: !b.editId,
        n: b.n, multi: b.n > 1, cur: b.cur, g, e, on,
        guestLabel: b.n > 1 ? 'KHÁCH ' + (b.cur + 1) : 'KHÁCH HÀNG',
        groupHint: b.n > 1 ? 'Các khách sẽ được gắn chung một nhóm đi cùng' : 'Thêm khách nếu đi cùng nhóm',
        tabs: b.guests.map((x, i) => ({ label: 'Khách ' + (i + 1), cls: i === b.cur ? 'on' : '', sel: i === b.cur ? 'true' : 'false', err: b.err && gErr(x), pick: () => setBk({ cur: i }) })),
        inc: () => { const cur = this.state.bk; if (cur.n >= (cur.seat ? cur.seat.free.length : 11)) return; this.setState({ bk: Object.assign({}, cur, { n: cur.n + 1, guests: cur.guests.concat([blankGuest()]), cur: cur.n }) }); },
        dec: () => { const cur = this.state.bk; if (cur.n <= 1) return; this.setState({ bk: Object.assign({}, cur, { n: cur.n - 1, guests: cur.guests.slice(0, -1), cur: Math.min(cur.cur, cur.n - 2) }) }); },
        src: b.src, onSrc: ev => setBk({ src: ev.target.value }),
        proxy: b.proxy, onProxy: ev => setBk({ proxy: ev.target.checked }),
        proxyName: b.proxyName, onProxyName: ev => setBk({ proxyName: ev.target.value }),
        proxyPhone: b.proxyPhone, onProxyPhone: ev => setBk({ proxyPhone: ev.target.value }),
        pays: PAYS.map((p, i) => ({ icon: p[0], label: p[1], cls: i === b.pay ? 'on' : '', sel: i === b.pay ? 'true' : 'false', pick: () => setBk({ pay: i }) })),
        ticket: fmt(price * b.n), fee: fee ? fmt(fee) : '-', total: fmt(price * b.n + fee),
        price: b.price, onPrice: ev => setBk({ price: ev.target.value }),
        hasErr: b.err && b.guests.some(gErr),
        submitLabel: b.editId ? 'Lưu thay đổi' : 'Tạo vé', submitIcon: b.editId ? 'check' : 'confirmation_number',
        submit: () => {
          const cur = this.state.bk;
          const bad = cur.guests.findIndex(gErr);
          if (bad >= 0) { this.setState({ bk: Object.assign({}, cur, { err: true, cur: bad }) }); return; }
          const pay0 = PAYS[cur.pay], pay = cur.editId && cur.editRow[4] === 'Đã chuyển khoản' && pay0[1] === 'Chuyển khoản' ? [pay0[0], pay0[1], 'Đã chuyển khoản', 'success'] : pay0;
          const proxyTxt = cur.proxy && cur.proxyName.trim() ? 'Đặt hộ: ' + cur.proxyName.trim() + (cur.proxyPhone.trim() ? ' · ' + cur.proxyPhone.trim() : '') : '';
          const priceN = parseInt(String(cur.price).replace(/\D/g, '') || '0', 10);
          const mkRow = (g, code, id) => [g.name.trim(), g.phone.trim(), g.from.trim(), g.to.trim(), pay[2], pay[3], cur.src, proxyTxt, g.note.trim(), code, id];
          const mkEx = (g, grp) => ({ year: g.year.trim(), staff: 'admin', group: grp, child: g.hasChild && g.childName.trim() ? g.childName.trim() + (g.childYear.trim() ? ' ' + g.childYear.trim() : '') : '', amount: priceN + parseInt(String(g.fee || '').replace(/\D/g, '') || '0', 10), fee: parseInt(String(g.fee || '').replace(/\D/g, '') || '0', 10) });
          const exById = Object.assign({}, this.state.exById);
          if (cur.editId) {
            const g = cur.guests[0];
            const oldR = cur.editRow, oldEx = this.state.exById[cur.editId] || EXTRA[oldR[0]] || {};
            const newR = mkRow(g, oldR[9], cur.editId), newEx = mkEx(g, cur.group);
            const show = x => (x === undefined || x === null || x === '' || x === '-') ? '(trống)' : String(x);
            const money = x => fmt(x || 160000);
            const diffs = [
              ['Tên khách', oldR[0], newR[0]], ['SĐT', oldR[1], newR[1]], ['Năm sinh', String(oldEx.year || ''), String(newEx.year || '')],
              ['Điểm đón', oldR[2], newR[2]], ['Điểm trả', oldR[3], newR[3]], ['Ghi chú', oldR[8] === '-' ? '' : oldR[8], newR[8]],
              ['Trẻ em', oldEx.child || '', newEx.child || ''], ['Nguồn khách', oldR[6], newR[6]], ['Đặt hộ', (oldR[7] || '').replace(/^Đặt hộ: /, ''), (newR[7] || '').replace(/^Đặt hộ: /, '')],
              ['Thanh toán', oldR[4], newR[4]], ['Số tiền', money(oldEx.amount), money(newEx.amount)]
            ].filter(d => String(d[1] || '') !== String(d[2] || '')).map(d => 'Sửa ' + d[0].toLowerCase().replace('sđt', 'SĐT') + ': "' + show(d[1]) + '" → "' + show(d[2]) + '"');
            exById[cur.editId] = newEx;
            let elogs = this.state.logs; (diffs.length ? diffs : ['Lưu vé, không có thay đổi']).slice().reverse().forEach(t => { elogs = addLog(elogs, cur.editId, t); });
            this.setState({ dlg: null, bk: null, exById, logs: elogs, edits: Object.assign({}, this.state.edits, { [cur.editId]: mkRow(g, cur.editRow[9], cur.editId) }) });
            showToast(diffs.length ? 'Đã lưu ' + diffs.length + ' thay đổi cho vé ' + cur.editRow[9] : 'Vé ' + cur.editRow[9] + ' không có thay đổi');
          } else {
            const seq = this.state.seq + 1;
            const grp = cur.n > 1 ? 'N' + (2 + seq) : '';
            const rows = cur.guests.map((g, i) => { const id = 'new-' + seq + '-' + i; exById[id] = mkEx(g, grp); return mkRow(g, String(23653700 + seq * 10 + i), id); });
            const added = Object.assign({}, this.state.added, { [H.h]: (this.state.added[H.h] || []).concat(rows) });
            const assign = Object.assign({}, this.state.assign), seatOf = Object.assign({}, this.state.seatOf || {});
            const seatTxt = i => cur.seat ? ', ' + cur.seat.bus + ' ghế ' + (cur.seat.free[i] < 10 ? '0' : '') + cur.seat.free[i] : '';
            if (cur.seat) rows.forEach((r, i) => { assign[r[10]] = cur.seat.gi; seatOf[r[10]] = cur.seat.free[i]; });
            let logs = this.state.logs; const created = Object.assign({}, this.state.created);
            rows.forEach((r, i) => { logs = addLog(logs, r[10], 'Tạo vé khung ' + H.hour + ', lộ ' + LOTS[st.lot] + seatTxt(i) + ', ' + pay[2].toLowerCase()); created[r[10]] = true; });
            this.setState({ dlg: null, bk: null, exById, added, assign, seatOf, seq, logs, created });
            showToast('Đã tạo ' + rows.length + ' vé khung ' + H.hour + (cur.seat ? ' · ' + cur.seat.bus + ' ghế ' + cur.seat.free.slice(0, rows.length).map(x => (x < 10 ? '0' : '') + x).join(', ') : ''));
          }
        }
      };
    }
    const baseLog = r => {
      const ex = st.exById[r.id] || EXTRA[r.name] || {}, staff = ex.staff || 'admin';
      const seed = r.code.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
      const out = [];
      if (r.tripCode !== '-' && r.trip !== 'Chưa xếp xe') out.push({ at: '08:10 · 20/11/2026', who: 'Điều hành · Nguyễn Văn Tâm', what: 'Xếp khách vào xe ' + r.trip.split(' · ')[0] + ' (chuyến ' + r.tripCode + ')' });
      if (seed % 3 === 0) out.push({ at: '09:42 · 20/11/2026', who: staff, what: 'Sửa điểm trả: "Mỹ Đình" → "' + r.to + '"' });
      if (r.payCls === 'success' && r.pay === 'Đã chuyển khoản') out.push({ at: '19:05 · 19/11/2026', who: 'Kế toán · Lê Thu Trang', what: 'Xác nhận đã nhận chuyển khoản ' + r.amount });
      if (seed % 4 === 1) out.push({ at: '18:30 · 19/11/2026', who: staff, what: 'Thêm ghi chú: "' + (r.note === '-' ? 'Gọi trước khi đón' : r.note) + '"' });
      out.push({ at: '18:12 · 19/11/2026', who: staff + ' · ' + r.source, what: 'Tạo vé khung ' + H.hour + ', lộ ' + LOTS[st.lot] + ', ' + r.pay.toLowerCase() });
      return out;
    };
    const tkey = a => { const m = a.match(/(\d\d):(\d\d) · (\d\d)\/(\d\d)\/(\d{4})/); return m ? m[5] + m[4] + m[3] + m[1] + m[2] : ''; };
    const withEdits = rows => rows.map(r => st.edits[r[10]] || r);
    const ticketLog = rr => (st.logs[rr.id] || []).concat(st.created && st.created[rr.id] ? [] : baseLog(rr));
    const histGroup = (title, icon, rawRows, trip, meta) => {
      const entries = [];
      withEdits(rawRows).forEach((r, k) => { const rr = toRow(r, k + 1, trip); const gone = !!st.gone[rr.id]; ticketLog(rr).forEach(l => entries.push({ at: l.at, who: l.who, what: l.what, code: rr.code, name: rr.name, k: tkey(l.at), goneTag: gone })); });
      entries.sort((a, b) => a.k < b.k ? 1 : a.k > b.k ? -1 : 0);
      return { title, icon, meta, entries, n: entries.length, has: entries.length > 0, empty: entries.length === 0, nTickets: rawRows.length };
    };
    const hist = st.dlg === 'hist' ? H.trips.map((t, i) => histGroup(t.assigned ? t.v[0] : 'Chưa gán xe', t.assigned ? 'airport_shuttle' : 'help', bucketRaw[i], t, t.assigned ? t.v[1] + ' · chuyến ' + t.code : 'chuyến ' + t.code))
      .concat([histGroup('Chưa xếp xe', 'pending', bucketRaw[WAIT], null, 'khách chờ điều hành xếp xe')]).filter((_, i) => i === st.histIdx) : [];

    const TONES = [['var(--primary-container)','var(--on-primary-container)'],['var(--success-container)','var(--on-success-container)'],['var(--warning-container)','var(--on-warning-container)'],['var(--error-container)','var(--on-error-container)'],['var(--secondary-container)','var(--on-secondary-container)'],['var(--surface-container-highest)','var(--on-surface)']];
    const A = st.arr;
    const busName = i => i === WAIT ? 'Chưa xếp xe' : (H.trips[i].assigned ? H.trips[i].v[0] : 'Chưa gán xe (' + H.trips[i].code + ')');
    let arr = { cols: [], marks: [], targets: [], rows: [], buses: [] };
    if (A) {
      const liveAll = rawAll.filter(([r]) => !st.gone[r[10]]).map(([r, o]) => [st.edits[r[10]] || r, o]);
      const keyOf = r => { const ex = st.exById[r[10]] || EXTRA[r[0]] || {}; return A.mode === 'group' ? (ex.group || '') : A.mode === 'from' ? r[2] : r[3]; };
      const counts = {}; liveAll.forEach(([r]) => { const k = keyOf(r); if (k) counts[k] = (counts[k] || 0) + 1; });
      const keys = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
      const tone = k => { const i = keys.indexOf(k); return i < 0 ? null : TONES[i % TONES.length]; };
      const nSel = Object.keys(A.sel).filter(id => A.sel[id]).length;
      const toggle = id => this.setState({ arr: Object.assign({}, this.state.arr, { sel: Object.assign({}, this.state.arr.sel, { [id]: !this.state.arr.sel[id] }) }) });
      const selectKey = k => { const sel = Object.assign({}, this.state.arr.sel); liveAll.forEach(([r]) => { if (keyOf(r) === k) sel[r[10]] = true; }); this.setState({ arr: Object.assign({}, this.state.arr, { sel }) }); };
      const cap = i => i === WAIT ? Infinity : H.trips[i].seats;
      const cols = []; for (let i = 0; i <= WAIT; i++) cols.push([]);
      liveAll.forEach(([r, o]) => { const p = A.assign[r[10]] !== undefined ? A.assign[r[10]] : o; cols[p].push([r, o]); });
      const order = [WAIT].concat(H.trips.map((_, i) => i));
      arr = {
        lot: LOTS[st.lot], hour: H.hour, nSel, hasSel: nSel > 0, noSel: nSel === 0, nPax: liveAll.length, moves: Object.keys(A.assign).filter(id => { const it = liveAll.find(([r]) => r[10] === id); return it && A.assign[id] !== posOf(it[0], it[1]); }).length,
        modes: [['group', 'Nhóm đi cùng'], ['from', 'Điểm đón'], ['to', 'Điểm trả']].map(([m, l]) => ({ label: l, cls: A.mode === m ? 'on' : '', sel: A.mode === m ? 'true' : 'false', pick: () => this.setState({ arr: Object.assign({}, this.state.arr, { mode: m, focus: null }) }) })),
        marks: keys.map(k => { const tn = tone(k); return { label: k, n: counts[k], style: 'background: ' + tn[0] + '; color: ' + tn[1] + ';', cls: A.focus === k ? 'on' : '', pressed: A.focus === k ? 'true' : 'false', pick: () => this.setState({ arr: Object.assign({}, this.state.arr, { focus: this.state.arr.focus === k ? null : k }) }), selAll: () => selectKey(k) }; }),
        hasFocus: !!A.focus, focus: A.focus || '', selFocus: () => selectKey(A.focus),
        cols: cols.map((list, i) => {
          const t = i === WAIT ? null : H.trips[i], n = list.length, c = cap(i);
          return {
            title: busName(i), sub: t ? (t.assigned ? t.v[1] + ' · chuyến ' + t.code : 'chuyến ' + t.code + ' · ' + DEF + ' chỗ mặc định') : 'khách chờ xếp xe',
            icon: t ? (t.assigned ? 'airport_shuttle' : 'help') : 'pending', isWait: !t,
            load: t ? n + ' / ' + c : n + ' khách', pct: t ? Math.round(n * 100 / c) : 0, full: t && n >= c,
            empty: n === 0,
            rows: list.map(([r, o]) => {
              const ex = st.exById[r[10]] || EXTRA[r[0]] || {}, k = keyOf(r), tn = tone(k), on = !!A.sel[r[10]];
              const moved = A.assign[r[10]] !== undefined && A.assign[r[10]] !== posOf(r, o);
              return { id: r[10], name: r[0], phone: r[1], from: r[2], to: r[3], group: ex.group || '', hasGroup: !!ex.group,
                mark: k, hasMark: !!k, markStyle: tn ? 'background: ' + tn[0] + '; color: ' + tn[1] + ';' : '',
                cls: (on ? 'sel ' : '') + (A.focus && k !== A.focus ? 'dim ' : '') + (moved ? 'moved' : ''), checked: on, moved, toggle: () => toggle(r[10]),
                aria: 'Chọn ' + r[0] };
            })
          };
        }),
        targets: cols.map((list, i) => {
          const left = cap(i) - list.length, selHere = list.filter(([r]) => A.sel[r[10]]).length;
          const fits = i === WAIT || left + selHere >= nSel;
          const off = nSel === 0 || !fits || selHere === nSel;
          return { label: busName(i), free: i === WAIT ? '' : (left > 0 ? 'còn ' + left + ' chỗ' : 'đầy'), off, title: !fits ? 'Không đủ chỗ cho ' + nSel + ' khách' : '',
            pick: () => { if (off) return; const cur = this.state.arr; const asg = Object.assign({}, cur.assign); Object.keys(cur.sel).forEach(id => { if (cur.sel[id]) asg[id] = i; }); this.setState({ arr: Object.assign({}, cur, { assign: asg, sel: {} }) }); } };
        }),
        rows: (() => {
          const items = cols[WAIT].map(([r, o]) => {
            const ex = st.exById[r[10]] || EXTRA[r[0]] || {}, on = !!A.sel[r[10]];
            return { id: r[10], name: r[0], phone: r[1], from: r[2], to: r[3], group: ex.group || '', hasGroup: !!ex.group,
              cls: on ? 'sel' : '', checked: on, toggle: () => toggle(r[10]), aria: 'Chọn ' + r[0] };
          });
          const keyOf2 = x => x.group ? 'G:' + x.group : 'F:' + x.from;
          const size = {}; items.forEach(x => { const k = keyOf2(x); size[k] = (size[k] || 0) + 1; });
          const toCnt = {}; items.forEach(x => { toCnt[x.to] = (toCnt[x.to] || 0) + 1; });
          items.sort((a, b) => {
            const ka = keyOf2(a), kb = keyOf2(b);
            if (ka !== kb) { const ga = ka[0] === 'G' ? 0 : 1, gb = kb[0] === 'G' ? 0 : 1; if (ga !== gb) return ga - gb; if (size[kb] !== size[ka]) return size[kb] - size[ka]; return ka < kb ? -1 : 1; }
            if (a.to !== b.to) { if (toCnt[b.to] !== toCnt[a.to]) return toCnt[b.to] - toCnt[a.to]; return a.to < b.to ? -1 : 1; }
            return a.name < b.name ? -1 : 1;
          });
          return items;
        })(),
        nPool: cols[WAIT].length, nPlaced: liveAll.length - cols[WAIT].length,
        buses: cols.map((list, i) => ({ list, i })).filter(x => x.i !== WAIT).map(({ list, i }) => {
          const t = i === WAIT ? null : H.trips[i], n = list.length, c = cap(i), left = c - n;
          const selHere = list.filter(([r]) => A.sel[r[10]]).length, fits = i === WAIT || left + selHere >= nSel, off = nSel === 0 || !fits || selHere === nSel;
          return { title: busName(i), icon: t ? (t.assigned ? 'airport_shuttle' : 'help') : 'pending', isWait: !t,
            sub: t ? (t.assigned ? t.v[1] + ' · chuyến ' + t.code : 'chuyến ' + t.code + ' · ' + DEF + ' chỗ mặc định') : 'khách chờ điều hành xếp xe',
            load: t ? n + ' / ' + c + ' khách' : n + ' khách', pct: t ? Math.round(n * 100 / c) : 0, full: !!t && n >= c,
            free: t ? (left > 0 ? 'Còn ' + left + ' chỗ' : 'Đầy') : '',
            names: list.map(([r]) => ({ name: r[0], remove: () => { const cur = this.state.arr; this.setState({ arr: Object.assign({}, cur, { assign: Object.assign({}, cur.assign, { [r[10]]: WAIT }) }) }); } })), hasNames: list.length > 0,
            off, btn: nSel === 0 ? 'Chọn khách bên trái' : !fits ? 'Không đủ chỗ cho ' + nSel + ' khách' : selHere === nSel ? 'Khách đã ở xe này' : (t ? 'Chuyển ' + nSel + ' khách vào xe này' : 'Bỏ xếp ' + nSel + ' khách'),
            pick: () => { if (off) return; const cur = this.state.arr; const asg = Object.assign({}, cur.assign); Object.keys(cur.sel).forEach(id => { if (cur.sel[id]) asg[id] = i; }); this.setState({ arr: Object.assign({}, cur, { assign: asg, sel: {} }) }); } };
        }),
        clearSel: () => this.setState({ arr: Object.assign({}, this.state.arr, { sel: {} }) }),
        selAllVisible: () => { const sel = {}; liveAll.forEach(([r]) => { if (!A.focus || keyOf(r) === A.focus) sel[r[10]] = true; }); this.setState({ arr: Object.assign({}, this.state.arr, { sel }) }); },
        reset: () => { const asg = {}; liveAll.forEach(([r]) => { asg[r[10]] = WAIT; }); this.setState({ arr: Object.assign({}, this.state.arr, { assign: asg, sel: {} }) }); },
        save: () => {
          const cur = this.state.arr; let logs = this.state.logs; const assign = Object.assign({}, this.state.assign), seatOf = Object.assign({}, this.state.seatOf || {}); let n = 0;
          if (liveAll.some(([r, o]) => (cur.assign[r[10]] !== undefined ? cur.assign[r[10]] : posOf(r, o)) === WAIT)) { showToast('Còn khách chưa có xe, xếp vào xe trước khi lưu'); return; }
          liveAll.forEach(([r, o]) => { const id = r[10]; if (cur.assign[id] === undefined) return; const from = posOf(r, o), to = cur.assign[id]; if (from === to) return; assign[id] = to; delete seatOf[id]; n++;
            logs = addLog(logs, id, to === WAIT ? 'Bỏ xếp khỏi xe ' + busName(from) + ', chuyển về chờ xếp xe' : 'Xếp xe: ' + busName(from) + ' → ' + busName(to)); });
          this.setState({ dlg: null, arr: null, assign, seatOf, logs });
          showToast(n ? 'Đã xếp lại ' + n + ' khách' : 'Không có thay đổi');
        }
      };
    }
    const allRows = []; groups.forEach(g => g.rows.forEach(r => allRows.push(r)));
    const vr = st.dlg === 'view' ? allRows.find(r => r.id === st.viewId) : null;
    const view = vr ? Object.assign({}, vr, { log: (st.logs[vr.id] || []).concat(st.created && st.created[vr.id] ? [] : baseLog(vr)), hour: H.hour, lot: LOTS[st.lot] }) : null;
    const PROVS = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Yên Bái', 'Phú Thọ', 'Việt Trì'];
    return {
      prov: st.prov, provOpen: st.provOpen, toggleProv: () => this.setState({ provOpen: !st.provOpen }),
      provs: PROVS.map(p => ({ name: p, on: p === st.prov, cls: p === st.prov ? 'on' : '', sel: p === st.prov ? 'true' : 'false', pick: () => this.setState({ prov: p, provOpen: false }) })),
      lot: LOTS[st.lot],
      dlgArr: st.dlg === 'arr', arr, openArr: () => { const asg = {}; rawAll.forEach(([r]) => { if (!st.gone[r[10]]) asg[r[10]] = WAIT; }); this.setState({ dlg: 'arr', arr: { assign: asg, sel: {}, mode: 'group', focus: null } }); },
      dlgView: !!view, view: view || { log: [] },
      dlgHist: st.dlg === 'hist', hist, histTitle: hist[0] ? hist[0].title : '', histWhat: hist[0] && hist[0].title === 'Chưa xếp xe' ? 'khách chưa xếp xe' : 'xe này',
      editFromView: () => { const r = vr; this.setState({ dlg: null }); setTimeout(() => r.edit(), 0); },
      dlgBook: st.dlg === 'book', bk,
      stop: e => { if (e && e.stopPropagation) e.stopPropagation(); },
      openBook: () => this.setState({ dlg: 'book', bk: { editId: null, n: 1, cur: 0, err: false, guests: [blankGuest()], src: 'Tổng đài X.E', proxy: false, proxyName: '', proxyPhone: '', pay: 0, price: '160000', group: '' } }),
      lots: LOTS.map((l, i) => ({ name: l, cls: i === st.lot ? 'on' : '', pick: () => this.setState({ lot: i, gone: {}, chot: {}, extra: {}, bsel: {} }) })),
      slots,
      sel: { hour: H.hour, nTrips: H.trips.length, cap: S.cap, booked: S.booked, left: S.left, gold: H.gold, hasGold: H.gold > 0, past: isPast(H), open: !isPast(H) },
      now: NOW,
      groups,
      nSel: selRows.length, hasBulk: selRows.length > 0 && !st.dlg,
      clearSel: () => this.setState({ bsel: {} }),
      bulkMove: () => this.setState({ dlg: 'move', moveTo: null, target: { ids: selRows.map(r => r.id), list: selRows.map(r => ({ id: r.id, code: r.code, name: r.name, phone: r.phone })) } }),
      bulkCancel: () => this.setState({ dlg: 'cancel', target: { ids: selRows.map(r => r.id), list: selRows.map(r => ({ id: r.id, code: r.code, name: r.name, phone: r.phone })) } }),
      dlgWarn: st.dlg === 'warn', dlgLock: st.dlg === 'lock', dlgChot: st.dlg === 'chot', dlgCall: st.dlg === 'call',
      ck: (() => { const X = st.xa; if (!X || !H.trips[X.gi] || !groups[X.gi]) return { rows: [] }; const t = H.trips[X.gi], G = groups[X.gi], bus = t.assigned ? t.v[0] : 'chưa gán';
        const cells = [].concat(...G.cols.map(c => c.cells)).filter(c => c.isTaken || c.isFree);
        const booked = cells.filter(c => c.isTaken).length, seats = cells.length;
        const rows = G.cols.map(c => { const cs = c.cells.filter(x => x.isTaken || x.isFree); return { cls: seats <= 9 ? 'c3' : '', cells: cs.map(x => ({ cls: x.isTaken ? 't' : 'f', num: x.num, name: x.isTaken ? x.name : 'Trống', title: x.isTaken ? 'Ghế ' + x.num + ' · ' + x.name : 'Ghế ' + x.num + ' trống' })) }; }).filter(r => r.cells.length);
        const raw = String(X.actual ?? ''), a = raw.trim() === '' ? null : Math.max(0, parseInt(raw.replace(/\D/g, '') || '0', 10)), d = a === null ? 0 : a - booked;
        const setA = v => this.setState({ xa: Object.assign({}, this.state.xa, { actual: String(Math.max(0, v)) }) });
        return { bus, code: t.code, lot: LOTS[st.lot], rows, booked, seats, free: seats - booked, actual: raw, err: X.err && a === null ? 'error' : '',
          hasDiff: a !== null, diffCls: d === 0 ? 'ok' : 'warn', diffIcon: d === 0 ? 'check_circle' : 'error',
          diffText: d === 0 ? 'Khớp với sơ đồ' : (d > 0 ? 'Nhiều hơn sơ đồ ' + d + ' khách' : 'Ít hơn sơ đồ ' + (-d) + ' khách'),
          onActual: e => this.setState({ xa: Object.assign({}, this.state.xa, { actual: e.target.value }) }),
          inc: () => setA((a ?? booked - 1) + 1), dec: () => setA((a ?? booked + 1) - 1),
          save: () => { if (a === null) { this.setState({ xa: Object.assign({}, this.state.xa, { err: true }) }); return; }
            const all = Object.assign({}, this.state.chotK || {}); all[t.code] = { n: a, at: stamp() }; this.setState({ dlg: null, xa: null, chotK: all });
            showToast('Đã chốt ' + a + ' khách xe ' + bus + (d ? ' · lệch ' + (d > 0 ? '+' : '') + d + ' so với sơ đồ' : '')); },
          startCall: () => { this.setState({ dlg: null, xa: null }); showToast('Đang auto call ' + booked + ' khách xe ' + bus); } }; })(),
      xa: (() => { const X = st.xa; if (!X || !H.trips[X.gi]) return {}; const t = H.trips[X.gi], bus = t.assigned ? t.v[0] : 'chưa gán', lk = !!(st.locked || {})[t.code];
        return { bus, code: t.code, text: X.text || '', err: X.err && !(X.text || '').trim() ? 'error' : '', toLock: !lk, toUnlock: lk, icon: lk ? 'lock_open' : 'lock', btn: lk ? 'Mở khoá' : 'Khoá chuyến',
          onText: e => this.setState({ xa: Object.assign({}, this.state.xa, { text: e.target.value }) }),
          saveWarn: () => { const c = this.state.xa; if (!(c.text || '').trim()) { this.setState({ xa: Object.assign({}, c, { err: true }) }); return; }
            const all = Object.assign({}, this.state.warns || {}); all[t.code] = [{ text: c.text.trim(), at: stamp() }].concat(all[t.code] || []); this.setState({ dlg: null, xa: null, warns: all }); showToast('Đã tạo cảnh báo cho xe ' + bus); },
          saveLock: () => { const L = Object.assign({}, this.state.locked || {}); if (lk) delete L[t.code]; else L[t.code] = true; this.setState({ dlg: null, xa: null, locked: L }); showToast((lk ? 'Đã mở khoá chuyến ' : 'Đã khoá chuyến ') + t.code); } }; })(),
      dlgCancel: st.dlg === 'cancel', dlgMove: st.dlg === 'move', target, moveOpts,
      noMoveTarget: st.moveTo === null,
      closeDlg: () => this.setState({ dlg: null, target: null, moveTo: null, bk: null, arr: null }),
      confirmCancel: () => { const t = st.target; let logs = st.logs; const gone = Object.assign({}, st.gone); const nb = Object.assign({}, bsel);
        t.list.forEach(x => { logs = addLog(logs, x.id, 'Huỷ vé ' + x.code + ' khỏi khung ' + H.hour); gone[x.id] = true; delete nb[x.id]; });
        this.setState({ dlg: null, target: null, logs, gone, bsel: nb }); showToast(t.list.length > 1 ? 'Đã huỷ ' + t.list.length + ' vé' : 'Đã huỷ vé ' + t.list[0].code); },
      confirmMove: () => {
        const t = st.target, to = st.moveTo; let logs = st.logs; const gone = Object.assign({}, st.gone); const nb = Object.assign({}, bsel);
        t.list.forEach(x => { logs = addLog(logs, x.id, 'Chuyển khung giờ: ' + H.hour + ' → ' + SLOTS[to]); gone[x.id] = true; delete nb[x.id]; });
        this.setState({ dlg: null, target: null, moveTo: null, logs, gone, bsel: nb, extra: Object.assign({}, st.extra, { [to]: (st.extra[to] || 0) + t.list.length }) });
        showToast(t.list.length > 1 ? 'Đã chuyển ' + t.list.length + ' khách sang khung ' + SLOTS[to] : 'Đã chuyển ' + t.list[0].name + ' sang khung ' + SLOTS[to]);
      },
      hasToast: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {"now": "11:57"};

export default function DatHopDong(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Đặt hợp đồng" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <div className="m-hero" role="toolbar" aria-label="Chọn tuyến, lộ và ngày" style={$css("background: none; padding: 0;")}>
            {" "}
            <h1 className="page-title" style={$css("margin-right: 8px;")}>
              Đặt hợp đồng
            </h1>
            {" "}
            <div className="prov-wrap">
              {" "}
              <button className="pill" aria-haspopup="listbox" aria-expanded={v.provOpen} onClick={v.toggleProv}>
                <span className="ms" aria-hidden="true">
                  map
                </span>
                {$T(v.prov)}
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
                    {$L(v.provs).map((p, i_p) => (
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
            <span className="sep" aria-hidden="true"></span>
            {" "}
            {$L(v.lots).map((l, i_l) => (
              <React.Fragment key={i_l}>
                {" "}
                <button className={$A(`pill ${$T(l?.cls)}`)} onClick={l?.pick}>
                  {$T(l?.name)}
                </button>
                {" "}
              </React.Fragment>
            ))}
            {" "}
            <span style={$css("flex: 1;")}></span>
            {" "}
            <button className="pill">
              <span className="ms" aria-hidden="true">
                calendar_today
              </span>
              20/11/2026
            </button>
            {" "}
            <label className="search" htmlFor="q-trip" style={$css("flex: 0 1 240px;")}>
              <span className="ms" aria-hidden="true">
                search
              </span>
              <input id="q-trip" placeholder="Mã vé, tên hoặc SĐT khách" style={$css("flex: 1; min-width: 0; border: 0; outline: 0; background: none; font: inherit; color: var(--on-surface);")} />
            </label>
            {" "}
          </div>
          {" "}
          <section className="card" aria-label={`Khung giờ trong ngày, ${$T(v.lot)}`} style={$css("padding: 12px;")}>
            {" "}
            <div className="slots" role="listbox" aria-label="Chọn khung giờ">
              {" "}
              {$L(v.slots).map((s, i_s) => (
                <React.Fragment key={i_s}>
                  {" "}
                  <button className={$A(`slot ${$T(s?.cls)}`)} role="option" aria-selected={s?.sel} aria-label={s?.aria} onClick={s?.pick}>
                    {" "}
                    <span className="top">
                      <span className="h">
                        {$T(s?.hour)}
                      </span>
                      {$B(s?.hasGold) && (
                        <>
                          <span className="gold" title="Khung có vé vàng">
                            <span className="ms" aria-hidden="true">
                              confirmation_number
                            </span>
                            {$T(s?.gold)}
                          </span>
                        </>
                      )}
                    </span>
                    {" "}
                    <span className="s">
                      {$T(s?.trips)}
                      {$B(s?.hasFree) && (
                        <>
                          {" · "}
                          <b className="f">
                            {$T(s?.free)}
                          </b>
                        </>
                      )}
                    </span>
                    {" "}
                    <span className="bar" aria-hidden="true">
                      <i style={$css(`width: ${$T(s?.pct)}%;`)}></i>
                    </span>
                    {" "}
                  </button>
                  {" "}
                </React.Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="card" aria-labelledby="t-detail" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <div style={$css("display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px;")}>
              {" "}
              <h2 id="t-detail" style={$css("margin: 0; font: 600 20px/28px var(--font-plain); font-variant-numeric: tabular-nums;")}>
                {"Khung "}{$T(v.sel?.hour)}
              </h2>
              {" "}
              <span className="lbl">
                {$T(v.lot)}{" · 20/11/2026"}
              </span>
              {" "}
              {$B(v.sel?.past) && (
                <>
                  <span className="m-status" style={$css("background: var(--surface-container-high); color: var(--on-surface-variant);")}>
                    <span className="ms" aria-hidden="true">
                      history
                    </span>
                    Đã chạy
                  </span>
                </>
              )}
              {" "}
              <span style={$css("flex: 1;")}></span>
              {" "}
              {$B(v.sel?.open) && (
                <>
                  <button className="m-btn ghost" onClick={v.openArr}>
                    <span className="ms" aria-hidden="true">
                      swap_horiz
                    </span>
                    Xếp xe
                  </button>
                </>
              )}
              {" "}
            </div>
            {" "}
            {$L(v.groups).map((g, i_g) => (
              <React.Fragment key={i_g}>
                {" "}
                <div className="grp vgrp">
                  {" "}
                  <div className="grp-h">
                    {" "}
                    <span className={$A(`veh ${$T(g?.vcls)}`)}>
                      <span className="ic">
                        <span className="ms" aria-hidden="true">
                          {$T(g?.icon)}
                        </span>
                      </span>
                      {$T(g?.title)}
                    </span>
                    {" "}
                    {$B(g?.chotDone) && (
                      <>
                        <span className="chotc">
                          <span className="ms" aria-hidden="true">
                            how_to_reg
                          </span>
                          {"Đã chốt "}{$T(g?.chotN)}{" khách"}
                        </span>
                      </>
                    )}
                    {" "}
                    {$B(g?.locked) && (
                      <>
                        <span className="lockc">
                          <span className="ms" aria-hidden="true">
                            lock
                          </span>
                          Đã khoá
                        </span>
                      </>
                    )}
                    {" "}
                    {$B(g?.isTrip) && (
                      <>
                        {" "}
                        <div className="meta">
                          {" "}
                          <span>
                            {"Lái xe "}
                            <b>
                              {$T(g?.driver)}
                            </b>
                          </span>
                          {" "}
                          <span>
                            {"SĐT "}
                            <b>
                              {$T(g?.phone)}
                            </b>
                          </span>
                          {" "}
                          <span>
                            {"Giờ chạy "}
                            <b>
                              {$T(g?.time)}
                            </b>
                          </span>
                          {" "}
                          <span>
                            {"Mã chuyến "}
                            <b>
                              {$T(g?.code)}
                            </b>
                          </span>
                          {" "}
                        </div>
                        {" "}
                        <div className="cap">
                          <span>
                            {$T(g?.load)}
                          </span>
                          <span className="bar" aria-hidden="true">
                            <i style={$css(`width: ${$T(g?.pct)}%;`)}></i>
                          </span>
                          <button className="hist-btn" onClick={g?.openHist} aria-label={`Lịch sử tác động ${$T(g?.title)}`}>
                            <span className="ms" aria-hidden="true">
                              history
                            </span>
                            Lịch sử
                          </button>
                          {" "}
                          <span className="kb">
                            {" "}
                            <button className="kb-btn" aria-label={`Tác vụ xe ${$T(g?.title)}`} aria-haspopup="menu" aria-expanded={g?.menuExp} onClick={g?.toggleMenu}>
                              <span className="ms" aria-hidden="true">
                                more_vert
                              </span>
                            </button>
                            {" "}
                            {$B(g?.menuOpen) && (
                              <>
                                {" "}
                                <div className="kb-ov" onClick={g?.closeMenu}></div>
                                {" "}
                                <div className="kb-menu" role="menu" aria-label={`Tác vụ xe ${$T(g?.title)}`}>
                                  {" "}
                                  <button role="menuitem" onClick={g?.chot}>
                                    <span className="ms" aria-hidden="true">
                                      how_to_reg
                                    </span>
                                    {$T(g?.chotLabel)}
                                  </button>
                                  {" "}
                                  <button role="menuitem" onClick={g?.call} disabled={$B(g?.noCall)}>
                                    <span className="ms" aria-hidden="true">
                                      phone_in_talk
                                    </span>
                                    Auto call
                                  </button>
                                  {" "}
                                  <button role="menuitem" onClick={g?.warn}>
                                    <span className="ms" aria-hidden="true">
                                      campaign
                                    </span>
                                    Tạo cảnh báo
                                  </button>
                                  {" "}
                                  <button role="menuitem" onClick={g?.print} disabled={$B(g?.noPrint)} title={$A(g?.printTip)}>
                                    <span className="ms" aria-hidden="true">
                                      print
                                    </span>
                                    In giấy đi đường
                                  </button>
                                  {" "}
                                  <div className="kb-sep" role="separator"></div>
                                  {" "}
                                  <button role="menuitem" className={$A(g?.lockCls)} onClick={g?.lock}>
                                    <span className="ms" aria-hidden="true">
                                      {$T(g?.lockIcon)}
                                    </span>
                                    {$T(g?.lockLabel)}
                                  </button>
                                  {" "}
                                </div>
                                {" "}
                              </>
                            )}
                            {" "}
                          </span>
                          {" "}
                        </div>
                        {" "}
                      </>
                    )}
                    {" "}
                    {$B(g?.isWait) && (
                      <>
                        {" "}
                        <span className="meta">
                          {"Khách đã đặt khung "}{$T(v.sel?.hour)}, chờ điều hành xếp xe
                        </span>
                        {" "}
                        <span className="cap">
                          {$T(g?.load)}
                          <button className="hist-btn" onClick={g?.openHist} aria-label={`Lịch sử tác động ${$T(g?.title)}`}>
                            <span className="ms" aria-hidden="true">
                              history
                            </span>
                            Lịch sử
                          </button>
                        </span>
                        {" "}
                      </>
                    )}
                    {" "}
                  </div>
                  {" "}
                  {$L(g?.warns).map((w, i_w) => (
                    <React.Fragment key={i_w}>
                      {" "}
                      <div className="warnb" role="note">
                        <span className="ms" aria-hidden="true">
                          campaign
                        </span>
                        <div className="wt">
                          <b>
                            Cảnh báo
                          </b>
                          {" "}{$T(w?.text)}
                          <small>
                            {$T(w?.at)}{" · admin"}
                          </small>
                        </div>
                        <button className="wx" aria-label="Gỡ cảnh báo" onClick={w?.remove}>
                          <span className="ms" aria-hidden="true">
                            close
                          </span>
                        </button>
                      </div>
                      {" "}
                    </React.Fragment>
                  ))}
                  {" "}
                  {$B(g?.hasRows) && (
                    <>
                      {" "}
                      <div className="pts" role="group" aria-label={`Điểm đón trả ${$T(g?.title)}`}>
                        {" "}
                        {$L(g?.pts).map((pl, i_pl) => (
                          <React.Fragment key={i_pl}>
                            {" "}
                            <div className="pr">
                              {" "}
                              <span className="pk">
                                <span className="ms" aria-hidden="true">
                                  {$T(pl?.icon)}
                                </span>
                                {$T(pl?.label)}
                              </span>
                              {" "}
                              <div className="pl">
                                {" "}
                                {$L(pl?.items).map((p, i_p) => (
                                  <React.Fragment key={i_p}>
                                    <span className="ptc" title={$A(p?.title)}>
                                      <span className="t">
                                        {$T(p?.name)}
                                      </span>
                                      <b>
                                        {$T(p?.n)}
                                      </b>
                                    </span>
                                  </React.Fragment>
                                ))}
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </React.Fragment>
                        ))}
                        {" "}
                      </div>
                      {" "}
                    </>
                  )}
                  {" "}
                  {$B(g?.isTrip) && (
                    <>
                      {" "}
                      <div className="bus" role="group" aria-label={`Sơ đồ ghế ${$T(g?.title)}`}>
                        {" "}
                        {$L(g?.cols).map((col, i_col) => (
                          <React.Fragment key={i_col}>
                            {" "}
                            <div className="bcol">
                              {" "}
                              {$L(col?.cells).map((s, i_s) => (
                                <React.Fragment key={i_s}>
                                  {" "}
                                  <div className={$A(s?.cls)} onClick={s?.click} title={$A(s?.title)}>
                                    {" "}
                                    {$B(s?.isDriver) && (
                                      <>
                                        <span className="ms" aria-hidden="true">
                                          airline_seat_recline_normal
                                        </span>
                                        <span>
                                          Tài xế
                                        </span>
                                      </>
                                    )}
                                    {" "}
                                    {$B(s?.isAisle) && (
                                      <>
                                        <span>
                                          lối đi
                                        </span>
                                      </>
                                    )}
                                    {" "}
                                    {$B(s?.isTaken) && (
                                      <>
                                        {" "}
                                        <div className="sh">
                                          <span className="sn">
                                            {$T(s?.num)}
                                          </span>
                                          {$B(s?.isGold) && (
                                            <>
                                              <span className="ms gi" aria-label="Vé vàng" title="Vé vàng">
                                                confirmation_number
                                              </span>
                                            </>
                                          )}
                                          <span className="snm">
                                            {$T(s?.name)}
                                          </span>
                                          {$B(s?.hasGroup) && (
                                            <>
                                              <span className="grpb">
                                                {$T(s?.group)}
                                              </span>
                                            </>
                                          )}
                                          <input type="checkbox" className="cb sck" checked={$B(s?.checked)} onChange={s?.toggleSel} onClick={v.stop} aria-label={`Chọn ${$T(s?.name)}`} />
                                        </div>
                                        {" "}
                                        <span className="sph">
                                          {$T(s?.phone)}
                                          {$B(s?.hasChild) && (
                                            <>
                                              {" · "}
                                              <span className="ms kidi" aria-hidden="true">
                                                child_care
                                              </span>
                                              1 trẻ
                                            </>
                                          )}
                                        </span>
                                        {" "}
                                        <span className={$A(`spk ${$T(s?.paidCls)}`)} title={$A(s?.pay)}>
                                          <i className={$A(`pdot ${$T(s?.payCls)}`)} aria-hidden="true"></i>
                                          {$T(s?.paidText)}
                                        </span>
                                        {" "}
                                        <div className="sacts">
                                          {" "}
                                          <button className="act" title="Sửa vé" aria-label={`Sửa vé ${$T(s?.code)}`} onClick={s?.edit}>
                                            <span className="ms" aria-hidden="true">
                                              edit
                                            </span>
                                          </button>
                                          {" "}
                                          <button className="act" title="Chuyển khung giờ" aria-label={`Chuyển ${$T(s?.name)} sang khung giờ khác`} onClick={s?.move}>
                                            <span className="ms" aria-hidden="true">
                                              arrow_forward
                                            </span>
                                          </button>
                                          {" "}
                                          <button className="act danger" title="Huỷ vé" aria-label={`Huỷ vé ${$T(s?.code)}`} onClick={s?.cancel}>
                                            <span className="ms" aria-hidden="true">
                                              delete
                                            </span>
                                          </button>
                                          {" "}
                                        </div>
                                        {" "}
                                      </>
                                    )}
                                    {" "}
                                    {$B(s?.isFree) && (
                                      <>
                                        <span className="sn">
                                          {$T(s?.num)}
                                          {$B(s?.isGold) && (
                                            <>
                                              <span className="ms" aria-hidden="true">
                                                confirmation_number
                                              </span>
                                            </>
                                          )}
                                        </span>
                                        <span className="sfree">
                                          <span className="ms" aria-hidden="true">
                                            {$T(s?.freeIcon)}
                                          </span>
                                          {$T(s?.freeText)}
                                        </span>
                                      </>
                                    )}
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
                      {$B(g?.over) && (
                        <>
                          <div className="empty-row">
                            {"Có "}{$T(g?.overN)}{" khách vượt quá số ghế của xe, cần chuyển sang xe khác."}
                          </div>
                        </>
                      )}
                      {" "}
                    </>
                  )}
                  {" "}
                  {$B(g?.empty) && (
                    <>
                      {" "}
                      <div className="empty-row">
                        {$T(g?.emptyText)}
                      </div>
                      {" "}
                    </>
                  )}
                  {" "}
                  {$B(g?.hasList) && (
                    <>
                      {" "}
                      <div className="scroll-x">
                        {" "}
                        <table className="m-table">
                          <thead>
                            <tr>
                              <th style={$css("width: 32px;")}>
                                <input type="checkbox" className="cb" checked={$B(g?.allSel)} onChange={g?.toggleAll} aria-label={`Chọn tất cả khách trên ${$T(g?.title)}`} />
                              </th>
                              <th>
                                Mã vé
                              </th>
                              <th>
                                Khách
                              </th>
                              <th>
                                Điểm đón → trả
                              </th>
                              <th>
                                Thanh toán
                              </th>
                              <th>
                                Ghi chú
                              </th>
                              <th>
                                Người đặt
                              </th>
                              <th>
                                <span style={$css("position: absolute; left: -9999px;")}>
                                  Thao tác
                                </span>
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {$L(g?.rows).map((r, i_r) => (
                              <React.Fragment key={i_r}>
                                <tr className={$A(r?.rowCls)}>
                                  <td>
                                    <input type="checkbox" className="cb" checked={$B(r?.checked)} onChange={r?.toggleSel} aria-label={`Chọn ${$T(r?.name)}`} />
                                  </td>
                                  <td className="nw">
                                    <button className="code-link" onClick={r?.view} aria-label={`Xem vé ${$T(r?.code)}`}>
                                      {$T(r?.code)}
                                    </button>
                                  </td>
                                  <td className="nw">
                                    <div className="who">
                                      {" "}
                                      <div style={$css("display: flex; flex-direction: column; gap: 2px;")}>
                                        {" "}
                                        <span style={$css("display: flex; align-items: center; gap: 6px;")}>
                                          <span className="main">
                                            {$T(r?.name)}
                                          </span>
                                          <span className="yr">
                                            {$T(r?.year)}
                                          </span>
                                          {$B(r?.hasGroup) && (
                                            <>
                                              <span className="grpb" title="Nhóm khách đi cùng">
                                                {$T(r?.group)}
                                              </span>
                                            </>
                                          )}
                                        </span>
                                        {" "}
                                        <span className="sub" style={$css("margin: 0;")}>
                                          {$T(r?.phone)}
                                        </span>
                                        {" "}
                                        {$B(r?.hasBooker) && (
                                          <>
                                            <span className="sub" style={$css("margin: 0;")}>
                                              {$T(r?.booker)}
                                            </span>
                                          </>
                                        )}
                                        {" "}
                                        {$B(r?.hasChild) && (
                                          <>
                                            <span className="kid">
                                              <span className="ms" aria-hidden="true">
                                                child_care
                                              </span>
                                              {"Trẻ em: "}{$T(r?.child)}
                                            </span>
                                          </>
                                        )}
                                        {" "}
                                      </div>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="route" style={$css("max-width: 260px;")}>
                                      <span>
                                        <span className="ms" aria-hidden="true">
                                          trip_origin
                                        </span>
                                        {$T(r?.from)}
                                      </span>
                                      <span>
                                        <span className="ms" aria-hidden="true">
                                          location_on
                                        </span>
                                        {$T(r?.to)}
                                      </span>
                                    </div>
                                  </td>
                                  <td className="nw">
                                    <span className="main">
                                      {$T(r?.amount)}
                                    </span>
                                    <span className="sub">
                                      <span className={$A(`m-status ${$T(r?.payCls)}`)} style={$css("margin-top: 4px;")}>
                                        {$T(r?.pay)}
                                      </span>
                                    </span>
                                  </td>
                                  <td style={$css("min-width: 160px; max-width: 220px; color: var(--on-surface);")}>
                                    {$T(r?.note)}
                                  </td>
                                  <td className="nw">
                                    {$T(r?.staff)}
                                    <span className="sub">
                                      {$T(r?.source)}
                                    </span>
                                  </td>
                                  <td className="nw">
                                    <div className="acts">
                                      {" "}
                                      <button className="act" title="Sửa vé" aria-label={`Sửa vé ${$T(r?.code)}`} onClick={r?.edit}>
                                        <span className="ms" aria-hidden="true">
                                          edit
                                        </span>
                                      </button>
                                      {" "}
                                      <button className="act" title="Chuyển khung giờ" aria-label={`Chuyển ${$T(r?.name)} sang khung giờ khác`} onClick={r?.move}>
                                        <span className="ms" aria-hidden="true">
                                          arrow_forward
                                        </span>
                                      </button>
                                      {" "}
                                      <button className="act danger" title="Huỷ vé" aria-label={`Huỷ vé ${$T(r?.code)}`} onClick={r?.cancel}>
                                        <span className="ms" aria-hidden="true">
                                          delete
                                        </span>
                                      </button>
                                      {" "}
                                    </div>
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </>
                  )}
                  {" "}
                </div>
                {" "}
              </React.Fragment>
            ))}
            {" "}
          </section>
          {" "}
          {$B(v.dlgWarn) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="d-w">
                  {" "}
                  <h2 id="d-w">
                    Tạo cảnh báo
                  </h2>
                  {" "}
                  <p>
                    {"Xe "}{$T(v.xa?.bus)}{" · chuyến "}{$T(v.xa?.code)}{" · khung "}{$T(v.sel?.hour)}. Cảnh báo hiện trên thẻ xe cho điều hành và tổng đài cùng thấy.
                  </p>
                  {" "}
                  <div className={$A(`wfld ${$T(v.xa?.err)}`)}>
                    <label htmlFor="w-t">
                      {"Nội dung cảnh báo "}
                      <span className="req">
                        *
                      </span>
                    </label>
                    <textarea id="w-t" rows="3" placeholder="VD: Xe đến muộn 15 phút do tắc đường" value={$T(v.xa?.text)} onChange={v.xa?.onText} />
                    {$B(v.xa?.err) && (
                      <>
                        <span className="sup">
                          Nhập nội dung cảnh báo
                        </span>
                      </>
                    )}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.xa?.saveWarn}>
                      <span className="ms" aria-hidden="true">
                        campaign
                      </span>
                      Tạo cảnh báo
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
          {$B(v.dlgChot) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg wide" role="dialog" aria-modal="true" aria-labelledby="d-ck">
                  {" "}
                  <div>
                    <h2 id="d-ck">
                      {"Chốt khách · "}{$T(v.ck?.bus)}
                    </h2>
                    <p>
                      {"Chuyến "}{$T(v.ck?.code)}{" · khung "}{$T(v.sel?.hour)}{" · lộ "}{$T(v.ck?.lot)}
                    </p>
                  </div>
                  {" "}
                  <div className="ck">
                    {" "}
                    <div style={$css("display: flex; flex-direction: column; gap: 8px;")}>
                      {" "}
                      <div className="mm" role="group" aria-label={`Sơ đồ ghế ${$T(v.ck?.bus)}`}>
                        {" "}
                        {$L(v.ck?.rows).map((mr, i_mr) => (
                          <React.Fragment key={i_mr}>
                            {" "}
                            <div className={$A(`mm-r ${$T(mr?.cls)}`)}>
                              {" "}
                              {$L(mr?.cells).map((mc, i_mc) => (
                                <React.Fragment key={i_mc}>
                                  <div className={$A(`mm-c ${$T(mc?.cls)}`)} title={$A(mc?.title)}>
                                    <b>
                                      {$T(mc?.num)}
                                    </b>
                                    <span>
                                      {$T(mc?.name)}
                                    </span>
                                  </div>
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
                      <div className="mm-leg">
                        <span>
                          <i className="t"></i>
                          Có khách ({$T(v.ck?.booked)})
                        </span>
                        <span>
                          <i className="f"></i>
                          Trống ({$T(v.ck?.free)})
                        </span>
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="ck-side">
                      {" "}
                      <div className="ck-kpi">
                        <small>
                          Số khách trên sơ đồ
                        </small>
                        <b>
                          {$T(v.ck?.booked)}
                        </b>
                        <span>
                          {"trên "}{$T(v.ck?.seats)}{" ghế"}
                        </span>
                      </div>
                      {" "}
                      <div className="ck-in">
                        {" "}
                        <label htmlFor="ck-n">
                          {"Số khách thực tế "}
                          <span className="req">
                            *
                          </span>
                        </label>
                        {" "}
                        <div className={$A(`ck-num ${$T(v.ck?.err)}`)}>
                          {" "}
                          <button aria-label="Bớt 1 khách" onClick={v.ck?.dec}>
                            <span className="ms" aria-hidden="true">
                              remove
                            </span>
                          </button>
                          {" "}
                          <input id="ck-n" inputMode="numeric" placeholder="0" value={$T(v.ck?.actual)} onChange={v.ck?.onActual} />
                          {" "}
                          <button aria-label="Thêm 1 khách" onClick={v.ck?.inc}>
                            <span className="ms" aria-hidden="true">
                              add
                            </span>
                          </button>
                          {" "}
                        </div>
                        {" "}
                        {$B(v.ck?.err) && (
                          <>
                            <span className="sup">
                              Nhập số khách thực tế
                            </span>
                          </>
                        )}
                        {" "}
                      </div>
                      {" "}
                      {$B(v.ck?.hasDiff) && (
                        <>
                          <div className={$A(`ck-diff ${$T(v.ck?.diffCls)}`)} role="status">
                            <span className="ms" aria-hidden="true">
                              {$T(v.ck?.diffIcon)}
                            </span>
                            {$T(v.ck?.diffText)}
                          </div>
                        </>
                      )}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.ck?.save}>
                      <span className="ms" aria-hidden="true">
                        how_to_reg
                      </span>
                      Chốt khách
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
          {$B(v.dlgCall) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="d-ac">
                  {" "}
                  <h2 id="d-ac">
                    {"Auto call khách xe "}{$T(v.ck?.bus)}?
                  </h2>
                  {" "}
                  <p>
                    {"Hệ thống sẽ tự động gọi cho "}{$T(v.ck?.booked)}{" khách của chuyến "}{$T(v.ck?.code)}{" khung "}{$T(v.sel?.hour)}{" để nhắc giờ đón và điểm đón."}
                  </p>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.ck?.startCall}>
                      <span className="ms" aria-hidden="true">
                        phone_in_talk
                      </span>
                      Bắt đầu gọi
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
          {$B(v.dlgLock) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="d-l">
                  {" "}
                  {$B(v.xa?.toLock) && (
                    <>
                      {" "}
                      <h2 id="d-l">
                        {"Khoá chuyến "}{$T(v.xa?.code)}?
                      </h2>
                      {" "}
                      <p>
                        {"Xe "}{$T(v.xa?.bus)}{" khung "}{$T(v.sel?.hour)}{" sẽ không nhận đặt thêm vé. Các vé đã đặt giữ nguyên. Có thể mở khoá lại bất cứ lúc nào."}
                      </p>
                      {" "}
                    </>
                  )}
                  {" "}
                  {$B(v.xa?.toUnlock) && (
                    <>
                      {" "}
                      <h2 id="d-l">
                        {"Mở khoá chuyến "}{$T(v.xa?.code)}?
                      </h2>
                      {" "}
                      <p>
                        {"Xe "}{$T(v.xa?.bus)}{" khung "}{$T(v.sel?.hour)}{" sẽ nhận đặt vé trở lại ở các ghế còn trống."}
                      </p>
                      {" "}
                    </>
                  )}
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Không
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.xa?.saveLock}>
                      <span className="ms" aria-hidden="true">
                        {$T(v.xa?.icon)}
                      </span>
                      {$T(v.xa?.btn)}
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
          {$B(v.dlgCancel) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="d-c">
                  {" "}
                  {$B(v.target?.single) && (
                    <>
                      {" "}
                      <h2 id="d-c">
                        {"Huỷ vé "}{$T(v.target?.code)}?
                      </h2>
                      {" "}
                      <p>
                        {"Vé của "}{$T(v.target?.name)}{" ("}{$T(v.target?.phone)}{") ở khung "}{$T(v.sel?.hour)}{" sẽ bị huỷ và chuyển sang danh sách hợp đồng đã huỷ."}
                      </p>
                      {" "}
                    </>
                  )}
                  {" "}
                  {$B(v.target?.multi) && (
                    <>
                      {" "}
                      <h2 id="d-c">
                        {"Huỷ "}{$T(v.target?.n)}{" vé?"}
                      </h2>
                      {" "}
                      <p>
                        {"Vé của "}{$T(v.target?.names)}{" ở khung "}{$T(v.sel?.hour)}{" sẽ bị huỷ và chuyển sang danh sách hợp đồng đã huỷ."}
                      </p>
                      {" "}
                    </>
                  )}
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Không huỷ
                    </button>
                    {" "}
                    <button className="m-btn danger" onClick={v.confirmCancel}>
                      <span className="ms" aria-hidden="true">
                        delete
                      </span>
                      Huỷ vé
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
          {$B(v.dlgMove) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="d-m" style={$css("max-width: 520px;")}>
                  {" "}
                  <h2 id="d-m">
                    Chuyển khung giờ
                  </h2>
                  {" "}
                  {$B(v.target?.single) && (
                    <>
                      <p>
                        {$T(v.target?.name)}{" · vé "}{$T(v.target?.code)}{" · đang ở khung "}{$T(v.sel?.hour)}. Chọn khung giờ mới cùng ngày, cùng lộ.
                      </p>
                    </>
                  )}
                  {" "}
                  {$B(v.target?.multi) && (
                    <>
                      <p>
                        {$T(v.target?.n)}{" khách đang ở khung "}{$T(v.sel?.hour)}{": "}{$T(v.target?.names)}{". Chọn khung giờ mới cùng ngày, cùng lộ. Khung không đủ "}{$T(v.target?.n)}{" chỗ sẽ bị khoá."}
                      </p>
                    </>
                  )}
                  {" "}
                  <div className="pick" role="radiogroup" aria-label="Khung giờ mới">
                    {" "}
                    {$L(v.moveOpts).map((o, i_o) => (
                      <React.Fragment key={i_o}>
                        {" "}
                        <button className={$A(o?.cls)} role="radio" aria-checked={o?.sel} disabled={$B(o?.off)} onClick={o?.pick}>
                          {$T(o?.hour)}
                          <span>
                            {$T(o?.free)}
                          </span>
                        </button>
                        {" "}
                      </React.Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Quay lại
                    </button>
                    {" "}
                    <button className="m-btn filled" disabled={$B(v.noMoveTarget)} onClick={v.confirmMove}>
                      {"Chuyển "}{$T(v.target?.n)}{" khách"}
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
          {$B(v.dlgBook) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg book" role="dialog" aria-modal="true" aria-labelledby="d-b">
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <div style={$css("flex: 1; display: flex; flex-direction: column; gap: 8px;")}>
                      {" "}
                      <h2 id="d-b">
                        {$T(v.bk?.title)}
                      </h2>
                      {" "}
                      <div style={$css("display: flex; flex-wrap: wrap; gap: 6px;")}>
                        {" "}
                        <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                          {$T(v.lot)}
                        </span>
                        {" "}
                        <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                          {"20/11/2026 · Khung "}{$T(v.sel?.hour)}
                        </span>
                        {" "}
                        <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                          {"Còn "}{$T(v.sel?.left)}{" chỗ"}
                        </span>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.closeDlg}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div className="book-body">
                    {" "}
                    <div style={$css("flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 12px;")}>
                      {" "}
                      {$B(v.bk?.isNew) && (
                        <>
                          {" "}
                          <div style={$css("display: flex; align-items: flex-end; gap: 16px;")}>
                            {" "}
                            <div style={$css("display: flex; flex-direction: column; gap: 6px;")}>
                              {" "}
                              <span style={$css("font: 500 14px/20px var(--font-plain);")}>
                                Số khách
                              </span>
                              {" "}
                              <div className="stepper">
                                <button aria-label="Bớt khách" onClick={v.bk?.dec}>
                                  <span className="ms" aria-hidden="true">
                                    remove
                                  </span>
                                </button>
                                <output aria-live="polite">
                                  {$T(v.bk?.n)}
                                </output>
                                <button aria-label="Thêm khách" onClick={v.bk?.inc}>
                                  <span className="ms" aria-hidden="true">
                                    add
                                  </span>
                                </button>
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <span className="lbl" style={$css("padding-bottom: 10px;")}>
                              {$T(v.bk?.groupHint)}
                            </span>
                            {" "}
                          </div>
                          {" "}
                          {$B(v.bk?.multi) && (
                            <>
                              {" "}
                              <div className="m-subtabs" role="tablist" aria-label="Khách trong vé">
                                {" "}
                                {$L(v.bk?.tabs).map((t, i_t) => (
                                  <React.Fragment key={i_t}>
                                    {" "}
                                    <button role="tab" className={$A(t?.cls)} aria-selected={t?.sel} onClick={t?.pick}>
                                      {$T(t?.label)}
                                      {$B(t?.err) && (
                                        <>
                                          <span style={$css("color: var(--error);")}>
                                            {" •"}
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
                        </>
                      )}
                      {" "}
                      <h3 className="sec">
                        {"THÔNG TIN "}{$T(v.bk?.guestLabel)}
                      </h3>
                      {" "}
                      <div className="g3">
                        {" "}
                        <div className={$A(`m-field ${$T(v.bk?.e?.phone)}`)}>
                          <label htmlFor="b-sdt">
                            {"Số điện thoại "}
                            <span className="req">
                              *
                            </span>
                          </label>
                          <div className="box">
                            <input id="b-sdt" inputMode="tel" placeholder="09xx xxx xxx" value={$T(v.bk?.g?.phone)} onChange={v.bk?.on?.phone} />
                          </div>
                          {$B(v.bk?.e?.phone) && (
                            <>
                              <span className="sup">
                                Nhập số điện thoại
                              </span>
                            </>
                          )}
                        </div>
                        {" "}
                        <div className={$A(`m-field ${$T(v.bk?.e?.name)}`)}>
                          <label htmlFor="b-ten">
                            {"Tên khách "}
                            <span className="req">
                              *
                            </span>
                          </label>
                          <div className="box">
                            <input id="b-ten" placeholder="Họ và tên" value={$T(v.bk?.g?.name)} onChange={v.bk?.on?.name} />
                          </div>
                          {$B(v.bk?.e?.name) && (
                            <>
                              <span className="sup">
                                Nhập tên khách
                              </span>
                            </>
                          )}
                        </div>
                        {" "}
                        <div className={$A(`m-field ${$T(v.bk?.e?.year)}`)}>
                          <label htmlFor="b-ns">
                            {"Năm sinh "}
                            <span className="req">
                              *
                            </span>
                          </label>
                          <div className="box">
                            <input id="b-ns" inputMode="numeric" placeholder="VD: 1995" value={$T(v.bk?.g?.year)} onChange={v.bk?.on?.year} />
                          </div>
                          {$B(v.bk?.e?.year) && (
                            <>
                              <span className="sup">
                                Nhập năm sinh
                              </span>
                            </>
                          )}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="g2">
                        {" "}
                        <div className={$A(`m-field ${$T(v.bk?.e?.from)}`)}>
                          <label htmlFor="b-don">
                            {"Điểm đón "}
                            <span className="req">
                              *
                            </span>
                          </label>
                          <div className="box">
                            <span className="ms" aria-hidden="true">
                              trip_origin
                            </span>
                            <input id="b-don" placeholder="Nhập hoặc chọn điểm đón" value={$T(v.bk?.g?.from)} onChange={v.bk?.on?.from} />
                          </div>
                          {$B(v.bk?.e?.from) && (
                            <>
                              <span className="sup">
                                Nhập điểm đón
                              </span>
                            </>
                          )}
                        </div>
                        {" "}
                        <div className={$A(`m-field ${$T(v.bk?.e?.to)}`)}>
                          <label htmlFor="b-tra">
                            {"Điểm trả "}
                            <span className="req">
                              *
                            </span>
                          </label>
                          <div className="box">
                            <span className="ms" aria-hidden="true">
                              location_on
                            </span>
                            <input id="b-tra" placeholder="Nhập hoặc chọn điểm trả" value={$T(v.bk?.g?.to)} onChange={v.bk?.on?.to} />
                          </div>
                          {$B(v.bk?.e?.to) && (
                            <>
                              <span className="sup">
                                Nhập điểm trả
                              </span>
                            </>
                          )}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="gnote">
                        {" "}
                        <div className="m-field">
                          <label htmlFor="b-gc">
                            Ghi chú
                          </label>
                          <div className="box">
                            <input id="b-gc" placeholder="VD: Khách không muốn ngồi hàng cuối" value={$T(v.bk?.g?.note)} onChange={v.bk?.on?.note} />
                          </div>
                        </div>
                        {" "}
                        <div className="m-field">
                          <label htmlFor="b-pt">
                            Phụ thu
                          </label>
                          <div className="box">
                            <input id="b-pt" inputMode="numeric" value={$T(v.bk?.g?.fee)} onChange={v.bk?.on?.fee} />
                            <span className="unit">
                              đ
                            </span>
                          </div>
                        </div>
                        {" "}
                        <div className="m-field">
                          <label htmlFor="b-src">
                            Nguồn khách
                          </label>
                          <div className="box">
                            <select id="b-src" value={$T(v.bk?.src)} onChange={v.bk?.onSrc}>
                              <option>
                                Tổng đài X.E
                              </option>
                              <option>
                                Vexere
                              </option>
                              <option>
                                Đại lý
                              </option>
                            </select>
                            <span className="ms" aria-hidden="true">
                              expand_more
                            </span>
                          </div>
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="g2">
                        {" "}
                        <label className="opt">
                          <input type="checkbox" checked={$B(v.bk?.g?.hasChild)} onChange={v.bk?.on?.hasChild} />
                          <div>
                            <b>
                              Đi cùng trẻ em
                            </b>
                            <span>
                              Tối đa 1 trẻ, không tính ghế
                            </span>
                          </div>
                        </label>
                        {" "}
                        <label className="opt">
                          <input type="checkbox" checked={$B(v.bk?.proxy)} onChange={v.bk?.onProxy} />
                          <div>
                            <b>
                              Vé đặt hộ
                            </b>
                            <span>
                              Thêm thông tin người đặt
                            </span>
                          </div>
                        </label>
                        {" "}
                      </div>
                      {" "}
                      {$B(v.bk?.g?.hasChild) && (
                        <>
                          {" "}
                          <div className="g2">
                            {" "}
                            <div className="m-field">
                              <label htmlFor="b-te">
                                Tên trẻ em
                              </label>
                              <div className="box">
                                <span className="ms" aria-hidden="true">
                                  child_care
                                </span>
                                <input id="b-te" placeholder="Tên bé" value={$T(v.bk?.g?.childName)} onChange={v.bk?.on?.childName} />
                              </div>
                            </div>
                            {" "}
                            <div className="m-field">
                              <label htmlFor="b-tens">
                                Năm sinh trẻ em
                              </label>
                              <div className="box">
                                <input id="b-tens" inputMode="numeric" placeholder="VD: 2022" value={$T(v.bk?.g?.childYear)} onChange={v.bk?.on?.childYear} />
                              </div>
                            </div>
                            {" "}
                          </div>
                          {" "}
                        </>
                      )}
                      {" "}
                      {$B(v.bk?.proxy) && (
                        <>
                          {" "}
                          <div className="g2">
                            {" "}
                            <div className="m-field">
                              <label htmlFor="b-hn">
                                Tên người đặt hộ
                              </label>
                              <div className="box">
                                <input id="b-hn" placeholder="Họ và tên" value={$T(v.bk?.proxyName)} onChange={v.bk?.onProxyName} />
                              </div>
                            </div>
                            {" "}
                            <div className="m-field">
                              <label htmlFor="b-hp">
                                SĐT người đặt hộ
                              </label>
                              <div className="box">
                                <input id="b-hp" inputMode="tel" placeholder="09xx xxx xxx" value={$T(v.bk?.proxyPhone)} onChange={v.bk?.onProxyPhone} />
                              </div>
                            </div>
                            {" "}
                          </div>
                          {" "}
                        </>
                      )}
                      {" "}
                    </div>
                    {" "}
                    <div className="book-side">
                      {" "}
                      <h3 className="sec">
                        THANH TOÁN
                      </h3>
                      {" "}
                      <div role="radiogroup" aria-label="Phương thức thanh toán" style={$css("display: flex; flex-direction: column; gap: 6px;")}>
                        {" "}
                        {$L(v.bk?.pays).map((p, i_p) => (
                          <React.Fragment key={i_p}>
                            {" "}
                            <button className={$A(`pay ${$T(p?.cls)}`)} role="radio" aria-checked={p?.sel} onClick={p?.pick}>
                              <span className="ms" aria-hidden="true">
                                {$T(p?.icon)}
                              </span>
                              {$T(p?.label)}
                            </button>
                            {" "}
                          </React.Fragment>
                        ))}
                        {" "}
                      </div>
                      {" "}
                      <div className="m-field" style={$css("min-width: 0;")}>
                        <label htmlFor="b-gia">
                          Giá vé mỗi khách
                        </label>
                        <div className="box">
                          <input id="b-gia" inputMode="numeric" value={$T(v.bk?.price)} onChange={v.bk?.onPrice} />
                          <span className="unit">
                            đ
                          </span>
                        </div>
                      </div>
                      {" "}
                      <div style={$css("display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: var(--corner-large); background: var(--surface-container-low);")}>
                        {" "}
                        <div className="money">
                          {"Giá vé × "}{$T(v.bk?.n)}
                          <b>
                            {$T(v.bk?.ticket)}
                          </b>
                        </div>
                        {" "}
                        <div className="money">
                          Phụ thu
                          <b>
                            {$T(v.bk?.fee)}
                          </b>
                        </div>
                        {" "}
                        <div className="money" style={$css("padding-top: 8px; border-top: 1px solid var(--outline-variant); align-items: baseline;")}>
                          Tổng thanh toán
                          <b style={$css("font-size: 20px; line-height: 28px; color: var(--primary);")}>
                            {$T(v.bk?.total)}
                          </b>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; align-items: center; justify-content: flex-end; gap: 8px; padding-top: 16px; border-top: 1px solid var(--surface-container-high);")}>
                    {" "}
                    {$B(v.bk?.hasErr) && (
                      <>
                        <span style={$css("margin-right: auto; font: 500 13px/18px var(--font-plain); color: var(--error);")}>
                          Còn thông tin bắt buộc chưa nhập
                        </span>
                      </>
                    )}
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Huỷ bỏ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.bk?.submit}>
                      <span className="ms" aria-hidden="true">
                        {$T(v.bk?.submitIcon)}
                      </span>
                      {$T(v.bk?.submitLabel)}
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
          {$B(v.dlgView) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="d-v" style={$css("max-width: 1000px; gap: 14px;")}>
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <div style={$css("flex: 1; display: flex; flex-direction: column; gap: 6px;")}>
                      {" "}
                      <h2 id="d-v">
                        {"Vé "}{$T(v.view?.code)}
                      </h2>
                      {" "}
                      <div style={$css("display: flex; flex-wrap: wrap; gap: 6px;")}>
                        {" "}
                        <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                          {$T(v.view?.lot)}{" · 20/11/2026 · Khung "}{$T(v.view?.hour)}
                        </span>
                        {" "}
                        <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                          {$T(v.view?.trip)}
                        </span>
                        {" "}
                        {$B(v.view?.hasGroup) && (
                          <>
                            <span className="m-status" style={$css("background: var(--secondary-container); color: var(--on-secondary-container);")}>
                              {"Nhóm "}{$T(v.view?.groupTxt)}
                            </span>
                          </>
                        )}
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.closeDlg}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div className="book-body">
                    {" "}
                    <div style={$css("flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 14px;")}>
                      {" "}
                      <h3 className="sec">
                        THÔNG TIN KHÁCH HÀNG
                      </h3>
                      {" "}
                      <div className="g3">
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Số điện thoại
                          </span>
                          <span className="v">
                            {$T(v.view?.phone)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Tên khách
                          </span>
                          <span className="v">
                            {$T(v.view?.name)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Năm sinh
                          </span>
                          <span className="v">
                            {$T(v.view?.year)}
                          </span>
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="g2">
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Điểm đón
                          </span>
                          <span className="v">
                            {$T(v.view?.from)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Điểm trả
                          </span>
                          <span className="v">
                            {$T(v.view?.to)}
                          </span>
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="gnote">
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Ghi chú
                          </span>
                          <span className="v">
                            {$T(v.view?.note)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Phụ thu
                          </span>
                          <span className="v">
                            {$T(v.view?.feeTxt)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Nguồn khách
                          </span>
                          <span className="v">
                            {$T(v.view?.source)}
                          </span>
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className="g2">
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Trẻ em đi cùng
                          </span>
                          <span className="v">
                            {$T(v.view?.childTxt)}
                          </span>
                        </div>
                        {" "}
                        <div className="m-view">
                          <span className="l">
                            Vé đặt hộ
                          </span>
                          <span className="v">
                            {$T(v.view?.bookerTxt)}
                          </span>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="book-side">
                      {" "}
                      <h3 className="sec">
                        THANH TOÁN
                      </h3>
                      {" "}
                      <div className="m-view">
                        <span className="l">
                          Hình thức
                        </span>
                        <span className="v">
                          <span className={$A(`m-status ${$T(v.view?.payCls)}`)}>
                            {$T(v.view?.pay)}
                          </span>
                        </span>
                      </div>
                      {" "}
                      <div className="m-view">
                        <span className="l">
                          Giá vé
                        </span>
                        <span className="v">
                          {$T(v.view?.priceTxt)}
                        </span>
                      </div>
                      {" "}
                      <div className="m-view">
                        <span className="l">
                          Phụ thu
                        </span>
                        <span className="v">
                          {$T(v.view?.feeTxt)}
                        </span>
                      </div>
                      {" "}
                      <div className="money" style={$css("padding: 12px 14px; border-radius: var(--corner-large); background: var(--surface-container-low); align-items: baseline;")}>
                        Tổng thanh toán
                        <b style={$css("font-size: 18px; line-height: 24px; color: var(--primary);")}>
                          {$T(v.view?.amount)}
                        </b>
                      </div>
                      {" "}
                      <div className="m-view">
                        <span className="l">
                          Người đặt
                        </span>
                        <span className="v">
                          {$T(v.view?.staff)}
                        </span>
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; flex-direction: column; gap: 8px; padding-top: 16px; border-top: 1px solid var(--surface-container-high);")}>
                    {" "}
                    <h3 className="sec">
                      NHẬT KÝ TÁC ĐỘNG
                    </h3>
                    {" "}
                    <table className="m-table">
                      <thead>
                        <tr>
                          <th style={$css("width: 140px;")}>
                            Thời gian
                          </th>
                          <th style={$css("width: 200px;")}>
                            Người tác động
                          </th>
                          <th>
                            Nội dung
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {$L(v.view?.log).map((l, i_l) => (
                          <React.Fragment key={i_l}>
                            <tr>
                              <td className="nw" style={$css("font-variant-numeric: tabular-nums; color: var(--on-surface-variant);")}>
                                {$T(l?.at)}
                              </td>
                              <td>
                                {$T(l?.who)}
                              </td>
                              <td>
                                {$T(l?.what)}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Đóng
                    </button>
                    {" "}
                    <button className="m-btn tonal" onClick={v.editFromView}>
                      <span className="ms" aria-hidden="true">
                        edit
                      </span>
                      Sửa vé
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
          {$B(v.dlgHist) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="d-h" style={$css("max-width: 920px; gap: 14px;")}>
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <div style={$css("flex: 1; display: flex; flex-direction: column; gap: 6px;")}>
                      {" "}
                      <h2 id="d-h">
                        {"Lịch sử tác động · "}{$T(v.histTitle)}
                      </h2>
                      {" "}
                      <span className="lbl">
                        {$T(v.lot)}{" · 20/11/2026 · Khung "}{$T(v.sel?.hour)}
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.closeDlg}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  {$L(v.hist).map((g, i_g) => (
                    <React.Fragment key={i_g}>
                      {" "}
                      <div className="grp" style={$css("padding-top: 0; border-top: 0;")}>
                        {" "}
                        {$B(g?.has) && (
                          <>
                            {" "}
                            <div className="scroll-x">
                              {" "}
                              <table className="m-table">
                                <thead>
                                  <tr>
                                    <th style={$css("width: 140px;")}>
                                      Thời gian
                                    </th>
                                    <th style={$css("width: 170px;")}>
                                      Vé · khách
                                    </th>
                                    <th style={$css("width: 190px;")}>
                                      Người tác động
                                    </th>
                                    <th>
                                      Nội dung
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {$L(g?.entries).map((l, i_l) => (
                                    <React.Fragment key={i_l}>
                                      <tr>
                                        <td className="nw" style={$css("font-variant-numeric: tabular-nums; color: var(--on-surface-variant);")}>
                                          {$T(l?.at)}
                                        </td>
                                        <td className="nw">
                                          <span className="main">
                                            {$T(l?.code)}
                                          </span>
                                          <span className="sub">
                                            {$T(l?.name)}
                                          </span>
                                        </td>
                                        <td>
                                          {$T(l?.who)}
                                        </td>
                                        <td>
                                          {$T(l?.what)}
                                        </td>
                                      </tr>
                                    </React.Fragment>
                                  ))}
                                </tbody>
                              </table>
                              {" "}
                            </div>
                            {" "}
                          </>
                        )}
                        {" "}
                        {$B(g?.empty) && (
                          <>
                            <div className="empty-row">
                              Chưa có tác động nào.
                            </div>
                          </>
                        )}
                        {" "}
                      </div>
                      {" "}
                    </React.Fragment>
                  ))}
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end;")}>
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Đóng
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
          {$B(v.dlgArr) && (
            <>
              {" "}
              <div className="scrim" style={$css("align-items: stretch; padding: 24px;")}>
                {" "}
                <section className="dlg arr" role="dialog" aria-modal="true" aria-labelledby="d-a">
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <div style={$css("flex: 1; display: flex; flex-direction: column; gap: 4px;")}>
                      {" "}
                      <h2 id="d-a">
                        {"Xếp xe · Khung "}{$T(v.arr?.hour)}
                      </h2>
                      {" "}
                      <span className="lbl">
                        {$T(v.arr?.lot)}{" · 20/11/2026 · Tích chọn khách bên trái, rồi bấm chuyển vào xe bên phải"}
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.closeDlg}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div className="arr-main">
                    {" "}
                    <div className="arr-left">
                      {" "}
                      <div style={$css("display: flex; align-items: center; gap: 8px; padding: 0 4px;")}>
                        {" "}
                        <h3 className="sec" style={$css("margin-right: auto;")}>
                          KHÁCH CHƯA XẾP ({$T(v.arr?.nPool)})
                        </h3>
                        {" "}
                        {$B(v.arr?.hasSel) && (
                          <>
                            <span style={$css("font: 600 13px/18px var(--font-plain); color: var(--primary);")}>
                              {"Đã chọn "}{$T(v.arr?.nSel)}
                            </span>
                            <button className="m-btn text" onClick={v.arr?.clearSel} style={$css("height: 32px;")}>
                              Bỏ chọn
                            </button>
                          </>
                        )}
                        {" "}
                        {$B(v.arr?.noSel) && (
                          <>
                            <button className="m-btn text" onClick={v.arr?.selAllVisible} style={$css("height: 32px;")}>
                              Chọn tất cả
                            </button>
                          </>
                        )}
                        {" "}
                      </div>
                      {" "}
                      <div className="arr-scroll">
                        {" "}
                        <table className="m-table arr-table">
                          <thead>
                            <tr>
                              <th style={$css("width: 36px;")}>
                                <span style={$css("position: absolute; left: -9999px;")}>
                                  Chọn
                                </span>
                              </th>
                              <th>
                                Khách
                              </th>
                              <th>
                                Điểm đón → trả
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {$L(v.arr?.rows).map((r, i_r) => (
                              <React.Fragment key={i_r}>
                                <tr className={$A(r?.cls)} onClick={r?.toggle}>
                                  <td>
                                    <input type="checkbox" checked={$B(r?.checked)} aria-label={r?.aria} style={$css("width: 18px; height: 18px; margin: 0; accent-color: var(--primary); pointer-events: none;")} onChange={$noop} />
                                  </td>
                                  <td className="nw">
                                    <span style={$css("display: flex; align-items: center; gap: 6px;")}>
                                      <span className="main">
                                        {$T(r?.name)}
                                      </span>
                                      {$B(r?.hasGroup) && (
                                        <>
                                          <span className="grpb">
                                            {$T(r?.group)}
                                          </span>
                                        </>
                                      )}
                                    </span>
                                    <span className="sub">
                                      {$T(r?.phone)}
                                    </span>
                                  </td>
                                  <td>
                                    <div className="route" style={$css("min-width: 160px;")}>
                                      <span>
                                        <span className="ms" aria-hidden="true">
                                          trip_origin
                                        </span>
                                        {$T(r?.from)}
                                      </span>
                                      <span>
                                        <span className="ms" aria-hidden="true">
                                          location_on
                                        </span>
                                        {$T(r?.to)}
                                      </span>
                                    </div>
                                  </td>
                                </tr>
                              </React.Fragment>
                            ))}
                          </tbody>
                        </table>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="arr-right">
                      {" "}
                      <h3 className="sec" style={$css("padding: 0 4px;")}>
                        XE TRONG KHUNG
                      </h3>
                      {" "}
                      <div className="arr-scroll" style={$css("display: flex; flex-direction: column; gap: 10px;")}>
                        {" "}
                        {$L(v.arr?.buses).map((c, i_c) => (
                          <React.Fragment key={i_c}>
                            {" "}
                            <div className="bus-card">
                              {" "}
                              <div style={$css("display: flex; align-items: center; gap: 10px;")}>
                                {" "}
                                <span className="veh" style={$css("font-size: 15px;")}>
                                  <span className="ic">
                                    <span className="ms" aria-hidden="true">
                                      {$T(c?.icon)}
                                    </span>
                                  </span>
                                  {$T(c?.title)}
                                </span>
                                {" "}
                              </div>
                              {" "}
                              <span className="meta">
                                {$T(c?.sub)}
                              </span>
                              {" "}
                              <div className="bar-row">
                                <span className="bar" aria-hidden="true">
                                  <i style={$css(`width: ${$T(c?.pct)}%;`)}></i>
                                </span>
                                <span className="lbl">
                                  {$T(c?.free)}
                                </span>
                              </div>
                              {" "}
                              {$B(c?.hasNames) && (
                                <>
                                  {" "}
                                  <div className="names">
                                    {$L(c?.names).map((p, i_p) => (
                                      <React.Fragment key={i_p}>
                                        <span className="nm">
                                          {$T(p?.name)}
                                          <button className="nm-x" onClick={p?.remove} aria-label={`Bỏ ${$T(p?.name)} khỏi xe`}>
                                            <span className="ms" aria-hidden="true">
                                              close
                                            </span>
                                          </button>
                                        </span>
                                      </React.Fragment>
                                    ))}
                                  </div>
                                  {" "}
                                </>
                              )}
                              {" "}
                              <button className="m-btn tonal bus-go" disabled={$B(c?.off)} onClick={c?.pick}>
                                <span className="ms" aria-hidden="true">
                                  arrow_forward
                                </span>
                                {$T(c?.btn)}
                              </button>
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
                  </div>
                  {" "}
                  <div className="arr-bar">
                    {" "}
                    <span className="lbl">
                      {"Đã xếp "}{$T(v.arr?.nPlaced)}{" khách · còn "}{$T(v.arr?.nPool)}{" khách chưa xếp"}
                    </span>
                    {" "}
                    <button className="m-btn text" onClick={v.arr?.reset} style={$css("height: 32px;")}>
                      Hoàn tác tất cả
                    </button>
                    {" "}
                    <span style={$css("flex: 1;")}></span>
                    {" "}
                    <button className="m-btn ghost" onClick={v.closeDlg}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.arr?.save}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      Lưu xếp xe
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
          {$B(v.hasBulk) && (
            <>
              {" "}
              <div className="bulk-wrap">
                <div className="bulk" role="region" aria-label="Thao tác với khách đã chọn">
                  {" "}
                  <span style={$css("font: 600 14px/20px var(--font-plain);")}>
                    {"Đã chọn "}{$T(v.nSel)}{" khách"}
                  </span>
                  {" "}
                  <span className="bsep" aria-hidden="true"></span>
                  {" "}
                  <button className="m-btn filled" onClick={v.bulkMove}>
                    <span className="ms" aria-hidden="true">
                      arrow_forward
                    </span>
                    Chuyển khung giờ
                  </button>
                  {" "}
                  <button className="m-btn ghost bdanger" onClick={v.bulkCancel}>
                    <span className="ms" aria-hidden="true">
                      delete
                    </span>
                    Huỷ vé
                  </button>
                  {" "}
                  <button className="m-btn text" onClick={v.clearSel}>
                    Bỏ chọn
                  </button>
                  {" "}
                </div>
              </div>
              {" "}
            </>
          )}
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
        </main>
        {" "}
      </div>
      {" "}
    </>
  );
}
