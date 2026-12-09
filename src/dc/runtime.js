// Runtime nhỏ để chạy logic màn (class Component extends DCLogic) trong React.
// State của mỗi màn đổi đồng bộ (this.state cập nhật ngay khi setState) rồi vẽ lại.
import { useEffect, useReducer, useRef } from 'react';

export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
  }
  setState(update) {
    const patch = typeof update === 'function' ? update(this.state, this.props) : update;
    if (!patch) return;
    this.state = { ...this.state, ...patch };
    if (this.__rerender) this.__rerender();
  }
  renderVals() {
    return {};
  }
}

export function useDC(Component, props) {
  const ref = useRef(null);
  const [, force] = useReducer((x) => x + 1, 0);
  if (!ref.current) ref.current = new Component(props);
  const inst = ref.current;
  inst.props = props;
  inst.__rerender = force;
  useEffect(() => {
    inst.__rerender = force;
    if (inst.componentDidMount) inst.componentDidMount();
    return () => {
      inst.__rerender = null;
      if (inst.componentWillUnmount) inst.componentWillUnmount();
    };
  }, []);
  return inst.renderVals() || {};
}

// Danh sách cho sc-for
export const $L = (x) => (Array.isArray(x) ? x : x == null ? [] : Array.from(x));
// Điều kiện cho sc-if và thuộc tính boolean ('false' / '' / 0 / null là sai)
export const $B = (x) => !!x && x !== 'false';
// Giá trị in ra text
export const $T = (x) => (x == null || x === false ? '' : x);
// Giá trị thuộc tính
export const $A = (x) => (x == null || x === false ? undefined : x);
// Link tới màn khác: "Ten.dc.html" -> "#/Ten"
export const $R = (x) => (typeof x === 'string' ? x.replace(/^([A-Za-z0-9_-]+)\.dc\.html(#.*)?$/, '#/$1') : x);
export const $noop = () => {};

const cssCache = new Map();
// Chuỗi style "a: b; c: d" -> object cho React
export function $css(str) {
  if (str == null || str === '') return undefined;
  if (cssCache.has(str)) return cssCache.get(str);
  const out = {};
  let buf = '', depth = 0, quote = '';
  const decls = [];
  for (const ch of String(str)) {
    if (quote) { if (ch === quote) quote = ''; buf += ch; continue; }
    if (ch === '"' || ch === "'") { quote = ch; buf += ch; continue; }
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { decls.push(buf); buf = ''; continue; }
    buf += ch;
  }
  decls.push(buf);
  for (const d of decls) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    const k = d.slice(0, i).trim();
    const val = d.slice(i + 1).trim();
    if (!k) continue;
    const key = k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[key] = val;
  }
  if (cssCache.size > 5000) cssCache.clear();
  cssCache.set(str, out);
  return out;
}
