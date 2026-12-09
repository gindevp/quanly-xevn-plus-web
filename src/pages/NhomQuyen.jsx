// Nhóm quyền — chuyển từ NhomQuyen.dc.html (Claude Design)
// Logic màn giữ nguyên trong class Component (renderVals trả về dữ liệu cho template bên dưới).
import React from 'react';
import { DCLogic, useDC, $L, $B, $T, $A, $R, $css, $noop } from '../dc/runtime.js';
import styles from './NhomQuyen.css?raw';
import AppNav from './AppNav.jsx';

const GROUPS = [
  ['directions_bus', 'Vận hành', [['dieuchuyen', 'Bảng điều chuyến'], ['lenh', 'Lệnh điều xe']]],
  ['confirmation_number', 'Hợp đồng', [['dathd', 'Đặt hợp đồng'], ['hddd', 'Hợp đồng đã đặt'], ['xepxe', 'Xếp xe cho khách'], ['huyve', 'Huỷ vé / chuyển khung giờ']]],
  ['support_agent', 'CRM', [['kh', 'Danh sách khách hàng'], ['danhgia', 'Đánh giá khách hàng'], ['hoantien', 'Hợp đồng huỷ hoàn tiền']]],
  ['airport_shuttle', 'Phương tiện', [['xe', 'Quản lý phương tiện']]],
  ['group', 'Nhân viên', [['nv', 'Danh sách nhân viên'], ['nq', 'Nhóm quyền'], ['phien', 'Phiên đăng nhập & thiết bị']]],
  ['local_taxi', 'Trung chuyển', [['tc', 'Quản lý trung chuyển'], ['tcchuyen', 'Chuyến đi trung chuyển'], ['tckh', 'Khách đã trung chuyển']]],
  ['description', 'Báo cáo & thống kê', [['bc', 'Báo cáo lượt chạy'], ['tk', 'Thống kê doanh thu']]],
  ['settings', 'Thiết lập', [['tlbt', 'Thiết lập bảng điều chuyến'], ['tlvh', 'Thiết lập vận hành'], ['tlgv', 'Thiết lập giờ vàng'], ['tldiem', 'Thiết lập điểm văn phòng, đón trả']]]
];
const KEYS = GROUPS.flatMap(g => g[2].map(p => p[0]));
const LEVELS = [['edit', 'Sửa'], ['view', 'Xem'], ['none', 'Không']];
const fill = (def, over) => Object.fromEntries(KEYS.map(k => [k, over[k] || def]));
const INIT_ROLES = [
  { id: 1, name: 'Quản trị hệ thống', icon: 'shield_person', count: 1, locked: true, perm: fill('edit', {}) },
  { id: 2, name: 'Điều hành', icon: 'route', count: 2, perm: fill('view', { dieuchuyen: 'edit', lenh: 'edit', xepxe: 'edit', huyve: 'edit', xe: 'edit', tc: 'edit', tcchuyen: 'edit', nq: 'none', phien: 'none', tlbt: 'edit', tlvh: 'edit' }) },
  { id: 3, name: 'Tổng đài', icon: 'headset_mic', count: 3, perm: fill('none', { dieuchuyen: 'view', dathd: 'edit', hddd: 'edit', xepxe: 'view', huyve: 'edit', kh: 'edit', danhgia: 'edit', hoantien: 'view', tckh: 'view' }) },
  { id: 4, name: 'Kế toán', icon: 'calculate', count: 2, perm: fill('none', { hddd: 'view', hoantien: 'edit', kh: 'view', bc: 'view', tk: 'view' }) },
  { id: 5, name: 'Lái xe', icon: 'person_pin', count: 4, perm: fill('none', { dieuchuyen: 'view', lenh: 'view' }) },
  { id: 6, name: 'Lái xe TC', icon: 'local_taxi', count: 2, perm: fill('none', { tc: 'view', tcchuyen: 'view' }) }
];

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { roles: INIT_ROLES, cur: 2, draft: {}, add: null, del: null, toast: '' };
  }
  componentWillUnmount() { clearTimeout(this.tt); }
  renderVals() {
    const st = this.state;
    const flash = msg => { clearTimeout(this.tt); this.setState({ toast: msg }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2400); };
    const permOf = r => st.draft[r.id] || r.perm;
    const isDirty = r => !!st.draft[r.id] && KEYS.some(k => st.draft[r.id][k] !== r.perm[k]);
    const role = st.roles.find(r => r.id === st.cur) || st.roles[0];
    const perm = permOf(role), locked = !!role.locked, dirty = isDirty(role);
    const cnt = lv => KEYS.filter(k => perm[k] === lv).length;
    const setLv = (k, lv) => {
      const d = Object.assign({}, this.state.draft);
      d[role.id] = Object.assign({}, d[role.id] || role.perm, { [k]: lv });
      this.setState({ draft: d });
    };
    const roles = st.roles.map(r => ({
      name: r.name, icon: r.icon, count: r.count, dirty: isDirty(r),
      cls: 'role' + (r.id === role.id ? ' on' : ''), sel: r.id === role.id ? 'true' : 'false',
      pick: () => this.setState({ cur: r.id })
    }));
    const groups = GROUPS.map(([icon, name, items]) => ({
      icon, name,
      items: items.map(([k, label]) => ({
        id: 'p-' + k, label,
        cls: 'prow' + (!locked && perm[k] !== role.perm[k] ? ' chg' : ''),
        opts: LEVELS.map(([lv, lab]) => ({
          label: lab, sel: perm[k] === lv ? 'true' : 'false', dis: locked,
          cls: (perm[k] === lv ? 'on' : '') + (lv === 'none' ? ' none' : ''),
          pick: () => { if (!locked) setLv(k, lv); }
        }))
      }))
    }));
    const ad = st.add;
    let a = { show: false };
    if (ad) {
      const nm = ad.name.trim();
      const msg = !nm ? 'Nhập tên chức danh' : st.roles.some(r => r.id !== ad.id && r.name.toLowerCase() === nm.toLowerCase()) ? 'Chức danh này đã có' : '';
      const showMsg = !!(ad.tried && msg);
      a = {
        show: true, title: ad.id ? 'Sửa tên chức danh' : 'Thêm chức danh', ok: ad.id ? 'Lưu' : 'Thêm', name: ad.name, err: showMsg ? 'err' : '', msgOn: showMsg, msg, hintOn: !showMsg,
        onName: e => this.setState({ add: { id: ad.id, name: e.target.value, tried: false } }),
        close: () => this.setState({ add: null }),
        save: () => {
          if (msg) { this.setState({ add: { id: ad.id, name: ad.name, tried: true } }); return; }
          if (ad.id) {
            const old = st.roles.find(r => r.id === ad.id).name;
            this.setState({ roles: st.roles.map(r => r.id === ad.id ? Object.assign({}, r, { name: nm }) : r), add: null });
            if (old !== nm) flash('Đã đổi tên ' + old + ' thành ' + nm);
            return;
          }
          const id = Math.max(...st.roles.map(r => r.id)) + 1;
          this.setState({ roles: st.roles.concat([{ id, name: nm, icon: 'badge', count: 0, perm: fill('none', {}) }]), cur: id, add: null });
          flash('Đã thêm chức danh ' + nm);
        }
      };
    }
    const dl = st.del;
    let x = { show: false };
    if (dl) {
      const r = st.roles.find(q => q.id === dl.id);
      const others = st.roles.filter(q => q.id !== r.id);
      const to = others.find(q => q.id === dl.to);
      const hasStaff = r.count > 0, showErr = !!(dl.tried && hasStaff && !to);
      const setDl = o => this.setState({ del: Object.assign({}, this.state.del, o) });
      x = {
        show: true, name: r.name, count: r.count, hasStaff, noStaff: !hasStaff,
        ok: hasStaff ? 'Chuyển & xoá' : 'Xoá chức danh',
        text: to ? to.name : 'Chọn chức danh', open: !!dl.open, boxCls: dl.open ? 'open' : '',
        err: showErr ? 'err' : '', msgOn: showErr,
        toggle: () => setDl({ open: !this.state.del.open }), closeMenu: () => setDl({ open: false }),
        opts: others.filter(q => !q.locked).map(q => ({ label: q.name + ' (' + q.count + ')', on: q.id === dl.to, cls: q.id === dl.to ? 'on' : '', sel: q.id === dl.to ? 'true' : 'false', pick: () => setDl({ to: q.id, open: false }) })),
        close: () => this.setState({ del: null }),
        yes: () => {
          if (hasStaff && !to) { setDl({ tried: true }); return; }
          const roles = others.map(q => to && q.id === to.id ? Object.assign({}, q, { count: q.count + r.count }) : q);
          const d = Object.assign({}, st.draft); delete d[r.id];
          this.setState({ roles, draft: d, del: null, cur: to ? to.id : (others.find(q => !q.locked) || others[0]).id });
          flash(hasStaff ? 'Đã chuyển ' + r.count + ' nhân viên sang ' + to.name + ' và xoá ' + r.name : 'Đã xoá chức danh ' + r.name);
        }
      };
    }
    return {
      roles, groups, x,
      openRename: () => { if (!locked) this.setState({ add: { id: role.id, name: role.name, tried: false } }); },
      openDel: () => { if (!locked) this.setState({ del: { id: role.id, to: null, open: false, tried: false } }); },
      cur: {
        name: role.name, locked, editable: !locked, clean: !dirty,
        summary: cnt('edit') + ' quyền sửa · ' + cnt('view') + ' quyền xem · ' + cnt('none') + ' không có quyền' + (dirty ? ' · Có thay đổi chưa lưu' : ''),
        reset: () => { const d = Object.assign({}, st.draft); delete d[role.id]; this.setState({ draft: d }); },
        save: () => {
          const d = Object.assign({}, st.draft); const p = d[role.id]; delete d[role.id];
          this.setState({ roles: st.roles.map(r => r.id === role.id ? Object.assign({}, r, { perm: p }) : r), draft: d });
          flash('Đã lưu quyền cho ' + role.name);
        }
      },
      openAdd: () => this.setState({ add: { id: 0, name: '', tried: false } }),
      a, toastOn: !!st.toast, toast: st.toast
    };
  }
}

const DEFAULTS = {};

export default function NhomQuyen(props) {
  const v = useDC(Component, { ...DEFAULTS, ...props });
  return (
    <>
      <style>{styles}</style>
      {" "}
      <div className="theme-light shell" style={$css("background: var(--surface-container-low); font-family: var(--font-plain);")}>
        {" "}
        <div className="sc-host">
          <AppNav active="Nhóm quyền" />
        </div>
        {" "}
        <main style={$css("flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 12px;")}>
          {" "}
          <div className="nq">
            {" "}
            <section className="card" aria-labelledby="nq-roles">
              {" "}
              <div className="side-h">
                {" "}
                <h2 id="nq-roles">
                  Chức danh
                </h2>
                {" "}
                <button className="m-btn text" onClick={v.openAdd} style={$css("height: 32px; padding: 0 10px;")}>
                  <span className="ms" aria-hidden="true">
                    add
                  </span>
                  Thêm
                </button>
                {" "}
              </div>
              {" "}
              <div className="roles" role="listbox" aria-labelledby="nq-roles">
                {" "}
                {$L(v.roles).map((r, i_r) => (
                  <React.Fragment key={i_r}>
                    {" "}
                    <button className={$A(r?.cls)} role="option" aria-selected={r?.sel} onClick={r?.pick}>
                      <span className="ms" aria-hidden="true">
                        {$T(r?.icon)}
                      </span>
                      <span className="nm">
                        {$T(r?.name)}
                        <span className="cnt" style={$css("display: block;")}>
                          {$T(r?.count)}{" nhân viên"}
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
            <section className="card" aria-labelledby="nq-perm">
              {" "}
              <div className="perm-h">
                {" "}
                <div style={$css("flex: 1; min-width: 0;")}>
                  {" "}
                  <div className="ttl">
                    <h2 id="nq-perm">
                      {"Quyền của "}{$T(v.cur?.name)}
                    </h2>
                    {" "}
                    {$B(v.cur?.editable) && (
                      <>
                        <button className="icon-btn" aria-label="Sửa tên chức danh" title="Sửa tên" onClick={v.openRename}>
                          <span className="ms" aria-hidden="true">
                            edit
                          </span>
                        </button>
                        <button className="icon-btn del" aria-label="Xoá chức danh" title="Xoá chức danh" onClick={v.openDel}>
                          <span className="ms" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </>
                    )}
                    {" "}
                  </div>
                  {" "}
                  <span className="sub">
                    {$T(v.cur?.summary)}
                  </span>
                  {" "}
                </div>
                {" "}
                {$B(v.cur?.editable) && (
                  <>
                    {" "}
                    <button className="m-btn ghost" disabled={$B(v.cur?.clean)} onClick={v.cur?.reset}>
                      Huỷ thay đổi
                    </button>
                    {" "}
                    <button className="m-btn filled" disabled={$B(v.cur?.clean)} onClick={v.cur?.save}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      Lưu quyền
                    </button>
                    {" "}
                  </>
                )}
                {" "}
              </div>
              {" "}
              {$B(v.cur?.locked) && (
                <>
                  {" "}
                  <div className="lockbar">
                    <span className="ms" aria-hidden="true">
                      lock
                    </span>
                    Quản trị hệ thống luôn có toàn quyền, không chỉnh được.
                  </div>
                  {" "}
                </>
              )}
              {" "}
              <div className="perm-list">
                {" "}
                {$L(v.groups).map((g, i_g) => (
                  <React.Fragment key={i_g}>
                    {" "}
                    <section className="pcard" aria-label={g?.name}>
                      {" "}
                      <div className="pgrp">
                        <span className="ms" aria-hidden="true">
                          {$T(g?.icon)}
                        </span>
                        {$T(g?.name)}
                      </div>
                      {" "}
                      {$L(g?.items).map((p, i_p) => (
                        <React.Fragment key={i_p}>
                          {" "}
                          <div className={$A(p?.cls)}>
                            {" "}
                            <span className="lb" id={$A(p?.id)}>
                              {$T(p?.label)}
                            </span>
                            {" "}
                            <div className="seg" role="radiogroup" aria-labelledby={p?.id}>
                              {" "}
                              {$L(p?.opts).map((o, i_o) => (
                                <React.Fragment key={i_o}>
                                  <button role="radio" className={$A(o?.cls)} aria-checked={o?.sel} disabled={$B(o?.dis)} onClick={o?.pick}>
                                    {$T(o?.label)}
                                  </button>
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
                    </section>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </div>
          {" "}
          {$B(v.a?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="dialog" aria-modal="true" aria-labelledby="nq-add" style={$css("max-width: 420px;")}>
                  {" "}
                  <h2 id="nq-add">
                    {$T(v.a?.title)}
                  </h2>
                  {" "}
                  <div className={$A(`m-field ${$T(v.a?.err)}`)}>
                    <label htmlFor="nq-ten">
                      Tên chức danh
                    </label>
                    <div className="box">
                      <input id="nq-ten" placeholder="VD: Trưởng ca điều hành" value={$T(v.a?.name)} onInput={v.a?.onName} onChange={$noop} />
                    </div>
                    {$B(v.a?.msgOn) && (
                      <>
                        <span className="sup">
                          {$T(v.a?.msg)}
                        </span>
                      </>
                    )}
                    {$B(v.a?.hintOn) && (
                      <>
                        <span className="sup">
                          {"Chức danh mới bắt đầu với tất cả quyền là \"Không\"."}
                        </span>
                      </>
                    )}
                  </div>
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.a?.close}>
                      Huỷ
                    </button>
                    {" "}
                    <button className="m-btn filled" onClick={v.a?.save}>
                      <span className="ms" aria-hidden="true">
                        check
                      </span>
                      {$T(v.a?.ok)}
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
          {$B(v.x?.show) && (
            <>
              {" "}
              <div className="scrim">
                {" "}
                <section className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="nq-del" style={$css("max-width: 460px;")}>
                  {" "}
                  <h2 id="nq-del">
                    {"Xoá chức danh "}{$T(v.x?.name)}?
                  </h2>
                  {" "}
                  {$B(v.x?.hasStaff) && (
                    <>
                      {" "}
                      <div className="warnbox">
                        <span className="ms" aria-hidden="true">
                          group
                        </span>
                        <span>
                          {"Có "}
                          <b>
                            {$T(v.x?.count)}{" nhân viên"}
                          </b>
                          {" đang thuộc chức danh này. Chọn chức danh mới cho họ trước khi xoá; quyền của họ sẽ đổi theo chức danh mới."}
                        </span>
                      </div>
                      {" "}
                      <div className={$A(`m-field dd ${$T(v.x?.err)}`)}>
                        <label id="l-xto">
                          Chuyển nhân viên sang
                        </label>
                        <button type="button" className={$A(`box ${$T(v.x?.boxCls)}`)} aria-haspopup="listbox" aria-expanded={v.x?.open} aria-labelledby="l-xto" onClick={v.x?.toggle}>
                          <span className="v">
                            {$T(v.x?.text)}
                          </span>
                          <span className="ms" aria-hidden="true">
                            expand_more
                          </span>
                        </button>
                        {$B(v.x?.open) && (
                          <>
                            <div className="fback" onClick={v.x?.closeMenu}></div>
                            <div className="fmenu" role="listbox" aria-labelledby="l-xto">
                              {$L(v.x?.opts).map((o, i_o) => (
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
                        {$B(v.x?.msgOn) && (
                          <>
                            <span className="sup">
                              Chọn chức danh để chuyển nhân viên sang
                            </span>
                          </>
                        )}
                      </div>
                      {" "}
                    </>
                  )}
                  {" "}
                  {$B(v.x?.noStaff) && (
                    <>
                      {" "}
                      <p style={$css("margin: 0; color: var(--on-surface-variant); font: 400 14px/20px var(--font-plain);")}>
                        Chưa có nhân viên nào thuộc chức danh này. Không thể hoàn tác thao tác xoá.
                      </p>
                      {" "}
                    </>
                  )}
                  {" "}
                  <div style={$css("display: flex; justify-content: flex-end; gap: 8px;")}>
                    {" "}
                    <button className="m-btn ghost" onClick={v.x?.close}>
                      Không xoá
                    </button>
                    {" "}
                    <button className="m-btn danger" onClick={v.x?.yes}>
                      <span className="ms" aria-hidden="true">
                        delete
                      </span>
                      {$T(v.x?.ok)}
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
