// Form đặt hợp đồng — chuyển từ DatHopDong-Form.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './DatHopDongForm.css?raw';

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { n: 1, g: 0, pay: 0 }; }
  renderVals() {
    const n = this.state.n;
    const pays = [['receipt','Lái xe thu tiền mặt'],['account_balance','Chuyển khoản'],['storefront','Đại lý đã thu'],['home_work','Văn phòng đã thu']];
    const guests = []; for (let i = 0; i < n; i++) guests.push({ label: 'Khách ' + (i + 1), cls: i === this.state.g ? 'on' : '', pick: () => this.setState({ g: i }) });
    return {
      n, guests,
      inc: () => this.setState({ n: Math.min(11, n + 1) }),
      dec: () => this.setState({ n: Math.max(1, n - 1), g: 0 }),
      ticket: (160000 * n).toLocaleString('vi-VN').replace(/,/g, '.') + 'đ',
      pays: pays.map((p, i) => ({ icon: p[0], label: p[1], cls: i === this.state.pay ? 'on' : '', sel: i === this.state.pay ? 'true' : 'false', pick: () => this.setState({ pay: i }) }))
    };
  }
}

const DEFAULTS = {};

export default function DatHopDongForm(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div style={$css("width: 1100px; height: 780px; box-sizing: border-box; padding: 20px; display: flex; align-items: flex-start; justify-content: center; background: rgb(from var(--scrim) r g b / .32); font-family: var(--font-plain); color: var(--on-surface);")}>
        {" "}
        <section role="dialog" aria-modal="true" aria-labelledby="dlg-t" style={$css("width: 1060px; box-sizing: border-box; border-radius: var(--corner-extra-large); background: var(--surface-container-lowest); box-shadow: var(--elevation-3); display: flex; flex-direction: column;")}>
          {" "}
          <div style={$css("display: flex; align-items: flex-start; gap: 12px; padding: 24px 24px 16px;")}>
            {" "}
            <div style={$css("flex: 1; display: flex; flex-direction: column; gap: 8px;")}>
              {" "}
              <h2 id="dlg-t" style={$css("margin: 0; font: 600 22px/28px var(--font-plain);")}>
                Đặt vé · Khung 17:00
              </h2>
              {" "}
              <div style={$css("display: flex; flex-wrap: wrap; gap: 6px;")}>
                {" "}
                <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                  NĐ - BC
                </span>
                {" "}
                <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                  20/11/2026 · 17:00
                </span>
                {" "}
                <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                  Còn 11 chỗ
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <span style={$css("display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border-radius: var(--corner-full); background: var(--tertiary-container); color: var(--on-tertiary-container); font: 600 13px/20px var(--font-plain); font-variant-numeric: tabular-nums;")}>
              <span className="ms" aria-hidden="true" style={$css("font-size: 18px;")}>
                timer
              </span>
              Thời gian còn lại 05:01
            </span>
            {" "}
            <a className="m-row-del" href="#/DatHopDong" aria-label="Đóng">
              <span className="ms" aria-hidden="true">
                close
              </span>
            </a>
            {" "}
          </div>
          {" "}
          <div style={$css("display: flex; gap: 24px; padding: 0 24px 24px;")}>
            {" "}
            <div style={$css("flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 20px;")}>
              {" "}
              <div style={$css("display: flex; gap: 16px; align-items: flex-end;")}>
                {" "}
                <div style={$css("display: flex; flex-direction: column; gap: 6px;")}>
                  {" "}
                  <span style={$css("font: 500 14px/20px var(--font-plain);")}>
                    Số khách
                  </span>
                  {" "}
                  <div className="stepper">
                    <button aria-label="Bớt khách" onClick={v.dec}>
                      <span className="ms" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <output aria-live="polite">
                      {$T(v.n)}
                    </output>
                    <button aria-label="Thêm khách" onClick={v.inc}>
                      <span className="ms" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="m-field" style={$css("min-width: 0;")}>
                  {" "}
                  <label htmlFor="f-src">
                    Nguồn khách
                  </label>
                  {" "}
                  <div className="box">
                    <input id="f-src" defaultValue="Tổng đài X.E" />
                    <span className="ms" aria-hidden="true">
                      expand_more
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="m-subtabs" role="tablist" aria-label="Khách trong vé">
                {" "}
                {$L(v.guests).map((g, i_g) => (
                  <React.Fragment key={i_g}>
                    {" "}
                    <button role="tab" className={$A(g?.cls)} onClick={g?.pick}>
                      {$T(g?.label)}
                    </button>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
              </div>
              {" "}
              <h3 className="sec">
                THÔNG TIN KHÁCH HÀNG
              </h3>
              {" "}
              <div style={$css("display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px;")}>
                {" "}
                <div className="m-field" style={$css("min-width: 0;")}>
                  <label htmlFor="f-sdt">
                    {"Số điện thoại "}
                    <span className="req">
                      *
                    </span>
                  </label>
                  <div className="box">
                    <input id="f-sdt" placeholder="09xx xxx xxx" />
                  </div>
                </div>
                {" "}
                <div className="m-field" style={$css("min-width: 0;")}>
                  <label htmlFor="f-ten">
                    {"Tên khách "}
                    <span className="req">
                      *
                    </span>
                  </label>
                  <div className="box">
                    <input id="f-ten" placeholder="Họ và tên" />
                  </div>
                </div>
                {" "}
                <div className="m-field" style={$css("min-width: 0;")}>
                  <label htmlFor="f-ns">
                    {"Năm sinh "}
                    <span className="req">
                      *
                    </span>
                  </label>
                  <div className="box">
                    <input id="f-ns" placeholder="VD: 1995" />
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              <div style={$css("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px;")}>
                {" "}
                <div className="m-field" style={$css("min-width: 0;")}>
                  <label htmlFor="f-don">
                    {"Điểm đón "}
                    <span className="req">
                      *
                    </span>
                  </label>
                  <div className="box">
                    <span className="ms" aria-hidden="true">
                      trip_origin
                    </span>
                    <input id="f-don" placeholder="Nhập hoặc chọn điểm đón" />
                  </div>
                </div>
                {" "}
                <div className="m-field" style={$css("min-width: 0;")}>
                  <label htmlFor="f-tra">
                    {"Điểm trả "}
                    <span className="req">
                      *
                    </span>
                  </label>
                  <div className="box">
                    <span className="ms" aria-hidden="true">
                      location_on
                    </span>
                    <input id="f-tra" placeholder="Nhập hoặc chọn điểm trả" />
                  </div>
                </div>
                {" "}
                <div className="m-field" style={$css("min-width: 0;")}>
                  <label htmlFor="f-pt">
                    Phụ thu
                  </label>
                  <div className="box">
                    <input id="f-pt" defaultValue="0" />
                    <span className="unit">
                      đ
                    </span>
                  </div>
                </div>
                {" "}
                <div className="m-field" style={$css("min-width: 0;")}>
                  <label htmlFor="f-gc">
                    Ghi chú
                  </label>
                  <div className="box">
                    <input id="f-gc" placeholder="Nhập ghi chú" />
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              <h3 className="sec">
                TUỲ CHỌN
              </h3>
              {" "}
              <div style={$css("display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px;")}>
                {" "}
                <label className="opt">
                  <input type="checkbox" />
                  <div>
                    <b>
                      Đi cùng trẻ em
                    </b>
                    <span>
                      Trẻ em dưới 5 tuổi không tính ghế
                    </span>
                  </div>
                </label>
                {" "}
                <label className="opt">
                  <input type="checkbox" />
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
            </div>
            {" "}
            <div style={$css("flex: 0 0 300px; display: flex; flex-direction: column; gap: 12px; padding-left: 24px; border-left: 1px solid var(--surface-container-high);")}>
              {" "}
              <h3 className="sec">
                PHƯƠNG THỨC THANH TOÁN
              </h3>
              {" "}
              <div role="radiogroup" aria-label="Phương thức thanh toán" style={$css("display: flex; flex-direction: column; gap: 8px;")}>
                {" "}
                {$L(v.pays).map((p, i_p) => (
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
              <h3 className="sec" style={$css("margin-top: 8px;")}>
                CHI TIẾT THANH TOÁN
              </h3>
              {" "}
              <div style={$css("display: flex; flex-direction: column; gap: 8px; padding: 16px; border-radius: var(--corner-large); background: var(--surface-container-low);")}>
                {" "}
                <div className="money">
                  {"Giá vé × "}{$T(v.n)}
                  <b>
                    {$T(v.ticket)}
                  </b>
                </div>
                {" "}
                <div className="money">
                  Phụ thu
                  <b>
                    -
                  </b>
                </div>
                {" "}
                <div className="money" style={$css("padding-top: 8px; border-top: 1px solid var(--outline-variant); align-items: baseline;")}>
                  Tổng thanh toán
                  <b style={$css("font-size: 22px; line-height: 28px; color: var(--primary);")}>
                    {$T(v.ticket)}
                  </b>
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={$css("display: flex; justify-content: flex-end; gap: 8px; padding: 16px 24px; border-top: 1px solid var(--surface-container-high);")}>
            {" "}
            <a className="m-btn ghost" href="#/DatHopDong" style={$css("text-decoration: none;")}>
              Quay lại
            </a>
            {" "}
            <button className="m-btn filled">
              <span className="ms" aria-hidden="true">
                confirmation_number
              </span>
              Tạo vé
            </button>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </div>
      {" "}
    </>
  );
}
