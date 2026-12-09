// Báo cáo tổng hợp — chuyển từ BaoCaoTongHop.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './BaoCaoTongHop.css?raw';
import AppNav from './AppNav.jsx';

const ROUTES = [
  { name: 'Nam Định', db: 17, lx: 19, lpx: 3.2, kpl: 7.6, gia: 205000, rong: 0.14 },
  { name: 'Thái Bình', db: 6, lx: 7, lpx: 2.6, kpl: 7.1, gia: 190000, rong: 0.18 },
  { name: 'Ninh Bình', db: 5, lx: 6, lpx: 2.4, kpl: 6.8, gia: 185000, rong: 0.21 },
  { name: 'Việt Trì', db: 5, lx: 6, lpx: 2.5, kpl: 7.0, gia: 195000, rong: 0.17 },
  { name: 'Phú Thọ', db: 3, lx: 4, lpx: 2.2, kpl: 6.2, gia: 200000, rong: 0.24 },
  { name: 'Yên Bái', db: 4, lx: 5, lpx: 2.1, kpl: 6.5, gia: 235000, rong: 0.22 }
];
const TODAY = '2026-12-07', SEATS = 11;
const SEASON = [1.12, 1.25, 0.9, 0.92, 0.95, 0.98, 0.93, 0.97, 0.95, 1.0, 1.04, 1.06];
const MONTHS = [];
[2025, 2026].forEach(y => { for (let m = 1; m <= 12; m++) { const k = y + '-' + String(m).padStart(2, '0'); if (k > TODAY.slice(0, 7)) break;
  const full = new Date(y, m, 0).getDate(), days = k === TODAY.slice(0, 7) ? Number(TODAY.slice(8)) : full;
  MONTHS.push({ k, y, m, label: 'Tháng ' + m + '/' + y, days, full, f: SEASON[m - 1] * (y === 2025 ? 0.92 : 1) }); } });
const YEARS = [2025, 2026];
const rnd = (a, b) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); };
const cache = {};
const monthDays = (ri, mi) => { const key = ri + ':' + mi; if (cache[key]) return cache[key];
  const m = MONTHS[mi], R = ROUTES[ri];
  return cache[key] = Array.from({ length: m.days }, (_, d) => { const dow = new Date(m.y, m.m - 1, d + 1).getDay(), we = dow === 0 || dow === 6 || dow === 5;
    const xhd = Math.max(1, Math.round(R.db * (0.78 + rnd(ri * 7 + d, mi) * 0.14)));
    const luot = Math.round(xhd * R.lpx * (we ? 1.15 : 0.95) * m.f);
    const rong = Math.round(luot * R.rong * (0.8 + rnd(d, ri + mi) * 0.4));
    const khach = Math.round((luot - rong) * R.kpl * (we ? 1.12 : 0.97) * (0.92 + rnd(ri + d, mi * 3) * 0.16));
    return { date: m.k + '-' + String(d + 1).padStart(2, '0'), dow, xhd, luot, rong, khach, dt: Math.round(khach * R.gia * (0.97 + rnd(d * 3, ri) * 0.06)) }; }); };
const daysOf = (ri, from, to) => MONTHS.reduce((a, m, mi) => (m.k + '-31' < from || m.k + '-01' > to) ? a : a.concat(monthDays(ri, mi).filter(x => x.date >= from && x.date <= to)), []);
const agg = (days, db, lx) => { const s = k => days.reduce((a, x) => a + x[k], 0);
  const n = new Set(days.map(x => x.date)).size, luot = s('luot'), rong = s('rong'), khach = s('khach'), dt = s('dt'), xhdSum = s('xhd');
  const xhd = n ? xhdSum / n : 0;
  return { n, ngay: xhdSum, lx, db, xhd, luot, rong, tlr: luot ? rong / luot : 0, khach, dt, kpl: luot ? khach / luot : 0, hsld: luot ? khach / luot / SEATS : 0,
    dtl: luot ? dt / luot : 0, lxn: xhdSum ? luot / xhdSum : 0, dtxn: xhdSum ? dt / xhdSum : 0, dtxt: xhdSum ? dt / xhdSum * 30 : 0, gia: khach ? dt / khach : 0 }; };
const vi = (n, d) => Number(n).toLocaleString('vi-VN', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
const pct = n => vi(n * 100, 1) + '%';
const tr = n => vi(n / 1e6, 1);
const FMT = { ngay: x => vi(x), lx: x => vi(x), db: x => vi(x), xhd: x => vi(x, 1), luot: x => vi(x), rong: x => vi(x), tlr: pct, khach: x => vi(x), dt: x => vi(x),
  kpl: x => vi(x, 2), hsld: pct, dtl: x => vi(x), lxn: x => vi(x, 2), dtxn: x => vi(x), dtxt: x => vi(x), gia: x => vi(x) };
const COLS = ["ngay", "lx", "db", "xhd", "luot", "rong", "tlr", "khach", "dt", "kpl", "hsld", "dtl", "lxn", "dtxn", "dtxt", "gia"];
const HEAD = ["Ngày công TC", "SL lái xe hoạt động", "SL xe tuyến định biên", "BQ xe HĐ/ngày", "Tổng số lượt", "Lượt xe huy động rỗng", "Tỷ lệ % lượt rỗng/ tổng lượt", "Tổng số khách", "Tổng doanh thu", "BQ khách/lượt", "HSLĐ", "BQ DT/lượt", "BQ lượt/xe/ngày", "BQ DT/xe/ngày", "BQ DT/xe/tháng", "BQ giá vé/khách"];
const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const fmtD = s => s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4);
const addDays = (s, k) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + k); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const diffDays = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5) + 1;
// ---- tiny .xlsx writer (stored zip)
const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const zip = files => { const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  const u16 = v => [v & 255, (v >>> 8) & 255], u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  files.forEach(([name, text]) => { const nb = enc.encode(name), db = enc.encode(text), c = crc32(db);
    const head = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0), u32(c), u32(db.length), u32(db.length), u16(nb.length), u16(0));
    parts.push(new Uint8Array(head), nb, db);
    cen.push(new Uint8Array([].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0), u32(c), u32(db.length), u32(db.length), u16(nb.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(off))), nb);
    off += head.length + nb.length + db.length; });
  const cenLen = cen.reduce((a, x) => a + x.length, 0);
  const end = new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(cenLen), u32(off), u16(0)));
  return new Blob(parts.concat(cen, [end]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); };
const xesc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const colName = i => (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : '') + String.fromCharCode(65 + i % 26);
const xlsx = (title, sub, header, rows) => {
  const cell = (v, r, c, s) => typeof v === 'number' ? '<c r="' + colName(c) + r + '" s="' + (s || 0) + '"><v>' + v + '</v></c>' : '<c r="' + colName(c) + r + '" t="inlineStr" s="' + (s || 0) + '"><is><t>' + xesc(v) + '</t></is></c>';
  const lines = ['<row r="1">' + cell(title, 1, 0, 1) + '</row>', '<row r="2">' + cell(sub, 2, 0, 0) + '</row>',
    '<row r="4">' + header.map((h, c) => cell(h, 4, c, 2)).join('') + '</row>'].concat(rows.map((row, i) => '<row r="' + (5 + i) + '">' + row.map((v, c) => cell(v, 5 + i, c, row.bold ? 4 : (typeof v === 'number' ? 3 : 0))).join('') + '</row>'));
  const cols = '<cols><col min="1" max="1" width="16" customWidth="1"/><col min="2" max="' + header.length + '" width="15" customWidth="1"/></cols>';
  return zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Báo cáo tổng hợp" sheetId="1" r:id="rId1"/></sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.##"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDAE2FF"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="2" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="164" fontId="2" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
    ['xl/worksheets/sheet1.xml', '<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' + cols + '<sheetData>' + lines.join('') + '</sheetData></worksheet>'] ]); };

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { mode: 'month', mi: MONTHS.length - 2, yi: 1, rFrom: '2026-11-01', rTo: '2026-11-30', route: '', view: 'dash', menu: null, toast: '', g: 'dt' }; }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = m => { clearTimeout(this.tt); this.setState({ toast: m }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2800); };
    // ---- period
    const first = MONTHS[0].k + '-01';
    const periodOf = (mode, k) => { if (mode === 'month') { const m = MONTHS[k]; return { from: m.k + '-01', to: m.k + '-' + String(m.days).padStart(2, '0'), label: m.label, short: 'T' + m.m + '/' + m.y, full: m.days === m.full, key: m.k }; }
      if (mode === 'year') { const y = YEARS[k]; const to = y + '-12-31' > TODAY ? TODAY : y + '-12-31'; return { from: y + '-01-01', to, label: 'Năm ' + y, short: 'năm ' + y, full: to === y + '-12-31', key: String(y) }; }
      const a = st.rFrom < first ? first : st.rFrom, b = st.rTo > TODAY ? TODAY : (st.rTo < a ? a : st.rTo); return { from: a, to: b, label: fmtD(a) + ' – ' + fmtD(b), short: 'kỳ trước', full: true, key: a + '_' + b }; };
    const P0 = st.mode === 'month' ? periodOf('month', st.mi) : st.mode === 'year' ? periodOf('year', st.yi) : periodOf('range');
    let P1 = null;
    if (st.mode === 'month' && st.mi > 0) P1 = periodOf('month', st.mi - 1);
    if (st.mode === 'year' && st.yi > 0) P1 = periodOf('year', st.yi - 1);
    if (st.mode === 'range') { const len = diffDays(P0.from, P0.to), to = addDays(P0.from, -1), from = addDays(P0.from, -len); if (from >= first) P1 = { from, to, label: fmtD(from) + ' – ' + fmtD(to), short: 'kỳ trước' }; }
    const calc = P => { const rms = ROUTES.map((R, ri) => Object.assign(agg(daysOf(ri, P.from, P.to), R.db, R.lx), { name: R.name, ri, days: daysOf(ri, P.from, P.to) }));
      const sel = st.route ? rms.filter(r => r.name === st.route) : rms;
      const all = sel.reduce((a, r) => a.concat(r.days), []);
      const T = agg(all, sel.reduce((a, r) => a + r.db, 0), sel.reduce((a, r) => a + r.lx, 0)); return { rms, sel, T, all }; };
    const cur = calc(P0), prev = P1 ? calc(P1) : null, T = cur.T, PT = prev ? prev.T : null;
    const perDay = !!PT && P0.full === false;
    const vs = P1 ? 'so với ' + (st.mode === 'month' ? 'T' + Number(P1.key ? P1.key.slice(5) : 0) + (st.mi > 0 && MONTHS[st.mi - 1].y !== MONTHS[st.mi].y ? '/' + MONTHS[st.mi - 1].y : '') : P1.short) : '';
    const chg = (k, goodUp, avgPerDay) => { if (!PT) return { d: '—', pillCls: 'pill flat', pillIcon: 'east' };
      const a = avgPerDay && perDay ? T[k] / T.n : T[k], b = avgPerDay && perDay ? PT[k] / PT.n : PT[k], r = b ? (a - b) / b : 0, z = Math.abs(r) < 0.0005, up = r >= 0;
      return { d: z ? '0,0%' : (up ? '+' : '') + vi(r * 100, 1) + '%', pillIcon: z ? 'east' : up ? 'north_east' : 'south_east', pillCls: 'pill ' + (z ? 'flat' : up === goodUp ? 'up' : 'down') }; };
    const vsTxt = vs ? vs + (perDay ? ' (BQ ngày)' : '') : 'chưa có kỳ trước';
    const K = [
      Object.assign({ cls: 'kqc main', icCls: 'kic w', icon: 'payments', label: 'Tổng doanh thu', v: vi(T.dt), unit: 'đ', vs: vsTxt }, chg('dt', true, true)),
      Object.assign({ cls: 'kqc', icCls: 'kic p', icon: 'groups', label: 'Tổng số khách', v: vi(T.khach), unit: 'khách', vs: vsTxt }, chg('khach', true, true)),
      Object.assign({ cls: 'kqc', icCls: 'kic o', icon: 'route', label: 'Tổng số lượt', v: vi(T.luot), unit: 'lượt', vs: vsTxt }, chg('luot', true, true)),
      Object.assign({ cls: 'kqc', icCls: 'kic g', icon: 'confirmation_number', label: 'BQ giá vé / khách', v: vi(T.gia), unit: 'đ', vs: vs || 'chưa có kỳ trước' }, chg('gia', true)) ];
    // ---- chart: daily (≤ 62 ngày) or monthly
    const byMonth = T.n > 62, isDt = st.g === 'dt';
    const byDate = {}; cur.all.forEach(x => { const key = byMonth ? x.date.slice(0, 7) : x.date; const o = byDate[key] || (byDate[key] = { key, dt: 0, khach: 0, luot: 0, rong: 0 }); o.dt += x.dt; o.khach += x.khach; o.luot += x.luot; o.rong += x.rong; });
    const pts = Object.keys(byDate).sort().map(k => byDate[k]);
    const v1 = x => isDt ? x.dt : x.luot - x.rong, v2 = x => x.rong;
    const gmax = Math.max(1, ...pts.map(x => isDt ? v1(x) : Math.max(v1(x), v2(x))));
    const nice = [1, 2, 2.5, 5, 10].map(b => b), mag = Math.pow(10, Math.floor(Math.log10(gmax / 4)));
    const gstep = nice.map(b => b * mag).find(s => gmax / s <= 4) || mag * 10, gtop = Math.ceil(gmax / gstep) * gstep;
    const every = pts.length > 40 ? 5 : pts.length > 31 ? 3 : 1;
    const G = { title: (isDt ? 'Doanh thu' : 'Lượt chạy') + (byMonth ? ' theo tháng' : ' theo ngày'), two: !isDt, unit: isDt ? 'Đơn vị: đồng' : 'Đơn vị: lượt',
      sub: isDt ? 'Tổng ' + vi(T.dt / 1e9, 2) + ' tỷ đ · TB ' + vi(T.dt / Math.max(1, T.n) / 1e6, 1) + ' tr/ngày' : 'Tổng ' + vi(T.luot) + ' lượt · ' + vi(T.rong) + ' lượt rỗng',
      tabs: [['dt', 'Doanh thu'], ['luot', 'Lượt chạy']].map(([k, l]) => ({ label: l, cls: k === st.g ? 'on' : '', sel: k === st.g ? 'true' : 'false', pick: () => this.setState({ g: k }) })),
      legend: isDt ? [{ label: 'Doanh thu', c: 'background: var(--primary);' }] : [{ label: 'Lượt có khách', c: 'background: var(--primary);' }, { label: 'Lượt rỗng', c: 'background: var(--tertiary-container);' }],
      ticks: Array.from({ length: Math.round(gtop / gstep) + 1 }, (_, i) => ({ label: vi(i * gstep), pos: 'bottom: ' + (i * gstep / gtop * 100).toFixed(2) + '%;' })),
      days: pts.map((x, i) => { const lbl = byMonth ? 'T' + Number(x.key.slice(5)) + (x.key.slice(5) === '01' ? '/' + x.key.slice(2, 4) : '') : (pts.length > 31 ? x.key.slice(8) + '/' + x.key.slice(5, 7) : String(Number(x.key.slice(8))));
        const head = byMonth ? 'Tháng ' + Number(x.key.slice(5)) + '/' + x.key.slice(0, 4) : DOW[new Date(x.key + 'T00:00:00').getDay()] + ' ' + fmtD(x.key);
        return { x: i % every === 0 ? lbl : '', h1: 'height: ' + (v1(x) / gtop * 100).toFixed(1) + '%;', h2: 'height: ' + (v2(x) / gtop * 100).toFixed(1) + '%;',
          tip: head + '\n' + (isDt ? 'Doanh thu: ' + vi(x.dt) + 'đ\nKhách: ' + vi(x.khach) : 'Có khách: ' + vi(x.luot - x.rong) + ' lượt\nRỗng: ' + vi(x.rong) + ' lượt') }; }) };
    const F = { sub: vi(T.xhd, 1) + ' / ' + vi(T.db) + ' xe hoạt động mỗi ngày', hsld: pct(T.hsld), hsldW: 'width: ' + Math.min(100, T.hsld * 100).toFixed(1) + '%;', tlr: pct(T.tlr), tlrW: 'width: ' + Math.min(100, T.tlr * 100).toFixed(1) + '%;',
      minis: [{ label: 'Khách / lượt', v: vi(T.kpl, 2) }, { label: 'Lượt / xe / ngày', v: vi(T.lxn, 2) }, { label: 'DT / xe / ngày', v: vi(T.dtxn / 1e6, 2) + ' tr' }, { label: 'Ngày công TC', v: vi(T.ngay) + ' công' }] };
    const ranked = cur.rms.slice().sort((a, b) => b.dt - a.dt), totR = ranked.reduce((a, x) => a + x.dt, 0) || 1;
    const PAL = ['var(--primary)', 'var(--tertiary-container)', 'var(--success)'];
    const top3 = ranked.slice(0, 3), rest = ranked.slice(3), restDt = rest.reduce((a, x) => a + x.dt, 0);
    const CIR = 2 * Math.PI * 80; let acc = 0;
    const R = { total: vi(totR / 1e9, 2) + ' tỷ đ', period: P0.label,
      arcs: top3.map((x, k) => ({ v: x.dt, c: PAL[k] })).concat([{ v: restDt, c: 'var(--outline)' }]).map(g => { const len = g.v / totR * CIR; const a = { dash: Math.max(0, len - 3).toFixed(1) + ' ' + CIR.toFixed(1), off: (-acc).toFixed(1), st: 'fill: none; stroke: ' + g.c + '; stroke-width: 26;' }; acc += len; return a; }),
      legend: top3.map((x, k) => ({ name: x.name, p: pct(x.dt / totR), c: 'background: ' + PAL[k] + ';' })).concat([{ name: 'Tuyến khác', p: pct(restDt / totR), c: 'background: var(--outline);' }]),
      rows: ranked.map((x, k) => { const c = 'background: ' + (k < 3 ? PAL[k] : 'var(--outline)') + ';'; return { name: 'Tuyến ' + x.name, dt: vi(x.dt), khach: vi(x.khach), luot: vi(x.luot), hsld: pct(x.hsld), p: pct(x.dt / totR), c,
        w: 'width: ' + (x.dt / ranked[0].dt * 100).toFixed(1) + '%; ' + c, cls: st.route && x.name !== st.route ? 'dim' : '' }; }) };
    // ---- table
    const tSel = st.route ? cur.rms.filter(r => r.name === st.route) : cur.rms;
    const rowOf = (name, r, cls) => Object.assign({ name, cls }, Object.fromEntries(COLS.map(k => [k, FMT[k](r[k])])));
    const trows = tSel.map(r => rowOf(r.name, r, '')).concat(st.route ? [] : [rowOf('Tổng cộng', T, 'tot')]);
    const RAW = { tlr: 100, hsld: 100 };
    const rawRow = (name, r) => [name].concat(COLS.map(k => Math.round(r[k] * (RAW[k] || 1) * 100) / 100));
    const exportX = () => {
      const rows = tSel.map(r => rawRow(r.name, r)); if (!st.route) { const t = rawRow('Tổng cộng', T); t.bold = true; rows.push(t); }
      const head = ['Tuyến'].concat(HEAD.map(h => h === 'Tỷ lệ % lượt rỗng/ tổng lượt' ? 'Tỷ lệ lượt rỗng (%)' : h === 'HSLĐ' ? 'HSLĐ (%)' : h));
      const name = 'BaoCaoTongHop_' + P0.key.replace(/_/g, '_den_') + (st.route ? '_' + st.route.replace(/\s/g, '') : '') + '.xlsx';
      try { const blob = xlsx('Báo cáo tổng hợp – ' + P0.label, (st.route ? 'Tuyến ' + st.route : 'Tất cả tuyến') + ' · Ngày công TC = tổng số ngày đi làm của tài xế · HSLĐ = BQ khách/lượt ÷ 11', head, rows);
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) {}
      flash('Đã xuất file ' + name); };
    const mkR = { on: !!st.route, off: !st.route, value: st.route, cls: st.route ? 'on' : '', open: st.menu === 'route', toggle: () => this.setState({ menu: st.menu === 'route' ? null : 'route' }),
      clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ route: '', menu: null }); },
      opts: ROUTES.map(r => ({ label: r.name, on: r.name === st.route, cls: r.name === st.route ? 'on' : '', sel: r.name === st.route ? 'true' : 'false', pick: () => this.setState({ route: r.name === st.route ? '' : r.name, menu: null }) })) };
    const mkM = { on: true, off: false, value: MONTHS[st.mi].label, cls: 'on', open: st.menu === 'month', toggle: () => this.setState({ menu: st.menu === 'month' ? null : 'month' }), clear: () => {},
      opts: MONTHS.map((m, i) => ({ label: m.label, on: i === st.mi, cls: i === st.mi ? 'on' : '', sel: i === st.mi ? 'true' : 'false', pick: () => this.setState({ mi: i, menu: null }) })).reverse() };
    const mkY = { on: true, off: false, value: 'Năm ' + YEARS[st.yi], cls: 'on', open: st.menu === 'year', toggle: () => this.setState({ menu: st.menu === 'year' ? null : 'year' }), clear: () => {},
      opts: YEARS.map((y, i) => ({ label: 'Năm ' + y, on: i === st.yi, cls: i === st.yi ? 'on' : '', sel: i === st.yi ? 'true' : 'false', pick: () => this.setState({ yi: i, menu: null }) })).reverse() };
    const scope = st.route ? 'tuyến ' + st.route : 'tất cả tuyến';
    return {
      subTitle: P0.label + (P0.to === TODAY && !P0.full ? ' (đến ' + fmtD(TODAY).slice(0, 5) + ')' : '') + ' · ' + scope + (P1 ? ' · so sánh với ' + P1.label.toLowerCase() + (perDay ? ' theo BQ ngày' : '') : ''),
      modes: [['month', 'Tháng'], ['range', 'Khoảng ngày'], ['year', 'Năm']].map(([k, l]) => ({ label: l, cls: k === st.mode ? 'on' : '', sel: k === st.mode ? 'true' : 'false', pick: () => this.setState({ mode: k, menu: null }) })),
      isMonth: st.mode === 'month', isRange: st.mode === 'range', isYear: st.mode === 'year',
      rFrom: st.rFrom, rTo: st.rTo, minD: first, maxD: TODAY,
      onRFrom: ev => { const v = ev.target.value; if (v) this.setState({ rFrom: v, rTo: st.rTo < v ? v : st.rTo }); }, onRTo: ev => { const v = ev.target.value; if (v) this.setState({ rTo: v }); },
      f: { month: mkM, year: mkY, route: mkR }, closeMenus: () => this.setState({ menu: null }),
      views: [['dash', 'Tổng quan', 'dashboard'], ['table', 'Bảng', 'table_chart']].map(([k, l, ic]) => ({ label: l, icon: ic, cls: k === st.view ? 'on' : '', sel: k === st.view ? 'true' : 'false', pick: () => this.setState({ view: k }) })),
      isDash: st.view === 'dash', isTable: st.view === 'table', exportX,
      K, G, F, R, trows, toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function BaoCaoTongHop(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Báo cáo tổng hợp" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <div className="bc">
            {" "}
            <header className="bc-h">
              {" "}
              <div style={$css("flex: 1; min-width: 0;")}>
                <h1 className="page-title" style={$css("margin: 0;")}>
                  Báo cáo tổng hợp
                </h1>
                <span className="sub">
                  {$T(v.subTitle)}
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
            <div className="bc-h">
              {" "}
              <div className="seg2" role="tablist" aria-label="Kỳ báo cáo" style={$css("background: var(--surface-container-low);")}>
                {$L(v.modes).map((t, i_t) => (
                  <React.Fragment key={i_t}>
                    <button role="tab" className={$A(t?.cls)} aria-selected={t?.sel} onClick={t?.pick}>
                      {$T(t?.label)}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              {" "}
              {$B(v.isMonth) && (
                <>
                  {" "}
                  <div className="fwrap">
                    {" "}
                    <button className={$A(`fchip ${$T(v.f?.month?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.month?.open} onClick={v.f?.month?.toggle}>
                      <span className="k">
                        Tháng
                      </span>
                      {$B(v.f?.month?.on) && (
                        <>
                          {": "}{$T(v.f?.month?.value)}
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </>
                      )}
                      {$B(v.f?.month?.off) && (
                        <>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </>
                      )}
                    </button>
                    {" "}
                    {$B(v.f?.month?.open) && (
                      <>
                        {" "}
                        <div className="fback" onClick={v.closeMenus}></div>
                        {" "}
                        <div className="fmenu" role="listbox" aria-label="Tháng">
                          {" "}
                          {$L(v.f?.month?.opts).map((o, i_o) => (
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
                </>
              )}
              {" "}
              {$B(v.isYear) && (
                <>
                  {" "}
                  <div className="fwrap">
                    {" "}
                    <button className={$A(`fchip ${$T(v.f?.year?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.year?.open} onClick={v.f?.year?.toggle}>
                      <span className="k">
                        Năm
                      </span>
                      {$B(v.f?.year?.on) && (
                        <>
                          {": "}{$T(v.f?.year?.value)}
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </>
                      )}
                      {$B(v.f?.year?.off) && (
                        <>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </>
                      )}
                    </button>
                    {" "}
                    {$B(v.f?.year?.open) && (
                      <>
                        {" "}
                        <div className="fback" onClick={v.closeMenus}></div>
                        {" "}
                        <div className="fmenu" role="listbox" aria-label="Năm">
                          {" "}
                          {$L(v.f?.year?.opts).map((o, i_o) => (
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
                </>
              )}
              {" "}
              {$B(v.isRange) && (
                <>
                  <label className="fdate">
                    <span className="ms" aria-hidden="true">
                      calendar_today
                    </span>
                    <input type="date" value={$T(v.rFrom)} min={$A(v.minD)} max={$A(v.maxD)} onChange={v.onRFrom} aria-label="Từ ngày" />
                    <span style={$css("color: var(--on-surface-variant);")}>
                      –
                    </span>
                    <input type="date" value={$T(v.rTo)} min={$A(v.rFrom)} max={$A(v.maxD)} onChange={v.onRTo} aria-label="Đến ngày" />
                  </label>
                </>
              )}
              {" "}
              <div className="fwrap">
                {" "}
                <button className={$A(`fchip ${$T(v.f?.route?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.route?.open} onClick={v.f?.route?.toggle}>
                  <span className="k">
                    Tuyến
                  </span>
                  {$B(v.f?.route?.on) && (
                    <>
                      {": "}{$T(v.f?.route?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Tuyến" onClick={v.f?.route?.clear}>
                        <span className="ms" aria-hidden="true">
                          close
                        </span>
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
              <span style={$css("flex: 1;")}></span>
              {" "}
              <div className="seg2" role="tablist" aria-label="Kiểu xem" style={$css("background: var(--surface-container-low);")}>
                {$L(v.views).map((t, i_t) => (
                  <React.Fragment key={i_t}>
                    <button role="tab" className={$A(t?.cls)} aria-selected={t?.sel} onClick={t?.pick}>
                      <span className="ms" aria-hidden="true">
                        {$T(t?.icon)}
                      </span>
                      {$T(t?.label)}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              {" "}
            </div>
            {" "}
            {$B(v.isDash) && (
              <>
                {" "}
                <div className="kq">
                  {" "}
                  {$L(v.K).map((k, i_k) => (
                    <React.Fragment key={i_k}>
                      {" "}
                      <div className={$A(k?.cls)}>
                        <div className="kqh">
                          <span className={$A(k?.icCls)}>
                            <span className="ms" aria-hidden="true">
                              {$T(k?.icon)}
                            </span>
                          </span>
                          <span>
                            {$T(k?.label)}
                          </span>
                        </div>
                        {" "}
                        <div className="kqv">
                          {$T(k?.v)}
                          <small>
                            {$T(k?.unit)}
                          </small>
                        </div>
                        {" "}
                        <div className="kqd">
                          <span className={$A(k?.pillCls)}>
                            <span className="ms" aria-hidden="true">
                              {$T(k?.pillIcon)}
                            </span>
                            {$T(k?.d)}
                          </span>
                          <span>
                            {$T(k?.vs)}
                          </span>
                        </div>
                      </div>
                      {" "}
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div className="r2">
                  {" "}
                  <section className="xcard" aria-labelledby="x-chart">
                    {" "}
                    <div className="xh">
                      <div>
                        <h2 id="x-chart">
                          {$T(v.G?.title)}
                        </h2>
                        <span className="xs">
                          {$T(v.G?.sub)}
                        </span>
                      </div>
                      <span className="sp"></span>
                      {" "}
                      <div className="segx" role="tablist" aria-label="Chọn biểu đồ">
                        {$L(v.G?.tabs).map((t, i_t) => (
                          <React.Fragment key={i_t}>
                            <button role="tab" className={$A(t?.cls)} aria-selected={t?.sel} onClick={t?.pick}>
                              {$T(t?.label)}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    {" "}
                    <div className="xlg">
                      {$L(v.G?.legend).map((l, i_l) => (
                        <React.Fragment key={i_l}>
                          <span>
                            <i style={$css(l?.c)}></i>
                            {$T(l?.label)}
                          </span>
                        </React.Fragment>
                      ))}
                      <span className="unit">
                        {$T(v.G?.unit)}
                      </span>
                    </div>
                    {" "}
                    <div className="gb">
                      {" "}
                      <div className="ya">
                        {$L(v.G?.ticks).map((t, i_t) => (
                          <React.Fragment key={i_t}>
                            <span style={$css(t?.pos)}>
                              {$T(t?.label)}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                      {" "}
                      <div className="gp">
                        {" "}
                        {$L(v.G?.ticks).map((t, i_t) => (
                          <React.Fragment key={i_t}>
                            <i className="gl2" style={$css(t?.pos)}></i>
                          </React.Fragment>
                        ))}
                        {" "}
                        {$L(v.G?.days).map((d, i_d) => (
                          <React.Fragment key={i_d}>
                            <div className="gd" data-tip={$A(d?.tip)}>
                              <span className="b1" style={$css(d?.h1)}></span>
                              {$B(v.G?.two) && (
                                <>
                                  <span className="b2" style={$css(d?.h2)}></span>
                                </>
                              )}
                              <em>
                                {$T(d?.x)}
                              </em>
                            </div>
                          </React.Fragment>
                        ))}
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </section>
                  {" "}
                  <section className="hero" aria-labelledby="h-fl">
                    {" "}
                    <div className="hero-top">
                      {" "}
                      <div>
                        <h2 id="h-fl">
                          Hiệu suất đội xe
                        </h2>
                        <span className="hs">
                          {$T(v.F?.sub)}
                        </span>
                      </div>
                      {" "}
                      <svg className="hill" viewBox="0 0 170 96" width="170" height="96" aria-hidden="true">
                        {" "}
                        <rect x="118" y="30" width="12" height="52" rx="3" style={$css("fill: var(--inverse-primary); opacity: .5;")}></rect>
                        <rect x="136" y="16" width="12" height="66" rx="3" style={$css("fill: var(--inverse-primary); opacity: .7;")}></rect>
                        <rect x="154" y="4" width="12" height="78" rx="3" style={$css("fill: var(--inverse-primary);")}></rect>
                        {" "}
                        <ellipse cx="72" cy="88" rx="66" ry="5" style={$css("fill: var(--primary); opacity: .12;")}></ellipse>
                        {" "}
                        <path d="M8 44 Q10 30 24 30 L104 30 Q118 30 122 42 L127 58 Q129 64 127 70 L127 76 Q127 80 123 80 L12 80 Q8 80 8 76 Z" style={$css("fill: var(--primary);")}></path>
                        {" "}
                        <path d="M18 36 L48 36 L48 52 L16 52 Q15 44 18 36 Z" style={$css("fill: var(--primary-container);")}></path>
                        <rect x="52" y="36" width="20" height="16" rx="2" style={$css("fill: var(--primary-container);")}></rect>
                        <rect x="76" y="36" width="20" height="16" rx="2" style={$css("fill: var(--primary-container);")}></rect>
                        {" "}
                        <path d="M100 36 L108 36 Q114 38 116 50 L116 52 L100 52 Z" style={$css("fill: var(--primary-container);")}></path>
                        {" "}
                        <rect x="8" y="58" width="119" height="4" style={$css("fill: var(--tertiary-container);")}></rect>
                        {" "}
                        <circle cx="32" cy="80" r="10" style={$css("fill: var(--on-surface);")}></circle>
                        <circle cx="32" cy="80" r="4" style={$css("fill: var(--surface-container-high);")}></circle>
                        {" "}
                        <circle cx="104" cy="80" r="10" style={$css("fill: var(--on-surface);")}></circle>
                        <circle cx="104" cy="80" r="4" style={$css("fill: var(--surface-container-high);")}></circle>
                        {" "}
                        <circle cx="20" cy="18" r="9" style={$css("fill: var(--tertiary-container);")}></circle>
                        <path d="M16 18 h8 M20 14 v8" style={$css("stroke: var(--surface-container-lowest); stroke-width: 2; stroke-linecap: round;")}></path>
                        <circle cx="36" cy="12" r="4" style={$css("fill: var(--tertiary-container); opacity: .5;")}></circle>
                        {" "}
                      </svg>
                      {" "}
                    </div>
                    {" "}
                    <div className="hbar">
                      <div className="pt">
                        <span>
                          Hệ số lấp đầy
                        </span>
                        <b>
                          {$T(v.F?.hsld)}
                        </b>
                      </div>
                      <div className="tk">
                        <i style={$css(v.F?.hsldW)}></i>
                      </div>
                    </div>
                    {" "}
                    <div className="hbar">
                      <div className="pt">
                        <span>
                          Tỷ lệ lượt rỗng
                        </span>
                        <b>
                          {$T(v.F?.tlr)}
                        </b>
                      </div>
                      <div className="tk o">
                        <i style={$css(v.F?.tlrW)}></i>
                      </div>
                    </div>
                    {" "}
                    <div className="hmini">
                      {" "}
                      {$L(v.F?.minis).map((m, i_m) => (
                        <React.Fragment key={i_m}>
                          <div className="mc">
                            <span>
                              {$T(m?.label)}
                            </span>
                            <b>
                              {$T(m?.v)}
                            </b>
                          </div>
                        </React.Fragment>
                      ))}
                      {" "}
                    </div>
                    {" "}
                  </section>
                  {" "}
                </div>
                {" "}
                <div className="r3">
                  {" "}
                  <section className="xcard" aria-labelledby="x-share">
                    {" "}
                    <div className="xh">
                      <div>
                        <h2 id="x-share">
                          Tỷ trọng doanh thu
                        </h2>
                        <span className="xs">
                          {"Theo tuyến · "}{$T(v.R?.period)}
                        </span>
                      </div>
                    </div>
                    {" "}
                    <div className="donut">
                      {" "}
                      <svg viewBox="0 0 200 200" width="200" height="200" aria-hidden="true">
                        {" "}
                        {$L(v.R?.arcs).map((a, i_a) => (
                          <React.Fragment key={i_a}>
                            <circle cx="100" cy="100" r="80" transform="rotate(-90 100 100)" strokeDasharray={$A(a?.dash)} strokeDashoffset={$A(a?.off)} style={$css(a?.st)}></circle>
                          </React.Fragment>
                        ))}
                        {" "}
                      </svg>
                      {" "}
                      <div className="dc">
                        <span>
                          Tổng doanh thu
                        </span>
                        <b>
                          {$T(v.R?.total)}
                        </b>
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="dleg">
                      {$L(v.R?.legend).map((l, i_l) => (
                        <React.Fragment key={i_l}>
                          <div>
                            <span>
                              <i style={$css(l?.c)}></i>
                              {$T(l?.name)}
                            </span>
                            <b>
                              {$T(l?.p)}
                            </b>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    {" "}
                  </section>
                  {" "}
                  <section className="xcard" aria-labelledby="x-tbl">
                    {" "}
                    <div className="xh">
                      <div>
                        <h2 id="x-tbl">
                          Chi tiết theo tuyến
                        </h2>
                        <span className="xs">
                          Xếp theo doanh thu · xem đủ 16 chỉ số ở chế độ Bảng
                        </span>
                      </div>
                    </div>
                    {" "}
                    <table className="st2">
                      <thead>
                        <tr>
                          <th>
                            Tuyến
                          </th>
                          <th className="r">
                            Doanh thu
                          </th>
                          <th className="r">
                            Số khách
                          </th>
                          <th className="r">
                            Số lượt
                          </th>
                          <th className="r">
                            HSLĐ
                          </th>
                          <th style={$css("width: 170px;")}>
                            Tỷ trọng
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {$L(v.R?.rows).map((r, i_r) => (
                          <React.Fragment key={i_r}>
                            <tr className={$A(r?.cls)}>
                              <td>
                                <i style={$css(r?.c)}></i>
                                {$T(r?.name)}
                              </td>
                              <td className="r">
                                {$T(r?.dt)}
                              </td>
                              <td className="r">
                                {$T(r?.khach)}
                              </td>
                              <td className="r">
                                {$T(r?.luot)}
                              </td>
                              <td className="r">
                                {$T(r?.hsld)}
                              </td>
                              <td>
                                <span className="sh">
                                  <span className="shb">
                                    <i style={$css(r?.w)}></i>
                                  </span>
                                  <b>
                                    {$T(r?.p)}
                                  </b>
                                </span>
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                    {" "}
                  </section>
                  {" "}
                </div>
                {" "}
              </>
            )}
            {" "}
            {$B(v.isTable) && (
              <>
                {" "}
                <section className="tcard" aria-label="Bảng báo cáo tổng hợp">
                  {" "}
                  <div className="tbl-wrap">
                    {" "}
                    <table className="m-table bt">
                      <thead>
                        <tr>
                          <th>
                            Tuyến
                          </th>
                          <th>
                            Ngày công TC
                          </th>
                          <th>
                            SL lái xe hoạt động
                          </th>
                          <th>
                            SL xe tuyến định biên
                          </th>
                          <th>
                            BQ xe HĐ/ngày
                          </th>
                          <th>
                            Tổng số lượt
                          </th>
                          <th>
                            Lượt xe huy động rỗng
                          </th>
                          <th>
                            Tỷ lệ % lượt rỗng/ tổng lượt
                          </th>
                          <th>
                            Tổng số khách
                          </th>
                          <th>
                            Tổng doanh thu
                          </th>
                          <th>
                            BQ khách/lượt
                          </th>
                          <th>
                            HSLĐ
                          </th>
                          <th>
                            BQ DT/lượt
                          </th>
                          <th>
                            BQ lượt/xe/ngày
                          </th>
                          <th>
                            BQ DT/xe/ngày
                          </th>
                          <th>
                            BQ DT/xe/tháng
                          </th>
                          <th>
                            BQ giá vé/khách
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {$L(v.trows).map((r, i_r) => (
                          <React.Fragment key={i_r}>
                            <tr className={$A(r?.cls)}>
                              <td>
                                {$T(r?.name)}
                              </td>
                              <td>
                                {$T(r?.ngay)}
                              </td>
                              <td>
                                {$T(r?.lx)}
                              </td>
                              <td>
                                {$T(r?.db)}
                              </td>
                              <td>
                                {$T(r?.xhd)}
                              </td>
                              <td>
                                {$T(r?.luot)}
                              </td>
                              <td>
                                {$T(r?.rong)}
                              </td>
                              <td>
                                {$T(r?.tlr)}
                              </td>
                              <td>
                                {$T(r?.khach)}
                              </td>
                              <td>
                                {$T(r?.dt)}
                              </td>
                              <td>
                                {$T(r?.kpl)}
                              </td>
                              <td>
                                {$T(r?.hsld)}
                              </td>
                              <td>
                                {$T(r?.dtl)}
                              </td>
                              <td>
                                {$T(r?.lxn)}
                              </td>
                              <td>
                                {$T(r?.dtxn)}
                              </td>
                              <td>
                                {$T(r?.dtxt)}
                              </td>
                              <td>
                                {$T(r?.gia)}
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
              </>
            )}
            {" "}
          </div>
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
