import{c as o}from"./index-CgMyZwo-.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=o("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=o("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);let n=0;function u(t=globalThis.crypto){var e;try{const a=(e=t==null?void 0:t.randomUUID)==null?void 0:e.call(t);if(typeof a=="string"&&/^[A-Za-z0-9_-]{16,64}$/.test(a))return a}catch{}try{const a=new Uint8Array(16);return t.getRandomValues(a),"bb_"+Array.from(a,r=>r.toString(16).padStart(2,"0")).join("")}catch{}n=n+1>>>0;const c=()=>Math.floor(Math.random()*4294967296).toString(16).padStart(8,"0");return`bb_${Date.now().toString(36)}_${n.toString(36)}_${c()}${c()}`}export{y as C,l as G,u as r};
