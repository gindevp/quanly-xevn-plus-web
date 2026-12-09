// Hợp đồng đã đặt — chuyển từ HopDongDaDat.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './HopDongDaDat.css?raw';
import AppNav from './AppNav.jsx';

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { q: '', st: '', lot: '', pay: '', src: '', time: '', prov: '', kind: '', menu: null, more: false }; }
  renderVals() {
    const all = [
      ['VE930970-01','Nguyễn Thu Hà','0912 *** 381','Nguyễn Thu Hà','0912 *** 381','NĐ - BC','20/11/2026','17:00','VP Nam Định','Big C Thăng Long','29E03223','Phạm Thanh Bình','160.000đ','Đã chuyển khoản','success','Tổng đài X.E','19/11/2026','admin'],
      ['VE930970-03','Trần Văn Minh','0983 *** 120','Trần Văn Minh','0983 *** 120','NĐ - BC','20/11/2026','17:00','Ngã tư Hoà Vượng','Big C Thăng Long','29E03223','Phạm Thanh Bình','160.000đ','Lái xe thu tiền mặt','warning','Tổng đài X.E','19/11/2026','admin'],
      ['VE930970-04','Đại lý Mỹ Lộc','0228 *** 456','Lê Thị Hồng','0868 *** 774','NĐ - BC','20/11/2026','17:00','VP Nam Định','Cầu Giấy','29E03223','Phạm Thanh Bình','160.000đ','Đại lý đã thu','success','Đại lý','18/11/2026','admin'],
      ['VE931102-01','Phạm Quốc Bảo','0904 *** 552','Phạm Quốc Bảo','0904 *** 552','GA - NĐ','21/11/2026','06:30','Giáp Bát','VP Nam Định','-','Chưa gán tài','160.000đ','Văn phòng đã thu','success','Tổng đài X.E','20/11/2026','admin'],
      ['VE931102-02','Đỗ Mai Anh','0355 *** 908','Đỗ Mai Anh','0355 *** 908','GA - NĐ','21/11/2026','06:30','Giáp Bát','Mỹ Lộc','-','Chưa gán tài','160.000đ','Lái xe thu tiền mặt','warning','Tổng đài X.E','20/11/2026','admin'],
      ['VE931215-01','Hoàng Đức Long','0977 *** 216','Hoàng Đức Long','0977 *** 216','NĐ - HĐ','21/11/2026','08:00','VP Nam Định','Hà Đông','-','Chưa gán tài','320.000đ','Đã chuyển khoản','success','Tổng đài X.E','20/11/2026','admin','Huỷ có hoàn'],
      ['VE929884-02','Vũ Thị Lan','0389 *** 445','Vũ Thị Lan','0389 *** 445','BC - NĐ','19/11/2026','15:00','Big C Thăng Long','VP Nam Định','29E03207','Phạm Văn Vũ','160.000đ','Đã chuyển khoản','success','Tổng đài X.E','17/11/2026','admin'],
      ['VE929884-05','Đại lý Hoà Vượng','0228 *** 112','Bùi Văn Tú','0936 *** 027','BC - NĐ','19/11/2026','15:00','Mỹ Đình','Ngã tư Hoà Vượng','29E03207','Phạm Văn Vũ','160.000đ','Đại lý đã thu','success','Đại lý','18/11/2026','admin','Huỷ không hoàn'],
      ['23653625','Phạm Hải Yến','0965 356 235','Phạm Hải Yến','0965 356 235','NĐ - BC','20/11/2026','17:00','KS White Palace đường Phạm Thế Hiển','Số 04 Thọ Tháp, phường Cầu Giấy, HN','29E03223','Phạm Thanh Bình','150.000đ','Lái xe thu tiền mặt','warning','Vexere','19/11/2026','Trần Thị Mai Hương'],
      ['VE928710-03','Ngô Thanh Thảo','0961 *** 330','Ngô Thanh Thảo','0961 *** 330','HĐ - NĐ','18/11/2026','09:30','Hà Đông','Mỹ Lộc','29E03463','Trần Đình Thắng','160.000đ','Văn phòng đã thu','success','Tổng đài X.E','17/11/2026','Nguyễn Thị Lan'],
      ['VE931340-02','Lý Thu Phương','0918 *** 663','Lý Thu Phương','0918 *** 663','NĐ - GA','22/11/2026','13:00','Mỹ Lộc','Giáp Bát','-','Chưa gán tài','160.000đ','Đã chuyển khoản','success','Vexere','20/11/2026','Trần Thị Mai Hương','Huỷ có hoàn'],
      ['VE931402-01','Đinh Công Sơn','0329 *** 581','Đinh Công Sơn','0329 *** 581','NĐ - GA','22/11/2026','15:00','VP Nam Định','Giáp Bát','-','Chưa gán tài','160.000đ','Lái xe thu tiền mặt','warning','Tổng đài X.E','21/11/2026','admin','Huỷ không hoàn']
    ].map(r => ({ code: r[0], booker: r[1], bphone: r[2], pax: r[3], pphone: r[4], route: r[5], date: r[6], time: r[7], from: r[8], to: r[9], plate: r[10], driver: r[11], amount: r[12], pay: r[13], payCls: r[14], source: r[15], booked: r[16], staff: r[17], placed: r[10] !== '-', cancel: r[18] || '' })).map(r => { r.status = r.cancel || (r.placed ? 'Đã xếp chuyến' : 'Chưa xếp chuyến'); r.stCls = r.cancel ? (r.cancel === 'Huỷ có hoàn' ? 'error' : 'neutral') : (r.placed ? 'success' : 'info'); return r; });
    const st = this.state, fst = st.st;
    const digits = x => String(x || '').replace(/\D/g, '');
    const q = st.q.trim().toLowerCase(), qd = digits(st.q);
    const srcOf = r => r.source.indexOf('Đại lý') === 0 ? 'Đại lý' : r.source;
    const base = all.filter(r => {
      if (fst && !(fst === 'Đã huỷ' ? !!r.cancel : r.status === fst)) return false;
      if (st.lot && r.route !== st.lot) return false;
      if (st.pay && r.pay !== st.pay) return false;
      if (st.time && r.time !== st.time) return false;
      if (st.prov && st.prov !== 'Nam Định') return false;
      if (st.kind && st.kind !== 'Vé thường') return false;
      if (st.src && srcOf(r) !== st.src) return false;
      if (q) {
        const hay = (r.code + ' ' + r.booker + ' ' + r.pax).toLowerCase();
        const ph = digits(r.bphone) + ' ' + digits(r.pphone);
        if (hay.indexOf(q) < 0 && !(qd.length >= 3 && ph.indexOf(qd) >= 0)) return false;
      }
      return true;
    });
    const rows = base;
    const nMore = ['pay', 'src', 'time', 'prov', 'kind'].filter(k => st[k]).length;
    const dd = (key, list) => {
      const v = st[key], open = st.menu === key;
      return { text: v || 'Tất cả', open, boxCls: open ? 'open' : '',
        toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
        opts: [''].concat(list).map(o => ({ label: o || 'Tất cả', on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState({ [key]: o, menu: null }) })) };
    };
    const mk = (key, list) => {
      const v = st[key];
      return { on: !!v, off: !v, value: v, cls: v ? 'on' : '', open: st.menu === key,
        toggle: () => this.setState({ menu: this.state.menu === key ? null : key }),
        clear: e => { if (e && e.stopPropagation) e.stopPropagation(); this.setState({ [key]: '', menu: null }); },
        opts: list.map(o => ({ label: o, on: o === v, cls: o === v ? 'on' : '', sel: o === v ? 'true' : 'false', pick: () => this.setState({ [key]: o === v ? '' : o, menu: null }) })) };
    };
    return {
      q: st.q, onQ: e => this.setState({ q: e.target.value }),
      f: {
        st: mk('st', ['Đã xếp chuyến', 'Chưa xếp chuyến', 'Đã huỷ', 'Huỷ có hoàn', 'Huỷ không hoàn']),
        lot: mk('lot', ['GA - NĐ', 'NĐ - GA', 'NĐ - HĐ', 'HĐ - NĐ', 'NĐ - BC', 'BC - NĐ']),
      },
      d: {
        pay: dd('pay', ['Lái xe thu tiền mặt', 'Đã chuyển khoản', 'Đại lý đã thu', 'Văn phòng đã thu']),
        src: dd('src', ['Tổng đài X.E', 'Vexere', 'Đại lý']),
        time: dd('time', ['05:00', '06:00', '06:30', '07:00', '07:30', '08:00', '09:00', '09:30', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00']),
        prov: dd('prov', ['Nam Định', 'Thái Bình', 'Ninh Bình', 'Yên Bái', 'Phú Thọ', 'Việt Trì']),
        kind: dd('kind', ['Vé thường', 'Vé vàng'])
      },
      closeMenus: () => this.setState({ menu: null }),
      anyActive: !!(st.q || st.st || st.lot || nMore),
      clearAll: () => this.setState({ q: '', st: '', lot: '', pay: '', src: '', time: '', prov: '', kind: '', menu: null }),
      showMore: st.more, moreExp: st.more ? 'true' : 'false', moreLabel: (st.more ? 'Ẩn bớt bộ lọc' : 'Thêm bộ lọc') + (nMore ? ' (' + nMore + ')' : ''),
      toggleMore: () => this.setState({ more: !st.more }),
      rows, count: rows.length, empty: rows.length === 0
    };
  }
}

const DEFAULTS = {};

export default function HopDongDaDat(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Hợp đồng đã đặt" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px; height: 900px")}>
          {" "}
          <header style={$css("display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;")}>
            {" "}
            <h1 className="page-title">
              Hợp đồng đã đặt
            </h1>
            {" "}
            <a className="m-btn filled" href="#/DatHopDong" style={$css("text-decoration: none;")}>
              <span className="ms" aria-hidden="true">
                add
              </span>
              Đặt hợp đồng
            </a>
            {" "}
          </header>
          {" "}
          <section className="card" aria-labelledby="t-list" style={$css("display: flex; flex-direction: column; gap: 12px;")}>
            {" "}
            <h2 id="t-list" style={$css("position: absolute; left: -9999px;")}>
              Danh sách hợp đồng
            </h2>
            {" "}
            <div className="fbar" role="search" aria-label="Lọc hợp đồng">
              {" "}
              <label className="fsearch">
                <span className="ms" aria-hidden="true">
                  search
                </span>
                <input type="search" placeholder="Mã vé, tên hoặc SĐT khách đi / khách đặt" aria-label="Tìm hợp đồng" value={$T(v.q)} onInput={v.onQ} onChange={$noop} />
              </label>
              {" "}
              <button className="fchip on">
                <span className="ms" aria-hidden="true" style={$css("color: inherit;")}>
                  calendar_month
                </span>
                <span className="k">
                  Ngày đi
                </span>
                : 01/11 – 20/11/2026
              </button>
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
                <button className={$A(`fchip ${$T(v.f?.st?.cls)}`)} aria-haspopup="listbox" aria-expanded={v.f?.st?.open} onClick={v.f?.st?.toggle}>
                  <span className="k">
                    Trạng thái vé
                  </span>
                  {$B(v.f?.st?.on) && (
                    <>
                      {": "}{$T(v.f?.st?.value)}
                      <span className="fx" role="button" aria-label="Bỏ lọc Trạng thái vé" onClick={v.f?.st?.clear}>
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
                    <div className="fmenu" role="listbox" aria-label="Trạng thái vé">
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
              <button className="fchip" aria-expanded={v.moreExp} onClick={v.toggleMore}>
                <span className="ms" aria-hidden="true">
                  tune
                </span>
                {$T(v.moreLabel)}
              </button>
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
            {$B(v.showMore) && (
              <>
                {" "}
                <div className="fmore">
                  {" "}
                  <div className="m-field dd">
                    <label id="l-pay">
                      Hình thức TT
                    </label>
                    <button type="button" className={$A(`box ${$T(v.d?.pay?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.d?.pay?.open} aria-labelledby="l-pay" onClick={v.d?.pay?.toggle}>
                      <span className="v">
                        {$T(v.d?.pay?.text)}
                      </span>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                    {$B(v.d?.pay?.open) && (
                      <>
                        <div className="fback" onClick={v.closeMenus}></div>
                        <div className="fmenu" role="listbox" aria-labelledby="l-pay">
                          {$L(v.d?.pay?.opts).map((o, i_o) => (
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
                  <div className="m-field dd">
                    <label id="l-src">
                      Nguồn khách
                    </label>
                    <button type="button" className={$A(`box ${$T(v.d?.src?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.d?.src?.open} aria-labelledby="l-src" onClick={v.d?.src?.toggle}>
                      <span className="v">
                        {$T(v.d?.src?.text)}
                      </span>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                    {$B(v.d?.src?.open) && (
                      <>
                        <div className="fback" onClick={v.closeMenus}></div>
                        <div className="fmenu" role="listbox" aria-labelledby="l-src">
                          {$L(v.d?.src?.opts).map((o, i_o) => (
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
                  <div className="m-field dd">
                    <label id="l-time">
                      Giờ đi
                    </label>
                    <button type="button" className={$A(`box ${$T(v.d?.time?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.d?.time?.open} aria-labelledby="l-time" onClick={v.d?.time?.toggle}>
                      <span className="v">
                        {$T(v.d?.time?.text)}
                      </span>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                    {$B(v.d?.time?.open) && (
                      <>
                        <div className="fback" onClick={v.closeMenus}></div>
                        <div className="fmenu" role="listbox" aria-labelledby="l-time">
                          {$L(v.d?.time?.opts).map((o, i_o) => (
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
                  <div className="m-field">
                    <label htmlFor="m-ngd">
                      Ngày đặt vé
                    </label>
                    <div className="box">
                      <input id="m-ngd" placeholder="dd/mm – dd/mm" />
                      <span className="ms" aria-hidden="true">
                        date_range
                      </span>
                    </div>
                  </div>
                  {" "}
                  <div className="m-field">
                    <label htmlFor="m-ngtt">
                      Ngày thanh toán / CK
                    </label>
                    <div className="box">
                      <input id="m-ngtt" placeholder="dd/mm – dd/mm" />
                      <span className="ms" aria-hidden="true">
                        date_range
                      </span>
                    </div>
                  </div>
                  {" "}
                  <div className="m-field dd">
                    <label id="l-prov">
                      Tuyến
                    </label>
                    <button type="button" className={$A(`box ${$T(v.d?.prov?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.d?.prov?.open} aria-labelledby="l-prov" onClick={v.d?.prov?.toggle}>
                      <span className="v">
                        {$T(v.d?.prov?.text)}
                      </span>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                    {$B(v.d?.prov?.open) && (
                      <>
                        <div className="fback" onClick={v.closeMenus}></div>
                        <div className="fmenu" role="listbox" aria-labelledby="l-prov">
                          {$L(v.d?.prov?.opts).map((o, i_o) => (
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
                  <div className="m-field">
                    <label htmlFor="m-diem">
                      Tên điểm đón / trả
                    </label>
                    <div className="box">
                      <input id="m-diem" placeholder="Nhập tên điểm" />
                    </div>
                  </div>
                  {" "}
                  <div className="m-field dd">
                    <label id="l-kind">
                      Loại vé
                    </label>
                    <button type="button" className={$A(`box ${$T(v.d?.kind?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.d?.kind?.open} aria-labelledby="l-kind" onClick={v.d?.kind?.toggle}>
                      <span className="v">
                        {$T(v.d?.kind?.text)}
                      </span>
                      <span className="ms" aria-hidden="true">
                        expand_more
                      </span>
                    </button>
                    {$B(v.d?.kind?.open) && (
                      <>
                        <div className="fback" onClick={v.closeMenus}></div>
                        <div className="fmenu" role="listbox" aria-labelledby="l-kind">
                          {$L(v.d?.kind?.opts).map((o, i_o) => (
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
                  <div className="m-field">
                    <label htmlFor="m-nv">
                      Nhân viên xử lý
                    </label>
                    <div className="box">
                      <input id="m-nv" placeholder="Nhập tên nhân viên" />
                    </div>
                  </div>
                  {" "}
                  <div className="m-field">
                    <label htmlFor="m-gc">
                      Ghi chú
                    </label>
                    <div className="box">
                      <input id="m-gc" placeholder="Nhập ghi chú" />
                    </div>
                  </div>
                  {" "}
                </div>
                {" "}
              </>
            )}
            {" "}
            <div className="scroll-x">
              {" "}
              <table className="m-table hd-table">
                <thead>
                  <tr>
                    <th>
                      Mã
                    </th>
                    <th>
                      Trạng thái
                    </th>
                    <th>
                      BKS
                    </th>
                    <th>
                      Lái xe
                    </th>
                    <th className="r">
                      Số tiền TT
                    </th>
                    <th>
                      Khách đặt
                    </th>
                    <th>
                      Lộ trình
                    </th>
                    <th>
                      Ngày đi
                    </th>
                    <th>
                      Điểm đón/trả
                    </th>
                    <th>
                      Khách đi
                    </th>
                    <th>
                      Nguồn khách
                    </th>
                    <th>
                      Hình thức TT
                    </th>
                    <th>
                      Ngày đặt
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {$L(v.rows).map((r, i_r) => (
                    <React.Fragment key={i_r}>
                      <tr>
                        <td className="nw">
                          <a href="#" className="code">
                            {$T(r?.code)}
                          </a>
                        </td>
                        <td className="nw">
                          <span className={$A(`m-status ${$T(r?.stCls)}`)}>
                            {$T(r?.status)}
                          </span>
                        </td>
                        <td className="nw">
                          {$T(r?.plate)}
                        </td>
                        <td className="nw">
                          {$T(r?.driver)}
                        </td>
                        <td className="r nw main">
                          {$T(r?.amount)}
                        </td>
                        <td className="nw">
                          <span className="main">
                            {$T(r?.booker)}
                          </span>
                          <span className="sub">
                            {$T(r?.bphone)}
                          </span>
                        </td>
                        <td className="nw">
                          {$T(r?.route)}
                        </td>
                        <td className="nw">
                          {$T(r?.date)}
                          <span className="sub">
                            {$T(r?.time)}
                          </span>
                        </td>
                        <td className="wide">
                          <span className="pt">
                            <span className="ms" aria-hidden="true">
                              trip_origin
                            </span>
                            {$T(r?.from)}
                          </span>
                          <span className="pt">
                            <span className="ms" aria-hidden="true">
                              location_on
                            </span>
                            {$T(r?.to)}
                          </span>
                        </td>
                        <td className="nw">
                          {$T(r?.pax)}
                          <span className="sub">
                            {$T(r?.pphone)}
                          </span>
                        </td>
                        <td className="nw">
                          {$T(r?.source)}
                        </td>
                        <td className="nw">
                          <span className={$A(`m-status ${$T(r?.payCls)}`)}>
                            {$T(r?.pay)}
                          </span>
                        </td>
                        <td className="nw">
                          {$T(r?.booked)}
                          <span className="sub">
                            {$T(r?.staff)}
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
                  Không có hợp đồng nào khớp bộ lọc.
                </div>
              </>
            )}
            {" "}
            <div className="m-pager">
              {" "}
              <div className="left">
                <span>
                  Hiển thị 1–{$T(v.count)}{" trên "}{$T(v.count)}{" hợp đồng"}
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
        </main>
        {" "}
      </div>
      {" "}
    </>
  );
}
