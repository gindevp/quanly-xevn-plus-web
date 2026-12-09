// Xe trung chuyển — chuyển từ XeTC.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './XeTC.css?raw';
import AppNav from './AppNav.jsx';

const ROUTES = ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Việt Trì', 'Phú Thọ', 'Yên Bái'];
const LOTS = { don: ['NĐ - GA', 'NĐ - HĐ', 'NĐ - BC'], tra: ['GA - NĐ', 'HĐ - NĐ', 'BC - NĐ'] };
const VEHS = [
  { id: 1, plate: '18B03112', driver: 'Lê Minh Quân', phone: '0912 664 102', seats: 9, route: 'Nam Định' },
  { id: 2, plate: '18B03187', driver: 'Trần Văn Tiến', phone: '0983 551 247', seats: 9, route: 'Nam Định' },
  { id: 3, plate: '18B03254', driver: 'Đào Văn Hải', phone: '0868 302 915', seats: 9, route: 'Nam Định' },
  { id: 4, plate: '18B03309', driver: 'Nguyễn Đức Mạnh', phone: '0355 918 460', seats: 16, route: 'Nam Định' }
];
const DRIVERS = VEHS.map(v => [v.driver, v.phone]).concat([['Phạm Văn Lực', '0916 220 431'], ['Vũ Đình Khải', '0974 813 562']]);
const PHONE = Object.fromEntries(DRIVERS);
// Chuyến TC: một xe chạy nhiều chuyến trong ngày
const TRIPS = [
  [1, 'don', '05:10', 1], [2, 'don', '05:15', 2], [3, 'don', '05:20', 4], [4, 'don', '06:10', 1], [5, 'don', '06:15', 3], [6, 'don', '07:10', 2],
  [7, 'tra', '16:55', 3], [8, 'tra', '17:00', 1], [9, 'tra', '18:55', 2], [10, 'tra', '19:00', 4]
].map(([id, type, time, veh]) => ({ id, type, time, veh, driver: VEHS.find(v => v.id === veh).driver, route: 'Nam Định' }));
const C = (id, type, time, tc, lot, name, phone, code, pax, addr, trip) => ({ id, type, time, tc, lot, name, phone, code, pax, addr, trip: trip || 0, route: 'Nam Định' });
const INIT = [
  C(1, 'don', '06:00', '05:15', 'NĐ - GA', 'Nguyễn Thu Hà', '0912 *** 381', 'VE930970-01', 1, '12 Trần Hưng Đạo, P. Bà Triệu'),
  C(2, 'don', '06:00', '05:20', 'NĐ - GA', 'Trần Văn Minh', '0983 *** 120', 'VE930970-03', 2, 'KĐT Hoà Vượng, lô B4'),
  C(3, 'don', '06:00', '05:25', 'NĐ - HĐ', 'Lê Thị Hồng', '0868 *** 774', 'VE930971-02', 1, 'Ngã tư Đông A, Lộc Hạ'),
  C(4, 'don', '06:00', '05:10', 'NĐ - BC', 'Phạm Quốc Bảo', '0904 *** 552', 'VE930972-01', 3, '45 Văn Cao, P. Năng Tĩnh', 1),
  C(5, 'don', '06:00', '05:10', 'NĐ - GA', 'Đỗ Mai Anh', '0355 *** 908', 'VE930970-05', 1, 'Chợ Rồng, Hà Thanh', 1),
  C(6, 'don', '06:00', '05:20', 'NĐ - HĐ', 'Hoàng Đức Long', '0977 *** 216', 'VE930971-04', 2, 'Big C Nam Định, Lê Hồng Phong'),
  C(7, 'don', '06:00', '05:15', 'NĐ - BC', 'Vũ Thị Lan', '0389 *** 445', 'VE930972-03', 1, 'Thị trấn Mỹ Lộc'),
  C(8, 'don', '06:00', '05:30', 'NĐ - GA', 'Bùi Văn Tú', '0936 *** 027', 'VE930970-07', 1, '88 Điện Biên, P. Cửa Bắc'),
  C(9, 'don', '06:00', '05:25', 'NĐ - GA', 'Ngô Thanh Thảo', '0961 *** 330', 'VE930970-08', 2, 'Thành Chung, P. Vị Xuyên'),
  C(10, 'don', '07:00', '06:15', 'NĐ - GA', 'Phạm Hải Yến', '0965 *** 235', 'VE931001-01', 3, 'KS White Palace, Phạm Thế Hiển'),
  C(11, 'don', '07:00', '06:20', 'NĐ - BC', 'Phan Thu Trang', '0918 *** 663', 'VE931002-01', 2, '23 Hàn Thuyên, P. Vị Xuyên'),
  C(12, 'don', '07:00', '06:15', 'NĐ - HĐ', 'Đinh Công Sơn', '0329 *** 581', 'VE931003-02', 1, 'Lộc Vượng, gần cầu Đò Quan', 5),
  C(13, 'don', '07:00', '06:10', 'NĐ - GA', 'Lý Thu Phương', '0918 *** 104', 'VE931001-04', 1, 'Vụ Bản, ngã ba Gôi'),
  C(14, 'don', '08:00', '07:15', 'NĐ - GA', 'Trịnh Văn Hậu', '0912 *** 772', 'VE931101-01', 2, '102 Trường Chinh, P. Hạ Long'),
  C(15, 'don', '08:00', '07:20', 'NĐ - BC', 'Mai Thị Hoa', '0975 *** 018', 'VE931102-02', 1, 'Nam Vân, gần UBND xã'),
  C(16, 'tra', '15:00', '17:00', 'GA - NĐ', 'Kiều Văn Đạt', '0904 *** 390', 'VE929801-01', 1, '17 Quang Trung, P. Quang Trung'),
  C(17, 'tra', '15:00', '17:00', 'HĐ - NĐ', 'Tạ Thị Ngân', '0386 *** 551', 'VE929802-03', 2, 'KĐT Dệt May, P. Lộc Hạ'),
  C(18, 'tra', '15:00', '16:55', 'BC - NĐ', 'Vương Minh Khoa', '0972 *** 846', 'VE929803-01', 1, 'Thị trấn Mỹ Lộc', 7),
  C(19, 'tra', '15:00', '17:00', 'GA - NĐ', 'Đặng Thu Uyên', '0915 *** 207', 'VE929801-04', 2, '56 Máy Tơ, P. Bà Triệu'),
  C(20, 'tra', '17:00', '19:00', 'GA - NĐ', 'Cao Văn Thịnh', '0868 *** 993', 'VE929901-02', 1, 'Lộc An, gần chợ Viềng'),
  C(21, 'tra', '17:00', '18:55', 'BC - NĐ', 'Lưu Thị Mến', '0347 *** 615', 'VE929902-01', 3, 'Vụ Bản, ngã ba Gôi'),
  C(22, 'tra', '17:00', '19:00', 'HĐ - NĐ', 'Hà Quang Vinh', '0936 *** 482', 'VE929903-01', 1, '9 Hoàng Văn Thụ, P. Vị Xuyên')
];
// Người đi cùng trong cùng đơn (mỗi người là 1 khách, 1 dòng)
const COMP = {
  2: ['Trần Thị Thu'], 4: ['Phạm Minh Đức', 'Phạm Gia Huy'], 6: ['Hoàng Thị Mai'], 9: ['Ngô Văn Tùng'],
  10: ['Phạm Minh Đức', 'Phạm Gia Huy'], 11: ['Phan Văn Khoa'], 14: ['Trịnh Thị Duyên'], 17: ['Tạ Văn Hùng'],
  19: ['Đặng Minh Quân'], 21: ['Lưu Văn Bình', 'Lưu Thị Na']
};
const PEOPLE = (() => {
  const out = [], next = {};
  let g = { don: 0, tra: 0 };
  INIT.forEach(b => {
    const comp = COMP[b.id] || [];
    const grp = comp.length ? 'N' + (++g[b.type]) : '';
    const base = b.code.replace(/-\d+$/, '');
    out.push(Object.assign({}, b, { id: b.id * 10, pax: 1, grp }));
    comp.forEach((nm, k) => {
      next[base] = (next[base] || 10) + 1;
      out.push(Object.assign({}, b, { id: b.id * 10 + k + 1, name: nm, code: base + '-' + next[base], pax: 1, grp }));
    });
  });
  return out;
})();
const ALL_FROM = '00:00', ALL_TO = '24:00';
const STEPS = Array.from({ length: 49 }, (_, i) => String(Math.floor(i / 2)).padStart(2, '0') + ':' + (i % 2 ? '30' : '00'));

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { ed: null, edSub: null, trips: TRIPS, sub: null, list: PEOPLE, type: 'don', route: 'Nam Định', lot: '', from: ALL_FROM, to: ALL_TO, dFrom: '', dTo: '', drv: '', q: '', menu: null, sel: [], toast: '', prev: null, cx: null };
  }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = (msg, prev) => { clearTimeout(this.tt); this.setState({ toast: msg, prev: prev || null }); this.tt = setTimeout(() => this.setState({ toast: '', prev: null }), 4000); };
    const inRange = t => t >= st.from && t <= st.to;
    const ranged = st.from !== ALL_FROM || st.to !== ALL_TO;
    const digits = x => String(x || '').replace(/\D/g, '');
    const q = st.q.trim().toLowerCase(), qd = digits(st.q);
    const matchQ = c => !q || (c.name + ' ' + c.code + ' ' + c.addr).toLowerCase().indexOf(q) >= 0 || (qd.length >= 3 && digits(c.phone).indexOf(qd) >= 0);
    const base = c => c.type === st.type && c.route === st.route;
    const pool = st.list.filter(c => base(c) && !c.trip && inRange(c.tc) && (!st.lot || c.lot === st.lot) && matchQ(c))
      .sort((a, b) => a.tc.localeCompare(b.tc) || a.addr.localeCompare(b.addr) || a.id - b.id);
    const sel = st.sel.filter(id => pool.some(c => c.id === id));
    const selPax = pool.filter(c => sel.indexOf(c.id) >= 0).reduce((n, c) => n + c.pax, 0);
    const toggle = id => { const s = this.state.sel.slice(); const i = s.indexOf(id); if (i >= 0) s.splice(i, 1); else s.push(id); this.setState({ sel: s }); };
    const mk = (key, list, required) => {
      const v = st[key];
      return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
        toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
        clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ [key]: required ? v : '', menu: null }); },
        opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState({ [key]: (o === v && !required) ? '' : o, menu: null, sel: [] }) })) };
    };
    const dFrom = st.dFrom || st.from, dTo = st.dTo || st.to;
    const rangeBad = dTo <= dFrom;
    const pickList = (k, list) => {
      const cur = k === 'from' ? dFrom : dTo, open = st.sub === k;
      return { text: cur, open, boxCls: open ? 'open' : '',
        toggle: () => this.setState({ sub: this.state.sub === k ? null : k }),
        opts: list.map(o => ({ label: o, on: o === cur, cls: o === cur ? 'on' : '', sel: o === cur ? 'true' : 'false',
          dis: k === 'to' ? o <= dFrom : o >= dTo,
          pick: () => this.setState(k === 'from' ? { dFrom: o, dTo: dTo, sub: null } : { dTo: o, dFrom: dFrom, sub: null }) })) };
    };
    const tr = {
      on: ranged, off: !ranged, cls: ranged ? 'on' : '', value: st.from + ' – ' + st.to, open: st.menu === 'time',
      err: rangeBad ? 'error' : '', errOn: rangeBad,
      from: pickList('from', STEPS.slice(0, -1)), to: pickList('to', STEPS.slice(1)),
      toggle: () => this.setState({ menu: this.state.menu === 'time' ? null : 'time', dFrom: '', dTo: '', sub: null }),
      apply: () => { if (rangeBad) return; this.setState({ from: dFrom, to: dTo, menu: null, sub: null, sel: [], dFrom: '', dTo: '' }); },
      reset: () => this.setState({ from: ALL_FROM, to: ALL_TO, menu: null, sub: null, dFrom: '', dTo: '' }),
      clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ from: ALL_FROM, to: ALL_TO, menu: null }); }
    };
    const vehOf = id => VEHS.find(v => v.id === id);
    const vehs = st.trips.filter(t => t.type === st.type && inRange(t.time)).map(t => Object.assign({}, t, { v: vehOf(t.veh) }))
      .filter(t => t.route === st.route && (!st.drv || t.driver === st.drv))
      .sort((a, b) => a.time.localeCompare(b.time))
      .map(t => {
      const v = t.v;
      const on = st.list.filter(c => c.trip === t.id);
      const used = on.reduce((n, c) => n + c.pax, 0), left = v.seats - used;
      const fits = selPax > 0 && selPax <= left;
      return {
        time: t.time, plate: v.plate, driver: t.driver, phone: PHONE[t.driver] || '', seats: v.seats, used,
        edit: () => this.setState({ ed: { id: t.id, time: t.time, veh: t.veh, driver: t.driver, tried: false }, edSub: null }),
        cancel: () => this.setState({ cx: { id: t.id, time: t.time, plate: v.plate, n: on.length } }),
        leftText: left > 0 ? 'còn ' + left + ' chỗ' : 'đã đủ chỗ',
        cls: 'vcard' + (left <= 0 ? ' full' : ''), bar: 'width: ' + Math.min(100, Math.round(used / v.seats * 100)) + '%;',
        hasPax: on.length > 0, noPax: on.length === 0,
        pax: on.map((c, i) => ({ pin: st.type === 'don' ? 'trip_origin' : 'location_on', stt: i + 1, time: c.time, lot: c.lot, grp: c.grp, hasGrp: !!c.grp, phone: c.phone, code: c.code, name: c.name, pax: c.pax, addr: c.addr, remove: () => {
          const before = st.list; this.setState({ list: st.list.map(x => x.id === c.id ? Object.assign({}, x, { trip: 0 }) : x) }); flash('Đã bỏ ' + c.name + ' khỏi chuyến ' + t.time + ' xe ' + v.plate, before); } })),
        cantAdd: !fits, addIcon: fits ? 'group_add' : 'block',
        addText: fits ? 'Gom ' + selPax + ' khách' : 'Thiếu ' + (selPax - left) + ' chỗ',
        add: () => {
          if (!fits) return;
          const before = st.list;
          this.setState({ list: st.list.map(c => sel.indexOf(c.id) >= 0 ? Object.assign({}, c, { trip: t.id }) : c), sel: [] });
          flash('Đã gom ' + selPax + ' khách vào chuyến ' + t.time + ' xe ' + v.plate, before);
        }
      };
    });
    const E = st.ed;
    let ed = { show: false, err: {}, msg: {}, msgOn: {} };
    if (E) {
      const setE = o => this.setState({ ed: Object.assign({}, this.state.ed, o) });
      const veh = vehOf(E.veh);
      const usedNow = E.id ? st.list.filter(c => c.trip === E.id).length : 0;
      const clash = st.trips.find(t => t.id !== E.id && t.time === E.time && (t.veh === E.veh || t.driver === E.driver));
      const msg = {
        time: !E.time ? 'Chọn giờ chạy' : '',
        veh: !veh ? 'Chọn xe' : veh.seats < usedNow ? 'Xe chỉ có ' + veh.seats + ' chỗ, chuyến đang có ' + usedNow + ' khách' : '',
        drv: !E.driver ? 'Chọn lái xe' : ''
      };
      const bad = Object.keys(msg).some(k => msg[k]);
      const sub = (k, list) => {
        const open = st.edSub === k;
        const cur = k === 'veh' ? E.veh : E.driver;
        return { open, boxCls: open ? 'open' : '',
          text: k === 'veh' ? (veh ? veh.plate + ' · ' + veh.seats + ' chỗ' : 'Chọn xe') : (E.driver || 'Chọn lái xe'),
          toggle: () => this.setState({ edSub: this.state.edSub === k ? null : k }),
          opts: list.map(o => ({ label: o.label, sub: o.sub, on: o.v === cur, cls: o.v === cur ? 'on' : '', sel: o.v === cur ? 'true' : 'false',
            pick: () => { setE(k === 'veh' ? { veh: o.v, driver: E.driver || vehOf(o.v).driver } : { driver: o.v }); this.setState({ edSub: null }); } })) };
      };
      ed = {
        show: true, title: E.id ? 'Sửa chuyến trung chuyển' : 'Tạo chuyến trung chuyển', ok: E.id ? 'Lưu' : 'Tạo chuyến',
        typeLabel: st.type === 'don' ? 'Đón khách' : 'Trả khách', route: st.route,
        time: E.time, onTime: e => setE({ time: e.target.value }),
        veh: sub('veh', VEHS.filter(v => v.route === st.route).map(v => ({ v: v.id, label: v.plate, sub: v.seats + ' chỗ · ' + v.driver }))),
        drv: sub('drv', DRIVERS.map(d => ({ v: d[0], label: d[0], sub: d[1] }))),
        phone: PHONE[E.driver] || '', hasPax: usedNow > 0, used: usedNow,
        err: Object.fromEntries(Object.keys(msg).map(k => [k, E.tried && msg[k] ? 'err' : ''])),
        msgOn: Object.fromEntries(Object.keys(msg).map(k => [k, !!(E.tried && msg[k])])), msg,
        closeSub: () => this.setState({ edSub: null }),
        close: () => this.setState({ ed: null, edSub: null }),
        save: () => {
          if (bad) { setE({ tried: true }); return; }
          if (E.id) {
            this.setState({ trips: st.trips.map(t => t.id === E.id ? Object.assign({}, t, { time: E.time, veh: E.veh, driver: E.driver }) : t), ed: null, edSub: null });
            flash('Đã lưu chuyến ' + E.time + ' xe ' + veh.plate);
          } else {
            const id = Math.max(0, ...st.trips.map(t => t.id)) + 1;
            this.setState({ trips: st.trips.concat([{ id, type: st.type, time: E.time, veh: E.veh, driver: E.driver, route: st.route }]), ed: null, edSub: null });
            flash('Đã tạo chuyến ' + E.time + ' xe ' + veh.plate);
          }
        }
      };
    }
    const CX = st.cx;
    const cx = CX ? { show: true, time: CX.time, plate: CX.plate,
      body: CX.n ? CX.n + ' khách trên chuyến sẽ quay lại danh sách khách chờ để gom vào chuyến khác.' : 'Chuyến chưa có khách nào.',
      no: () => this.setState({ cx: null }),
      yes: () => { const before = { list: st.list, trips: st.trips };
        this.setState({ trips: st.trips.filter(t => t.id !== CX.id), list: st.list.map(c => c.trip === CX.id ? Object.assign({}, c, { trip: 0 }) : c), cx: null });
        flash('Đã huỷ chuyến ' + CX.time + ' xe ' + CX.plate + (CX.n ? ', ' + CX.n + ' khách quay lại danh sách chờ' : ''), before); } } : { show: false };
    const isDon = st.type === 'don';
    const totalPax = pool.reduce((n, c) => n + c.pax, 0);
    return {
      types: [['don', 'Đón khách', 'login'], ['tra', 'Trả khách', 'logout']].map(([k, l, ic]) => ({ label: l, icon: ic, cls: k === st.type ? 'on' : '', sel: k === st.type ? 'true' : 'false',
        pick: () => this.setState({ type: k, lot: '', from: ALL_FROM, to: ALL_TO, sel: [], menu: null }) })),
      q: st.q, onQ: e => this.setState({ q: e.target.value }),
      f: {
        route: mk('route', ROUTES, true), lot: mk('lot', LOTS[st.type]),
        drv: mk('drv', DRIVERS.map(d => d[0]))
      },
      tr,
      closeMenus: () => this.setState({ menu: null, sub: null }),
      anyActive: !!(st.q || st.lot || st.drv || ranged),
      clearAll: () => this.setState({ q: '', lot: '', drv: '', from: ALL_FROM, to: ALL_TO, menu: null }),
      leftTitle: isDon ? 'Khách chờ đón' : 'Khách chờ trả', leftCount: pool.length + ' khách', leftN: pool.length,
      addrHead: isDon ? 'Địa chỉ đón' : 'Địa chỉ trả', timeHead: isDon ? 'Giờ đón TC' : 'Giờ trả TC',
      cust: pool.map((c, i) => ({ grp: c.grp, hasGrp: !!c.grp, stt: i + 1, tc: c.tc, name: c.name, phone: c.phone, code: c.code, pax: c.pax, addr: c.addr, time: c.time, lot: c.lot,
        pin: isDon ? 'trip_origin' : 'location_on', checked: sel.indexOf(c.id) >= 0,
        cls: 'crow' + (sel.indexOf(c.id) >= 0 ? ' sel' : ''), toggle: () => toggle(c.id) })),
      stop: e => { if (e && e.stopPropagation) e.stopPropagation(); },
      allSel: pool.length > 0 && sel.length === pool.length,
      toggleAll: () => this.setState({ sel: sel.length === pool.length ? [] : pool.map(c => c.id) }),
      hasSel: sel.length > 0, selN: sel.length, selPax, clearSel: () => this.setState({ sel: [] }),
      leftEmpty: pool.length === 0,
      leftEmptyText: q || st.lot || ranged ? 'Không có khách nào khớp bộ lọc.' : st.list.some(base) ? 'Đã gom hết khách lên xe.' : 'Chưa có khách cần trung chuyển trên tuyến này.',
      vehs, vehCount: vehs.length, vehEmpty: vehs.length === 0, slotLabel: ranged ? st.from + ' – ' + st.to : 'cả ngày',
      ed, cx, openAdd: () => this.setState({ ed: { id: 0, time: '', veh: 0, driver: '', tried: false }, edSub: null }),
      toastOn: !!st.toast, toast: st.toast, undoOn: !!st.prev,
      undo: () => { clearTimeout(this.tt); const p = st.prev; this.setState(p && p.trips ? { list: p.list, trips: p.trips, toast: '', prev: null } : { list: p, toast: '', prev: null }); }
    };
  }
}

const DEFAULTS = {};

export default function XeTC(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Xe trung chuyển" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <header style={$css("display: flex; align-items: center; gap: 16px;")}>
            {" "}
            <h1 className="page-title">
              Xe trung chuyển
            </h1>
            {" "}
            <div className="seg2" role="radiogroup" aria-label="Loại trung chuyển">
              {" "}
              {$L(v.types).map((t, i_t) => (
                <React.Fragment key={i_t}>
                  <button role="radio" className={$A(t?.cls)} aria-checked={t?.sel} onClick={t?.pick}>
                    {$T(t?.label)}
                  </button>
                </React.Fragment>
              ))}
              {" "}
            </div>
            {" "}
            <span style={$css("flex: 1;")}></span>
            {" "}
            <button className="m-btn filled" onClick={v.openAdd}>
              <span className="ms" aria-hidden="true">
                add
              </span>
              Tạo chuyến TC
            </button>
            {" "}
          </header>
          {" "}
          <div className="fbar tcbar" role="search" aria-label="Lọc khách và chuyến trung chuyển">
            {" "}
            <label className="fsearch">
              <span className="ms" aria-hidden="true">
                search
              </span>
              <input type="search" placeholder="Tìm khách" title="Tên, SĐT, mã vé hoặc địa chỉ" aria-label="Tìm khách theo tên, SĐT, mã vé hoặc địa chỉ" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
            </label>
            {" "}
            <div className="fwrap">
              {" "}
              <button className={$A(`fchip ${$T(v.f?.route?.cls)}`)} aria-label={`Tuyến: ${$T(v.f?.route?.value)}`} title="Tuyến" aria-haspopup="listbox" aria-expanded={v.f?.route?.open} onClick={v.f?.route?.toggle}>
                <span className="ms" aria-hidden="true">
                  location_on
                </span>
                {$B(v.f?.route?.on) && (
                  <>
                    {$T(v.f?.route?.value)}
                    <span className="ms" aria-hidden="true">
                      expand_more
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
            <button className="fchip datechip" title="Ngày đi">
              <span className="ms" aria-hidden="true">
                calendar_month
              </span>
              03/12/2026
            </button>
            {" "}
            <div className="fwrap">
              {" "}
              <button className={$A(`fchip ${$T(v.tr?.cls)}`)} title="Giờ chạy xe trung chuyển" aria-haspopup="dialog" aria-expanded={v.tr?.open} onClick={v.tr?.toggle}>
                <span className="ms" aria-hidden="true">
                  schedule
                </span>
                {$B(v.tr?.on) && (
                  <>
                    {$T(v.tr?.value)}
                    <span className="fx" role="button" aria-label="Bỏ lọc giờ đi" onClick={v.tr?.clear}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </span>
                  </>
                )}
                {$B(v.tr?.off) && (
                  <>
                    Cả ngày
                    <span className="ms" aria-hidden="true">
                      expand_more
                    </span>
                  </>
                )}
              </button>
              {" "}
              {$B(v.tr?.open) && (
                <>
                  {" "}
                  <div className="fback" onClick={v.closeMenus}></div>
                  {" "}
                  <div className="tpop" role="dialog" aria-label="Chọn khoảng giờ chạy xe trung chuyển">
                    {" "}
                    <span className="ttl">
                      Giờ chạy xe trung chuyển
                    </span>
                    {" "}
                    <div className="row2">
                      {" "}
                      <div className={$A(`m-field dd ${$T(v.tr?.err)}`)}>
                        <label id="l-from">
                          Từ
                        </label>
                        <button type="button" className={$A(`box ${$T(v.tr?.from?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.tr?.from?.open} aria-labelledby="l-from" onClick={v.tr?.from?.toggle}>
                          <span className="v">
                            {$T(v.tr?.from?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.tr?.from?.open) && (
                          <>
                            <div className="fmenu tmenu" role="listbox" aria-labelledby="l-from">
                              {$L(v.tr?.from?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} disabled={$B(o?.dis)} onClick={o?.pick}>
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
                      <div className={$A(`m-field dd ${$T(v.tr?.err)}`)}>
                        <label id="l-to">
                          Đến
                        </label>
                        <button type="button" className={$A(`box ${$T(v.tr?.to?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.tr?.to?.open} aria-labelledby="l-to" onClick={v.tr?.to?.toggle}>
                          <span className="v">
                            {$T(v.tr?.to?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.tr?.to?.open) && (
                          <>
                            <div className="fmenu tmenu" role="listbox" aria-labelledby="l-to">
                              {$L(v.tr?.to?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} disabled={$B(o?.dis)} onClick={o?.pick}>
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
                    </div>
                    {" "}
                    {$B(v.tr?.errOn) && (
                      <>
                        <span style={$css("font: 400 12px/16px var(--font-plain); color: var(--error);")}>
                          Giờ kết thúc phải sau giờ bắt đầu
                        </span>
                      </>
                    )}
                    {" "}
                    <div className="acts">
                      <button className="m-btn ghost" onClick={v.tr?.reset}>
                        Cả ngày
                      </button>
                      <button className="m-btn filled" onClick={v.tr?.apply}>
                        Áp dụng
                      </button>
                    </div>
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
              <button className={$A(`fchip ${$T(v.f?.drv?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.drv?.open} onClick={v.f?.drv?.toggle}>
                <span className="k">
                  Lái xe TC
                </span>
                {$B(v.f?.drv?.on) && (
                  <>
                    {": "}{$T(v.f?.drv?.value)}
                    <span className="fx" role="button" aria-label="Bỏ lọc Lái xe TC" onClick={v.f?.drv?.clear}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </span>
                  </>
                )}
                {$B(v.f?.drv?.off) && (
                  <>
                    <span className="ms" aria-hidden="true">
                      expand_more
                    </span>
                  </>
                )}
              </button>
              {" "}
              {$B(v.f?.drv?.open) && (
                <>
                  {" "}
                  <div className="fback" onClick={v.closeMenus}></div>
                  {" "}
                  <div className="fmenu" role="listbox" aria-label="Lái xe TC">
                    {" "}
                    {$L(v.f?.drv?.opts).map((o, i_o) => (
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
          <div className="tc">
            {" "}
            <section className="card" aria-labelledby="tc-kh">
              {" "}
              <div className="ph">
                {" "}
                <h2 id="tc-kh">
                  {$T(v.leftTitle)}
                </h2>
                <span className="cnt">
                  {$T(v.leftN)}
                </span>
                <span className="sp"></span>
                {" "}
                {$B(v.hasSel) && (
                  <>
                    <div className="selbar" role="status">
                      {"Đã chọn "}{$T(v.selN)}
                      <button onClick={v.clearSel}>
                        Bỏ chọn
                      </button>
                    </div>
                  </>
                )}
                {" "}
              </div>
              {" "}
              <div className="plist">
                {" "}
                <div className="crow head">
                  <input type="checkbox" className="cb" checked={$B(v.allSel)} onChange={v.toggleAll} aria-label="Chọn tất cả khách" />
                  <span className="stt">
                    STT
                  </span>
                  <span>
                    Chuyến đi
                  </span>
                  <span>
                    Thông tin khách
                  </span>
                  <span>
                    {$T(v.addrHead)}
                  </span>
                </div>
                {" "}
                {$L(v.cust).map((c, i_c) => (
                  <React.Fragment key={i_c}>
                    {" "}
                    <div className={$A(c?.cls)} onClick={c?.toggle}>
                      {" "}
                      <input type="checkbox" className="cb" checked={$B(c?.checked)} onChange={c?.toggle} onClick={v.stop} aria-label={`Chọn ${$T(c?.name)}`} />
                      {" "}
                      <span className="stt">
                        {$T(c?.stt)}
                      </span>
                      {" "}
                      <span>
                        <span className="tm">
                          {$T(c?.time)}
                        </span>
                        <span className="sb">
                          {$T(c?.lot)}
                        </span>
                      </span>
                      {" "}
                      <span title={$A(`Mã vé ${$T(c?.code)}`)}>
                        <span className="nm">
                          {$T(c?.name)}
                          {$B(c?.hasGrp) && (
                            <>
                              {" "}
                              <span className="grp" title={$A(`Đi cùng nhóm ${$T(c?.grp)}`)}>
                                {$T(c?.grp)}
                              </span>
                            </>
                          )}
                        </span>
                        <span className="sb">
                          {$T(c?.phone)}
                        </span>
                      </span>
                      {" "}
                      <span className="addr" title={$A(c?.addr)}>
                        {$T(c?.addr)}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
                {$B(v.leftEmpty) && (
                  <>
                    <div className="empty-row">
                      {$T(v.leftEmptyText)}
                    </div>
                  </>
                )}
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className="card" aria-labelledby="tc-xe">
              {" "}
              <div className="ph">
                <h2 id="tc-xe">
                  Chuyến trung chuyển
                </h2>
                <span className="cnt">
                  {$T(v.vehCount)}
                </span>
              </div>
              {" "}
              <div className="vlist">
                {" "}
                {$L(v.vehs).map((v, i_v) => (
                  <React.Fragment key={i_v}>
                    {" "}
                    <article className={$A(v?.cls)} aria-label={`Chuyến ${$T(v?.time)} xe ${$T(v?.plate)}`}>
                      {" "}
                      <div className="vh">
                        {" "}
                        <span className="vt">
                          {$T(v?.time)}
                        </span>
                        {" "}
                        <span className="vinfo">
                          <span className="pl">
                            {$T(v?.plate)}
                          </span>
                          <span className="dr" title={$A(v?.phone)}>
                            {$T(v?.driver)}
                          </span>
                        </span>
                        {" "}
                        <span className="sp"></span>
                        {" "}
                        <span className="seat" title={$A(`Đã xếp ${$T(v?.used)} / ${$T(v?.seats)} chỗ`)}>
                          <span className="meter" aria-hidden="true">
                            <span style={$css(v?.bar)}></span>
                          </span>
                          {$T(v?.used)}/{$T(v?.seats)}
                        </span>
                        {" "}
                        {$B(v.hasSel) && (
                          <>
                            <button className="vadd" disabled={$B(v?.cantAdd)} onClick={v?.add}>
                              <span className="ms" aria-hidden="true">
                                {$T(v?.addIcon)}
                              </span>
                              {$T(v?.addText)}
                            </button>
                          </>
                        )}
                        {" "}
                        <button className="icon-btn" aria-label={`Sửa chuyến ${$T(v?.time)} xe ${$T(v?.plate)}`} title="Sửa chuyến" onClick={v?.edit}>
                          <span className="ms" aria-hidden="true">
                            edit
                          </span>
                        </button>
                        {" "}
                        <button className="icon-btn del" aria-label={`Huỷ chuyến ${$T(v?.time)} xe ${$T(v?.plate)}`} title="Huỷ chuyến" onClick={v?.cancel}>
                          <span className="ms" aria-hidden="true">
                            delete
                          </span>
                        </button>
                        {" "}
                      </div>
                      {" "}
                      {$B(v?.hasPax) && (
                        <>
                          {" "}
                          <div role="table" aria-label={`Khách trên chuyến ${$T(v?.time)}`}>
                            {" "}
                            {$L(v?.pax).map((p, i_p) => (
                              <React.Fragment key={i_p}>
                                {" "}
                                <div className="vrow" role="row">
                                  {" "}
                                  <span className="stt">
                                    {$T(p?.stt)}
                                  </span>
                                  {" "}
                                  <span>
                                    <span className="tm">
                                      {$T(p?.time)}
                                    </span>
                                    <span className="sb">
                                      {$T(p?.lot)}
                                    </span>
                                  </span>
                                  {" "}
                                  <span title={$A(`Mã vé ${$T(p?.code)}`)}>
                                    <span className="nm">
                                      {$T(p?.name)}
                                      {$B(p?.hasGrp) && (
                                        <>
                                          {" "}
                                          <span className="grp" title={$A(`Đi cùng nhóm ${$T(p?.grp)}`)}>
                                            {$T(p?.grp)}
                                          </span>
                                        </>
                                      )}
                                    </span>
                                    <span className="sb">
                                      {$T(p?.phone)}
                                    </span>
                                  </span>
                                  {" "}
                                  <span className="addr" title={$A(p?.addr)}>
                                    {$T(p?.addr)}
                                  </span>
                                  {" "}
                                  <button className="rm" aria-label={`Bỏ ${$T(p?.name)} khỏi chuyến`} title="Bỏ khỏi chuyến" onClick={p?.remove}>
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
                          </div>
                          {" "}
                        </>
                      )}
                      {" "}
                    </article>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
                {$B(v.vehEmpty) && (
                  <>
                    <div className="empty-row">
                      Không có chuyến trung chuyển nào trong khoảng giờ này.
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
          {$B(v.ed?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="tc-ed" style={$css("max-width: 520px;")}>
                  {" "}
                  <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
                    {" "}
                    <div style={$css("flex: 1; display: flex; flex-direction: column; gap: 6px;")}>
                      <h2 id="tc-ed">
                        {$T(v.ed?.title)}
                      </h2>
                      <span className="m-status info" style={$css("align-self: flex-start;")}>
                        {$T(v.ed?.typeLabel)}{" · Tuyến "}{$T(v.ed?.route)}
                      </span>
                    </div>
                    {" "}
                    <button className="m-row-del" aria-label="Đóng" onClick={v.ed?.close}>
                      <span className="ms" aria-hidden="true">
                        close
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; flex-direction: column; gap: 16px;")}>
                    {" "}
                    <div className="g2">
                      {" "}
                      <div className={$A(`m-field ${$T(v.ed?.err?.time)}`)}>
                        <label htmlFor="ed-time">
                          Giờ chạy
                        </label>
                        <div className="box">
                          <input id="ed-time" type="time" step="300" value={$T(v.ed?.time)} onChange={v.ed?.onTime} onInput={v.ed?.onTime} />
                        </div>
                        {$B(v.ed?.msgOn?.time) && (
                          <>
                            <span className="sup">
                              {$T(v.ed?.msg?.time)}
                            </span>
                          </>
                        )}
                      </div>
                      {" "}
                      <div className={$A(`m-field dd ${$T(v.ed?.err?.veh)}`)}>
                        <label id="l-eveh">
                          Biển kiểm soát
                        </label>
                        <button type="button" className={$A(`box ${$T(v.ed?.veh?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.ed?.veh?.open} aria-labelledby="l-eveh" onClick={v.ed?.veh?.toggle}>
                          <span className="v">
                            {$T(v.ed?.veh?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.ed?.veh?.open) && (
                          <>
                            <div className="fback" onClick={v.ed?.closeSub}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-eveh">
                              {$L(v.ed?.veh?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                                    <span>
                                      {$T(o?.label)}
                                      <span className="ol">
                                        {$T(o?.sub)}
                                      </span>
                                    </span>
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
                        {$B(v.ed?.msgOn?.veh) && (
                          <>
                            <span className="sup">
                              {$T(v.ed?.msg?.veh)}
                            </span>
                          </>
                        )}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="g2">
                      {" "}
                      <div className={$A(`m-field dd ${$T(v.ed?.err?.drv)}`)}>
                        <label id="l-edrv">
                          Lái xe
                        </label>
                        <button type="button" className={$A(`box ${$T(v.ed?.drv?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.ed?.drv?.open} aria-labelledby="l-edrv" onClick={v.ed?.drv?.toggle}>
                          <span className="v">
                            {$T(v.ed?.drv?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.ed?.drv?.open) && (
                          <>
                            <div className="fback" onClick={v.ed?.closeSub}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-edrv">
                              {$L(v.ed?.drv?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="option" className={$A(o?.cls)} aria-selected={o?.sel} onClick={o?.pick}>
                                    <span>
                                      {$T(o?.label)}
                                      <span className="ol">
                                        {$T(o?.sub)}
                                      </span>
                                    </span>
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
                        {$B(v.ed?.msgOn?.drv) && (
                          <>
                            <span className="sup">
                              {$T(v.ed?.msg?.drv)}
                            </span>
                          </>
                        )}
                      </div>
                      {" "}
                      <div className="m-field">
                        <label htmlFor="ed-sdt">
                          SĐT lái xe
                        </label>
                        <div className="box ro">
                          <input id="ed-sdt" readOnly={true} value={$T(v.ed?.phone)} placeholder="Theo lái xe" onChange={$noop} />
                        </div>
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {$B(v.ed?.hasPax) && (
                      <>
                        <span style={$css("font: 400 12px/16px var(--font-plain); color: var(--on-surface-variant);")}>
                          {"Chuyến đang có "}{$T(v.ed?.used)}{" khách. Đổi xe sẽ chuyển cả "}{$T(v.ed?.used)}{" khách sang xe mới."}
                        </span>
                      </>
                    )}
                    {" "}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.ed?.close}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.ed?.save}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      {$T(v.ed?.ok)}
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
          {$B(v.cx?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="tc-cx" style={$css("max-width: 440px;")}>
                  {" "}
                  <h2 id="tc-cx">
                    {"Huỷ chuyến "}{$T(v.cx?.time)}{" xe "}{$T(v.cx?.plate)}?
                  </h2>
                  {" "}
                  <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                    {$T(v.cx?.body)}
                  </p>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.cx?.no}>
                      Không
                    </button>
                    {" "}
                    <button className="m-btn danger" onClick={v.cx?.yes}>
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
                  {$B(v.undoOn) && (
                    <>
                      <button onClick={v.undo} style={$css("margin-left: 8px; border: 0; background: none; color: var(--inverse-primary); font: 600 13px/18px var(--font-plain); cursor: pointer; pointer-events: auto;")}>
                        Hoàn tác
                      </button>
                    </>
                  )}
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
