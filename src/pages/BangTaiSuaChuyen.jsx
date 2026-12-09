// Sửa thông tin chuyến — chuyển từ BangTai-SuaChuyen.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './BangTaiSuaChuyen.css?raw';

class Component extends DCLogic {
  constructor(p) { super(p); this.state = { ngu: false }; }
  renderVals() {
    return { ngu: this.state.ngu, toggle: () => this.setState({ ngu: !this.state.ngu }) };
  }
}

const DEFAULTS = {};

export default function BangTaiSuaChuyen(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div style={$css("width: 520px; height: 640px; box-sizing: border-box; padding: 20px; display: flex; align-items: flex-start; justify-content: center; background: rgb(from var(--scrim) r g b / .32); font-family: var(--font-plain); color: var(--on-surface);")}>
        {" "}
        <section role="dialog" aria-modal="true" aria-labelledby="dlg-t" style={$css("width: 480px; box-sizing: border-box; padding: 24px; border-radius: var(--corner-extra-large); background: var(--surface-container-lowest); box-shadow: var(--elevation-3); display: flex; flex-direction: column; gap: 20px;")}>
          {" "}
          <div style={$css("display: flex; align-items: flex-start; gap: 12px;")}>
            {" "}
            <div style={$css("flex: 1; display: flex; flex-direction: column; gap: 6px;")}>
              {" "}
              <h2 id="dlg-t" style={$css("margin: 0; font: 600 22px/28px var(--font-plain);")}>
                Sửa thông tin chuyến
              </h2>
              {" "}
              <div style={$css("display: flex; flex-wrap: wrap; gap: 6px;")}>
                {" "}
                <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                  #795945
                </span>
                {" "}
                <span className="m-status" style={$css("background: var(--surface-container-low); color: var(--on-surface-variant);")}>
                  GA - NĐ · 06:30
                </span>
                {" "}
                <span className="m-status warning">
                  Chưa gán xe
                </span>
                {" "}
                <span className="m-status warning">
                  Chưa gán tài
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <a className="m-row-del" href="#/Main" aria-label="Đóng">
              <span className="ms" aria-hidden="true">
                close
              </span>
            </a>
            {" "}
          </div>
          {" "}
          <div style={$css("display: flex; flex-direction: column; gap: 16px;")}>
            {" "}
            <div className="m-field" style={$css("min-width: 0;")}>
              {" "}
              <label htmlFor="f-bks">
                Biển kiểm soát
              </label>
              {" "}
              <div className="box">
                <input id="f-bks" placeholder="Chọn xe" />
                <span className="ms" aria-hidden="true">
                  expand_more
                </span>
              </div>
              {" "}
            </div>
            {" "}
            <div className="m-field" style={$css("min-width: 0;")}>
              {" "}
              <label htmlFor="f-lx">
                Lái xe
              </label>
              {" "}
              <div className="box">
                <input id="f-lx" placeholder="Chọn lái xe" />
                <span className="ms" aria-hidden="true">
                  expand_more
                </span>
              </div>
              {" "}
            </div>
            {" "}
            <div className="m-field" style={$css("min-width: 0;")}>
              {" "}
              <label htmlFor="f-gio">
                Giờ xe chạy thật
              </label>
              {" "}
              <div className="box">
                <input id="f-gio" defaultValue="06:30" />
                <span className="ms" aria-hidden="true">
                  schedule
                </span>
              </div>
              {" "}
              <span className="sup">
                Giờ cột 06:00. Có thể chỉnh giờ chạy thật đến từng phút.
              </span>
              {" "}
            </div>
            {" "}
            <label className="m-switch-row">
              <input type="checkbox" className="m-switch" checked={$B(v.ngu)} onChange={v.toggle} />
              Ngủ Hà Nội
            </label>
            {" "}
            <div className="m-field" style={$css("min-width: 0;")}>
              {" "}
              <label htmlFor="f-ld">
                Lý do
              </label>
              {" "}
              <div className="box">
                <input id="f-ld" placeholder="Nhập lý do thay đổi" />
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={$css("display: flex; align-items: center; gap: 8px; padding-top: 4px;")}>
            {" "}
            <button className="m-text-danger" style={$css("display: inline-flex; align-items: center; gap: 6px; height: 40px;")}>
              <span className="ms" aria-hidden="true" style={$css("font-size: 18px;")}>
                delete
              </span>
              Xoá chuyến
            </button>
            {" "}
            <span style={$css("flex: 1;")}></span>
            {" "}
            <button className="m-btn ghost">
              Huỷ thiết lập
            </button>
            {" "}
            <a className="m-btn filled" href="#/Main" style={$css("text-decoration: none;")}>
              Lưu
            </a>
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
