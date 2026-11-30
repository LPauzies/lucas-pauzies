(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,T=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),E=1e4,D=e=>{let t=Object.create(null),n=0;return(r=>{let i=t[r];return i===void 0?(++n>E&&(t=Object.create(null),n=1),t[r]=e(r)):i})},O=/-\w/g,k=D(e=>e.replace(O,e=>e.slice(1).toUpperCase())),A=/\B([A-Z])/g,j=D(e=>e.replace(A,`-$1`).toLowerCase()),ee=D(e=>e.charAt(0).toUpperCase()+e.slice(1)),M=D(e=>e?`on${ee(e)}`:``),N=(e,t)=>!Object.is(e,t),te=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ne=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},re=e=>{let t=parseFloat(e);return isNaN(t)?e:t},ie=e=>{let t=g(e)?Number(e):NaN;return isNaN(t)?e:t},ae,oe=()=>ae||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function se(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?ue(r):se(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var ce=/;(?![^(]*\))/g,le=/:([^]+)/,P=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function ue(e){let t={};return e.replace(P,e=>e.startsWith(`/*`)?``:e).split(ce).forEach(e=>{if(e){let n=e.split(le);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function de(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=de(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var fe=`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,pe=e(fe);fe+``;function me(e){return!!e||e===``}function he(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=ve(e[i],t[i],n);return r}function F(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&ve(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function ge(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?F(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=u(e,r),a=u(t,r);if(i&&!a||!i&&a||!ve(e[r],t[r],n))return!1}return ye(e)===ye(t)}function _e(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function ve(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?_e(e,t,n,he):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:_e(e,t,n,ge):String(e)===String(t))))}function ye(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!=`function`&&typeof e.valueOf!=`function`?x(e):String(e)}var be=e=>!!(e&&e.__v_isRef===!0),I=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?be(e)?I(e.value):JSON.stringify(e,xe,2):String(e),xe=(e,t)=>be(t)?xe(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[L(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>L(e))}:_(t)?L(t):v(t)&&!d(t)&&!C(t)?String(t):t,L=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,Se,Ce=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Se&&(Se.active?(this.parent=Se,this.index=(Se.scopes||(Se.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=Se;try{return Se=this,e()}finally{Se=t}}}on(){++this._on===1&&(this.prevScope=Se,Se=this)}off(){if(this._on>0&&--this._on===0){if(Se===this)Se=this.prevScope;else{let e=Se;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function we(){return Se}var R,Te=new WeakSet,z=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Se&&(Se.active?Se.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Te.has(this)&&(Te.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ke(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,He(this),Me(this);let e=R,t=Re;R=this,Re=!0;try{return this.fn()}finally{Ne(this),R=e,Re=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ie(e);this.deps=this.depsTail=void 0,He(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Te.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Pe(this)&&this.run()}get dirty(){return Pe(this)}},Ee=0,De,Oe;function ke(e,t=!1){e.flags|=8,t?(e.next=Oe,Oe=e):(e.next=De,De=e)}function Ae(){Ee++}function je(){if(--Ee>0)return;if(Oe){let e=Oe;for(Oe=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;De;){let t=De;for(De=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Me(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Ne(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ie(r),Le(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Pe(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Fe(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Fe(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Ue)||(e.globalVersion=Ue,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Pe(e))))return;e.flags|=2;let t=e.dep,n=R,r=Re;R=e,Re=!0;try{Me(e);let n=e.fn(e._value);(t.version===0||N(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{R=n,Re=r,Ne(e),e.flags&=-3}}function Ie(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ie(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Le(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Re=!0,ze=[];function Be(){ze.push(Re),Re=!1}function Ve(){let e=ze.pop();Re=e===void 0||e}function He(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=R;R=void 0;try{t()}finally{R=e}}}var Ue=0,We=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Ge=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!R||!Re||R===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==R)t=this.activeLink=new We(R,this),R.deps?(t.prevDep=R.depsTail,R.depsTail.nextDep=t,R.depsTail=t):R.deps=R.depsTail=t,Ke(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=R.depsTail,t.nextDep=void 0,R.depsTail.nextDep=t,R.depsTail=t,R.deps===t&&(R.deps=e)}return t}trigger(e){this.version++,Ue++,this.notify(e)}notify(e){Ae();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{je()}}};function Ke(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)Ke(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var qe=new WeakMap,Je=Symbol(``),Ye=Symbol(``),Xe=Symbol(``);function Ze(e,t,n){if(Re&&R){let t=qe.get(e);t||qe.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Ge),r.map=t,r.key=n),r.track()}}function Qe(e,t,n,r,i,a){let o=qe.get(e);if(!o){Ue++;return}let s=e=>{e&&e.trigger()};if(Ae(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===Xe||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(Xe)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(Je)),f(e)&&s(o.get(Ye)));break;case`delete`:i||(s(o.get(Je)),f(e)&&s(o.get(Ye)));break;case`set`:f(e)&&s(o.get(Je))}}je()}function $e(e){let t=Vt(e);return t===e||(Ze(t,`iterate`,Xe),zt(e))?t:Rt(e)?Lt(e)?t.map(e=>Wt(Ut(e))):t.map(Wt):t.map(Ut)}function et(e){return Ze(e=Vt(e),`iterate`,Xe),e}function tt(e,t){return Rt(e)?Wt(Lt(e)?Ut(t):t):Ut(t)}var nt={__proto__:null,[Symbol.iterator](){return rt(this,Symbol.iterator,e=>tt(this,e))},concat(...e){return $e(this).concat(...e.map(e=>d(e)?$e(e):e))},entries(){return rt(this,`entries`,e=>(e[1]=tt(this,e[1]),e))},every(e,t){return ot(this,`every`,e,t,void 0,arguments)},filter(e,t){return ot(this,`filter`,e,t,e=>e.map(e=>tt(this,e)),arguments)},find(e,t){return ot(this,`find`,e,t,e=>tt(this,e),arguments)},findIndex(e,t){return ot(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return ot(this,`findLast`,e,t,e=>tt(this,e),arguments)},findLastIndex(e,t){return ot(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return ot(this,`forEach`,e,t,void 0,arguments)},includes(...e){return ct(this,`includes`,e)},indexOf(...e){return ct(this,`indexOf`,e)},join(e){return $e(this).join(e)},lastIndexOf(...e){return ct(this,`lastIndexOf`,e)},map(e,t){return ot(this,`map`,e,t,void 0,arguments)},pop(){return lt(this,`pop`)},push(...e){return lt(this,`push`,e)},reduce(e,...t){return st(this,`reduce`,e,t)},reduceRight(e,...t){return st(this,`reduceRight`,e,t)},shift(){return lt(this,`shift`)},some(e,t){return ot(this,`some`,e,t,void 0,arguments)},splice(...e){return lt(this,`splice`,e)},toReversed(){return $e(this).toReversed()},toSorted(e){return $e(this).toSorted(e)},toSpliced(...e){return $e(this).toSpliced(...e)},unshift(...e){return lt(this,`unshift`,e)},values(){return rt(this,`values`,e=>tt(this,e))}};function rt(e,t,n){let r=et(e),i=r[t],a=i.call(r);if(r!==e&&!zt(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>it(a.next(),n),i!==at[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>it(a._next(),n)}return a}function it(e,t){return e.done||(e.value=t(e.value)),e}var at=Array.prototype;function ot(e,t,n,r,i,a){let o=et(e),s=o!==e&&!zt(e),c=o[t];if(c!==at[t]){let t=c.apply(e,a);return s?Ut(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,tt(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function st(e,t,n,r){let i=et(e),a=i!==e&&!zt(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=tt(e,t)),n.call(this,t,tt(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?tt(e,c):c}function ct(e,t,n){let r=Vt(e);Ze(r,`iterate`,Xe);let i=r[t](...n);return(i===-1||i===!1)&&Bt(n[0])?(n[0]=Vt(n[0]),r[t](...n)):i}function lt(e,t,n=[]){Be(),Ae();let r=Vt(e)[t].apply(e,n);return je(),Ve(),r}var ut=e(`__proto__,__v_isRef,__isVue`),dt=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function ft(e){_(e)||(e=String(e));let t=Vt(this);return Ze(t,`has`,e),t.hasOwnProperty(e)}var pt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?jt:At:i?kt:Ot).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=nt[t]))return e;if(t===`hasOwnProperty`)return ft}let o=Reflect.get(e,t,Gt(e)?e:n);if((_(t)?dt.has(t):ut(t))||(r||Ze(e,`get`,t),i))return o;if(Gt(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?Ft(e):e}return v(o)?r?Ft(o):Nt(o):o}},mt=class extends pt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=Rt(i);if(!zt(n)&&!Rt(n)&&(i=Vt(i),n=Vt(n)),!a&&Gt(i)&&!Gt(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,Gt(e)?e:r);return e===Vt(r)&&s&&(o?N(n,i)&&Qe(e,`set`,t,n,i):Qe(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&Qe(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return _(t)&&dt.has(t)||Ze(e,`has`,t),n}ownKeys(e){return Ze(e,`iterate`,d(e)?`length`:Je),Reflect.ownKeys(e)}},ht=class extends pt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},gt=new mt,_t=new ht,vt=new mt(!0),yt=e=>e,bt=e=>Reflect.getPrototypeOf(e);function xt(e,t,n){return function(...r){let i=this.__v_raw,a=Vt(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?yt:t?Wt:Ut;return!t&&Ze(a,`iterate`,l?Ye:Je),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function St(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Ct(e,t){let n={get(n){let r=this.__v_raw,i=Vt(r),a=Vt(n);e||(N(n,a)&&Ze(i,`get`,n),Ze(i,`get`,a));let{has:o}=bt(i),s=t?yt:e?Wt:Ut;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&Ze(Vt(t),`iterate`,Je),t.size},has(t){let n=this.__v_raw,r=Vt(n),i=Vt(t);return e||(N(t,i)&&Ze(r,`has`,t),Ze(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=Vt(a),s=t?yt:e?Wt:Ut;return!e&&Ze(o,`iterate`,Je),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:St(`add`),set:St(`set`),delete:St(`delete`),clear:St(`clear`)}:{add(e){let n=Vt(this),r=bt(n),i=Vt(e),a=!t&&!zt(e)&&!Rt(e)?i:e;return r.has.call(n,a)||N(e,a)&&r.has.call(n,e)||N(i,a)&&r.has.call(n,i)||(n.add(a),Qe(n,`add`,a,a)),this},set(e,n){t||zt(n)||Rt(n)||(n=Vt(n));let r=Vt(this),{has:i,get:a}=bt(r),o=i.call(r,e);o||=(e=Vt(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?N(n,s)&&Qe(r,`set`,e,n,s):Qe(r,`add`,e,n),this},delete(e){let t=Vt(this),{has:n,get:r}=bt(t),i=n.call(t,e);i||=(e=Vt(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&Qe(t,`delete`,e,void 0,a),o},clear(){let e=Vt(this),t=e.size!==0,n=e.clear();return t&&Qe(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=xt(r,e,t)}),n}function wt(e,t){let n=Ct(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(u(n,i)&&i in r?n:r,i,a)}var Tt={get:wt(!1,!1)},Et={get:wt(!1,!0)},Dt={get:wt(!0,!1)},Ot=new WeakMap,kt=new WeakMap,At=new WeakMap,jt=new WeakMap;function Mt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Nt(e){return Rt(e)?e:It(e,!1,gt,Tt,Ot)}function Pt(e){return It(e,!1,vt,Et,kt)}function Ft(e){return It(e,!0,_t,Dt,At)}function It(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Mt(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function Lt(e){return Rt(e)?Lt(e.__v_raw):!!(e&&e.__v_isReactive)}function Rt(e){return!!(e&&e.__v_isReadonly)}function zt(e){return!!(e&&e.__v_isShallow)}function Bt(e){return e?!!e.__v_raw:!1}function Vt(e){let t=e&&e.__v_raw;return t?Vt(t):e}function Ht(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&ne(e,`__v_skip`,!0),e}var Ut=e=>v(e)?Nt(e):e,Wt=e=>v(e)?Ft(e):e;function Gt(e){return e?e.__v_isRef===!0:!1}function Kt(e){return qt(e,!1)}function qt(e,t){return Gt(e)?e:new Jt(e,t)}var Jt=class{constructor(e,t){this.dep=new Ge,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:Vt(e),this._value=t?e:Ut(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||zt(e)||Rt(e);e=n?e:Vt(e),N(e,t)&&(this._rawValue=e,this._value=n?e:Ut(e),this.dep.trigger())}};function B(e){return Gt(e)?e.value:e}var Yt={get:(e,t,n)=>t===`__v_raw`?e:B(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return Gt(i)&&!Gt(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function Xt(e){return Lt(e)?e:new Proxy(e,Yt)}var Zt=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Ge(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ue-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&R!==this)return ke(this,!0),!0}get value(){let e=this.dep.track();return Fe(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function Qt(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new Zt(r,i,n)}var $t={},en=new WeakMap,tn=void 0;function nn(e,t=!1,n=tn){if(n){let t=en.get(n);t||en.set(n,t=[]),t.push(e)}}function rn(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f}=i,p=e=>o?e:zt(e)||o===!1||o===0?an(e,1):an(e),m,g,_,v,y=!1,b=!1;if(Gt(e)?(g=()=>e.value,y=zt(e)):Lt(e)?(g=()=>p(e),y=!0):d(e)?(b=!0,y=e.some(e=>Lt(e)||zt(e)),g=()=>e.map(e=>{if(Gt(e))return e.value;if(Lt(e))return p(e);if(h(e))return f?f(e,2):e()})):g=h(e)?n?f?()=>f(e,2):e:()=>{if(_){Be();try{_()}finally{Ve()}}let t=tn;tn=m;try{return f?f(e,3,[v]):e(v)}finally{tn=t}}:r,n&&o){let e=g,t=o===!0?1/0:o;g=()=>an(e(),t)}let x=we(),S=()=>{m.stop(),x&&x.active&&c(x.effects,m)};if(s&&n){let e=n;n=(...t)=>{try{return e(...t)}finally{S()}}}let C=b?Array(e.length).fill($t):$t,w=e=>{if(m.flags&1&&(m.dirty||e)){if(n){let t=m.run();if(e||o||y||(b?t.some((e,t)=>N(e,C[t])):N(t,C))){let e=tn;Be();try{_&&_(),tn=m;let e=[t,C===$t?void 0:b&&C[0]===$t?[]:C,v];C=t,f?f(n,3,e):n(...e)}finally{tn=e,Ve()}}}else m.run()}};return u&&u(w),m=new z(g),m.scheduler=l?()=>l(w,!1):w,v=e=>nn(e,!1,m),_=m.onStop=()=>{let e=en.get(m);if(e){if(f)f(e,4);else for(let t of e)t();en.delete(m)}},n?a?w(!0):C=m.run():l?l(w.bind(null,!0),!0):m.run(),S.pause=m.pause.bind(m),S.resume=m.resume.bind(m),S.stop=S,S}function an(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Gt(e))an(e.value,t,n);else if(d(e))for(let r=0;r<e.length;r++)an(e[r],t,n);else if(p(e)||f(e))e.forEach(e=>{an(e,t,n)});else if(C(e)){for(let r in e)an(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&an(e[r],t,n)}return e}function on(e,t,n,r){try{return r?e(...r):e()}catch(e){cn(e,t,n)}}function sn(e,t,n,r){if(h(e)){let i=on(e,t,n,r);return i&&y(i)&&i.catch(e=>{cn(e,t,n,void 0,!0)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(sn(e[a],t,n,r));return i}}function cn(e,n,r,i=!0,a=!1){let o=n?n.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:c}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,o=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n&&!t.isUnmounted&&(!a||t.scope.active)){for(let t=0;t<n.length;t++)if(n[t](e,i,o)===!1)return}t=t.parent}if(s){Be(),on(s,null,10,[e,i,o]),Ve();return}}ln(e,r,o,i,c)}function ln(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var un=[],dn=-1,fn=[],pn=null,mn=0,hn=Promise.resolve(),gn=null;function _n(e){let t=gn||hn;return e?t.then(this?e.bind(this):e):t}function vn(e){let t=dn+1,n=un.length;for(;t<n;){let r=t+n>>>1,i=un[r],a=En(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function yn(e){if(!(e.flags&1)){let t=En(e),n=un[un.length-1];!n||!(e.flags&2)&&t>=En(n)?un.push(e):un.splice(vn(t),0,e),e.flags|=1,bn()}}function bn(){gn||=hn.then(Dn)}function xn(e){if(!d(e))pn&&e.id===-1?pn.splice(mn+1,0,e):e.flags&1||(fn.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)fn.push(e[t]);bn()}function Sn(e,t,n,r=dn+1){for(;r<un.length;r++){let n=un[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;un.splice(r,1),r=e?r-1:dn,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Cn(e,t,n=0){if(fn.length){let e=fn,r=0;if(t){e=[];for(let i=0;i<fn.length;i++){let a=fn[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?fn[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>En(e)-En(t));if(fn.length=r,pn){for(let e=0;e<i.length;e++)pn.push(i[e]);return}for(pn=i,mn=0;mn<pn.length;mn++){let e=pn[mn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}pn=null,mn=0}}var wn=!1;function Tn(e,t){if(wn){e();return}let n=t===void 0?void 0:new Set(fn);e(),wn=!0;try{Sn(void 0,t),Cn(void 0,n,t)}finally{wn=!1}}var En=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Dn(e){try{for(dn=0;dn<un.length;dn++){let e=un[dn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),on(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;dn<un.length;dn++){let e=un[dn];e&&(e.flags&=-2)}dn=-1,un.length=0,Cn(e),gn=null,(un.length||fn.length)&&Dn(e)}}var On=null,kn=null;function An(e){let t=On;return On=e,kn=e&&e.type.__scopeId||null,t}function jn(e,t=On,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&ea(-1);let i=An(t),a=Xi.length,o;try{o=e(...n)}finally{for(let e=Xi.length;e>a;e--)Qi();An(i),r._d&&ea(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Mn(e,n){if(On===null)return e;let r=Ra(On),i=e.dirs||=[];for(let e=0;e<n.length;e++){let[a,o,s,c=t]=n[e];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&an(o),i.push({dir:a,instance:r,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function Nn(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let c=0;c<a.length;c++){let l=a[c];o?l.oldValue=o[c].value:r===`mounted`&&l.oldValue!==void 0&&(l=s({},l,{oldValue:void 0}));let u=l.dir[r];u&&(Be(),sn(u,n,8,[e.el,l,i,t]),Ve())}}function Pn(e,t){if(Ca){let n=Ca.provides,r=Ca.parent&&Ca.parent.provides;r===n&&(n=Ca.provides=Object.create(r)),n[e]=t}}function Fn(e,t,n=!1){let r=wa();if(r||ei){let i=ei?ei._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var In=Symbol.for(`v-scx`),Ln=()=>Fn(In);function Rn(e,t,n){return zn(e,t,n)}function zn(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(Aa){if(c===`sync`){let e=Ln();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=Ca;u.call=(e,t,n)=>sn(e,p,t,n);let m=!1;c===`post`?u.scheduler=e=>{e.i=p,Mi(e,p&&p.suspense)}:c!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():yn(e)}),u.augmentJob=e=>{n&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=rn(e,n,u);return Aa&&(f?f.push(h):d&&h()),h}function Bn(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?Vn(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=Da(this),s=zn(i,a.bind(r),n);return o(),s}function Vn(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Hn=Symbol(`_vte`),Un=e=>e.__isTeleport,Wn=Symbol(`_leaveCb`),Gn=Symbol(`_enterCb`);function Kn(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return br(()=>{e.isMounted=!0}),Cr(()=>{e.isUnmounting=!0}),e}var qn=[Function,Array],Jn={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:qn,onEnter:qn,onAfterEnter:qn,onEnterCancelled:qn,onBeforeLeave:qn,onLeave:qn,onAfterLeave:qn,onLeaveCancelled:qn,onBeforeAppear:qn,onAppear:qn,onAfterAppear:qn,onAppearCancelled:qn},Yn={name:`BaseTransition`,props:Jn,setup(e,{slots:t}){let n=wa(),r=Kn();return()=>{let i=t.default&&rr(t.default(),!0),a=i&&i.length?Xn(i):n.subTree?pa():void 0;if(!a)return;let o=Vt(e),{mode:s}=o;if(r.isLeaving)return er(a);let c=tr(a);if(!c)return er(a);let l=$n(c,o,r,n);c.type!==Ji&&nr(c,l);let u=n.subTree&&tr(n.subTree);if(u&&u.type!==Ji&&!aa(u,c)&&ir(n.subTree)){let e=$n(u,o,r,n);if(nr(u,e),s===`out-in`&&c.type!==Ji)return r.isLeaving=!0,e.afterLeave=()=>{if(r.isLeaving=!1,!(n.job.flags&8)){if(n.effect.flags&2){let e=()=>{n.job.flags&8||n.update()};e.i=n,yn(e)}else n.update()}delete e.afterLeave,u=void 0},er(a);s===`in-out`&&c.type!==Ji?e.delayLeave=(e,t,n)=>{let i=Qn(r,u);i[String(u.key)]=u,e[Wn]=()=>{t(),e[Wn]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}};function Xn(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==Ji){t=n;break}}return t}var Zn=Yn;function Qn(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function $n(e,t,n,r){let{appear:i,mode:a,persisted:o=!1,onBeforeEnter:s,onEnter:c,onAfterEnter:l,onEnterCancelled:u,onBeforeLeave:f,onLeave:p,onAfterLeave:m,onLeaveCancelled:h,onBeforeAppear:g,onAppear:_,onAfterAppear:v,onAppearCancelled:y}=t,b=String(e.key),x=Qn(n,e),S=(e,t)=>{e&&sn(e,r,9,t)},C=(e,t)=>{let n=t[1];S(e,t),d(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},w={mode:a,persisted:o,beforeEnter(t){let r=s;if(!n.isMounted){if(i)r=g||s;else return}t[Wn]&&t[Wn](!0);let a=x[b];if(a&&aa(e,a)){let e=a.el[Wn];if(!e){let t=ir(a);e=t&&t.el[Wn]}e&&e()}S(r,[t])},enter(e){if(e[Wn]){w.delayedLeave&&w.delayedLeave();return}let t=c,r=l,a=u;if(!n.isMounted){if(i)t=_||c,r=v||l,a=y||u;else return}let o=!1;e[Gn]=t=>{o||(o=!0,S(t?a:r,[e]),w.delayedLeave&&w.delayedLeave(),e[Gn]=void 0)};let s=e[Gn].bind(null,!1);t?C(t,[e,s]):s()},leave(t,r){let i=String(e.key);if(t[Gn]&&t[Gn](!0),n.isUnmounting)return r();S(f,[t]);let a=!1;t[Wn]=n=>{a||(a=!0,r(),S(n?h:m,[t]),t[Wn]=void 0,x[i]===e&&delete x[i])};let o=t[Wn].bind(null,!1);x[i]=e,p?C(p,[t,o]):o()},clone(e){let i=$n(e,t,n,r);return i.afterLeave=()=>{w.afterLeave&&w.afterLeave()},i.delayLeave=(e,t,n)=>{w.delayLeave?w.delayLeave(e,t,n):n()},i.delayedLeave=()=>{w.delayedLeave&&w.delayedLeave()},i}};return w}function er(e){if(fr(e))return e=da(e),e.children=null,e}function tr(e){if(!fr(e))return Un(e.type)&&e.children?Xn(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function nr(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;nr(Un(n.type)&&tr(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&nr(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===Ki&&d(e.children)){let n=si(e.children,!1);n&&nr(n,t)}}function rr(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===Ki?(o.patchFlag&128&&i++,r=r.concat(rr(o.children,t,s))):(t||o.type!==Ji)&&r.push(s==null?o:da(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function ir(e){if(e.component)return ir(e.component.subTree);if(e.type===Ki){let t=d(e.children)&&si(e.children,!1);return t?ir(t):void 0}if(e.type!==Ji)return e}function ar(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function or(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function sr(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var cr=new WeakMap;function lr(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>lr(e,n&&(d(n)?n[t]:n),r,a,o));return}if(dr(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&lr(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?Ra(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=Vt(v),b=v===t?i:e=>!sr(_,e)&&u(y,e),x=(e,t)=>!(t&&sr(_,t));if(m!=null&&m!==p){if(ur(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(Gt(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))on(p,f,12,[l,_]);else{let t=g(p),n=Gt(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),cr.delete(e)};t.id=-1,cr.set(e,t),Mi(t,r)}else ur(e),i()}}}function ur(e){let t=cr.get(e);t&&(t.flags|=8,cr.delete(e))}oe().requestIdleCallback,oe().cancelIdleCallback;var dr=e=>!!e.type.__asyncLoader,fr=e=>e.type.__isKeepAlive;function pr(e,t){hr(e,`a`,t)}function mr(e,t){hr(e,`da`,t)}function hr(e,t,n=Ca){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(_r(t,r,n),n){let e=n.parent;for(;e&&e.parent;)fr(e.parent.vnode)&&gr(r,t,n,e),e=e.parent}}function gr(e,t,n,r){let i=_r(t,e,r,!0),a=_r(`um`,()=>c(r[t],i),n);a.flags=16}function _r(e,t,n=Ca,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Be();let i=Da(n),a=sn(t,n,e,r);return i(),Ve(),a};return r?i.unshift(a):i.push(a),a}}var vr=e=>(t,n=Ca)=>{Aa&&e!==`sp`||_r(e,(...e)=>t(...e),n)},yr=vr(`bm`),br=vr(`m`),xr=vr(`bu`),Sr=vr(`u`),Cr=vr(`bum`),wr=vr(`um`),Tr=vr(`sp`),Er=vr(`rtg`),Dr=vr(`rtc`);function Or(e,t=Ca){_r(`ec`,e,t)}var kr=Symbol.for(`v-ndc`);function Ar(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&Lt(e),r=!1,s=!1;n&&(r=!zt(e),s=Rt(e),e=et(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Wt(Ut(e[n])):Ut(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}var jr=e=>e?ka(e)?Ra(e):jr(e.parent):null,Mr=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>jr(e.parent),$root:e=>jr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Vr(e),$forceUpdate:e=>e.f||=()=>{yn(e.update)},$nextTick:e=>e.n||=_n.bind(e.proxy),$watch:e=>Bn.bind(e)}),Nr=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),Pr={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(Nr(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else Ir&&(s[n]=0)}let d=Mr[n],f,p;if(d)return n===`$attrs`&&Ze(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return Nr(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||Nr(n,c)||u(o,c)||u(i,c)||u(Mr,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Fr(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var Ir=!0;function Lr(e){let t=Vr(e),n=e.proxy,i=e.ctx;Ir=!1,t.beforeCreate&&zr(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:w,render:T,renderTracked:E,renderTriggered:D,errorCaptured:O,serverPrefetch:k,expose:A,inheritAttrs:j,components:ee,directives:M,filters:N}=t;if(u&&Rr(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=Nt(t))}if(Ir=!0,o)for(let e in o){let t=o[e],a=Ba({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)Br(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{Pn(t,e[t])})}f&&zr(f,e,`c`);function te(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(te(yr,p),te(br,m),te(xr,g),te(Sr,_),te(pr,y),te(mr,b),te(Or,O),te(Dr,E),te(Er,D),te(Cr,S),te(wr,w),te(Tr,k),d(A)){if(A.length){let t=e.exposed||={};A.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}T&&e.render===r&&(e.render=T),j!=null&&(e.inheritAttrs=j),ee&&(e.components=ee),M&&(e.directives=M),k&&or(e)}function Rr(e,t,n=r){d(e)&&(e=Kr(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?Fn(r.from||n,r.default,!0):Fn(r.from||n):Fn(r),Gt(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function zr(e,t,n){sn(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Br(e,t,n,r){let i=r.includes(`.`)?Vn(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&Rn(i,n)}else if(h(e))Rn(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>Br(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&Rn(i,r,e)}}}function Vr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Hr(c,e,o,!0)),Hr(c,t,o)),v(t)&&a.set(t,c),c}function Hr(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Hr(e,a,n,!0),i&&i.forEach(t=>Hr(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Ur[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var Ur={data:Wr,props:Yr,emits:Yr,methods:Jr,computed:Jr,beforeCreate:qr,created:qr,beforeMount:qr,mounted:qr,beforeUpdate:qr,updated:qr,beforeDestroy:qr,beforeUnmount:qr,destroyed:qr,unmounted:qr,activated:qr,deactivated:qr,errorCaptured:qr,serverPrefetch:qr,components:Jr,directives:Jr,watch:Xr,provide:Wr,inject:Gr};function Wr(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function Gr(e,t){return Jr(Kr(e),Kr(t))}function Kr(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function qr(e,t){return e?[...new Set([].concat(e,t))]:t}function Jr(e,t){return e?s(Object.create(null),e,t):t}function Yr(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),Fr(e),Fr(t??{})):t}function Xr(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=qr(e[r],t[r]);return n}function Zr(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Qr=0;function $r(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=Zr(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:Qr++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Ha,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||ca(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,Ra(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(sn(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=ei;ei=l;try{return e()}finally{ei=t}}};return l}}var ei=null,ti=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${k(t)}Modifiers`]||e[`${j(t)}Modifiers`];function ni(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&ti(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=a.map(re)));let c,l=i[c=M(n)]||i[c=M(k(n))];!l&&o&&(l=i[c=M(j(n))]),l&&sn(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,sn(u,e,6,a)}}var ri=new WeakMap;function ii(e,t,n=!1){let r=n?ri:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=ii(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function ai(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,j(t))||u(e,t))}function oi(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=An(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=ma(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=ma(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:ci(c)}}catch(t){Xi.length=0,cn(t,e,1),v=ca(Ji)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=li(y,a)),b=da(b,y,!1,!0))}return n.dirs&&(b=da(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&nr(Un(b.type)&&tr(b)||b,n.transition),v=b,An(_),v}function si(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(ia(r)){if(r.type!==Ji||r.children===`v-if`){if(n)return;n=r}}else return}return n}var ci=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},li=(e,t)=>{let n={};for(let r in e)o(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function ui(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?di(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(fi(o,r,n)&&!ai(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||di(r,o,l):!!o;return!1}function di(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!u(e,a)||fi(t,e,a)&&!ai(n,a))return!0}return!1}function fi(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!ve(r,i):r!==i}function pi({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var mi={},hi=()=>Object.create(mi),gi=e=>Object.getPrototypeOf(e)===mi;function _i(e,t,n,r=!1){let i={},a=hi();e.propsDefaults=Object.create(null),yi(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:Pt(i):e.type.props?i:a,e.attrs=a}function vi(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=Vt(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(ai(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=k(o);i[t]=bi(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{yi(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(u(t,a)||(r=j(a))!==a&&u(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=bi(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&u(t,e)||(delete a[e],l=!0)}l&&Qe(e.attrs,`set`,``)}function yi(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(T(t))continue;let l=n[t],d;a&&u(a,d=k(t))?!o||!o.includes(d)?r[d]=l:(c||={})[d]=l:ai(e.emitsOptions,t)||t in i&&l===i[t]||(i[t]=l,s=!0)}if(o){let n=Vt(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=bi(a,n,s,i[s],e,!u(i,s))}}return s}function bi(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=Da(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===j(n))&&(r=!0))}return r}var xi=new WeakMap;function Si(e,r,i=!1){let a=i?xi:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=Si(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=k(c[e]);Ci(n)&&(l[n]=t)}else if(c)for(let e in c){let t=k(e);if(Ci(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function Ci(e){return e[0]!==`$`&&!T(e)}var wi=e=>e===`_`||e===`_ctx`||e===`$stable`,Ti=e=>d(e)?e.map(ma):[ma(e)],Ei=(e,t,n)=>{if(t._n)return t;let r=jn((...e)=>Ti(t(...e)),n);return r._c=!1,r},Di=(e,t,n)=>{let r=e._ctx;for(let n in e){if(wi(n))continue;let i=e[n];if(h(i))t[n]=Ei(n,i,r);else if(i!=null){let e=Ti(i);t[n]=()=>e}}},Oi=(e,t)=>{let n=Ti(t);e.slots.default=()=>n},ki=(e,t,n)=>{for(let r in t)(n||!wi(r))&&(e[r]=t[r])},Ai=(e,t,n)=>{let r=e.slots=hi();if(e.vnode.shapeFlag&32){let e=t._;e?(ki(r,t,n),n&&ne(r,`_`,e,!0)):Di(t,r)}else t&&Oi(e,t)},ji=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:ki(a,n,r):(o=!n.$stable,Di(n,a)),s=n}else n&&(Oi(e,n),s={default:1});if(o)for(let e in a)!wi(e)&&s[e]==null&&delete a[e]},Mi=Gi;function Ni(e){return Pi(e)}function Pi(e,i){let a=oe();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,r,i=null,a=null,o=null,s=void 0,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!aa(e,t)&&(i=me(e),P(e,a,o,!0),e=null),t.patchFlag===-2&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===n&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:u,ref:d,shapeFlag:f}=t;switch(u){case qi:y(e,t,r,i);break;case Ji:b(e,t,r,i);break;case Yi:e??x(t,r,i,s);break;case Ki:ee(e,t,r,i,a,o,s,c,l);break;default:f&1?w(e,t,r,i,a,o,s,c,l):f&6?M(e,t,r,i,a,o,s,c,l):(f&64||f&128)&&u.process(e,t,r,i,a,o,s,c,l,F)}d!=null&&a?lr(d,e&&e.ref,o,t||e,!t):d==null&&e&&e.ref!=null&&lr(e.ref,null,o,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)E(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),k(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},E=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&O(e.children,d,null,r,i,Fi(e,a),s,u),_&&Nn(e,null,r,`created`),D(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!T(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&va(f,r,e)}_&&Nn(e,null,r,`beforeMount`);let v=Li(i,g);v?g.beforeEnter(d):g&&!g.persisted&&(d[Wi]=!0),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&Mi(()=>{try{f&&va(f,r,e),v&&g.enter(d),_&&Nn(e,null,r,`mounted`)}finally{}},i)},D=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Ui(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;D(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},O=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?ha(e[l]):ma(e[l]);v(null,c,t,n,r,i,a,o,s)}},k=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&Ii(r,!1),(g=h.onVnodeBeforeUpdate)&&va(g,r,n,e),f&&Nn(n,e,r,`beforeUpdate`),r&&Ii(r,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?A(e.dynamicChildren,d,l,r,i,Fi(n,a),o):s||ae(e,n,l,null,r,i,Fi(n,a),o,!1),u>0){if(u&16)j(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else!s&&d==null&&j(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&Mi(()=>{g&&va(g,r,n,e),f&&Nn(n,e,r,`updated`)},i)},A=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||Hi(c),d=u&&(c.type===Ki||!aa(c,l)||c.shapeFlag&198)?m(u):n;v(c,l,d,null,r,i,a,o,!0)}},j=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!T(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(T(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},ee=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),O(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(A(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&Ri(e,t,!0)):ae(e,t,n,f,i,a,s,c,l)},M=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):N(t,n,r,i,a,o,c):ne(e,t,c)},N=(e,t,n,r,i,a,o)=>{let s=e.component=Sa(e,r,i);if(fr(e)&&(s.ctx.renderer=F),ja(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,re,o,a),!e.el){let r=s.subTree=ca(Ji);b(null,r,t,n),e.placeholder=r.el}}else re(s,e,t,n,i,a,o)},ne=(e,t,n)=>{let r=t.component=e.component;if(ui(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,ie(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},re=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=Bi(e);if(n){t&&(t.el=c.el,ie(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?Mi(t,i):l())};t.flags=48,Mi(t,i)});return}}let u=t,d;Ii(e,!1),t?(t.el=c.el,ie(e,t,o)):t=c,n&&te(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&va(d,s,t,c),Ii(e,!0);let f=oi(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el||Hi(p)),me(p),e,i,a),t.el=f.el,u===null&&pi(e,f.el),r&&Mi(r,i),(d=t.props&&t.props.onVnodeUpdated)&&Mi(()=>va(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=dr(t);if(Ii(e,!1),l&&te(l),!m&&(o=c&&c.onVnodeBeforeMount)&&va(o,d,t),Ii(e,!0),s&&_e){let t=()=>{e.subTree=oi(e),_e(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=oi(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&Mi(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;Mi(()=>va(o,d,e),i)}(t.shapeFlag&256||d&&dr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&Mi(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new z(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>yn(u),Ii(e,!0),l()},ie=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,vi(e,t.props,r,n),ji(e,t.children,n),Be(),Sn(e),Ve()},ae=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){ce(l,d,n,r,i,a,o,s,c);return}if(f&256){se(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&pe(l,i,a),d!==l&&p(n,d)):u&16?m&16?ce(l,d,n,r,i,a,o,s,c):pe(l,i,a,!0):(u&8&&p(n,``),m&16&&O(d,n,r,i,a,o,s,c))},se=(e,t,r,i,a,o,s,c,l)=>{e||=n,t||=n;let u=e.length,d=t.length,f=Math.min(u,d),p=0;for(;p<f;p++){let n=t[p]=l?ha(t[p]):ma(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?pe(e,a,o,!0,!1,f):O(t,r,i,a,o,s,c,l,f)},ce=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?ha(t[u]):ma(t[u]);if(aa(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?ha(t[p]):ma(t[p]);if(aa(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?ha(t[u]):ma(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)P(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?ha(t[u]):ma(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let n=e[u];if(y>=b){P(n,a,o,!0);continue}let i;if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&aa(n,t[_])){i=_;break}i===void 0?P(n,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}let w=x?zi(C):n;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||Hi(f):i;C[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==w[_]?le(n,r,p,2):_--)}}},le=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)le(e.component.subTree,t,n,r);else if(d&128)e.suspense.move(t,n,r);else if(d&64)c.move(e,t,n,F);else if(c===Ki){o(a,t,n);for(let e=0;e<u.length;e++)le(u[e],t,n,r);o(e.anchor,t,n)}else if(c===Yi)S(e,t,n);else if(r!==2&&d&1&&l){if(r===0)l.persisted&&!a[Wn]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),Mi(()=>l.enter(a),i));else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{let e=a._isLeaving||!!a[Wn];a._isLeaving&&a[Wn](!0),l.persisted&&!e?u():r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}}else o(a,t,n)},P=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(Be(),lr(s,null,n,e,!0),Ve()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!dr(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&va(_,t,e),u&6)fe(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Nn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,F,r):l&&!l.hasOnce&&(a!==Ki||d>0&&d&64)?pe(l,t,n,!1,!0):(a===Ki&&d&384||!i&&u&16)&&pe(c,t,n),r&&ue(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&Mi(()=>{_&&va(_,t,e),h&&Nn(e,null,t,`unmounted`),v&&(e.el=null)},n)},ue=e=>{let{type:t,el:n,anchor:r,transition:i}=e,a=t===Ki;if(a&&!i){de(n,r);return}if(t===Yi){C(e),i&&!i.persisted&&i.afterLeave&&i.afterLeave();return}let o=a?ir(e):e,c=()=>{a?m(n)&&de(n,r):s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(o&&o.shapeFlag&1&&i&&!i.persisted){let{leave:e,delayLeave:t}=i,n=o.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},de=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},fe=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;Vi(c),Vi(l),r&&te(r),i.stop(),a?(a.flags|=8,P(o,e,t,n)):o&&(o.transition=e.vnode.transition,P(o,e,t,n)),s&&Mi(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,Mi(u,t)},pe=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)P(e[o],t,n,r,i)},me=e=>{if(e.shapeFlag&6)return me(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[Hn];return n?h(n):t},he=(e,t,n)=>{Tn(()=>{e==null?t._vnode&&P(t._vnode,null,null,!0):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:xa())},F={p:v,um:P,m:le,r:ue,mt:N,mc:O,pc:ae,pbc:A,n:me,o:e},ge,_e;return i&&([ge,_e]=i(F)),{render:he,hydrate:ge,createApp:$r(he,ge)}}function Fi({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Ii({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Li(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Ri(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=ha(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Ri(t,a)),a.type===qi&&(a.patchFlag===-1&&(a=i[e]=ha(a)),a.el=t.el),a.type===Ji&&!a.el&&(a.el=t.el)}}function zi(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function Bi(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Bi(t)}function Vi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Hi(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return Hi(t.subTree);let n=e.suspense;return n&&n.activeBranch?Hi(n.activeBranch):null}var Ui=e=>e.__isSuspense,Wi=Symbol(`_deferredEnter`);function Gi(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):xn(e)}var Ki=Symbol.for(`v-fgt`),qi=Symbol.for(`v-txt`),Ji=Symbol.for(`v-cmt`),Yi=Symbol.for(`v-stc`),Xi=[],Zi=null;function V(e=!1){Xi.push(Zi=e?null:[])}function Qi(){Xi.pop(),Zi=Xi[Xi.length-1]||null}var $i=1;function ea(e,t=!1){$i+=e,e<0&&Zi&&t&&(Zi.hasOnce=!0)}function ta(e){return e.dynamicChildren=$i>0?Zi||n:null,Qi(),$i>0&&Zi&&Zi.push(e),e}function na(e,t,n,r,i,a){return ta(H(e,t,n,r,i,a,!0))}function ra(e,t,n,r,i){return ta(ca(e,t,n,r,i,!0))}function ia(e){return e?e.__v_isVNode===!0:!1}function aa(e,t){return e.type===t.type&&e.key===t.key}var oa=({key:e})=>e??null,sa=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||Gt(e)||h(e)?{i:On,r:e,k:t,f:!!n}:e);function H(e,t=null,n=null,r=0,i=null,a=e===Ki?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&oa(t),ref:t&&sa(t),scopeId:kn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:On};return s?(ga(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),$i>0&&!o&&Zi&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&Zi.push(c),c}var ca=la;function la(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==kr||(e=Ji),ia(e)){let r=da(e,t,!0);return n&&ga(r,n),$i>0&&!a&&Zi&&(r.shapeFlag&6?Zi[Zi.indexOf(e)]=r:Zi.push(r)),r.patchFlag=-2,r}if(za(e)&&(e=e.__vccOpts),t){t=ua(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=de(e)),v(n)&&(Bt(n)&&!d(n)&&(n=s({},n)),t.style=se(n))}let o=g(e)?1:Ui(e)?128:Un(e)?64:v(e)?4:h(e)?2:0;return H(e,t,n,r,i,o,a,!0)}function ua(e){return e?Bt(e)?s({},e):gi(e)?s({},e[Fa]||e):e:null}function da(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?_a(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&oa(l),ref:t&&t.ref?n&&a?d(a)?a.concat(sa(t)):[a,sa(t)]:sa(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Ki?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&da(e.ssContent),ssFallback:e.ssFallback&&da(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&nr(u,c.clone(u)),u}function fa(e=` `,t=0){return ca(qi,null,e,t)}function pa(e=``,t=!1){return t?(V(),ra(Ji,null,e)):ca(Ji,null,e)}function ma(e){return e==null||typeof e==`boolean`?ca(Ji):d(e)?ca(Ki,null,e.slice()):ia(e)?ha(e):ca(qi,null,String(e))}function ha(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:da(e)}function ga(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),ga(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!gi(t)?t._ctx=On:r===3&&On&&(On.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){ga(e,{default:t});return}t={default:t,_ctx:On},n=32}else t=String(t),r&64?(n=16,t=[fa(t)]):n=8;e.children=t,e.shapeFlag|=n}function _a(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=de([t.class,r.class]));else if(e===`style`)t.style=se([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function va(e,t,n,r=null){sn(e,t,7,[n,r])}var ya=Zr(),ba=0;function xa(){return ba}function Sa(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||ya,o={uid:ba++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ce(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Si(i,a),emitsOptions:ii(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=ni.bind(null,o),e.ce&&e.ce(o),o}var Ca=null,wa=()=>Ca||On,Ta,Ea;{let e=oe(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};Ta=t(`__VUE_INSTANCE_SETTERS__`,e=>Ca=e),Ea=t(`__VUE_SSR_SETTERS__`,e=>Aa=e)}var Da=e=>{let t=Ca;return Ta(e),e.scope.on(),()=>{e.scope.off(),Ta(t)}},Oa=()=>{Ca&&Ca.scope.off(),Ta(null)};function ka(e){return e.vnode.shapeFlag&4}var Aa=!1;function ja(e,t=!1,n=!1){t&&Ea(t);let{props:r,children:i}=e.vnode,a=ka(e);_i(e,r,a,t),Ai(e,i,n||t);let o=a?Ma(e,t):void 0;return t&&Ea(!1),o}function Ma(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Pr);let{setup:r}=n;if(r){Be();let n=e.setupContext=r.length>1?La(e):null,i=Da(e),a=on(r,e,0,[e.props,n]),o=y(a);if(Ve(),i(),(o||e.sp)&&!dr(e)&&or(e),o){if(a.then(Oa,Oa),t)return a.then(n=>{Ea(!0);try{Na(e,n,t)}finally{Ea(!1)}}).catch(t=>{cn(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else Na(e,a,t)}else Pa(e,t)}function Na(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=Xt(t)),Pa(e,n)}function Pa(e,t,n){let i=e.type;e.render||=i.render||r;{let t=Da(e);Be();try{Lr(e)}finally{Ve(),t()}}}var Fa=Symbol(),Ia={get(e,t){return Ze(e,`get`,``),t===Fa?e:e[t]}};function La(e){return{attrs:new Proxy(e.attrs,Ia),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Ra(e){return e.exposed?e.exposeProxy||=new Proxy(Xt(Ht(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Mr)return Mr[n](e)},has(e,t){return t in e||t in Mr}}):e.proxy}function za(e){return h(e)&&`__vccOpts`in e}var Ba=(e,t)=>Qt(e,t,Aa);function Va(e,t,n){try{ea(-1);let r=arguments.length;return r===2?v(t)&&!d(t)?ia(t)?ca(e,null,[t]):ca(e,t):ca(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&ia(n)&&(n=[n]),ca(e,t,n))}finally{ea(1)}}var Ha=`3.5.46`,Ua=void 0,Wa=typeof window<`u`&&window.trustedTypes;if(Wa)try{Ua=Wa.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Ga=Ua?e=>Ua.createHTML(e):e=>e,Ka=`http://www.w3.org/2000/svg`,qa=`http://www.w3.org/1998/Math/MathML`,Ja=typeof document<`u`?document:null,Ya=Ja&&Ja.createElement(`template`),Xa={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Ja.createElementNS(Ka,e):t===`mathml`?Ja.createElementNS(qa,e):n?Ja.createElement(e,{is:n}):Ja.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Ja.createTextNode(e),createComment:e=>Ja.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ja.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{Ya.innerHTML=Ga(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Ya.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Za=`transition`,Qa=`animation`,$a=Symbol(`_vtc`),eo={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},to=s({},Jn,eo),no=(e=>(e.displayName=`Transition`,e.props=to,e))((e,{slots:t})=>Va(Zn,ao(e),t)),ro=(e,t=[])=>{d(e)?e.forEach(e=>e(...t)):e&&e(...t)},io=e=>e?d(e)?e.some(e=>e.length>1):e.length>1:!1;function ao(e){let t={};for(let n in e)n in eo||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:c=`${n}-enter-to`,appearFromClass:l=a,appearActiveClass:u=o,appearToClass:d=c,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=e,h=oo(i),g=h&&h[0],_=h&&h[1],{onBeforeEnter:v,onEnter:y,onEnterCancelled:b,onLeave:x,onLeaveCancelled:S,onBeforeAppear:C=v,onAppear:w=y,onAppearCancelled:T=b}=t,E=(e,t,n,r)=>{e._enterResolve=void 0,e._enterCancelled=r,lo(e,t?d:c),lo(e,t?u:o),n&&n()},D=(e,t)=>{e._leaveResolve=void 0,e._isLeaving=!1,lo(e,f),lo(e,m),lo(e,p),t&&t()},O=e=>(t,n)=>{let i=e?w:y,o=()=>{t._enterResolve===o&&E(t,e,n)};t._enterResolve=o,ro(i,[t,o]),uo(()=>{lo(t,e?l:a),t._enterResolve===o&&(co(t,e?d:c),io(i)||po(t,r,g,o))})};return s(t,{onBeforeEnter(e){ro(v,[e]),co(e,a),co(e,o)},onBeforeAppear(e){ro(C,[e]),co(e,l),co(e,u)},onEnter:O(!1),onAppear:O(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>{e._leaveResolve===n&&D(e,t)};e._leaveResolve=n,co(e,f),e._enterCancelled?(co(e,p),_o(e)):(_o(e),co(e,p)),uo(()=>{e._leaveResolve===n&&(lo(e,f),co(e,m),io(x)||po(e,r,_,n))}),ro(x,[e,n])},onEnterCancelled(e){E(e,!1,void 0,!0),ro(b,[e])},onAppearCancelled(e){E(e,!0,void 0,!0),ro(T,[e])},onLeaveCancelled(e){D(e),ro(S,[e])}})}function oo(e){if(e==null)return null;if(v(e))return[so(e.enter),so(e.leave)];{let t=so(e);return[t,t]}}function so(e){return ie(e)}function co(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[$a]||(e[$a]=new Set)).add(t)}function lo(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[$a];n&&(n.delete(t),n.size||(e[$a]=void 0))}function uo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var fo=0;function po(e,t,n,r){let i=e._endId=++fo,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=mo(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function mo(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${Za}Delay`),a=r(`${Za}Duration`),o=ho(i,a),s=r(`${Qa}Delay`),c=r(`${Qa}Duration`),l=ho(s,c),u=null,d=0,f=0;t===Za?o>0&&(u=Za,d=o,f=a.length):t===Qa?l>0&&(u=Qa,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?Za:Qa:null,f=u?u===Za?a.length:c.length:0);let p=u===Za&&/\b(?:transform|all)(?:,|$)/.test(r(`${Za}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function ho(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>go(t)+go(e[n])))}function go(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function _o(e){return(e?e.ownerDocument:document).body.offsetHeight}function vo(e,t,n){let r=e[$a];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var yo=Symbol(`_vod`),bo=Symbol(`_vsh`),xo=Symbol(``),So=/(?:^|;)\s*display\s*:/;function Co(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??To(r,t,``)}else for(let e in t)n[e]??To(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?To(r,i,``):ko(e,i,!g(t)&&t?t[i]:void 0,o)||To(r,i,o)}}else if(i){if(t!==n){let e=r[xo];e&&(n+=`;`+e),r.cssText=n,a=So.test(n)}}else t&&e.removeAttribute(`style`);yo in e&&(i&&t===n||(e[yo]=a?r.display:``),e[bo]&&(r.display=`none`))}var wo=/\s*!important$/;function To(e,t,n){if(d(n))n.forEach(n=>To(e,t,n));else if(n??=``,t.startsWith(`--`))wo.test(n)?e.setProperty(t,n.replace(wo,``),`important`):e.setProperty(t,n);else{let r=Oo(e,t);wo.test(n)?e.setProperty(j(r),n.replace(wo,``),`important`):e[r]=n}}var Eo=[`Webkit`,`Moz`,`ms`],Do={};function Oo(e,t){let n=Do[t];if(n)return n;let r=k(t);if(r!==`filter`&&r in e)return Do[t]=r;r=ee(r);for(let n=0;n<Eo.length;n++){let i=Eo[n]+r;if(i in e)return Do[t]=i}return t}function ko(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var Ao=`http://www.w3.org/1999/xlink`;function jo(e,t,n,r,i,a=pe(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(Ao,t.slice(6,t.length)):e.setAttributeNS(Ao,t,n):n==null||a&&!me(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function Mo(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Ga(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=me(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function No(e,t,n,r){e.addEventListener(t,n,r)}function Po(e,t,n,r){e.removeEventListener(t,n,r)}var Fo=Symbol(`_vei`);function Io(e,t,n,r,i=null){let a=e[Fo]||(e[Fo]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=zo(t);r?No(e,n,a[t]=Uo(r,i),s):o&&(Po(e,n,o,s),a[t]=void 0)}}var Lo=/(Once|Passive|Capture)$/,Ro=/^on:?(?:Once|Passive|Capture)$/;function zo(e){let t,n;for(;(n=e.match(Lo))&&!Ro.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):j(e.slice(2)),t]}var Bo=0,Vo=Promise.resolve(),Ho=()=>Bo||=(Vo.then(()=>Bo=0),Date.now());function Uo(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&sn(e,t,5,a)}}else sn(r,t,5,[e])};return n.value=e,n.attached=Ho(),n}var Wo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Go=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?vo(e,r,c):t===`style`?Co(e,n,r):a(t)?o(t)||Io(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):Ko(e,t,r,c))?(Mo(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||jo(e,t,r,c,s,t!==`value`)):e._isVueCE&&(qo(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?Mo(e,k(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),jo(e,t,r,c))};function Ko(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&Wo(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return Wo(t)&&g(n)?!1:t in e}function qo(e,t){let n=e._def.props;if(!n)return!1;let r=k(t);return Array.isArray(n)?n.some(e=>k(e)===r):Object.keys(n).some(e=>k(e)===r)}var Jo=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>te(t,e):t};function Yo(e){e.target.composing=!0}function Xo(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var Zo=Symbol(`_assign`),Qo=Symbol(`_initialValue`);function $o(e,t,n){return t&&(e=e.trim()),n&&(e=re(e)),e}var es={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[Qo]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[Qo]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Zo]=Jo(i);let a=r||i.props&&i.props.type===`number`;No(e,t?`change`:`input`,t=>{t.target.composing||e[Zo]($o(e.value,n,a))}),(n||a)&&No(e,`change`,()=>{e.value=$o(e.value,n,a)}),t||(No(e,`compositionstart`,Yo),No(e,`compositionend`,Xo),No(e,`change`,Xo))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[Qo];delete e[Qo],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[Zo]($o(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[Zo]=Jo(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?re(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},ts=[`ctrl`,`shift`,`alt`,`meta`],ns={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>ts.some(n=>e[`${n}Key`]&&!t.includes(n))},rs=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=ns[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},is=s({patchProp:Go},Xa),as;function os(){return as||=Ni(is)}var ss=((...e)=>{let t=os().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=ls(e);if(!r)return;let i=t._component;h(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,cs(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function cs(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function ls(e){return g(e)?document.querySelector(e):e}var us={identity:{firstName:`Lucas`,lastName:`Pauzies`,name:`Lucas Pauzies`,handle:`LPauzies`,birthDate:`1994-06-15`,careerStartDate:`2018-09-01`,email:`contact@lucaspauzies.dev`,githubUrl:`https://github.com/LPauzies`,linkedinUrl:`https://www.linkedin.com/in/lucas-pauzies`}},ds={seo:{htmlLang:`fr`,locale:`fr_FR`,siteName:`Lucas Pauzies — Portfolio Interactif`,title:`Lucas Pauzies – Technical Lead, Architecture Web & IA`,description:`Découvrez le portfolio interactif de Lucas Pauzies, Technical Lead spécialisé en Vue 3, TypeScript, architecture cloud, CI/CD et intelligence artificielle.`,keywords:[`Lucas Pauzies`,`Technical Lead`,`Tech Lead France`,`Développeur Vue 3`,`TypeScript`,`Three.js`,`Architecture Web`,`Intelligence Artificielle`,`DevOps CI/CD`,`Toulouse`]},ui:{topBar:{navAria:`Navigation principale`,contactCta:`Me contacter`,languageSwitchAria:`Changer de langue (Français / Anglais)`},viewport:{canvasAria:`Scène interactive du portfolio de Lucas Pauzies`,webglFallback:`Le rendu WebGL n’est pas disponible sur cet environnement. Utilisez la barre de navigation ou le fil d’Ariane ci-dessous pour explorer chaque étape du portfolio.`,breadcrumbAria:`Fil d’Ariane du parcours`,breadcrumbRoot:`Parcours`,introAria:`Présentation`,yearsExperience:`{years} ans d’expérience`,introHint:`Scrollez pour voyager d’étape en étape, glissez pour explorer la profondeur, ou cliquez sur la scène pour animer la magie.`,startTour:`Visite guidée`,stopTour:`Arrêter la visite`,scrollHint:`Molette pour naviguer`},dock:{toggleControlsAria:`Afficher ou masquer la barre de contrôle (touche H)`,showControls:`Afficher les contrôles (H)`,hideControls:`Masquer les contrôles (H)`,timelineAria:`Fil d’Ariane interactif des chapitres`,prevStepAria:`Étape précédente`,nextStepAria:`Étape suivante`,intensityLabel:`Intensité`,intensityAria:`Intensité lumineuse et effets de la scène`,atmosphereLabel:`Saison`,atmosphereAria:`Saison {label}`,audioActive:`Audio actif`,audioInactive:`Audio`},drawer:{ariaLabel:`Dossier {title}`,closeAria:`Fermer le dossier (Échap)`,age:`{age} ans`,since:`Depuis {year} ({years} ans d’XP)`,discussProject:`Discuter d’un projet`,github:`GitHub`,impactPrefix:`Impact :`,skillsFilterAria:`Filtrer par domaine technique`,skillsAll:`Toutes`,prev:`Précédent`,next:`Suivant`},contact:{closeAria:`Fermer la fenêtre de contact`,title:`Contacter {name}`,directAddress:`Adresse directe`,copy:`Copier`,copied:`Copié`,github:`GitHub`,successTitle:`Message préparé`,successBody:`Merci {name}. Votre prise de contact est enregistrée — vous pouvez aussi m’écrire directement à {email}.`,backToScene:`Retour à l’expérience`,nameLabel:`Nom`,namePlaceholder:`Votre nom`,emailLabel:`Email`,emailPlaceholder:`vous@entreprise.com`,messageLabel:`Message`,messagePlaceholder:`Parlez-moi de votre projet, équipe ou besoin d’architecture...`,cancel:`Annuler`,send:`Envoyer`}},overview:{label:`Accueil`},finishes:{spring:`Printemps`,summer:`Été`,autumn:`Automne`,winter:`Hiver`},cameraPresets:{camp:`Campement`,valley:`Vallée`,citadel:`Citadelle`},chapters:{me:{shortLabel:`Profil`,title:`Identité & Vision`,subtitle:`Technical Lead · Architecture & Ingénierie IA`,landmarkName:`Campement de la Rivière`},experiences:{shortLabel:`Expériences`,title:`Parcours Professionnel`,subtitle:`Leadership technique, plateformes critiques et pipelines CI/CD`,landmarkName:`Portail Runique des Anciens`},skills:{shortLabel:`Compétences`,title:`Compétences IT & IA`,subtitle:`Écosystème TypeScript, Vue 3, Cloud Native & systèmes intelligents`,landmarkName:`Forge d’Adamantine`},education:{shortLabel:`Formation`,title:`Formation Académique`,subtitle:`Ingénierie informatique, systèmes distribués et fondations mathématiques`,landmarkName:`Bosquet d’Émeraude`},certifications:{shortLabel:`Certifications`,title:`Certifications & Standards`,subtitle:`Cloud, DevOps, sécurité applicative et excellence opérationnelle`,landmarkName:`Sanctuaire du Prisme Astral`},languages:{shortLabel:`Langues`,title:`Langues & Communication`,subtitle:`Collaboration technique internationale et rédaction d’architecture`,landmarkName:`Pont des Lanternes`},hobbies:{shortLabel:`Passions`,title:`Exploration & Passions`,subtitle:`Veille IA, graphisme temps réel, open-source et sport d’endurance`,landmarkName:`Belvédère de la Haute Citadelle`}},identity:{role:`Technical Lead`,location:`Toulouse, France`,availability:`Ouvert aux projets ambitieux & échanges techniques`,headline:`Architecture logicielle, IA appliquée et expériences web d’exception.`,bio:`Technical Lead passionné par la conception d’architectures distribuées, l’ingénierie front-end moderne (Vue 3, TypeScript, WebGL) et l’industrialisation CI/CD. J’accompagne des équipes produit pour transformer des défis techniques complexes en systèmes fiables, rapides et mémorables.`,experienceMetricLabel:`ans d’expérience`,extraMetrics:[{value:`40+`,label:`projets livrés en production`},{value:`99.95%`,label:`disponibilité plateforme`}]},experiences:[{id:`exp-lead`,role:`Technical Lead — Architecture Web & IA`,company:`NovaScale Engineering`,period:`2023 — Présent`,location:`Toulouse · Hybride`,summary:`Direction technique de trois squads produit (12 ingénieurs). Conception d’une plateforme SaaS modulaire Vue 3 / TypeScript enrichie d’assistants d’analyse temps réel et d’une chaîne CI/CD automatisée.`,impact:`Temps de déploiement divisé par 4 et adoption par 85 000 utilisateurs actifs.`,stack:[`Vue 3`,`TypeScript`,`Node.js`,`Three.js`,`Kubernetes`,`GitHub Actions`]},{id:`exp-senior`,role:`Senior Full-Stack Engineer`,company:`Aether Cloud Systems`,period:`2020 — 2023`,location:`Toulouse`,summary:`Refonte complète d’un portail d’orchestration cloud et de visualisation de workflows distribués. Mise en place d’un design system strict et de pipelines de tests end-to-end.`,impact:`Réduction de 42% de la latence perçue et zéro régression critique sur 18 mois.`,stack:[`TypeScript`,`Vue.js`,`Go`,`PostgreSQL`,`Docker`,`Terraform`]},{id:`exp-dev`,role:`Ingénieur Logiciel Full-Stack`,company:`Helios Digital Lab`,period:`2018 — 2020`,location:`Toulouse`,summary:`Développement d’applications web métier haute fréquence, API REST/GraphQL et intégration continue dès mes débuts professionnels en septembre 2018.`,impact:`Livraison de 6 produits clients en production avec couverture de tests supérieure à 85%.`,stack:[`TypeScript`,`Svelte`,`Node.js`,`GraphQL`,`CI/CD`]}],education:[{id:`edu-master`,degree:`Diplôme d’Ingénieur en Informatique & Systèmes Distribués`,institution:`École d’Ingénieurs du Numérique — Toulouse`,period:`2015 — 2018`,focus:`Génie logiciel, architecture cloud, algorithmique avancée et intelligence artificielle.`,highlights:[`Projet de fin d’études sur l’orchestration de pipelines temps réel et visualisation 3D`,`Mention Très Bien · Major de spécialité Architectures Web & Distribuées`]},{id:`edu-licence`,degree:`Licence Informatique & Mathématiques Appliquées`,institution:`Université Toulouse III — Paul Sabatier`,period:`2012 — 2015`,focus:`Structures de données, systèmes d’exploitation, réseaux et modélisation mathématique.`,highlights:[`Fondations solides en algèbre linéaire appliquée au rendu graphique`,`Initiation à la contribution open-source et aux méthodologies agiles`]}],certifications:[{id:`cert-ai`,title:`Applied Generative AI & LLM Systems Architecture`,issuer:`DeepLearning.AI`,year:`2025`,domain:`Intelligence Artificielle`,credentialNote:`Conception d’agents, évaluation rigoureuse et intégration produit à faible latence.`},{id:`cert-ckad`,title:`Certified Kubernetes Application Developer (CKAD)`,issuer:`Cloud Native Computing Foundation`,year:`2024`,domain:`Cloud & Orchestration`,credentialNote:`Déploiement, observabilité et résilience de workloads conteneurisés.`},{id:`cert-aws`,title:`AWS Certified Solutions Architect — Associate`,issuer:`Amazon Web Services`,year:`2023`,domain:`Architecture Cloud`,credentialNote:`Systèmes hautement disponibles, sécurité IAM et optimisation FinOps.`},{id:`cert-gh`,title:`GitHub Actions & Advanced Security Specialist`,issuer:`GitHub`,year:`2022`,domain:`CI/CD & DevSecOps`,credentialNote:`Automatisation de workflows, conformité supply-chain et qualité continue.`}],skills:[{id:`frontend`,category:`Front-End & 3D`,description:`Interfaces ultra-fluides, architectures réactives et rendu WebGL temps réel.`,items:[{name:`Vue 3 & Composition API`,level:96,context:`Architecture modulaire & stores typés`},{name:`TypeScript`,level:95,context:`Typage strict de bout en bout`},{name:`Three.js / WebGL / GLSL`,level:88,context:`Scènes PBR, shaders et micro-interactions`},{name:`Tailwind CSS & Design Systems`,level:94,context:`Tokens, accessibilité et performance`}]},{id:`backend`,category:`Back-End & IA`,description:`APIs résilientes, orchestration d’agents IA et traitement de données à l’échelle.`,items:[{name:`Node.js / NestJS`,level:92,context:`Services distribués & streaming temps réel`},{name:`Python & Pipelines IA`,level:85,context:`RAG, évaluation de modèles & embeddings`},{name:`PostgreSQL / Redis`,level:89,context:`Modélisation, indexation & cache`},{name:`GraphQL / REST / WebSockets`,level:93,context:`Contrats d’API stables et observables`}]},{id:`devops`,category:`Cloud & CI/CD`,description:`Automatisation totale du commit à la production avec zéro friction.`,items:[{name:`GitHub Actions`,level:96,context:`Workflows composites, matrices & déploiements`},{name:`Docker & Kubernetes`,level:90,context:`Microservices, Helm & autoscaling`},{name:`Terraform & Cloud AWS/GCP`,level:84,context:`Infrastructure as Code reproductible`},{name:`Observabilité (OpenTelemetry)`,level:87,context:`Traces, métriques et alerting`}]}],languages:[{name:`Français`,level:`Langue maternelle`,score:100,details:`Rédaction technique, animation d’ateliers d’architecture et prises de parole.`},{name:`Anglais`,level:`Courant professionnel (C1)`,score:90,details:`Travail quotidien avec des équipes internationales, documentation et revues de code.`},{name:`Espagnol`,level:`Intermédiaire opérationnel (B1)`,score:62,details:`Échanges courants et compréhension professionnelle.`}],hobbies:[{title:`Creative Coding & Shaders 3D`,domain:`Expérimentation visuelle`,description:`Exploration de la géométrie procédurale, des champs de particules et du design d’interaction spatiale.`},{title:`Open Source & Outillage Dev`,domain:`Communauté`,description:`Création d’outils de productivité, templates CI/CD et partage de bonnes pratiques sur GitHub.`},{title:`Trail Running & Pyrénées`,domain:`Endurance`,description:`Sorties longue distance en montagne pour cultiver la persévérance et la clarté d’esprit.`},{title:`Veille Intelligence Artificielle`,domain:`Recherche appliquée`,description:`Prototypage rapide autour des modèles multimodaux, du code assisté et des interfaces génératives.`}]},fs={seo:{htmlLang:`en`,locale:`en_US`,siteName:`Lucas Pauzies — Interactive Portfolio`,title:`Lucas Pauzies – Technical Lead, Web Architecture & AI`,description:`Explore the interactive portfolio of Lucas Pauzies, Technical Lead specializing in Vue 3, TypeScript, cloud architecture, CI/CD, and applied AI.`,keywords:[`Lucas Pauzies`,`Technical Lead`,`Tech Lead France`,`Vue 3 Developer`,`TypeScript`,`Three.js`,`Web Architecture`,`Artificial Intelligence`,`DevOps CI/CD`,`Toulouse`]},ui:{topBar:{navAria:`Main navigation`,contactCta:`Contact me`,languageSwitchAria:`Switch language (French / English)`},viewport:{canvasAria:`Interactive portfolio scene of Lucas Pauzies`,webglFallback:`WebGL rendering is not available in this environment. Use the top navigation bar or the timeline below to explore every chapter of the portfolio.`,breadcrumbAria:`Journey breadcrumb`,breadcrumbRoot:`Journey`,introAria:`Introduction`,yearsExperience:`{years} years of experience`,introHint:`Scroll to travel chapter by chapter, drag to explore the depth, or click the scene to awaken the magic.`,startTour:`Guided tour`,stopTour:`Stop tour`,scrollHint:`Scroll to navigate`},dock:{toggleControlsAria:`Show or hide the control bar (H key)`,showControls:`Show controls (H)`,hideControls:`Hide controls (H)`,timelineAria:`Interactive chapter timeline`,prevStepAria:`Previous chapter`,nextStepAria:`Next chapter`,intensityLabel:`Intensity`,intensityAria:`Scene light and atmospheric effect intensity`,atmosphereLabel:`Season`,atmosphereAria:`{label} season`,audioActive:`Audio on`,audioInactive:`Audio`},drawer:{ariaLabel:`{title} dossier`,closeAria:`Close dossier (Escape)`,age:`{age} y/o`,since:`Since {year} ({years} yrs XP)`,discussProject:`Discuss a project`,github:`GitHub`,impactPrefix:`Impact:`,skillsFilterAria:`Filter by technical domain`,skillsAll:`All`,prev:`Previous`,next:`Next`},contact:{closeAria:`Close contact modal`,title:`Contact {name}`,directAddress:`Direct email`,copy:`Copy`,copied:`Copied`,github:`GitHub`,successTitle:`Message prepared`,successBody:`Thank you {name}. Your inquiry has been noted — you can also email me directly at {email}.`,backToScene:`Return to experience`,nameLabel:`Name`,namePlaceholder:`Your name`,emailLabel:`Email`,emailPlaceholder:`you@company.com`,messageLabel:`Message`,messagePlaceholder:`Tell me about your project, team, or architecture challenge...`,cancel:`Cancel`,send:`Send`}},overview:{label:`Overview`},finishes:{spring:`Spring`,summer:`Summer`,autumn:`Autumn`,winter:`Winter`},cameraPresets:{camp:`Camp`,valley:`Valley`,citadel:`Citadel`},chapters:{me:{shortLabel:`Profile`,title:`Identity & Vision`,subtitle:`Technical Lead · Architecture & AI Engineering`,landmarkName:`Riverside Camp`},experiences:{shortLabel:`Experience`,title:`Career Journey`,subtitle:`Technical leadership, mission-critical platforms, and CI/CD pipelines`,landmarkName:`Ancient Rune Portal`},skills:{shortLabel:`Skills`,title:`IT & AI Skills`,subtitle:`TypeScript ecosystem, Vue 3, Cloud Native & intelligent systems`,landmarkName:`Adamantine Forge`},education:{shortLabel:`Education`,title:`Academic Background`,subtitle:`Computer engineering, distributed systems, and mathematical foundations`,landmarkName:`Emerald Grove`},certifications:{shortLabel:`Certifications`,title:`Certifications & Standards`,subtitle:`Cloud, DevOps, application security, and operational excellence`,landmarkName:`Astral Prism Sanctuary`},languages:{shortLabel:`Languages`,title:`Languages & Communication`,subtitle:`International engineering collaboration and architecture writing`,landmarkName:`Lantern Bridge`},hobbies:{shortLabel:`Hobbies`,title:`Exploration & Passions`,subtitle:`AI research, real-time graphics, open source, and endurance trail running`,landmarkName:`High Citadel Overlook`}},identity:{role:`Technical Lead`,location:`Toulouse, France`,availability:`Open to ambitious projects & technical exchanges`,headline:`Software architecture, applied AI, and remarkable web experiences.`,bio:`Technical Lead passionate about distributed system design, modern front-end engineering (Vue 3, TypeScript, WebGL), and CI/CD industrialization. I partner with product teams to turn complex technical challenges into reliable, fast, and memorable systems.`,experienceMetricLabel:`years of experience`,extraMetrics:[{value:`40+`,label:`production projects shipped`},{value:`99.95%`,label:`platform uptime`}]},experiences:[{id:`exp-lead`,role:`Technical Lead — Web Architecture & AI`,company:`NovaScale Engineering`,period:`2023 — Present`,location:`Toulouse · Hybrid`,summary:`Technical leadership across three product squads (12 engineers). Architected a modular Vue 3 / TypeScript SaaS platform enhanced with real-time analysis assistants and automated CI/CD pipelines.`,impact:`4x faster deployments and adoption by 85,000 active users.`,stack:[`Vue 3`,`TypeScript`,`Node.js`,`Three.js`,`Kubernetes`,`GitHub Actions`]},{id:`exp-senior`,role:`Senior Full-Stack Engineer`,company:`Aether Cloud Systems`,period:`2020 — 2023`,location:`Toulouse`,summary:`End-to-end redesign of a cloud orchestration and distributed workflow visualization portal. Established a strict design system and automated end-to-end testing pipelines.`,impact:`42% reduction in perceived latency and zero critical regressions over 18 months.`,stack:[`TypeScript`,`Vue.js`,`Go`,`PostgreSQL`,`Docker`,`Terraform`]},{id:`exp-dev`,role:`Full-Stack Software Engineer`,company:`Helios Digital Lab`,period:`2018 — 2020`,location:`Toulouse`,summary:`Built high-frequency business web applications, REST/GraphQL APIs, and continuous integration workflows since starting my career in September 2018.`,impact:`Delivered 6 client products to production with over 85% automated test coverage.`,stack:[`TypeScript`,`Svelte`,`Node.js`,`GraphQL`,`CI/CD`]}],education:[{id:`edu-master`,degree:`M.Sc. in Computer Engineering & Distributed Systems`,institution:`École d’Ingénieurs du Numérique — Toulouse`,period:`2015 — 2018`,focus:`Software engineering, cloud architecture, advanced algorithms, and artificial intelligence.`,highlights:[`Capstone thesis on real-time pipeline orchestration and 3D data visualization`,`Summa Cum Laude · Top of class in Web & Distributed Architectures`]},{id:`edu-licence`,degree:`B.Sc. in Computer Science & Applied Mathematics`,institution:`Université Toulouse III — Paul Sabatier`,period:`2012 — 2015`,focus:`Data structures, operating systems, networking, and mathematical modeling.`,highlights:[`Strong foundation in linear algebra applied to real-time graphics rendering`,`Early focus on open-source collaboration and agile engineering practices`]}],certifications:[{id:`cert-ai`,title:`Applied Generative AI & LLM Systems Architecture`,issuer:`DeepLearning.AI`,year:`2025`,domain:`Artificial Intelligence`,credentialNote:`Agent design, rigorous evaluation harnesses, and low-latency product integration.`},{id:`cert-ckad`,title:`Certified Kubernetes Application Developer (CKAD)`,issuer:`Cloud Native Computing Foundation`,year:`2024`,domain:`Cloud & Orchestration`,credentialNote:`Deployment, observability, and resilience for containerized workloads.`},{id:`cert-aws`,title:`AWS Certified Solutions Architect — Associate`,issuer:`Amazon Web Services`,year:`2023`,domain:`Cloud Architecture`,credentialNote:`High-availability architectures, IAM security, and FinOps optimization.`},{id:`cert-gh`,title:`GitHub Actions & Advanced Security Specialist`,issuer:`GitHub`,year:`2022`,domain:`CI/CD & DevSecOps`,credentialNote:`Workflow automation, supply-chain compliance, and continuous quality gates.`}],skills:[{id:`frontend`,category:`Front-End & 3D`,description:`Fluid user interfaces, reactive architectures, and real-time WebGL rendering.`,items:[{name:`Vue 3 & Composition API`,level:96,context:`Modular architecture & typed state stores`},{name:`TypeScript`,level:95,context:`End-to-end strict type safety`},{name:`Three.js / WebGL / GLSL`,level:88,context:`PBR scenes, custom shaders & micro-interactions`},{name:`Tailwind CSS & Design Systems`,level:94,context:`Design tokens, accessibility & performance`}]},{id:`backend`,category:`Back-End & AI`,description:`Resilient APIs, AI agent orchestration, and scalable data processing.`,items:[{name:`Node.js / NestJS`,level:92,context:`Distributed services & real-time streaming`},{name:`Python & AI Pipelines`,level:85,context:`RAG, model evaluation & embeddings`},{name:`PostgreSQL / Redis`,level:89,context:`Data modeling, indexing & caching`},{name:`GraphQL / REST / WebSockets`,level:93,context:`Stable, observable API contracts`}]},{id:`devops`,category:`Cloud & CI/CD`,description:`Frictionless automation from commit to production.`,items:[{name:`GitHub Actions`,level:96,context:`Composite workflows, matrices & deployments`},{name:`Docker & Kubernetes`,level:90,context:`Microservices, Helm & autoscaling`},{name:`Terraform & AWS/GCP Cloud`,level:84,context:`Reproducible Infrastructure as Code`},{name:`Observability (OpenTelemetry)`,level:87,context:`Tracing, metrics, and alerting`}]}],languages:[{name:`French`,level:`Native speaker`,score:100,details:`Technical writing, architecture workshops, and public speaking.`},{name:`English`,level:`Full professional proficiency (C1)`,score:90,details:`Daily collaboration with international teams, documentation, and code reviews.`},{name:`Spanish`,level:`Intermediate working proficiency (B1)`,score:62,details:`Everyday communication and professional comprehension.`}],hobbies:[{title:`Creative Coding & 3D Shaders`,domain:`Visual experimentation`,description:`Exploring procedural geometry, particle fields, and spatial interaction design.`},{title:`Open Source & Dev Tooling`,domain:`Community`,description:`Building developer productivity tools, CI/CD templates, and sharing best practices on GitHub.`},{title:`Trail Running & Pyrenees`,domain:`Endurance`,description:`Long-distance mountain runs to cultivate focus, resilience, and mental clarity.`},{title:`Artificial Intelligence Research`,domain:`Applied R&D`,description:`Rapid prototyping with multimodal models, AI-assisted engineering, and generative interfaces.`}]},ps=`portfolio-locale`,ms={fr:ds,en:fs};function hs(){if(typeof window>`u`)return`fr`;try{let e=window.localStorage.getItem(ps);if(e===`fr`||e===`en`)return e}catch{}return(window.navigator.language||`fr`).toLowerCase().startsWith(`en`)?`en`:`fr`}var gs=Kt(hs());function _s(e=gs.value){return ms[e]??ms.fr}function vs(e,t){return e.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):`{${n}}`)}function ys(e){if(gs.value!==e&&(gs.value=e,typeof window<`u`))try{window.localStorage.setItem(ps,e)}catch{}}function bs(){ys(gs.value===`fr`?`en`:`fr`)}function xs(){let e=Ba(()=>ms[gs.value]);return{locale:gs,content:e,ui:Ba(()=>e.value.ui),setLocale:ys,toggleLocale:bs,format:vs}}function Ss(e,t=new Date){let n=e.split(`-`).map(Number);if(n.length!==3||n.some(e=>Number.isNaN(e)))return 0;let[r,i,a]=n,o=t.getFullYear()-r,s=t.getMonth()+1,c=t.getDate();return(s<i||s===i&&c<a)&&o--,Math.max(0,o)}function Cs(){return Ss(us.identity.birthDate)}function ws(){return Math.max(1,Ss(us.identity.careerStartDate))}function U(){let e=Number(us.identity.careerStartDate.split(`-`)[0]);return Number.isNaN(e)?2018:e}function Ts(e=new Date){let t=e.getMonth()+1,n=e.getDate(),r=t*100+n;return r>=320&&r<621?`spring`:r>=621&&r<922?`summer`:r>=922&&r<1221?`autumn`:`winter`}var Es=[{id:`spring`,swatchPrimary:`#52A872`,swatchAccent:`#F7B7C9`,backgroundHex:3889272,fogHex:7772340,skyZenithHex:2378874,skyHorizonHex:0x9ec0d8,cloudTintHex:0xf6ece4,sunLightHex:0xfff0d4,sunIntensity:2.65,hemiSkyHex:0x9ec4e6,hemiGroundHex:2965542,hemiIntensity:.78,waterDeepHex:801868,waterGlowHex:3907750,accentHex:0xeeb280,secondaryHex:7522480,accentCss:`#7EC98E`,oakTintHex:0xa6e86c,sacredOakTintHex:0xcbf48a,pineTintHex:8965242,grassTintHex:0xb2e874,groundTintHex:0xd0e6bc,fallenLeafTintHex:0xffc6d6,airborneTintHex:0xffd2e0,snowAmount:0},{id:`summer`,swatchPrimary:`#2E7D4F`,swatchAccent:`#F0BA52`,backgroundHex:2377324,fogHex:6457768,skyZenithHex:1457518,skyHorizonHex:9090516,cloudTintHex:0xfff3de,sunLightHex:0xffe4aa,sunIntensity:2.95,hemiSkyHex:9354726,hemiGroundHex:2439199,hemiIntensity:.74,waterDeepHex:603466,waterGlowHex:2985372,accentHex:0xeec068,secondaryHex:5550788,accentCss:`#EBB85B`,oakTintHex:8048722,sacredOakTintHex:0x9be266,pineTintHex:6860898,grassTintHex:8833620,groundTintHex:0xc2d8aa,fallenLeafTintHex:0x9ac85c,airborneTintHex:0xc2e674,snowAmount:0},{id:`autumn`,swatchPrimary:`#94431E`,swatchAccent:`#E89D46`,backgroundHex:1907240,fogHex:4930365,skyZenithHex:1318196,skyHorizonHex:8277312,cloudTintHex:0xe69f5c,sunLightHex:0xffbe74,sunIntensity:2.55,hemiSkyHex:9413832,hemiGroundHex:3351062,hemiIntensity:.68,waterDeepHex:863549,waterGlowHex:3107960,accentHex:0xe89d46,secondaryHex:7055288,accentCss:`#E89D46`,oakTintHex:0xf49c36,sacredOakTintHex:0xffc44c,pineTintHex:8166510,grassTintHex:0xcda44c,groundTintHex:0xd0bc92,fallenLeafTintHex:0xf2942c,airborneTintHex:0xf6a23c,snowAmount:0},{id:`winter`,swatchPrimary:`#365678`,swatchAccent:`#DCEEFF`,backgroundHex:1846076,fogHex:8032939,skyZenithHex:1847370,skyHorizonHex:0x9eb4ca,cloudTintHex:0xdce8f4,sunLightHex:0xdcecff,sunIntensity:2.15,hemiSkyHex:0xaec8e4,hemiGroundHex:6057600,hemiIntensity:.86,waterDeepHex:927802,waterGlowHex:5210008,accentHex:0xaad4f5,secondaryHex:0xd8ecff,accentCss:`#A8D4F5`,oakTintHex:0xb4cadc,sacredOakTintHex:0xd2e4f4,pineTintHex:0xa2c0d2,grassTintHex:0xaec4d2,groundTintHex:0xe8f2fc,fallenLeafTintHex:0xd2e2f0,airborneTintHex:0xeef6ff,snowAmount:1}],Ds=[{id:`me`,index:`01`,accentHex:0xf59e0b},{id:`experiences`,index:`02`,accentHex:3718648},{id:`skills`,index:`03`,accentHex:0xf97316},{id:`education`,index:`04`,accentHex:3462041},{id:`certifications`,index:`05`,accentHex:0xeab308},{id:`languages`,index:`06`,accentHex:0xf59e0b},{id:`hobbies`,index:`07`,accentHex:0xd6ae66}],Os=[{id:`camp`,position:[1.8,3.8,25.5],target:[-.8,1.35,11]},{id:`valley`,position:[15.5,13.5,14],target:[-1.5,1,-14]},{id:`citadel`,position:[-2.5,9.8,-19],target:[0,5.2,-46]}],ks=Es.map(e=>({...e,label:_s(`fr`).finishes[e.id]})),As=Ds.map(e=>{let t=_s(`fr`).chapters[e.id];return{id:e.id,index:e.index,accentHex:e.accentHex,shortLabel:t.shortLabel,title:t.title,subtitle:t.subtitle,landmarkName:t.landmarkName}}),js=[{id:`overview`,index:`00`,label:_s(`fr`).overview.label,progress:0,accentHex:0xd6ae66},...As.map((e,t)=>({id:e.id,index:e.index,label:e.shortLabel,progress:(t+1)/As.length,accentHex:e.accentHex}))];function Ms(e){return js.find(t=>t.id===e)?.progress??0}function Ns(e){let t=js[0],n=Math.abs(e-t.progress);for(let r=1;r<js.length;r++){let i=Math.abs(e-js[r].progress);i<n&&(n=i,t=js[r])}return t.id}function Ps(){let e=Ba(()=>{let e=_s(gs.value),t=ws();return{...us.identity,...e.identity,metrics:[{value:`${t}+`,label:e.identity.experienceMetricLabel},...e.identity.extraMetrics]}}),t=Ba(()=>{let e=_s(gs.value);return Ds.map(t=>{let n=e.chapters[t.id];return{id:t.id,index:t.index,accentHex:t.accentHex,shortLabel:n.shortLabel,title:n.title,subtitle:n.subtitle,landmarkName:n.landmarkName}})});return{profile:e,nodes:t,journeyStops:Ba(()=>[{id:`overview`,index:`00`,label:_s(gs.value).overview.label,progress:0,accentHex:0xd6ae66},...t.value.map((e,n)=>({id:e.id,index:e.index,label:e.shortLabel,progress:(n+1)/t.value.length,accentHex:e.accentHex}))]),finishes:Ba(()=>{let e=_s(gs.value);return Es.map(t=>({...t,label:e.finishes[t.id]}))}),cameraPresets:Ba(()=>{let e=_s(gs.value);return Os.map(t=>({...t,label:e.cameraPresets[t.id]}))}),experiences:Ba(()=>_s(gs.value).experiences),education:Ba(()=>_s(gs.value).education),certifications:Ba(()=>_s(gs.value).certifications),skillGroups:Ba(()=>_s(gs.value).skills),languages:Ba(()=>_s(gs.value).languages),hobbies:Ba(()=>_s(gs.value).hobbies)}}function Fs(e=gs.value){if(typeof window>`u`||typeof document>`u`)return;let t=_s(e),n=window.location.origin+window.location.pathname,r=ws(),i=Cs();document.documentElement.lang=t.seo.htmlLang,document.title=t.seo.title;let a=(e,t,n,r)=>{let i=document.head.querySelector(e);i||(i=document.createElement(`meta`),i.setAttribute(t,n),document.head.appendChild(i)),i.setAttribute(`content`,r)},o=`${window.location.origin}/og-card.jpg`,s=e===`fr`?`en_US`:`fr_FR`;a(`meta[name="description"]`,`name`,`description`,t.seo.description),a(`meta[name="keywords"]`,`name`,`keywords`,t.seo.keywords.join(`, `)),a(`meta[property="og:url"]`,`property`,`og:url`,n),a(`meta[property="og:site_name"]`,`property`,`og:site_name`,t.seo.siteName),a(`meta[property="og:title"]`,`property`,`og:title`,t.seo.title),a(`meta[property="og:description"]`,`property`,`og:description`,t.seo.description),a(`meta[property="og:locale"]`,`property`,`og:locale`,t.seo.locale),a(`meta[property="og:locale:alternate"]`,`property`,`og:locale:alternate`,s),a(`meta[property="og:image"]`,`property`,`og:image`,o),a(`meta[property="og:image:alt"]`,`property`,`og:image:alt`,t.seo.title),a(`meta[name="twitter:title"]`,`name`,`twitter:title`,t.seo.title),a(`meta[name="twitter:description"]`,`name`,`twitter:description`,t.seo.description),a(`meta[name="twitter:image"]`,`name`,`twitter:image`,o),a(`meta[name="twitter:image:alt"]`,`name`,`twitter:image:alt`,t.seo.title);let c=document.head.querySelector(`link[rel="canonical"]`);c||(c=document.createElement(`link`),c.setAttribute(`rel`,`canonical`),document.head.appendChild(c)),c.setAttribute(`href`,n);let l=document.getElementById(`portfolio-jsonld`);if(l){let e=t.skills.flatMap(e=>e.items.map(e=>e.name)),a=vs(t.ui.viewport.yearsExperience,{years:r}),s={"@context":`https://schema.org`,"@graph":[{"@type":`WebSite`,"@id":`${n}#website`,url:n,name:t.seo.siteName,description:t.seo.description,inLanguage:[t.seo.htmlLang]},{"@type":`WebApplication`,"@id":`${n}#webapp`,name:t.seo.title,url:n,image:o,applicationCategory:`MultimediaApplication`,operatingSystem:`All`,browserRequirements:`Requires WebGL & JavaScript`,description:t.seo.description,inLanguage:t.seo.htmlLang,offers:{"@type":`Offer`,price:`0`,priceCurrency:`EUR`}},{"@type":`ProfilePage`,"@id":`${n}#profilepage`,url:n,name:t.seo.title,description:t.seo.description,inLanguage:t.seo.htmlLang,primaryImageOfPage:o,isPartOf:{"@id":`${n}#website`},mainEntity:{"@id":`${n}#person`}},{"@type":`Person`,"@id":`${n}#person`,name:us.identity.name,givenName:us.identity.firstName,familyName:us.identity.lastName,alternateName:us.identity.handle,jobTitle:`${t.identity.role} (${a})`,description:`${t.identity.bio} (${i}, ${a}, ${U()}).`,url:n,image:o,email:`mailto:${us.identity.email}`,sameAs:[us.identity.githubUrl,us.identity.linkedinUrl].filter(Boolean),address:{"@type":`PostalAddress`,addressLocality:`Toulouse`,addressCountry:`FR`},knowsAbout:e,knowsLanguage:t.languages.map(e=>e.name),alumniOf:t.education.map(e=>({"@type":`EducationalOrganization`,name:e.institution})),hasCredential:t.certifications.map(e=>({"@type":`EducationalOccupationalCredential`,name:e.title,recognizedBy:{"@type":`Organization`,name:e.issuer}}))},{"@type":`ItemList`,"@id":`${n}#chapters`,name:t.seo.siteName,itemListElement:Ds.map((e,n)=>({"@type":`ListItem`,position:n+1,name:t.chapters[e.id].title,description:t.chapters[e.id].subtitle}))}]};l.textContent=JSON.stringify(s,null,2)}}Rn(gs,e=>{Fs(e)});var Is={spring:`JuYp5V3Xq_E`,summer:`JuYp5V3Xq_E`,autumn:`JuYp5V3Xq_E`,winter:`eiPGbPoBNtU`},Ls=new class{ctx=null;masterGain=null;enabled=!0;currentVideoId=Is.spring;ytPlayer=null;ytContainer=null;ytReady=!1;ytPlaying=!1;gestureListenersBound=!1;isEnabled(){return this.enabled}initSeasonAudio(e){this.currentVideoId=Is[e]??Is.spring,this.enabled=!0,this.mountYouTubePlayer(this.currentVideoId),this.bindGestureUnlock()}toggle(){return this.enabled?this.disable():this.enable(),this.enabled}ensureContext(){if(typeof window>`u`)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.28,this.masterGain.connect(this.ctx.destination)}return this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx}mountYouTubePlayer(e){if(typeof window>`u`||typeof document>`u`||this.ytPlayer)return;if(!this.ytContainer){let e=document.createElement(`div`);e.setAttribute(`aria-hidden`,`true`),e.style.position=`fixed`,e.style.left=`-9999px`,e.style.top=`-9999px`,e.style.width=`1px`,e.style.height=`1px`,e.style.opacity=`0`,e.style.pointerEvents=`none`;let t=document.createElement(`div`);e.appendChild(t),document.body.appendChild(e),this.ytContainer=e}let t=()=>{if(!window.YT?.Player||!this.ytContainer||this.ytPlayer)return;let t=this.ytContainer.firstElementChild;this.ytPlayer=new window.YT.Player(t,{width:1,height:1,videoId:e,playerVars:{autoplay:1,loop:1,playlist:e,controls:0,disablekb:1,fs:0,modestbranding:1,playsinline:1,rel:0,origin:window.location.origin},events:{onReady:e=>{this.ytReady=!0,e.target.setVolume(45),this.enabled?(e.target.unMute(),e.target.playVideo()):(e.target.mute(),e.target.pauseVideo())},onStateChange:e=>{e.data===1?(this.ytPlaying=!0,this.unbindGestureUnlock()):e.data===0&&this.enabled?e.target.playVideo():e.data===2&&(this.ytPlaying=!1)}}})};if(window.YT?.Player){t();return}let n=window.onYouTubeIframeAPIReady;if(window.onYouTubeIframeAPIReady=()=>{n?.(),t()},!document.querySelector(`script[src="https://www.youtube.com/iframe_api"]`)){let e=document.createElement(`script`);e.src=`https://www.youtube.com/iframe_api`,e.async=!0,document.head.appendChild(e)}}handleFirstGesture=()=>{if(this.enabled){if(this.ensureContext(),this.ytPlayer&&this.ytReady)try{this.ytPlayer.unMute(),this.ytPlayer.setVolume(45),this.ytPlayer.playVideo()}catch{}this.ytPlaying&&this.unbindGestureUnlock()}};bindGestureUnlock(){typeof window>`u`||this.gestureListenersBound||(this.gestureListenersBound=!0,window.addEventListener(`pointerdown`,this.handleFirstGesture,{passive:!0}),window.addEventListener(`keydown`,this.handleFirstGesture,{passive:!0}),window.addEventListener(`wheel`,this.handleFirstGesture,{passive:!0}),window.addEventListener(`touchstart`,this.handleFirstGesture,{passive:!0}))}unbindGestureUnlock(){typeof window<`u`&&this.gestureListenersBound&&(this.gestureListenersBound=!1,window.removeEventListener(`pointerdown`,this.handleFirstGesture),window.removeEventListener(`keydown`,this.handleFirstGesture),window.removeEventListener(`wheel`,this.handleFirstGesture),window.removeEventListener(`touchstart`,this.handleFirstGesture))}enable(){this.enabled=!0;let e=this.ensureContext();if(e&&this.masterGain){let t=e.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(.28,t,.25)}if(!this.ytPlayer)this.mountYouTubePlayer(this.currentVideoId);else if(this.ytReady)try{this.ytPlayer.unMute(),this.ytPlayer.setVolume(45),this.ytPlayer.playVideo()}catch{}this.bindGestureUnlock(),this.playSelect(293.66)}disable(){if(this.enabled=!1,this.ytPlaying=!1,this.unbindGestureUnlock(),this.ytPlayer&&this.ytReady)try{this.ytPlayer.mute(),this.ytPlayer.pauseVideo()}catch{}if(this.ctx&&this.masterGain){let e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(0,e,.15)}}playHover(){if(!this.enabled||!this.ctx||!this.masterGain||this.ctx.state!==`running`)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type=`triangle`,t.frequency.setValueAtTime(587.33,e),n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(.028,e+.012),n.gain.exponentialRampToValueAtTime(1e-4,e+.22),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.24)}playSelect(e=293.66){if(!this.enabled)return;let t=this.ensureContext();if(!t||!this.masterGain||t.state!==`running`)return;let n=t.currentTime;[1,1.1892,1.4983,2].forEach((r,i)=>{if(!this.masterGain)return;let a=n+i*.055,o=t.createOscillator(),s=t.createGain();o.type=i%2==0?`triangle`:`sine`,o.frequency.setValueAtTime(e*r,a);let c=.038/(1+i*.35);s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(c,a+.014),s.gain.exponentialRampToValueAtTime(1e-4,a+.68),o.connect(s),s.connect(this.masterGain),o.start(a),o.stop(a+.72)})}dispose(){if(this.unbindGestureUnlock(),this.ytPlayer){try{this.ytPlayer.destroy()}catch{}this.ytPlayer=null}this.ytContainer&&=(this.ytContainer.remove(),null),this.ytReady=!1,this.ytPlaying=!1,this.ctx&&=(this.ctx.close(),null),this.masterGain=null,this.enabled=!1}},Rs={class:`fixed top-0 left-0 right-0 z-30 h-16 px-5 md:px-8 flex items-center justify-between gap-6 bg-[#0E0B09]/92 border-b border-[#C8A464]/20`},zs=[`aria-label`],Bs=[`onClick`],Vs={class:`flex items-center gap-3 shrink-0`},Hs=[`aria-label`],Us=ar({__name:`TopBar`,props:{activeChapter:{}},emits:[`select-chapter`,`open-contact`],setup(e,{emit:t}){let n=t,{locale:r,ui:i,toggleLocale:a}=xs(),{profile:o,nodes:s}=Ps(),c=[`me`,`experiences`,`skills`,`education`,`hobbies`],l=Ba(()=>c.map(e=>({id:e,label:s.value.find(t=>t.id===e)?.shortLabel??e})));return(t,s)=>(V(),na(`header`,Rs,[H(`a`,{href:`#top`,class:`font-display text-base md:text-lg font-semibold tracking-wide text-[#F5EFE4] hover:text-[#E5C483] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66] rounded-sm`,onClick:s[0]||=rs(e=>n(`select-chapter`,`overview`),[`prevent`])},I(B(o).name),1),H(`nav`,{"aria-label":B(i).topBar.navAria,class:`hidden md:flex items-center gap-7`},[(V(!0),na(Ki,null,Ar(l.value,t=>(V(),na(`button`,{key:t.id,type:`button`,class:de([`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66] rounded-sm`,e.activeChapter===t.id?`text-[#F5EFE4]`:`text-[#B5A998] hover:text-[#F5EFE4]`]),onClick:e=>n(`select-chapter`,t.id)},[fa(I(t.label)+` `,1),H(`span`,{class:de([`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D6AE66] transition-transform duration-200 origin-left`,e.activeChapter===t.id?`scale-x-100`:`scale-x-0`]),"aria-hidden":`true`},null,2)],10,Bs))),128))],8,zs),H(`div`,Vs,[H(`button`,{type:`button`,"aria-label":B(i).topBar.languageSwitchAria,class:`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono-tabular tracking-wider rounded-md border border-[#C8A464]/28 text-[#D8CFC2] hover:border-[#D6AE66]/60 hover:text-[#F5EFE4] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,onClick:s[1]||=(...e)=>B(a)&&B(a)(...e)},[H(`span`,{class:de(B(r)===`fr`?`text-[#F2D59B] font-semibold`:`text-[#8E8170]`)},`FR`,2),s[3]||=H(`span`,{"aria-hidden":`true`,class:`text-[#63584B]`},`/`,-1),H(`span`,{class:de(B(r)===`en`?`text-[#F2D59B] font-semibold`:`text-[#8E8170]`)},`EN`,2)],8,Hs),H(`button`,{type:`button`,class:`px-4 py-2 text-xs md:text-sm font-semibold text-[#120E0A] bg-[#D6AE66] hover:bg-[#E5C483] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C483] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0B09]`,onClick:s[2]||=e=>n(`open-contact`)},I(B(i).topBar.contactCta),1)])]))}}),Ws=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},Gs=e=>e===``,Ks=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),qs=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),Js=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),Ys=e=>{let t=Js(e);return t.charAt(0).toUpperCase()+t.slice(1)},Xs={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},Zs=({name:e,iconNode:t,absoluteStrokeWidth:n,"absolute-stroke-width":r,strokeWidth:i,"stroke-width":a,size:o=Xs.width,color:s=Xs.stroke,...c},{slots:l})=>Va(`svg`,{...Xs,...c,width:o,height:o,stroke:s,"stroke-width":Gs(n)||Gs(r)||n===!0||r===!0?Number(i||a||Xs[`stroke-width`])*24/Number(o):i||a||Xs[`stroke-width`],class:Ks(`lucide`,c.class,...e?[`lucide-${qs(Ys(e))}-icon`,`lucide-${qs(e)}`]:[`lucide-icon`]),...!l.default&&!Ws(c)&&{"aria-hidden":`true`}},[...t.map(e=>Va(...e)),...l.default?[l.default()]:[]]),Qs=(e,t)=>(n,{slots:r,attrs:i})=>Va(Zs,{...i,...n,iconNode:t,name:e},r),$s=Qs(`arrow-left`,[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]),ec=Qs(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),tc=Qs(`camera`,[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`,key:`18u6gg`}],[`circle`,{cx:`12`,cy:`13`,r:`3`,key:`1vg3eu`}]]),nc=Qs(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),rc=Qs(`chevron-down`,[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]),ic=Qs(`chevron-left`,[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]),ac=Qs(`chevron-right`,[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]),oc=Qs(`chevron-up`,[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]),sc=Qs(`compass`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,key:`9ktpf1`}]]),cc=Qs(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),lc=Qs(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),uc=Qs(`layers`,[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]]),dc=Qs(`mouse`,[[`rect`,{x:`5`,y:`2`,width:`14`,height:`20`,rx:`7`,key:`11ol66`}],[`path`,{d:`M12 6v4`,key:`16clxf`}]]),fc=Qs(`play`,[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]),pc=Qs(`send`,[[`path`,{d:`M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,key:`1ffxy3`}],[`path`,{d:`m21.854 2.147-10.94 10.939`,key:`12cjpa`}]]),mc=Qs(`square`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]),hc=Qs(`volume-2`,[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`,key:`1q6k2b`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`,key:`ijwkga`}]]),gc=Qs(`volume-x`,[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`line`,{x1:`22`,x2:`16`,y1:`9`,y2:`15`,key:`1ewh16`}],[`line`,{x1:`16`,x2:`22`,y1:`9`,y2:`15`,key:`5ykzw1`}]]),_c=Qs(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),vc=1e3,yc=1001,bc=1002,xc=1003,Sc=1004,Cc=1005,wc=1006,Tc=1007,Ec=1008,Dc=1009,Oc=1010,kc=1011,Ac=1012,jc=1013,Mc=1014,Nc=1015,Pc=1016,Fc=1017,Ic=1018,Lc=1020,Rc=35902,zc=35899,Bc=1021,Vc=1022,Hc=1023,Uc=1026,Wc=1027,Gc=1028,Kc=1029,qc=1030,Jc=1031,Yc=1033,Xc=33776,Zc=33777,Qc=33778,$c=33779,el=35840,tl=35841,nl=35842,rl=35843,il=36196,al=37492,ol=37496,sl=37488,cl=37489,ll=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,hl=37812,gl=37813,_l=37814,vl=37815,yl=37816,bl=37817,xl=37818,Sl=37819,Cl=37820,wl=37821,Tl=36492,El=36494,Dl=36495,Ol=36283,kl=36284,Al=36285,jl=36286,Ml=2300,Nl=2301,Pl=2302,Fl=2303,Il=2400,Ll=2401,Rl=2402,zl=3200,Bl=`srgb`,Vl=`srgb-linear`,Hl=`linear`,Ul=`srgb`,Wl=7680,Gl=35044,Kl=2e3;function ql(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Jl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Yl(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Xl(){let e=Yl(`canvas`);return e.style.display=`block`,e}var Zl={};function Ql(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function $l(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=$l(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function eu(...e){e=$l(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tu(...e){let t=e.join(` `);t in Zl||(Zl[t]=!0,W(...e))}function nu(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ru={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},iu=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},au=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ou=1234567,su=Math.PI/180,cu=180/Math.PI;function lu(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(au[e&255]+au[e>>8&255]+au[e>>16&255]+au[e>>24&255]+`-`+au[t&255]+au[t>>8&255]+`-`+au[t>>16&15|64]+au[t>>24&255]+`-`+au[n&63|128]+au[n>>8&255]+`-`+au[n>>16&255]+au[n>>24&255]+au[r&255]+au[r>>8&255]+au[r>>16&255]+au[r>>24&255]).toLowerCase()}function uu(e,t,n){return Math.max(t,Math.min(n,e))}function du(e,t){return(e%t+t)%t}function fu(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function pu(e,t,n){return e===t?0:(n-e)/(t-e)}function mu(e,t,n){return(1-n)*e+n*t}function hu(e,t,n,r){return mu(e,t,1-Math.exp(-n*r))}function gu(e,t=1){return t-Math.abs(du(e,t*2)-t)}function _u(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function vu(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function yu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function bu(e,t){return e+Math.random()*(t-e)}function xu(e){return e*(.5-Math.random())}function Su(e){e!==void 0&&(ou=e);let t=ou+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cu(e){return e*su}function wu(e){return e*cu}function Tu(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Eu(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Du(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ou(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function ku(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Au(e,t){if(t.constructor===Float32Array)return e;let n=ku(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ju(e,t){if(t.constructor===Float32Array)return e;let n=ku(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G={DEG2RAD:su,RAD2DEG:cu,generateUUID:lu,clamp:uu,euclideanModulo:du,mapLinear:fu,inverseLerp:pu,lerp:mu,damp:hu,pingpong:gu,smoothstep:_u,smootherstep:vu,randInt:yu,randFloat:bu,randFloatSpread:xu,seededRandom:Su,degToRad:Cu,radToDeg:wu,isPowerOfTwo:Tu,ceilPowerOfTwo:Eu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Ou,normalize:ju,denormalize:Au},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=uu(this.x,e.x,t.x),this.y=uu(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=uu(this.x,e,t),this.y=uu(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(uu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mu=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(uu(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=uu(this.x,e.x,t.x),this.y=uu(this.y,e.y,t.y),this.z=uu(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=uu(this.x,e,t),this.y=uu(this.y,e,t),this.z=uu(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nu.copy(this).projectOnVector(e),this.sub(Nu)}reflect(e){return this.sub(Nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(uu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nu=new q,Pu=new Mu,Fu=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tu(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Iu.makeScale(e,t)),this}rotate(e){return tu(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Iu.makeRotation(-e)),this}translate(e,t){return tu(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Iu=new Fu,Lu=new Fu().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Fu().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zu(){let e={enabled:!0,workingColorSpace:Vl,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Vu(e.r),e.g=Vu(e.g),e.b=Vu(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Hu(e.r),e.g=Hu(e.g),e.b=Hu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Hl:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Vl]:{primaries:t,whitePoint:r,transfer:Hl,toXYZ:Lu,fromXYZ:Ru,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Bl},outputColorSpaceConfig:{drawingBufferColorSpace:Bl}},[Bl]:{primaries:t,whitePoint:r,transfer:Ul,toXYZ:Lu,fromXYZ:Ru,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Bl}}}),e}var Bu=zu();function Vu(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Hu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Uu,Wu=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Uu===void 0&&(Uu=Yl(`canvas`)),Uu.width=e.width,Uu.height=e.height;let t=Uu.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Uu}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Yl(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Vu(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Vu(t[e]/255)*255):t[e]=Vu(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Gu=0,Ku=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=lu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(qu(r[t].image)):e.push(qu(r[t]))}else e=qu(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function qu(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Wu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var Ju=0,Yu=new q,Xu=class e extends iu{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=yc,i=yc,a=wc,o=Ec,s=Hc,c=Dc,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=lu(),this.name=``,this.source=new Ku(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fu,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vc:e.x-=Math.floor(e.x);break;case yc:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vc:e.y-=Math.floor(e.y);break;case yc:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xu.DEFAULT_IMAGE=null,Xu.DEFAULT_MAPPING=300,Xu.DEFAULT_ANISOTROPY=1;var Zu=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=uu(this.x,e.x,t.x),this.y=uu(this.y,e.y,t.y),this.z=uu(this.z,e.z,t.z),this.w=uu(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=uu(this.x,e,t),this.y=uu(this.y,e,t),this.z=uu(this.z,e,t),this.w=uu(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qu=class extends iu{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zu(0,0,e,t),this.scissorTest=!1,this.viewport=new Zu(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Xu({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ku(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},$u=class extends Qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ed=class extends Xu{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xc,this.minFilter=xc,this.wrapR=yc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},td=class extends Xu{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xc,this.minFilter=xc,this.wrapR=yc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nd=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rd.setFromMatrixColumn(e,0).length(),i=1/rd.setFromMatrixColumn(e,1).length(),a=1/rd.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ad,e,od)}lookAt(e,t,n){let r=this.elements;return ld.subVectors(e,t),ld.lengthSq()===0&&(ld.z=1),ld.normalize(),sd.crossVectors(n,ld),sd.lengthSq()===0&&(Math.abs(n.z)===1?ld.x+=1e-4:ld.z+=1e-4,ld.normalize(),sd.crossVectors(n,ld)),sd.normalize(),cd.crossVectors(ld,sd),r[0]=sd.x,r[4]=cd.x,r[8]=ld.x,r[1]=sd.y,r[5]=cd.y,r[9]=ld.y,r[2]=sd.z,r[6]=cd.z,r[10]=ld.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rd.set(r[0],r[1],r[2]).length(),o=rd.set(r[4],r[5],r[6]).length(),s=rd.set(r[8],r[9],r[10]).length();i<0&&(a=-a),id.copy(this);let c=1/a,l=1/o,u=1/s;return id.elements[0]*=c,id.elements[1]*=c,id.elements[2]*=c,id.elements[4]*=l,id.elements[5]*=l,id.elements[6]*=l,id.elements[8]*=u,id.elements[9]*=u,id.elements[10]*=u,t.setFromRotationMatrix(id),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Kl,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Kl,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rd=new q,id=new nd,ad=new q(0,0,0),od=new q(1,1,1),sd=new q,cd=new q,ld=new q,ud=new nd,dd=new Mu,fd=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(uu(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-uu(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(uu(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-uu(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(uu(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-uu(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dd.setFromEuler(this),this.setFromQuaternion(dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fd.DEFAULT_ORDER=`XYZ`;var pd=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},md=0,hd=new q,gd=new Mu,_d=new nd,vd=new q,yd=new q,bd=new q,xd=new Mu,Sd=new q(1,0,0),Cd=new q(0,1,0),wd=new q(0,0,1),Td={type:`added`},Ed={type:`removed`},Dd={type:`childadded`,child:null},Od={type:`childremoved`,child:null},kd=class e extends iu{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=lu(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new fd,r=new Mu,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nd},normalMatrix:{value:new Fu}}),this.matrix=new nd,this.matrixWorld=new nd,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gd.setFromAxisAngle(e,t),this.quaternion.multiply(gd),this}rotateOnWorldAxis(e,t){return gd.setFromAxisAngle(e,t),this.quaternion.premultiply(gd),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_d.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vd.copy(e):vd.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yd.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_d.lookAt(yd,vd,this.up):_d.lookAt(vd,yd,this.up),this.quaternion.setFromRotationMatrix(_d),r&&(_d.extractRotation(r.matrixWorld),gd.setFromRotationMatrix(_d),this.quaternion.premultiply(gd.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(eu(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null):eu(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ed),Od.child=e,this.dispatchEvent(Od),Od.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_d.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_d.multiply(e.parent.matrixWorld)),e.applyMatrix4(_d),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yd,e,bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yd,xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};kd.DEFAULT_UP=new q(0,1,0),kd.DEFAULT_MATRIX_AUTO_UPDATE=!0,kd.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ad=class extends kd{constructor(){super(),this.isGroup=!0,this.type=`Group`}},jd={type:`move`},Md=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ad,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ad,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ad,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ad;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nd={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Pd={h:0,s:0,l:0},Fd={h:0,s:0,l:0};function Id(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bl){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bu.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Bu.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bu.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Bu.workingColorSpace){if(e=du(e,1),t=uu(t,0,1),n=uu(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Id(i,r,e+1/3),this.g=Id(i,r,e),this.b=Id(i,r,e-1/3)}return Bu.colorSpaceToWorking(this,r),this}setStyle(e,t=Bl){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bl){let n=Nd[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vu(e.r),this.g=Vu(e.g),this.b=Vu(e.b),this}copyLinearToSRGB(e){return this.r=Hu(e.r),this.g=Hu(e.g),this.b=Hu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bl){return Bu.workingToColorSpace(Ld.copy(this),e),Math.round(uu(Ld.r*255,0,255))*65536+Math.round(uu(Ld.g*255,0,255))*256+Math.round(uu(Ld.b*255,0,255))}getHexString(e=Bl){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bu.workingColorSpace){Bu.workingToColorSpace(Ld.copy(this),t);let n=Ld.r,r=Ld.g,i=Ld.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Bu.workingColorSpace){return Bu.workingToColorSpace(Ld.copy(this),t),e.r=Ld.r,e.g=Ld.g,e.b=Ld.b,e}getStyle(e=Bl){Bu.workingToColorSpace(Ld.copy(this),e);let t=Ld.r,n=Ld.g,r=Ld.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Pd),this.setHSL(Pd.h+e,Pd.s+t,Pd.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pd),e.getHSL(Fd);let n=mu(Pd.h,Fd.h,t),r=mu(Pd.s,Fd.s,t),i=mu(Pd.l,Fd.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ld=new J;J.NAMES=Nd;var Rd=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},zd=class extends kd{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fd,this.environmentIntensity=1,this.environmentRotation=new fd,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bd=new q,Vd=new q,Hd=new q,Ud=new q,Wd=new q,Gd=new q,Kd=new q,qd=new q,Jd=new q,Yd=new q,Xd=new Zu,Zd=new Zu,Qd=new Zu,$d=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bd.subVectors(e,t),r.cross(Bd);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Bd.subVectors(r,t),Vd.subVectors(n,t),Hd.subVectors(e,t);let a=Bd.dot(Bd),o=Bd.dot(Vd),s=Bd.dot(Hd),c=Vd.dot(Vd),l=Vd.dot(Hd),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ud)!==null&&Ud.x>=0&&Ud.y>=0&&Ud.x+Ud.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ud)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ud.x),s.addScaledVector(a,Ud.y),s.addScaledVector(o,Ud.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Xd.setScalar(0),Zd.setScalar(0),Qd.setScalar(0),Xd.fromBufferAttribute(e,t),Zd.fromBufferAttribute(e,n),Qd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xd,i.x),a.addScaledVector(Zd,i.y),a.addScaledVector(Qd,i.z),a}static isFrontFacing(e,t,n,r){return Bd.subVectors(n,t),Vd.subVectors(e,t),Bd.cross(Vd).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bd.subVectors(this.c,this.b),Vd.subVectors(this.a,this.b),Bd.cross(Vd).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Wd.subVectors(r,n),Gd.subVectors(i,n),qd.subVectors(e,n);let s=Wd.dot(qd),c=Gd.dot(qd);if(s<=0&&c<=0)return t.copy(n);Jd.subVectors(e,r);let l=Wd.dot(Jd),u=Gd.dot(Jd);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Wd,a);Yd.subVectors(e,i);let f=Wd.dot(Yd),p=Gd.dot(Yd);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Gd,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Kd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Kd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Wd,a).addScaledVector(Gd,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ef=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nf.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nf.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nf.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nf):nf.fromBufferAttribute(r,t),nf.applyMatrix4(e.matrixWorld),this.expandByPoint(nf);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rf.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rf.copy(e.boundingBox)),rf.applyMatrix4(e.matrixWorld),this.union(rf)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nf),nf.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(df),ff.subVectors(this.max,df),af.subVectors(e.a,df),of.subVectors(e.b,df),sf.subVectors(e.c,df),cf.subVectors(of,af),lf.subVectors(sf,of),uf.subVectors(af,sf);let t=[0,-cf.z,cf.y,0,-lf.z,lf.y,0,-uf.z,uf.y,cf.z,0,-cf.x,lf.z,0,-lf.x,uf.z,0,-uf.x,-cf.y,cf.x,0,-lf.y,lf.x,0,-uf.y,uf.x,0];return!hf(t,af,of,sf,ff)||(t=[1,0,0,0,1,0,0,0,1],!hf(t,af,of,sf,ff))?!1:(pf.crossVectors(cf,lf),t=[pf.x,pf.y,pf.z],hf(t,af,of,sf,ff))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nf).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nf).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tf[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tf[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tf[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tf[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tf[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tf[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tf[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tf[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tf)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tf=[new q,new q,new q,new q,new q,new q,new q,new q],nf=new q,rf=new ef,af=new q,of=new q,sf=new q,cf=new q,lf=new q,uf=new q,df=new q,ff=new q,pf=new q,mf=new q;function hf(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){mf.fromArray(e,a);let o=i.x*Math.abs(mf.x)+i.y*Math.abs(mf.y)+i.z*Math.abs(mf.z),s=t.dot(mf),c=n.dot(mf),l=r.dot(mf);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gf=new q,_f=new K,vf=0,yf=class extends iu{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=Nc,this.version=0,this._normalizationScale=e===void 0?void 0:ku(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_f.fromBufferAttribute(this,t),_f.applyMatrix3(e),this.setXY(t,_f.x,_f.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gf.fromBufferAttribute(this,t),gf.applyMatrix3(e),this.setXYZ(t,gf.x,gf.y,gf.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gf.fromBufferAttribute(this,t),gf.applyMatrix4(e),this.setXYZ(t,gf.x,gf.y,gf.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gf.fromBufferAttribute(this,t),gf.applyNormalMatrix(e),this.setXYZ(t,gf.x,gf.y,gf.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gf.fromBufferAttribute(this,t),gf.transformDirection(e),this.setXYZ(t,gf.x,gf.y,gf.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Au(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ju(e,this.array):Math.round(e*t)}},bf=class extends yf{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xf=class extends yf{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sf=class extends yf{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cf=new ef,wf=new q,Tf=new q,Ef=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cf.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wf.subVectors(e,this.center);let t=wf.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wf,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wf.copy(e.center).add(Tf)),this.expandByPoint(wf.copy(e.center).sub(Tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Df=0,Of=new nd,kf=new kd,Af=new q,jf=new ef,Mf=new ef,Nf=new q,Pf=class e extends iu{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=lu(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ql(e)?xf:bf)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Fu().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Of.makeRotationFromQuaternion(e),this.applyMatrix4(Of),this}rotateX(e){return Of.makeRotationX(e),this.applyMatrix4(Of),this}rotateY(e){return Of.makeRotationY(e),this.applyMatrix4(Of),this}rotateZ(e){return Of.makeRotationZ(e),this.applyMatrix4(Of),this}translate(e,t,n){return Of.makeTranslation(e,t,n),this.applyMatrix4(Of),this}scale(e,t,n){return Of.makeScale(e,t,n),this.applyMatrix4(Of),this}lookAt(e){return kf.lookAt(e),kf.updateMatrix(),this.applyMatrix4(kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Af).negate(),this.translate(Af.x,Af.y,Af.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sf(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ef);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)eu(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jf.setFromBufferAttribute(n),this.morphTargetsRelative?(Nf.addVectors(this.boundingBox.min,jf.min),this.boundingBox.expandByPoint(Nf),Nf.addVectors(this.boundingBox.max,jf.max),this.boundingBox.expandByPoint(Nf)):(this.boundingBox.expandByPoint(jf.min),this.boundingBox.expandByPoint(jf.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&eu(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ef);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)eu(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(jf.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mf.setFromBufferAttribute(n),this.morphTargetsRelative?(Nf.addVectors(jf.min,Mf.min),jf.expandByPoint(Nf),Nf.addVectors(jf.max,Mf.max),jf.expandByPoint(Nf)):(jf.expandByPoint(Mf.min),jf.expandByPoint(Mf.max))}jf.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Nf.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Nf));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Nf.fromBufferAttribute(a,t),o&&(Af.fromBufferAttribute(e,t),Nf.add(Af)),r=Math.max(r,n.distanceToSquared(Nf))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&eu(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){eu(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yf(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yf(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nf.fromBufferAttribute(e,t),Nf.normalize(),e.setXYZ(t,Nf.x,Nf.y,Nf.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yf(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ff=new q,If=new q,Lf=new Fu,Rf=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ff.subVectors(n,t).cross(If.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ff),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lf.getNormalMatrix(e),r=this.coplanarPoint(Ff).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zf=0,Bf=class extends iu{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=lu(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Rf().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Vf=new q,Hf=new q,Uf=new q,Wf=new q,Gf=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vf)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vf.copy(this.origin).addScaledVector(this.direction,t),Vf.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hf.copy(e).add(t).multiplyScalar(.5),Uf.copy(t).sub(e).normalize(),Wf.copy(this.origin).sub(Hf);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Uf),o=Wf.dot(this.direction),s=-Wf.dot(Uf),c=Wf.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Hf).addScaledVector(Uf,d),f}intersectSphere(e,t){if(e.radius<0)return null;Vf.subVectors(e.center,this.origin);let n=Vf.dot(this.direction),r=Vf.dot(Vf)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Vf)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,ae=O-N*A,oe=k-te*A,se=j-N*M,ce=ee-te*M,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=ne*(le*D+P*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kf=class extends Bf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fd,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qf=new nd,Jf=new Gf,Yf=new Ef,Xf=new q,Zf=new q,Qf=new q,$f=new q,ep=new q,tp=new q,np=new q,rp=new q,Y=class extends kd{constructor(e=new Pf,t=new Kf){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){tp.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ep.fromBufferAttribute(s,e),a?tp.addScaledVector(ep,r):tp.addScaledVector(ep.sub(t),r))}t.add(tp)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yf.copy(n.boundingSphere),Yf.applyMatrix4(i),Jf.copy(e.ray).recast(e.near),Yf.containsPoint(Jf.origin)===!1&&(Jf.intersectSphere(Yf,Xf)===null||Jf.origin.distanceToSquared(Xf)>(e.far-e.near)**2)||(qf.copy(i).invert(),Jf.copy(e.ray).applyMatrix4(qf),(n.boundingBox===null||Jf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Jf)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ap(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ap(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ap(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ap(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ip(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;rp.copy(s),rp.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(rp);return l<n.near||l>n.far?null:{distance:l,point:rp.clone(),object:e}}function ap(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Zf),e.getVertexPosition(c,Qf),e.getVertexPosition(l,$f);let u=ip(e,t,n,r,Zf,Qf,$f,np);if(u){let e=new q;$d.getBarycoord(np,Zf,Qf,$f,e),i&&(u.uv=$d.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=$d.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=$d.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};$d.getNormal(Zf,Qf,$f,t.normal),u.face=t,u.barycoord=e}return u}var op=class extends Xu{constructor(e=null,t=1,n=1,r,i,a,o,s,c=xc,l=xc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sp=class extends yf{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cp=new nd,lp=new nd,up=[],dp=new ef,fp=new nd,pp=new Y,mp=new Ef,hp=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sp(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ef),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cp),dp.copy(e.boundingBox).applyMatrix4(cp),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ef),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cp),mp.copy(e.boundingSphere).applyMatrix4(cp),this.boundingSphere.union(mp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pp.geometry=this.geometry,pp.material=this.material,pp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mp.copy(this.boundingSphere),mp.applyMatrix4(n),e.ray.intersectsSphere(mp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cp),lp.multiplyMatrices(n,cp),pp.matrixWorld=lp,pp.raycast(e,up);for(let e=0,n=up.length;e<n;e++){let n=up[e];n.instanceId=i,n.object=this,t.push(n)}up.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new op(new Float32Array(r*this.count),r,this.count,Gc,Nc));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gp=new Ef,_p=new K(.5,.5),vp=new q,yp=class{constructor(e=new Rf,t=new Rf,n=new Rf,r=new Rf,i=new Rf,a=new Rf){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kl,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gp.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gp.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gp)}intersectsSprite(e){return gp.center.set(0,0,0),gp.radius=.7071067811865476+_p.distanceTo(e.center),gp.applyMatrix4(e.matrixWorld),this.intersectsSphere(gp)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vp.x=r.normal.x>0?e.max.x:e.min.x,vp.y=r.normal.y>0?e.max.y:e.min.y,vp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bp=new nd,xp=class e{constructor(){this.coordinateSystem=Kl,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yp),n[e].setFromProjectionMatrix(bp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sp=class extends Bf{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cp=new q,wp=new q,Tp=new nd,Ep=new Gf,Dp=new Ef,Op=new q,kp=new q,Ap=class extends kd{constructor(e=new Pf,t=new Sp){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Cp.fromBufferAttribute(t,e-1),wp.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Cp.distanceTo(wp);e.setAttribute(`lineDistance`,new Sf(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dp.copy(n.boundingSphere),Dp.applyMatrix4(r),Dp.radius+=i,e.ray.intersectsSphere(Dp)===!1)return;Tp.copy(r).invert(),Ep.copy(e.ray).applyMatrix4(Tp);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=jp(this,e,Ep,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=jp(this,e,Ep,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=jp(this,e,Ep,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=jp(this,e,Ep,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function jp(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Cp.fromBufferAttribute(s,i),wp.fromBufferAttribute(s,a),n.distanceSqToSegment(Cp,wp,Op,kp)>r)return;Op.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Op);if(!(c<t.near||c>t.far))return{distance:c,point:kp.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Mp=new q,Np=new q,Pp=class extends Ap{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Mp.fromBufferAttribute(t,e),Np.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Mp.distanceTo(Np);e.setAttribute(`lineDistance`,new Sf(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Fp=class extends Bf{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ip=new nd,Lp=new Gf,Rp=new Ef,zp=new q,Bp=class extends kd{constructor(e=new Pf,t=new Fp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rp.copy(n.boundingSphere),Rp.applyMatrix4(r),Rp.radius+=i,e.ray.intersectsSphere(Rp)===!1)return;Ip.copy(r).invert(),Lp.copy(e.ray).applyMatrix4(Ip);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);zp.fromBufferAttribute(l,n),Vp(zp,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)zp.fromBufferAttribute(l,a),Vp(zp,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Vp(e,t,n,r,i,a,o){let s=Lp.distanceSqToPoint(e);if(s<n){let n=new q;Lp.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hp=class extends Xu{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Up=class extends Xu{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wp=class extends Xu{constructor(e,t,n=Mc,r,i,a,o=xc,s=xc,c,l=Uc,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ku(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gp=class extends Wp{constructor(e,t=Mc,n=301,r,i,a=xc,o=xc,s,c=Uc){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kp=class extends Xu{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},X=class e extends Pf{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sf(c,3)),this.setAttribute(`normal`,new Sf(l,3)),this.setAttribute(`uv`,new Sf(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qp=class e extends Pf{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sf(a,3)),this.setAttribute(`normal`,new Sf(o,3)),this.setAttribute(`uv`,new Sf(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Z=class e extends Pf{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Sf(u,3)),this.setAttribute(`normal`,new Sf(d,3)),this.setAttribute(`uv`,new Sf(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jp=class e extends Z{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yp=class e extends Pf{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Sf(i,3)),this.setAttribute(`normal`,new Sf(i.slice(),3)),this.setAttribute(`uv`,new Sf(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Xp=class e extends Yp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Zp=new q,Qp=new q,$p=new q,em=new $d,tm=class extends Pf{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(su*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=em;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),em.getNormal($p),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=em[c[e]],o=em[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?($p.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:$p.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Zp.fromBufferAttribute(a,t),Qp.fromBufferAttribute(a,n),d.push(Zp.x,Zp.y,Zp.z),d.push(Qp.x,Qp.y,Qp.z)}this.setAttribute(`position`,new Sf(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},nm=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new nd;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(uu(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(uu(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rm=class extends nm{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},im=class extends rm{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function am(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var om=new q,sm=new q,cm=new am,lm=new am,um=new am,dm=class extends nm{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(sm.subVectors(r[0],r[1]).add(r[0]),c=sm);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(om.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=om),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),cm.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),lm.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),um.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(cm.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),lm.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),um.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(cm.calc(s),lm.calc(s),um.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fm(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pm(e,t){let n=1-e;return n*n*t}function mm(e,t){return 2*(1-e)*e*t}function hm(e,t){return e*e*t}function gm(e,t,n,r){return pm(e,t)+mm(e,n)+hm(e,r)}function _m(e,t){let n=1-e;return n*n*n*t}function vm(e,t){let n=1-e;return 3*n*n*e*t}function ym(e,t){return 3*(1-e)*e*e*t}function bm(e,t){return e*e*e*t}function xm(e,t,n,r,i){return _m(e,t)+vm(e,n)+ym(e,r)+bm(e,i)}var Sm=class extends nm{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xm(e,r.x,i.x,a.x,o.x),xm(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cm=class extends nm{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xm(e,r.x,i.x,a.x,o.x),xm(e,r.y,i.y,a.y,o.y),xm(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wm=class extends nm{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tm=class extends nm{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Em=class extends nm{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gm(e,r.x,i.x,a.x),gm(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dm=class extends nm{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(gm(e,r.x,i.x,a.x),gm(e,r.y,i.y,a.y),gm(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Om=class extends nm{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fm(o,s.x,c.x,l.x,u.x),fm(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},km=Object.freeze({__proto__:null,ArcCurve:im,CatmullRomCurve3:dm,CubicBezierCurve:Sm,CubicBezierCurve3:Cm,EllipseCurve:rm,LineCurve:wm,LineCurve3:Tm,QuadraticBezierCurve:Em,QuadraticBezierCurve3:Dm,SplineCurve:Om}),Am=class extends nm{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new km[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new km[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},jm=class extends Am{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wm(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Em(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Sm(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Om([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new rm(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mm=class extends jm{constructor(e){super(e),this.uuid=lu(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new jm().fromJSON(n))}return this}};function Nm(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Pm(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Vm(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Im(a,o,n,s,c,l,0),o}function Pm(e,t,n,r,i){let a;if(i===dh(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ch(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ch(i/r|0,e[i],e[i+1],a);return a&&eh(a,a.next)&&(lh(a),a=a.next),a}function Fm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(eh(n,n.next)||$m(n.prev,n,n.next)===0)){if(lh(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Im(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Km(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Rm(e,r,i,a):Lm(e))t.push(c.i,e.i,l.i),lh(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=zm(Fm(e),t),Im(e,t,n,r,i,a,2)):o===2&&Bm(e,t,n,r,i,a):Im(Fm(e),t,n,r,i,a,1);break}}}function Lm(e){let t=e.prev,n=e,r=e.next;if($m(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Zm(i,s,a,c,o,l,m.x,m.y)&&$m(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rm(e,t,n,r){let i=e.prev,a=e,o=e.next;if($m(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Jm(p,m,t,n,r),v=Jm(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Zm(s,u,c,d,l,f,y.x,y.y)&&$m(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Zm(s,u,c,d,l,f,b.x,b.y)&&$m(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Zm(s,u,c,d,l,f,y.x,y.y)&&$m(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Zm(s,u,c,d,l,f,b.x,b.y)&&$m(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function zm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!eh(r,i)&&th(r,n,n.next,i)&&ah(r,i)&&ah(i,r)&&(t.push(r.i,n.i,i.i),lh(n),lh(n.next),n=e=i),n=n.next}while(n!==e);return Fm(n)}function Bm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Qm(o,e)){let s=sh(o,e);o=Fm(o,o.next),s=Fm(s,s.next),Im(o,t,n,r,i,a,0),Im(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Vm(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Pm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ym(o))}i.sort(Hm);for(let e=0;e<i.length;e++)n=Um(i[e],n);return n}function Hm(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Um(e,t){let n=Wm(e,t);if(!n)return t;let r=sh(n,e);return Fm(r,r.next),Fm(n,n.next)}function Wm(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(eh(e,n))return n;do{if(eh(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Xm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ah(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Gm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Gm(e,t){return $m(e.prev,e,t.prev)<0&&$m(t.next,e,e.next)<0}function Km(e,t,n,r){let i=e;do i.z===0&&(i.z=Jm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,qm(i)}function qm(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Jm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ym(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Xm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Zm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Xm(e,t,n,r,i,a,o,s)}function Qm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ih(e,t)&&(ah(e,t)&&ah(t,e)&&oh(e,t)&&($m(e.prev,e,t.prev)||$m(e,t.prev,t))||eh(e,t)&&$m(e.prev,e,e.next)>0&&$m(t.prev,t,t.next)>0)}function $m(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function eh(e,t){return e.x===t.x&&e.y===t.y}function th(e,t,n,r){let i=rh($m(e,t,n)),a=rh($m(e,t,r)),o=rh($m(n,r,e)),s=rh($m(n,r,t));return!!(i!==a&&o!==s||i===0&&nh(e,n,t)||a===0&&nh(e,r,t)||o===0&&nh(n,e,r)||s===0&&nh(n,t,r))}function nh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rh(e){return e>0?1:e<0?-1:0}function ih(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&th(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ah(e,t){return $m(e.prev,e,e.next)<0?$m(e,t,e.next)>=0&&$m(e,e.prev,t)>=0:$m(e,t,e.prev)<0||$m(e,e.next,t)<0}function oh(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function sh(e,t){let n=uh(e.i,e.x,e.y),r=uh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ch(e,t,n,r){let i=uh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function lh(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function uh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dh(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var fh=class{static triangulate(e,t,n=2){return Nm(e,t,n)}},ph=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];mh(e),hh(n,e);let a=e.length;t.forEach(mh);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,hh(n,t[e]);let o=fh.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function mh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function hh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var gh=class e extends Pf{constructor(e=new Mm([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Sf(r,3)),this.setAttribute(`uv`,new Sf(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?_h:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ph.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ph.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||eu(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=ph.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=ph.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];ce(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return vh(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new km[i.type]().fromJSON(i)),new e(r,t.options)}},_h={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function vh(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var yh=class e extends Yp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bh=class e extends Pf{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=uu(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Sf(a,3)),this.setAttribute(`uv`,new Sf(o,2)),this.setAttribute(`normal`,new Sf(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xh=class e extends Yp{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sh=class e extends Pf{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sf(p,3)),this.setAttribute(`normal`,new Sf(m,3)),this.setAttribute(`uv`,new Sf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ch=class e extends Pf{constructor(e=new Mm([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Sf(r,3)),this.setAttribute(`normal`,new Sf(i,3)),this.setAttribute(`uv`,new Sf(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ph.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ph.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ph.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return wh(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function wh(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Th=class e extends Pf{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sf(p,3)),this.setAttribute(`normal`,new Sf(m,3)),this.setAttribute(`uv`,new Sf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Eh=class e extends Pf{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Sf(c,3)),this.setAttribute(`normal`,new Sf(l,3)),this.setAttribute(`uv`,new Sf(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Dh=class e extends Pf{constructor(e=new Dm(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Sf(u,3)),this.setAttribute(`normal`,new Sf(d,3)),this.setAttribute(`uv`,new Sf(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new km[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Oh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ah(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ah(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function kh(e){let t={};for(let n=0;n<e.length;n++){let r=Oh(e[n]);for(let e in r)t[e]=r[e]}return t}function Ah(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function jh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Mh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bu.workingColorSpace}var Nh={clone:Oh,merge:kh},Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ih=class extends Bf{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Fh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oh(e.uniforms),this.uniformsGroups=jh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Zu().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Fu().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new nd().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lh=class extends Ih{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Rh=class extends Bf{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fd,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zh=class extends Rh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return uu(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tu(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tu(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Bh=class extends Bf{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fd,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vh=class extends Bf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=zl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hh=class extends Bf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Uh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Wh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Gh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Kh=class extends Gh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:i=e,o=2*t-n;break;case Rl:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ll:a=e,s=2*n-t;break;case Rl:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},qh=class extends Gh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Jh=class extends Gh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yh=class extends Gh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Qh(n,t,g,y,r);i[p]=Xh(x,o,_,b,m)}return i}};function Xh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Zh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Qh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Xh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Zh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var $h=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Uh(t,this.TimeBufferType),this.values=Uh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uh(e.times,Array),values:Uh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Wh(e.settings)&&(n.settings={inTangents:Uh(e.settings.inTangents,Array),outTangents:Uh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ml:t=this.InterpolantFactoryMethodDiscrete;break;case Nl:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break;case Fl:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ml;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Wh(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Wh(this.settings)&&(tg(this.settings.inTangents,e),tg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(eu(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(eu(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){eu(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){eu(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Jl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){eu(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pl,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Wh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function eg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}$h.prototype.ValueTypeName=``,$h.prototype.TimeBufferType=Float32Array,$h.prototype.ValueBufferType=Float32Array,$h.prototype.DefaultInterpolation=Nl;var ng=class extends $h{constructor(e,t,n){super(e,t,n)}};ng.prototype.ValueTypeName=`bool`,ng.prototype.ValueBufferType=Array,ng.prototype.DefaultInterpolation=Ml,ng.prototype.InterpolantFactoryMethodLinear=void 0,ng.prototype.InterpolantFactoryMethodSmooth=void 0;var rg=class extends $h{constructor(e,t,n,r){super(e,t,n,r)}};rg.prototype.ValueTypeName=`color`;var ig=class extends $h{constructor(e,t,n,r){super(e,t,n,r)}};ig.prototype.ValueTypeName=`number`;var ag=class extends Gh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Mu.slerpFlat(i,0,a,c-o,a,c,s);return i}},og=class extends $h{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ag(this.times,this.values,this.getValueSize(),e)}};og.prototype.ValueTypeName=`quaternion`,og.prototype.InterpolantFactoryMethodSmooth=void 0;var sg=class extends $h{constructor(e,t,n){super(e,t,n)}};sg.prototype.ValueTypeName=`string`,sg.prototype.ValueBufferType=Array,sg.prototype.DefaultInterpolation=Ml,sg.prototype.InterpolantFactoryMethodLinear=void 0,sg.prototype.InterpolantFactoryMethodSmooth=void 0;var cg=class extends $h{constructor(e,t,n,r){super(e,t,n,r)}};cg.prototype.ValueTypeName=`vector`;var lg={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ug(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ug(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ug(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var dg=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},fg=class{constructor(e){this.manager=e===void 0?dg:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fg.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var pg=new WeakMap,mg=class extends fg{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=lg.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=pg.get(a);e===void 0&&(e=[],pg.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Yl(`img`);function s(){l(),t&&t(this);let n=pg.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}pg.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),lg.remove(`image:${e}`);let n=pg.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}pg.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lg.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},hg=class extends fg{constructor(e){super(e)}load(e,t,n,r){let i=new Xu,a=new mg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},gg=class extends kd{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_g=class extends gg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(kd.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vg=new nd,yg=new q,bg=new q,xg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=Dc,this.map=null,this.mapPass=null,this.matrix=new nd,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yp,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Zu(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yg.setFromMatrixPosition(e.matrixWorld),t.position.copy(yg),bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sg=new q,Cg=new Mu,wg=new q,Tg=class extends kd{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new nd,this.projectionMatrix=new nd,this.projectionMatrixInverse=new nd,this.coordinateSystem=Kl,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sg,Cg,wg),wg.x===1&&wg.y===1&&wg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sg,Cg,wg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Sg,Cg,wg),wg.x===1&&wg.y===1&&wg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sg,Cg,wg.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Eg=new q,Dg=new K,Og=new K,kg=class extends Tg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(su*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cu*2*Math.atan(Math.tan(su*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Eg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Eg.x,Eg.y).multiplyScalar(-e/Eg.z),Eg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Eg.x,Eg.y).multiplyScalar(-e/Eg.z)}getViewSize(e,t){return this.getViewBounds(e,Dg,Og),t.subVectors(Og,Dg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(su*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ag=class extends xg{constructor(){super(new kg(90,1,.5,500)),this.isPointLightShadow=!0}},jg=class extends gg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ag}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mg=class extends Tg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ng=class extends xg{constructor(){super(new Mg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pg=class extends gg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(kd.DEFAULT_UP),this.updateMatrix(),this.target=new kd,this.shadow=new Ng}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Fg=-90,Ig=1,Lg=class extends kd{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kg(Fg,Ig,e,t);r.layers=this.layers,this.add(r);let i=new kg(Fg,Ig,e,t);i.layers=this.layers,this.add(i);let a=new kg(Fg,Ig,e,t);a.layers=this.layers,this.add(a);let o=new kg(Fg,Ig,e,t);o.layers=this.layers,this.add(o);let s=new kg(Fg,Ig,e,t);s.layers=this.layers,this.add(s);let c=new kg(Fg,Ig,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rg=class extends kg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zg=`\\[\\]\\.:\\/`,Bg=RegExp(`[\\[\\]\\.:\\/]`,`g`),Vg=`[^\\[\\]\\.:\\/]`,Hg=`[^`+zg.replace(`\\.`,``)+`]`,Ug=`((?:WC+[\\/:])*)`.replace(`WC`,Vg),Wg=`(WCOD+)?`.replace(`WCOD`,Hg),Gg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Vg),Kg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Vg),qg=RegExp(`^`+Ug+Wg+Gg+Kg+`$`),Jg=[`material`,`materials`,`bones`,`map`],Yg=class{constructor(e,t,n){let r=n||Xg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Bg,``)}static parseTrackName(e){let t=qg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Jg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){eu(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){eu(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){eu(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){eu(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){eu(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){eu(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){eu(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){eu(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){eu(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){eu(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xg.Composite=Yg,Xg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Xg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Xg.prototype.GetterByBindingType=[Xg.prototype._getValue_direct,Xg.prototype._getValue_array,Xg.prototype._getValue_arrayElement,Xg.prototype._getValue_toArray],Xg.prototype.SetterByBindingTypeAndVersioning=[[Xg.prototype._setValue_direct,Xg.prototype._setValue_direct_setNeedsUpdate,Xg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xg.prototype._setValue_array,Xg.prototype._setValue_array_setNeedsUpdate,Xg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xg.prototype._setValue_arrayElement,Xg.prototype._setValue_arrayElement_setNeedsUpdate,Xg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xg.prototype._setValue_fromArray,Xg.prototype._setValue_fromArray_setNeedsUpdate,Xg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zg=new nd,Qg=class{constructor(e,t,n=0,r=1/0){this.ray=new Gf(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):eu(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Zg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zg),this}intersectObject(e,t=!0,n=[]){return e_(e,this,n,t),n.sort($g),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)e_(e[r],this,n,t);return n.sort($g),n}};function $g(e,t){return e.distance-t.distance}function e_(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)e_(r[e],t,n,!0)}}var t_=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,W(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},n_=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=uu(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(uu(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function r_(e,t,n,r){let i=i_(r);switch(n){case Bc:return e*t;case Gc:case Kc:return e*t/i.components*i.byteLength;case qc:case Jc:return e*t*2/i.components*i.byteLength;case Vc:return e*t*3/i.components*i.byteLength;case Hc:case Yc:return e*t*4/i.components*i.byteLength;case Xc:case Zc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qc:case $c:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tl:case rl:return Math.max(e,16)*Math.max(t,8)/4;case el:case nl:return Math.max(e,8)*Math.max(t,8)/2;case il:case al:case sl:case cl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ol:case ll:case ul:case dl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Tl:case El:case Dl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ol:case kl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Al:case jl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function i_(e){switch(e){case Dc:case Oc:return{byteLength:1,components:1};case Ac:case kc:case Pc:return{byteLength:2,components:1};case Fc:case Ic:return{byteLength:2,components:4};case Mc:case jc:case Nc:return{byteLength:4,components:1};case Rc:case zc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function a_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function o_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var s_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fu},alphaMap:{value:null},alphaMapTransform:{value:new Fu},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fu}},envmap:{envMap:{value:null},envMapRotation:{value:new Fu},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fu}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fu}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fu},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fu},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fu},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fu}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fu}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fu}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fu},alphaTest:{value:0},uvTransform:{value:new Fu}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fu},alphaMap:{value:null},alphaMapTransform:{value:new Fu},alphaTest:{value:0}}},c_={basic:{uniforms:kh([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:s_.meshbasic_vert,fragmentShader:s_.meshbasic_frag},lambert:{uniforms:kh([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:s_.meshlambert_vert,fragmentShader:s_.meshlambert_frag},phong:{uniforms:kh([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:s_.meshphong_vert,fragmentShader:s_.meshphong_frag},standard:{uniforms:kh([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:s_.meshphysical_vert,fragmentShader:s_.meshphysical_frag},toon:{uniforms:kh([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new J(0)}}]),vertexShader:s_.meshtoon_vert,fragmentShader:s_.meshtoon_frag},matcap:{uniforms:kh([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:s_.meshmatcap_vert,fragmentShader:s_.meshmatcap_frag},points:{uniforms:kh([Q.points,Q.fog]),vertexShader:s_.points_vert,fragmentShader:s_.points_frag},dashed:{uniforms:kh([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:s_.linedashed_vert,fragmentShader:s_.linedashed_frag},depth:{uniforms:kh([Q.common,Q.displacementmap]),vertexShader:s_.depth_vert,fragmentShader:s_.depth_frag},normal:{uniforms:kh([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:s_.meshnormal_vert,fragmentShader:s_.meshnormal_frag},sprite:{uniforms:kh([Q.sprite,Q.fog]),vertexShader:s_.sprite_vert,fragmentShader:s_.sprite_frag},background:{uniforms:{uvTransform:{value:new Fu},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:s_.background_vert,fragmentShader:s_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fu}},vertexShader:s_.backgroundCube_vert,fragmentShader:s_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:s_.cube_vert,fragmentShader:s_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:s_.equirect_vert,fragmentShader:s_.equirect_frag},distance:{uniforms:kh([Q.common,Q.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:s_.distance_vert,fragmentShader:s_.distance_frag},shadow:{uniforms:kh([Q.lights,Q.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:s_.shadow_vert,fragmentShader:s_.shadow_frag}};c_.physical={uniforms:kh([c_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fu},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fu},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fu},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fu},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fu},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fu},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fu},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fu},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fu},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fu},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fu},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fu},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fu}}]),vertexShader:s_.meshphysical_vert,fragmentShader:s_.meshphysical_frag};var l_={r:0,b:0,g:0},u_=new nd,d_=new Fu;d_.set(-1,0,0,0,1,0,0,0,1);function f_(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new X(1,1,1),new Ih({name:`BackgroundCubeMaterial`,uniforms:Oh(c_.backgroundCube.uniforms),vertexShader:c_.backgroundCube.vertexShader,fragmentShader:c_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(d_),l.material.toneMapped=Bu.getTransfer(i.colorSpace)!==Ul,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new Sh(2,2),new Ih({name:`BackgroundMaterial`,uniforms:Oh(c_.background.uniforms),vertexShader:c_.background.vertexShader,fragmentShader:c_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Bu.getTransfer(i.colorSpace)!==Ul,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(l_,Mh(e)),n.buffers.color.setClear(l_.r,l_.g,l_.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function p_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function m_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function h_(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function g_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Rf,s=new Fu,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var __=class extends $u{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new X(5,5,5),i=new Ih({name:`CubemapFromEquirect`,uniforms:Oh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=wc),new Lg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},v_=256,y_=3,b_=20,x_=256,S_=16,C_=3,w_=new q,T_=new J,E_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lg(1,10,null),this._boxMesh=new Y(new X(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=w_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(T_));let h=new Lg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(v_,Du(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?v_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=D_(e,!1,!1),n=Math.log2(e)-y_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=D_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=N_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=M_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k_(),this._integrationMaterial=A_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/S_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-C_)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(x_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=j_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function D_(e,t,n){return new __(e,{minFilter:Ec,generateMipmaps:t,type:Pc,colorSpace:Vl,depthBuffer:n})}function O_(e,t,n){return new Ih({name:e,uniforms:t,vertexShader:s_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function k_(){return O_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function A_(){return O_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function j_(){return O_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function M_(){return O_(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function N_(){return O_(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new __(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function F_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tu(`WebGLRenderer: `+e+` extension not supported.`),t}}}function I_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?xf:bf)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function L_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function R_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:eu(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function z_(e,t,n){let r=new WeakMap,i=new Zu;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ed(h,p,m,u);g.type=Nc,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function B_(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var V_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function H_(e,t,n,r,i,a){let o=new $u(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Pf;u.setAttribute(`position`,new Sf([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sf([0,2,0,0,2,0],2));let d=new Lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new Mg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new $u(t,n,{type:Pc,depthBuffer:!1,stencilBuffer:!1}),c=new $u(t,n,{type:Pc,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Wp(t,n),a===!0&&(l.format=Wc,l.type=Lc)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Bu.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=V_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var U_=new Xu,W_=new Wp(1,1),G_=new Gp(1),K_=new ed,q_=new td,J_=new Hp,Y_=[],X_=[],Z_=new Float32Array(16),Q_=new Float32Array(9),$_=new Float32Array(4);function e1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Y_[i];if(a===void 0&&(a=new Float32Array(i),Y_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function t1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function n1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function r1(e,t){let n=X_[t];n===void 0&&(n=new Int32Array(t),X_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function i1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t1(n,t))return;e.uniform2fv(this.addr,t),n1(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(t1(n,t))return;e.uniform3fv(this.addr,t),n1(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t1(n,t))return;e.uniform4fv(this.addr,t),n1(n,t)}}function c1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),n1(n,t)}else{if(t1(n,r))return;$_.set(r),e.uniformMatrix2fv(this.addr,!1,$_),n1(n,r)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),n1(n,t)}else{if(t1(n,r))return;Q_.set(r),e.uniformMatrix3fv(this.addr,!1,Q_),n1(n,r)}}function u1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),n1(n,t)}else{if(t1(n,r))return;Z_.set(r),e.uniformMatrix4fv(this.addr,!1,Z_),n1(n,r)}}function d1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t1(n,t))return;e.uniform2iv(this.addr,t),n1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t1(n,t))return;e.uniform3iv(this.addr,t),n1(n,t)}}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t1(n,t))return;e.uniform4iv(this.addr,t),n1(n,t)}}function h1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t1(n,t))return;e.uniform2uiv(this.addr,t),n1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t1(n,t))return;e.uniform3uiv(this.addr,t),n1(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t1(n,t))return;e.uniform4uiv(this.addr,t),n1(n,t)}}function y1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function b1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?y1(W_):U_,n.setTexture2D(t||a,i)}function x1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||q_,i)}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?y1(G_):J_,n.setTextureCube(t||a,i)}function C1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||K_,i)}function w1(e){switch(e){case 5126:return i1;case 35664:return a1;case 35665:return o1;case 35666:return s1;case 35674:return c1;case 35675:return l1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return h1;case 36294:return g1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return C1}}function T1(e,t){e.uniform1fv(this.addr,t)}function E1(e,t){let n=e1(t,this.size,2);e.uniform2fv(this.addr,n)}function D1(e,t){let n=e1(t,this.size,3);e.uniform3fv(this.addr,n)}function O1(e,t){let n=e1(t,this.size,4);e.uniform4fv(this.addr,n)}function k1(e,t){let n=e1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function A1(e,t){let n=e1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function j1(e,t){let n=e1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function M1(e,t){e.uniform1iv(this.addr,t)}function N1(e,t){e.uniform2iv(this.addr,t)}function P1(e,t){e.uniform3iv(this.addr,t)}function F1(e,t){e.uniform4iv(this.addr,t)}function I1(e,t){e.uniform1uiv(this.addr,t)}function L1(e,t){e.uniform2uiv(this.addr,t)}function R1(e,t){e.uniform3uiv(this.addr,t)}function z1(e,t){e.uniform4uiv(this.addr,t)}function B1(e,t,n){let r=this.cache,i=t.length,a=r1(n,i);t1(r,a)||(e.uniform1iv(this.addr,a),n1(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?y1(W_):U_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function V1(e,t,n){let r=this.cache,i=t.length,a=r1(n,i);t1(r,a)||(e.uniform1iv(this.addr,a),n1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||q_,a[e])}function H1(e,t,n){let r=this.cache,i=t.length,a=r1(n,i);t1(r,a)||(e.uniform1iv(this.addr,a),n1(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?y1(G_):J_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function U1(e,t,n){let r=this.cache,i=t.length,a=r1(n,i);t1(r,a)||(e.uniform1iv(this.addr,a),n1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||K_,a[e])}function W1(e){switch(e){case 5126:return T1;case 35664:return E1;case 35665:return D1;case 35666:return O1;case 35674:return k1;case 35675:return A1;case 35676:return j1;case 5124:case 35670:return M1;case 35667:case 35671:return N1;case 35668:case 35672:return P1;case 35669:case 35673:return F1;case 5125:return I1;case 36294:return L1;case 36295:return R1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return U1}}var G1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w1(t.type)}},K1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W1(t.type)}},q1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},J1=/(\w+)(\])?(\[|\.)?/g;function Y1(e,t){e.seq.push(t),e.map[t.id]=t}function X1(e,t,n){let r=e.name,i=r.length;for(J1.lastIndex=0;;){let a=J1.exec(r),o=J1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Y1(n,l===void 0?new G1(s,e,t):new K1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new q1(s),Y1(n,e)),n=e}}}var Z1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);X1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Q1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var $1=37297,e0=0;function t0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var n0=new Fu;function r0(e){Bu._getMatrix(n0,Bu.workingColorSpace,e);let t=`mat3( ${n0.elements.map(e=>e.toFixed(4))} )`;switch(Bu.getTransfer(e)){case Hl:return[t,`LinearTransferOETF`];case Ul:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function i0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+t0(e.getShaderSource(t),r)}return i}function a0(e,t){let n=r0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var o0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function s0(e,t){let n=o0[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var c0=new q;function l0(){return Bu.getLuminanceCoefficients(c0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c0.x.toFixed(4)}, ${c0.y.toFixed(4)}, ${c0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function u0(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p0).join(`
`)}function d0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function f0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function p0(e){return e!==``}function m0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _0(e){return e.replace(g0,v0)}function v0(e,t){let n=s_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _0(n)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(e){return e.replace(y0,x0)}function x0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function S0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var C0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function w0(e){return C0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var T0={302:`ENVMAP_MODE_REFRACTION`};function E0(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:T0[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var D0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function O0(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:D0[e.combine]||`ENVMAP_BLENDING_NONE`}function k0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=w0(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=E0(n),d=O0(n),f=u0(n),p=d0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p0).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p0).join(`
`),g.length>0&&(g+=`
`)):(h=[S0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p0).join(`
`),g=[S0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:s_.tonemapping_pars_fragment,n.toneMapping===0?``:s0(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,s_.colorspace_pars_fragment,a0(`linearToOutputTexel`,n.outputColorSpace),l0(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p0).join(`
`)),o=_0(o),o=m0(o,n),o=h0(o,n),s=_0(s),s=m0(s,n),s=h0(s,n),o=b0(o),s=b0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Q1(i,i.VERTEX_SHADER,v),x=Q1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=i0(i,b,`vertex`),n=i0(i,x,`fragment`);eu(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Z1(i,m),w=f0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,$1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var A0=0,j0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new M0(e),t.set(e,n)),n}},M0=class{constructor(e){this.id=A0++,this.code=e,this.usedTimes=0}};function N0(e){return e===1030||e===37490||e===36285}function P0(e,t,n,r,i,a){let o=new pd,s=new j0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=c_[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,F=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=de&&!!i.anisotropyMap,ye=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,I=fe&&!!i.clearcoatRoughnessMap,xe=pe&&!!i.diffuseRoughnessMap,L=F&&!!i.iridescenceMap,Se=F&&!!i.iridescenceThicknessMap,Ce=ge&&!!i.sheenColorMap,we=ge&&!!i.sheenRoughnessMap,R=!!i.specularMap,Te=!!i.specularColorMap,z=!!i.specularIntensityMap,Ee=_e&&!!i.transmissionMap,De=_e&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bu.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Pe.length-1:null,envMapSize:re?Pe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&N0(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ve,clearcoat:fe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:I,diffuseRoughness:pe,diffuseRoughnessMap:xe,dispersion:me,retroreflection:he,iridescence:F,iridescenceMap:L,iridescenceThicknessMap:Se,sheen:ge,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:R,specularColorMap:Te,specularIntensityMap:z,transmission:_e,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:L&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:R&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Bu.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Bu.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=c_[t];n=Nh.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new k0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function F0(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function I0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function L0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function R0(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||I0),r.length>1&&r.sort(t||L0),i.length>1&&i.sort(t||L0)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function z0(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new R0,e.set(t,[i])):n>=r.length?(i=new R0,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function B0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new J};break;case`SpotLight`:n={position:new q,direction:new q,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function V0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var H0=0;function U0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function W0(e){let t=new B0,n=V0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new nd,o=new nd;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(U0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=H0++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function G0(e){let t=new W0(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function K0(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new G0(e),t.set(n,[a])):r>=i.length?(a=new G0(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Y0=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],X0=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Z0=new nd,Q0=new q,$0=new q;function ev(e,t,n){let r=new yp,i=new K,a=new K,o=new Zu,s=new Vh,c=new Hh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ih({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:q0,fragmentShader:J0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Pf;m.setAttribute(`position`,new yf(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new $u(i.x,i.y,{format:qc,type:Pc,minFilter:wc,magFilter:wc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Wp(i.x,i.y,Nc),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Uc,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xc,d.map.depthTexture.magFilter=xc}else l.isPointLight?(d.map=new __(i.x),d.map.depthTexture=new Gp(i.x,Mc)):(d.map=new $u(i.x,i.y),d.map.depthTexture=new Wp(i.x,i.y,Mc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Uc,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=wc,d.map.depthTexture.magFilter=wc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xc,d.map.depthTexture.magFilter=xc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Q0.setFromMatrixPosition(l.matrixWorld),e.position.copy(Q0),$0.copy(e.position),$0.add(Y0[t]),e.up.copy(X0[t]),e.lookAt($0),e.updateMatrixWorld(),n.makeTranslation(-Q0.x,-Q0.y,-Q0.z),Z0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Z0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new $u(i.x,i.y,{format:qc,type:Pc}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function tv(e,t){function n(){let t=!1,n=new Zu,r=null,i=new Zu(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ru[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Zu().fromArray(ie),se=new Zu().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),P(e.CULL_FACE),F(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:eu(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:eu(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:eu(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:eu(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(M&&e.lineWidth(t),k=t)}function be(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function I(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function L(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Se(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function R(){try{e.texSubImage2D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){eu(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Pe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:F,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:I,activeTexture:xe,bindTexture:L,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:ke,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:De,texStorage3D:Oe,texSubImage2D:R,texSubImage3D:Te,compressedTexSubImage2D:z,compressedTexSubImage3D:Ee,scissor:Ne,viewport:Pe,reset:Le}}function nv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Yl(`canvas`)}function v(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Hl:Bu.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&ve(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[vc]:e.REPEAT,[yc]:e.CLAMP_TO_EDGE,[bc]:e.MIRRORED_REPEAT},ae={[xc]:e.NEAREST,[Sc]:e.NEAREST_MIPMAP_NEAREST,[Cc]:e.NEAREST_MIPMAP_LINEAR,[wc]:e.LINEAR,[Tc]:e.LINEAR_MIPMAP_NEAREST,[Ec]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Bu.getPrimaries(Bu.workingColorSpace),r=o.colorSpace===``?null:Bu.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ye(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Wc,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&P(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=r_(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=r_(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=be(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=be(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Bu.getPrimaries(Bu.workingColorSpace),r=o.colorSpace===``?null:Bu.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Wc,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let F=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Bu.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):eu(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(F.length=0,F.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&F.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,F))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function rv(e,t){function n(n,r=``){let i,a=Bu.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ov=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ih({vertexShader:iv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new Sh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sv=class extends iu{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ov,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new kg;T.viewport=new Zu;let E=new kg;E.viewport=new Zu;let D=[T,E],O=new Rg,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Md,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Md,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Md,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Wc:Uc,a=_.stencil?Lc:Mc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new $u(d.textureWidth,d.textureHeight,{format:Hc,type:Dc,depthTexture:new Wp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $u(f.framebufferWidth,f.framebufferHeight,{format:Hc,type:Dc,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cu*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new kg,o.layers.enable(n),o.viewport=new Zu,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Kp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new a_;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},cv=new nd,lv=new Fu;lv.set(-1,0,0,0,1,0,0,0,1);function uv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Mh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(lv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function dv(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pv=null;function mv(){return pv===null&&(pv=new op(fv,16,16,qc,Pc),pv.name=`DFG_LUT`,pv.minFilter=wc,pv.magFilter=wc,pv.wrapS=yc,pv.wrapT=yc,pv.generateMipmaps=!1,pv.needsUpdate=!0),pv}var hv=class{constructor(e={}){let{canvas:t=Xl(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Dc}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Yc,Jc,Kc]),g=new Set([Dc,Mc,Ac,Lc,Fc,Ic]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Bl;let j=0,ee=0,M=null,N=-1,te=null,ne=new Zu,re=new Zu,ie=null,ae=new J(0),oe=0,se=t.width,ce=t.height,le=1,P=null,ue=null,de=new Zu(0,0,se,ce),fe=new Zu(0,0,se,ce),pe=!1,me=new yp,he=new xp,F=!1,ge=!1,_e=new nd,ve=new q,ye=new Zu,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function xe(){return M===null?le:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ke,!1),t.addEventListener(`webglcontextrestored`,qe,!1),t.addEventListener(`webglcontextcreationerror`,Je,!1),L===null){let t=`webgl2`;if(L=Se(t,e),L===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}We()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),eu(`WebGLRenderer: `+e.message),e}function We(){Ce=new F_(L),Ce.init(),Ve=new rv(L,Ce),we=new h_(L,Ce,e,Ve),R=new tv(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new R_(L),z=new F0,Ee=new nv(L,Ce,R,z,we,Ve,Te),De=new P_(T),Oe=new o_(L),He=new p_(L,Oe),ke=new I_(L,Oe,Te,He),Ae=new B_(L,ke,Oe,He,Te),Re=new z_(L,we,Ee),Fe=new g_(z),je=new P0(T,De,Ce,we,He,Fe),Me=new uv(T,z),Ne=new z0,Pe=new K0(Ce),Le=new f_(T,De,R,Ae,p,s),Ie=new ev(T,Ae,we),Ue=new dv(L,Te,we,R),ze=new m_(L,Ce,Te),Be=new L_(L,Ce,Te),Te.programs=je.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=Ne,T.shadowMap=Ie,T.state=R,T.info=Te}m!==1009&&(w=new H_(m,t.width,t.height,o,r,i));let Ge=new sv(T,L);this.xr=Ge,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){Ge.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)eu(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),R.viewport(ne.copy(de).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),R.scissor(re.copy(fe).multiplyScalar(xe()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){R.setScissorTest(pe=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Le.getClearColor(),r=Le.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),Le.dispose(),Ne.dispose(),Pe.dispose(),Ee.dispose(),z.dispose(),De.dispose(),Ae.dispose(),ke.dispose(),He.dispose(),Ue.dispose(),je.dispose(),Ge.dispose(),Ge.removeEventListener(`sessionstart`,tt),Ge.removeEventListener(`sessionend`,nt),rt.stop()};function Ke(e){e.preventDefault(),Ql(`WebGLRenderer: Context Lost.`),E=!0}function qe(){Ql(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=Ie.enabled,n=Ie.autoUpdate,r=Ie.needsUpdate,i=Ie.type;We(),Te.autoReset=e,Ie.enabled=t,Ie.autoUpdate=n,Ie.needsUpdate=r,Ie.type=i}function Je(e){eu(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ye(e){let t=e.target;t.removeEventListener(`dispose`,Ye),Xe(t)}function Xe(e){Ze(e),z.remove(e)}function Ze(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;He.setup(i,r,s,n,c);let h,g=ze;if(c!==null&&(h=Oe.get(c),g=Be,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Oe.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Qe(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),F===!0&&Fe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ut(e,t,r),e.side=0,e.needsUpdate=!0,ut(e,t,r),e.side=2):ut(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Pe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,F=Fe.init(this.clippingPlanes,ge),F===!0&&Fe.setGlobalState(this.clippingPlanes,t),D!==null&&Ie.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Qe(o,n,t,e),r.add(o)}else Qe(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let $e=null;function et(e){$e&&$e(e)}function tt(){rt.stop()}function nt(){rt.start()}let rt=new a_;rt.setAnimationLoop(et),typeof self<`u`&&rt.setContext(self),this.setAnimationLoop=function(e){$e=e,Ge.setAnimationLoop(e),e===null?rt.stop():rt.start()},Ge.addEventListener(`sessionstart`,tt),Ge.addEventListener(`sessionend`,nt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){eu(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ge.enabled===!0&&Ge.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(t),t=Ge.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Pe.get(e,C.length),x.init(t),x.state.textureUnits=Ee.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(_e,Kl,t.reversedDepth),ge=this.localClippingEnabled,F=Fe.init(this.clippingPlanes,ge),b=Ne.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ge.enabled===!0&&Ge.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&it(e,t,-1/0,T.sortObjects)}it(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(P,ue),I=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,I&&Le.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),F===!0&&Fe.beginShadows();let i=x.state.shadowsArray;if(Ie.render(i,e,t),F===!0&&Fe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ot(n,r,e,i[t]);I&&Le.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];at(b,e,n,n.viewport)}}else r.length>0&&ot(n,r,e,t),I&&Le.render(e),at(b,e,t)}M!==null&&ee===0&&(Ee.updateMultisampleRenderTarget(M),Ee.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),He.resetDefaultState(),N=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],Ee.setTextureUnits(x.state.textureUnits),F===!0&&Fe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function it(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=Ae.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ae.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)it(i[e],t,n,r)}function at(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),F===!0&&Fe.setGlobalState(T.clippingPlanes,n),r&&R.viewport(ne.copy(r)),i.length>0&&st(i,t,n),a.length>0&&st(a,t,n),o.length>0&&st(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new $u(1,1,{generateMipmaps:!0,type:e?Pc:Dc,minFilter:Ec,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bu.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),I&&Le.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),F===!0&&Fe.setGlobalState(T.clippingPlanes,r),st(e,n,r),Ee.updateMultisampleRenderTarget(a),Ee.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ee.updateMultisampleRenderTarget(a),Ee.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function st(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ct(o,t,n,s,l,c)}}function ct(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function lt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ut(e,t,n){t.isScene!==!0&&(t=be);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=De.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ye),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pt(e,s),d}else s.uniforms=je.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Fe.uniform),pt(e,s),r.needsLights=gt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=lt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dt(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ut(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ft(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Z1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mt(e,t,n,r,i){t.isScene!==!0&&(t=be),Ee.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Bu.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=De.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(F===!0&&(ge===!0||e!==te)){let t=e===te&&r.id===N;Fe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Fe.numPlanes||v.numIntersection!==Fe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===lt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dt(r,t,i,s,h):ut(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==N&&(N=r.id,O=!0),E||te!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,ve.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,Ee),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,Ee),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,Ee),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,Ee)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,Ee))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,Ee),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,Ee),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,Ee));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Re.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=mv()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ht(j,k),a&&r.fog===!0&&Me.refreshFogUniforms(j,a),Me.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Z1.upload(L,ft(v),j,Ee)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Z1.upload(L,ft(v),j,Ee),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ue.update(n,w),Ue.bind(n,w)}}return w}function ht(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function gt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,R.viewport(ne),R.scissor(re),R.setScissorTest(ie),N=-1;return}if(o.__webglFramebuffer===void 0)Ee.setupRenderTarget(e);else if(o.__hasExternalTextures)Ee.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ee.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ee.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(de).multiplyScalar(le).floor(),re.copy(fe).multiplyScalar(le).floor(),ie=pe;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ne),R.scissor(re),R.setScissorTest(ie),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}N=-1};function _t(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){eu(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=_t(o);if(u.__formatReadable===!1){eu(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){eu(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Ve.convert(c),Ve.convert(l),a)}finally{let e=M===null?null:z.get(M).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=_t(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Ve.convert(l),Ve.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=M===null?null:z.get(M).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await nu(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ee.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ve.convert(t.format),_=Ve.convert(t.type),v;t.isData3DTexture?(Ee.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ee.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Ee.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&Ee.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ee.setTextureCube(e,0):e.isData3DTexture?Ee.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ee.setTexture2DArray(e,0):Ee.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,R.reset(),He.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Kl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bu._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bu._getUnpackColorSpace()}},gv=class extends zd{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new X;e.deleteAttribute(`uv`);let t=new Rh({side:1}),n=new Rh,r=new jg(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Y(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new hp(e,n,6),o=new kd;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Y(e,_v(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Y(e,_v(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Y(e,_v(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Y(e,_v(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Y(e,_v(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Y(e,_v(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _v(e){return new Bh({color:0,emissive:0xffffff,emissiveIntensity:e})}var vv=`/lucas-pauzies/assets/stone_masonry_albedo_1796053302371-BwNQjNgR.jpg`,yv=`/lucas-pauzies/assets/ancient_bark_albedo_1796053304205-CkMyVfmR.jpg`,bv=`/lucas-pauzies/assets/forged_metal_albedo_1796053304961-Cdp3jl04.jpg`,xv=`/lucas-pauzies/assets/mossy_meadow_albedo_1796060768644-ABfdE7V9.jpg`,Sv=`/lucas-pauzies/assets/pine_foliage_albedo_1796060770242-2oSw0EL_.jpg`,Cv=`/lucas-pauzies/assets/oak_foliage_albedo_1796060770189-Y5zMGRrB.jpg`,wv=`/lucas-pauzies/assets/oak_branch_sprig_1796062549924-mc4nlwng.jpg`,Tv=`/lucas-pauzies/assets/pine_branch_sprig_1796062552306-Ql-4yAlN.jpg`,Ev=`/lucas-pauzies/assets/alpine_cliff_rock_1796082315062-D_c4ioqf.jpg`;function Dv(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function Ov(e,t,n,r,i,a){let o=t.width,s=document.createElement(`canvas`);s.width=o,s.height=o;let c=s.getContext(`2d`);c.drawImage(e,0,0,o,o);let l=c.getImageData(0,0,o,o).data,u=new Float32Array(o*o);for(let e=0;e<o*o;e++){let t=l[e*4]/255,n=l[e*4+1]/255,r=l[e*4+2]/255;u[e]=t*.299+n*.587+r*.114}let d=t.getContext(`2d`),f=d.createImageData(o,o),p=f.data,m=n.getContext(`2d`),h=m.createImageData(o,o),g=h.data,_=(e,t)=>{let n=(e+o)%o,r=(t+o)%o;return u[r*o+n]};for(let e=0;e<o;e++)for(let t=0;t<o;t++){let n=(e*o+t)*4,s=_(t-1,e-1),c=_(t,e-1),l=_(t+1,e-1),u=_(t-1,e),d=_(t,e),f=_(t+1,e),m=_(t-1,e+1),h=_(t,e+1),v=_(t+1,e+1),y=(l+2*f+v-(s+2*u+m))*r,b=(m+2*h+v-(s+2*c+l))*r,x=1/Math.hypot(y,b,1);p[n]=Math.round((-y*x*.5+.5)*255),p[n+1]=Math.round((-b*x*.5+.5)*255),p[n+2]=Math.round((x*.5+.5)*255),p[n+3]=255;let S=Math.round(G.clamp(a-d*(a-i),0,1)*255);g[n]=S,g[n+1]=S,g[n+2]=S,g[n+3]=255}d.putImageData(f,0,0),m.putImageData(h,0,0)}function kv(e,t=512){let n=document.createElement(`canvas`);n.width=t,n.height=t;let r=n.getContext(`2d`);return r.fillStyle=e,r.fillRect(0,0,t,t),n}function Av(e,t,n,r,i,a,o,s,c){let l=kv(`rgb(128,128,255)`,512),u=kv(`rgb(195,195,195)`,512),d=new Up(l);d.wrapS=vc,d.wrapT=vc,d.repeat.set(n,r),d.anisotropy=i;let f=new Up(u);f.wrapS=vc,f.wrapT=vc,f.repeat.set(n,r),f.anisotropy=i;let p=e.load(t,e=>{let t=e.image;t&&t.width>0&&(Ov(t,l,u,a,o,s),d.needsUpdate=!0,f.needsUpdate=!0)});return p.colorSpace=Bl,p.wrapS=vc,p.wrapT=vc,p.repeat.set(n,r),p.anisotropy=i,c.push(p,d,f),{albedo:p,normal:d,roughness:f}}function jv(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=512,a.height=512;let o=a.getContext(`2d`);o.clearRect(0,0,512,512),o.strokeStyle=`#3b2c1e`,o.lineWidth=8,o.beginPath(),o.moveTo(256,491.52),o.lineTo(256,92.16),o.stroke(),o.fillStyle=`rgb(${n[0]}, ${n[1]}, ${n[2]})`;for(let e=0;e<14;e++){let t=e/13,n=512*(.5+Math.sin(e*2.1)*(.28-t*.12)),r=512*(.82-t*.68);o.beginPath(),o.ellipse(n,r,42,24,e%2==0?-.5:.5,0,Math.PI*2),o.fill()}let s=kv(`rgb(128,128,255)`,512),c=new Up(a);c.colorSpace=Bl,c.anisotropy=t;let l=new Up(s);l.anisotropy=t;let u=new Image;return u.onload=()=>{let e=a.getContext(`2d`);e.clearRect(0,0,512,512),e.drawImage(u,0,0,512,512);let t=e.getImageData(0,0,512,512),i=t.data,o=262144,d=new Float32Array(o),f=new Uint8Array(o);for(let e=0;e<o;e++){let t=e*4,r=i[t],a=i[t+1],o=i[t+2],s=Math.max(r,a,o),c=Math.min(r,a,o),l=s-c,u=1;if(c>214&&l<38&&(u=1-G.clamp((c-214)/28,0,1)*G.clamp((38-l)/22,0,1)),u<=.05)f[e]=0,i[t]=n[0],i[t+1]=n[1],i[t+2]=n[2],i[t+3]=0,d[e]=.35;else{if(u<.99){let e=1/Math.max(.22,u);i[t]=Math.round(G.clamp((r-(1-u)*255)*e,0,255)),i[t+1]=Math.round(G.clamp((a-(1-u)*255)*e,0,255)),i[t+2]=Math.round(G.clamp((o-(1-u)*255)*e,0,255))}let n=Math.round(G.clamp(u,0,1)*255);f[e]=n,i[t+3]=n,d[e]=(i[t]*.299+i[t+1]*.587+i[t+2]*.114)/255}}let p=new Uint8Array(o);for(let e=0;e<o;e++)f[e]>28&&(p[e]=1);for(let e=0;e<3;e++){let e=new Uint8Array(p);for(let t=1;t<511;t++)for(let n=1;n<511;n++){let r=t*512+n;if(p[r])continue;let a=0,o=0,s=0,c=0,l=[r-1,r+1,r-512,r+512];for(let e=0;e<4;e++){let t=l[e];if(p[t]){let e=t*4;a+=i[e],o+=i[e+1],s+=i[e+2],c++}}if(c>0){let t=r*4;i[t]=Math.round(a/c),i[t+1]=Math.round(o/c),i[t+2]=Math.round(s/c),e[r]=1}}p.set(e)}e.putImageData(t,0,0);let m=s.getContext(`2d`),h=m.createImageData(512,512),g=h.data,_=(e,t)=>d[G.clamp(t,0,511)*512+G.clamp(e,0,511)];for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=e*512+t,i=n*4;if(f[n]<16){g[i]=128,g[i+1]=128,g[i+2]=255,g[i+3]=255;continue}let a=_(t-1,e-1),o=_(t,e-1),s=_(t+1,e-1),c=_(t-1,e),l=_(t+1,e),u=_(t-1,e+1),d=_(t,e+1),p=_(t+1,e+1),m=(s+2*l+p-(a+2*c+u))*r,h=(u+2*d+p-(a+2*o+s))*r,v=1/Math.hypot(m,h,1);g[i]=Math.round((-m*v*.5+.5)*255),g[i+1]=Math.round((-h*v*.5+.5)*255),g[i+2]=Math.round((v*.5+.5)*255),g[i+3]=255}m.putImageData(h,0,0),c.needsUpdate=!0,l.needsUpdate=!0},u.src=e,i.push(c,l),{albedo:c,normal:l}}function Mv(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=Dv(44109);t.clearRect(0,0,256,256);for(let e=0;e<11;e++){let r=e/11*Math.PI*2+(n()-.5)*.28,i=72+n()*44,a=128+Math.cos(r)*i,o=128+Math.sin(r)*i;t.strokeStyle=`#2d241b`,t.lineWidth=3.2,t.lineCap=`round`,t.beginPath(),t.moveTo(128,128),t.lineTo(a,o),t.stroke();for(let e=0;e<34;e++){let i=.12+e/34*.88,s=128+(a-128)*i,c=128+(o-128)*i;for(let e of[-1,1]){let a=r+e*(.55+n()*.55),o=(15+n()*19)*(1.12-i*.42),l=Math.floor(42+i*34+n()*20);t.strokeStyle=`rgb(${Math.floor(20+i*18+n()*10)}, ${l}, ${Math.floor(26+i*14+n()*10)})`,t.lineWidth=2+n()*1.1,t.beginPath(),t.moveTo(s,c),t.lineTo(s+Math.cos(a)*o,c+Math.sin(a)*o),t.stroke()}}}let r=new Up(e);return r.colorSpace=Bl,r.needsUpdate=!0,r}function Nv(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=Dv(88721);t.clearRect(0,0,256,256);let r=[`#d6a03b`,`#b56e28`,`#8d431b`,`#5d7c30`,`#486827`,`#e0b84f`];for(let e=0;e<42;e++){let e=n()**.65*86,i=n()*Math.PI*2,a=128+Math.cos(i)*e,o=128+Math.sin(i)*e,s=n()*Math.PI*2,c=.58+n()*.65;t.save(),t.translate(a,o),t.rotate(s),t.scale(c,c),t.fillStyle=r[Math.floor(n()*r.length)],t.beginPath(),t.moveTo(0,22),t.bezierCurveTo(-12,14,-18,4,-10,-4),t.bezierCurveTo(-20,-10,-14,-22,0,-26),t.bezierCurveTo(14,-22,20,-10,10,-4),t.bezierCurveTo(18,4,12,14,0,22),t.closePath(),t.fill(),t.strokeStyle=`rgba(28, 16, 8, 0.45)`,t.lineWidth=1.4,t.stroke(),t.strokeStyle=`rgba(255, 228, 156, 0.35)`,t.lineWidth=1.1,t.beginPath(),t.moveTo(0,20),t.lineTo(0,-20),t.stroke(),t.restore()}let i=new Up(e);return i.colorSpace=Bl,i.needsUpdate=!0,i}function Pv(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128),t.save(),t.translate(64,64);let n=t.createLinearGradient(0,-54,0,54);n.addColorStop(0,`#e8bc52`),n.addColorStop(.5,`#c47428`),n.addColorStop(1,`#753112`),t.fillStyle=n,t.beginPath(),t.moveTo(0,54),t.bezierCurveTo(-9,46,-16,38,-12,31),t.bezierCurveTo(-28,28,-36,17,-22,9),t.bezierCurveTo(-41,4,-44,-11,-24,-16),t.bezierCurveTo(-37,-26,-31,-41,-13,-38),t.bezierCurveTo(-12,-51,0,-58,0,-58),t.bezierCurveTo(0,-58,12,-51,13,-38),t.bezierCurveTo(31,-41,37,-26,24,-16),t.bezierCurveTo(44,-11,41,4,22,9),t.bezierCurveTo(36,17,28,28,12,31),t.bezierCurveTo(16,38,9,46,0,54),t.closePath(),t.fill(),t.strokeStyle=`rgba(34, 15, 6, 0.55)`,t.lineWidth=1.6,t.stroke(),t.strokeStyle=`rgba(255, 232, 168, 0.45)`,t.lineWidth=1.8,t.beginPath(),t.moveTo(0,60),t.lineTo(0,-50),t.stroke(),t.restore();let r=new Up(e);return r.colorSpace=Bl,r.needsUpdate=!0,r}function Fv(){let e=document.createElement(`canvas`);e.width=192,e.height=256;let t=e.getContext(`2d`),n=Dv(51932);t.clearRect(0,0,192,256);let r=t.createLinearGradient(0,0,192,256);r.addColorStop(0,`#d8c298`),r.addColorStop(.55,`#b89a6c`),r.addColorStop(1,`#8c6e46`),t.fillStyle=r,t.fillRect(12,12,168,232),t.strokeStyle=`rgba(62, 38, 16, 0.85)`,t.lineWidth=3,t.strokeRect(12,12,168,232),t.strokeStyle=`rgba(155, 110, 38, 0.78)`,t.lineWidth=1.6,t.strokeRect(22,22,148,212),t.strokeStyle=`rgba(110, 62, 18, 0.82)`,t.beginPath(),t.arc(96,62,20,0,Math.PI*2),t.stroke();for(let e=0;e<8;e++){let n=e/8*Math.PI*2;t.beginPath(),t.moveTo(96,62),t.lineTo(96+Math.cos(n)*19,62+Math.sin(n)*19),t.stroke()}t.strokeStyle=`rgba(46, 28, 14, 0.72)`,t.lineWidth=1.8;for(let e=0;e<10;e++){let r=98+e*12,i=32,a=158-(e===9?40:n()*14);for(;i<a;){let e=10+n()*24;t.beginPath(),t.moveTo(i,r),t.lineTo(Math.min(a,i+e),r+(n()-.5)*2),t.stroke(),i+=e+6}}t.fillStyle=`#7c1a1a`,t.beginPath(),t.arc(152,218,10,0,Math.PI*2),t.fill();let i=new Up(e);return i.colorSpace=Bl,i.needsUpdate=!0,i}function Iv(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,256,256);let n=t.createRadialGradient(128,128,8,128,128,118);n.addColorStop(0,`#fff2c4`),n.addColorStop(.45,`#f2a841`),n.addColorStop(.82,`#a84718`),n.addColorStop(1,`#26140c`),t.fillStyle=n,t.beginPath(),t.arc(128,128,118,0,Math.PI*2),t.fill(),t.strokeStyle=`#1b1614`,t.lineWidth=5,t.beginPath(),t.arc(128,128,116,0,Math.PI*2),t.stroke(),t.lineWidth=3.5,t.beginPath(),t.arc(128,128,74,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(128,128,32,0,Math.PI*2),t.stroke();for(let e=0;e<12;e++){let n=e/12*Math.PI*2;t.beginPath(),t.moveTo(128+Math.cos(n)*32,128+Math.sin(n)*32),t.lineTo(128+Math.cos(n)*116,128+Math.sin(n)*116),t.stroke();let r=128+Math.cos(n+Math.PI/12)*94,i=128+Math.sin(n+Math.PI/12)*94;t.beginPath(),t.arc(r,i,14,0,Math.PI*2),t.stroke()}let r=new Up(e);return r.colorSpace=Bl,r.needsUpdate=!0,r}function Lv(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,256,256),t.strokeStyle=`#ffffff`,t.shadowColor=`#ffffff`,t.shadowBlur=8,t.lineWidth=2.6,t.beginPath(),t.arc(128,128,110,0,Math.PI*2),t.stroke(),t.lineWidth=1.6,t.beginPath(),t.arc(128,128,86,0,Math.PI*2),t.stroke(),t.lineWidth=2.2;for(let e=0;e<18;e++){let n=e/18*Math.PI*2;t.save(),t.translate(128+Math.cos(n)*98,128+Math.sin(n)*98),t.rotate(n+Math.PI/2),t.beginPath(),t.moveTo(0,-7),t.lineTo(0,7),e%3==0?(t.moveTo(-4,-3),t.lineTo(4,2)):e%3==1?(t.moveTo(0,-6),t.lineTo(5,0),t.lineTo(0,5)):(t.moveTo(-4,4),t.lineTo(0,-5),t.lineTo(4,4)),t.stroke(),t.restore()}let n=new Up(e);return n.colorSpace=Bl,n.needsUpdate=!0,n}function Rv(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,256,256);let n=t.createLinearGradient(128,248,128,14);n.addColorStop(0,`#3e4a22`),n.addColorStop(.6,`#58722d`),n.addColorStop(1,`#7a983e`),t.strokeStyle=n,t.lineWidth=4.2,t.lineCap=`round`,t.beginPath(),t.moveTo(128,250),t.quadraticCurveTo(131,122.88,128,14),t.stroke();for(let e=0;e<16;e++){let n=e/15,r=G.lerp(230,24,n),i=Math.sin(n**.72*Math.PI*.96),a=14+i*86,o=5.5+i*8.5;for(let e of[-1,1]){let i=-.32-n*.34;t.save(),t.translate(128,r),t.scale(e,1),t.rotate(i);let s=t.createLinearGradient(0,0,a,0);s.addColorStop(0,`#365222`),s.addColorStop(.55,`#4e762d`),s.addColorStop(1,`#7ca242`),t.fillStyle=s,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(a*.25,-o,a*.72,-o*.72,a,0),t.bezierCurveTo(a*.72,o*.62,a*.25,o*.85,0,0),t.closePath(),t.fill(),t.strokeStyle=`rgba(24, 38, 14, 0.42)`,t.lineWidth=1,t.stroke(),t.strokeStyle=`rgba(168, 206, 98, 0.32)`,t.lineWidth=.9,t.beginPath(),t.moveTo(2,0),t.lineTo(a*.84,0),t.stroke(),t.restore()}}let r=new Up(e);return r.colorSpace=Bl,r.needsUpdate=!0,r}function zv(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`),n=Dv(88421),r=512/6;for(let e=0;e<6;e++){let n=e*r,i=e%2==0,a=t.createLinearGradient(n,0,n+r,0);i?(a.addColorStop(0,`#4e151d`),a.addColorStop(.18,`#6f1f29`),a.addColorStop(.5,`#7c2530`),a.addColorStop(.82,`#691c26`),a.addColorStop(1,`#471219`)):(a.addColorStop(0,`#8d7453`),a.addColorStop(.2,`#b99d76`),a.addColorStop(.5,`#c8ad86`),a.addColorStop(.8,`#b2956e`),a.addColorStop(1,`#846b4b`)),t.fillStyle=a,t.fillRect(n,0,86.33333333333333,512),t.strokeStyle=`rgba(26, 12, 10, 0.55)`,t.lineWidth=3,t.beginPath(),t.moveTo(n,0),t.lineTo(n,512),t.stroke(),t.strokeStyle=`rgba(218, 178, 104, 0.45)`,t.lineWidth=1.4,t.setLineDash([5,4]),t.beginPath(),t.moveTo(n+4,0),t.lineTo(n+4,512),t.stroke(),t.setLineDash([])}t.fillStyle=`rgba(20, 10, 8, 0.08)`;for(let e=0;e<512;e+=3)t.fillRect(0,e,512,1);t.fillStyle=`rgba(255, 240, 210, 0.045)`;for(let e=0;e<512;e+=4)t.fillRect(e,0,1,512);for(let e=0;e<420;e++)t.fillStyle=n()>.5?`rgba(28, 16, 10, 0.05)`:`rgba(235, 210, 170, 0.035)`,t.beginPath(),t.arc(n()*512,n()*512,6+n()*24,0,Math.PI*2),t.fill();t.fillStyle=`#2e1612`,t.fillRect(0,445.44,512,28),t.fillStyle=`#cfa252`,t.fillRect(0,448.44,512,4),t.fillRect(0,466.44,512,4),t.fillStyle=`#e5bc6e`;for(let e=8;e<512;e+=24)t.beginPath(),t.moveTo(e,453.44),t.lineTo(e+8,459.44),t.lineTo(e,465.44),t.lineTo(e-8,459.44),t.closePath(),t.fill();let i=t.createLinearGradient(0,471.04,0,512);i.addColorStop(0,`rgba(24, 18, 12, 0)`),i.addColorStop(1,`rgba(24, 18, 12, 0.42)`),t.fillStyle=i,t.fillRect(0,471.04,512,40.96);let a=new Up(e);return a.colorSpace=Bl,a.wrapS=vc,a.wrapT=yc,a.needsUpdate=!0,a}function Bv(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`),n=Dv(55109);t.fillStyle=`#c8b48e`,t.fillRect(0,0,512,512),t.fillStyle=`#5e1a20`,t.fillRect(16,16,480,480),t.strokeStyle=`#d4a652`,t.lineWidth=6,t.strokeRect(24,24,464,464),t.fillStyle=`#1b2c3e`,t.fillRect(34,34,444,444);for(let e=0;e<12;e++){let n=52+e*37;for(let[r,i]of[[n,48],[n,464],[48,n],[464,n]])t.fillStyle=e%2==0?`#d8a84e`:`#b24b2c`,t.beginPath(),t.moveTo(r,i-9),t.lineTo(r+9,i),t.lineTo(r,i+9),t.lineTo(r-9,i),t.closePath(),t.fill()}t.strokeStyle=`#e0b768`,t.lineWidth=4,t.strokeRect(64,64,384,384),t.fillStyle=`#6c1f24`,t.fillRect(68,68,376,376),t.fillStyle=`#1f364a`;for(let[e,n]of[[68,68],[444,68],[68,444],[444,444]])t.beginPath(),t.arc(e,n,46,0,Math.PI*2),t.fill();t.save(),t.translate(256,256);for(let e=0;e<3;e++){let n=118-e*28,r=82-e*20;t.fillStyle=e===0?`#d8a64d`:e===1?`#1a2e42`:`#9c3424`,t.beginPath();for(let e=0;e<16;e++){let i=e/16*Math.PI*2,a=e%2==0?n:r,o=Math.cos(i)*a,s=Math.sin(i)*a;e===0?t.moveTo(o,s):t.lineTo(o,s)}t.closePath(),t.fill()}t.fillStyle=`#ebd08a`,t.beginPath(),t.arc(0,0,18,0,Math.PI*2),t.fill(),t.restore();for(let e=0;e<512;e+=2)t.fillStyle=e%4==0?`rgba(0,0,0,0.09)`:`rgba(255,240,210,0.05)`,t.fillRect(0,e,512,1);for(let e=0;e<650;e++)t.fillStyle=n()>.5?`rgba(18, 10, 8, 0.08)`:`rgba(255, 232, 190, 0.06)`,t.fillRect(n()*512,n()*512,2,2);let r=new Up(e);return r.colorSpace=Bl,r.needsUpdate=!0,r}function Vv(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`),n=Dv(40921),r=t.createRadialGradient(256,256,40,256,256,350);r.addColorStop(0,`#e5cf9c`),r.addColorStop(.7,`#d1b37a`),r.addColorStop(1,`#9e7d4b`),t.fillStyle=r,t.fillRect(0,0,512,512),t.strokeStyle=`#4a321a`,t.lineWidth=4,t.strokeRect(20,20,472,472),t.lineWidth=1.5,t.strokeRect(28,28,456,456),t.strokeStyle=`#3d6370`,t.lineWidth=14,t.lineCap=`round`,t.beginPath(),t.moveTo(90,460),t.bezierCurveTo(180,350,320,290,260,180),t.bezierCurveTo(220,110,340,80,410,46),t.stroke(),t.strokeStyle=`#8b241c`,t.lineWidth=3,t.setLineDash([8,6]),t.beginPath(),t.moveTo(110,410),t.quadraticCurveTo(260,280,360,110),t.stroke(),t.setLineDash([]);for(let[e,n]of[[135,385],[225,300],[290,215],[355,118]])t.strokeStyle=`#7a1f18`,t.lineWidth=2.5,t.beginPath(),t.arc(e,n,12,0,Math.PI*2),t.stroke();t.save(),t.translate(410,405),t.strokeStyle=`#3b2412`,t.lineWidth=2,t.beginPath(),t.arc(0,0,38,0,Math.PI*2),t.stroke();for(let e=0;e<8;e++){let n=e/8*Math.PI*2,r=e%2==0?44:24;t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(n)*r,Math.sin(n)*r),t.stroke()}t.restore(),t.fillStyle=`#8f1b1b`,t.beginPath(),t.arc(100,108,22,0,Math.PI*2),t.fill(),t.strokeStyle=`#c45238`,t.lineWidth=2,t.beginPath(),t.arc(100,108,15,0,Math.PI*2),t.stroke();for(let e=0;e<260;e++)t.fillStyle=`rgba(72, 46, 20, 0.08)`,t.fillRect(n()*512,n()*512,2+n()*3,2);let i=new Up(e);return i.colorSpace=Bl,i.needsUpdate=!0,i}function Hv(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=512;let r=n.getContext(`2d`),i=Dv(55913),a=102.4;for(let e=0;e<5;e++){let t=e*a,n=(i()-.5)*14,o=Math.round(62+n),s=Math.round(39+n*.7),c=Math.round(24+n*.45),l=r.createLinearGradient(t,0,t+a,0);l.addColorStop(0,`rgb(${o-14}, ${s-10}, ${c-6})`),l.addColorStop(.15,`rgb(${o+4}, ${s+2}, ${c+1})`),l.addColorStop(.55,`rgb(${o+9}, ${s+6}, ${c+3})`),l.addColorStop(.88,`rgb(${o-2}, ${s-2}, ${c-1})`),l.addColorStop(1,`rgb(${o-18}, ${s-12}, ${c-8})`),r.fillStyle=l,r.fillRect(t,0,103.4,512);for(let e=0;e<42;e++){let e=t+3+i()*96.4;r.strokeStyle=i()>.45?`rgba(20, 10, 5, 0.24)`:`rgba(130, 88, 52, 0.14)`,r.lineWidth=.8+i()*1.4,r.beginPath(),r.moveTo(e,0),r.bezierCurveTo(e+(i()-.5)*8,168.96,e+(i()-.5)*8,337.92,e+(i()-.5)*5,512),r.stroke()}r.fillStyle=`rgba(12, 6, 3, 0.82)`,r.fillRect(t,0,3,512),r.fillStyle=`rgba(138, 96, 58, 0.22)`,r.fillRect(t+3,0,2,512)}for(let e of[{y:18,h:36},{y:248,h:42},{y:454,h:44}]){r.fillStyle=`rgba(14, 7, 3, 0.55)`,r.fillRect(0,e.y+e.h,512,8);let t=r.createLinearGradient(0,e.y,0,e.y+e.h);t.addColorStop(0,`#5a3922`),t.addColorStop(.5,`#482b18`),t.addColorStop(1,`#2c180c`),r.fillStyle=t,r.fillRect(0,e.y,512,e.h),r.fillStyle=`rgba(165, 118, 72, 0.26)`,r.fillRect(0,e.y,512,3)}let o=(e,t,n)=>{if(r.save(),r.beginPath(),n){let n=e+56;r.moveTo(48,t),r.lineTo(48,n),r.quadraticCurveTo(66,e+12,256,e),r.quadraticCurveTo(446,e+12,464,n),r.lineTo(464,t)}else r.rect(48,e,416,t-e);r.closePath(),r.fillStyle=`rgba(16, 8, 4, 0.34)`,r.fill(),r.strokeStyle=`rgba(14, 7, 3, 0.85)`,r.lineWidth=7,r.stroke(),r.strokeStyle=`rgba(148, 102, 60, 0.42)`,r.lineWidth=2.5,r.stroke(),r.restore()};o(72,232,!0),o(306,438,!1);for(let e of[36,269,476])for(let t=34;t<512;t+=56){r.fillStyle=`rgba(8, 4, 2, 0.72)`,r.beginPath(),r.arc(t+2,e+2,8.5,0,Math.PI*2),r.fill();let n=r.createRadialGradient(t-2,e-2,1,t,e,8);n.addColorStop(0,`#6d737a`),n.addColorStop(.55,`#2b2e33`),n.addColorStop(1,`#121316`),r.fillStyle=n,r.beginPath(),r.arc(t,e,7.5,0,Math.PI*2),r.fill()}let s=r.createLinearGradient(0,399.36,0,512);s.addColorStop(0,`rgba(12, 8, 5, 0)`),s.addColorStop(1,`rgba(12, 8, 5, 0.42)`),r.fillStyle=s,r.fillRect(0,399.36,512,112.64);let c=document.createElement(`canvas`);c.width=512,c.height=512;let l=document.createElement(`canvas`);l.width=512,l.height=512,Ov(n,c,l,2.8,.54,.92);let u=new Up(n);u.colorSpace=Bl,u.anisotropy=e,u.needsUpdate=!0;let d=new Up(c);d.anisotropy=e,d.needsUpdate=!0;let f=new Up(l);return f.anisotropy=e,f.needsUpdate=!0,t.push(u,d,f),{albedo:u,normal:d,roughness:f}}function Uv(e,t){let n=1024,r=1280,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`),o=document.createElement(`canvas`);o.width=n,o.height=r;let s=o.getContext(`2d`),c=Dv(202020);a.fillStyle=`#231d19`,a.fillRect(0,0,n,r),s.fillStyle=`#000000`,s.fillRect(0,0,n,r);for(let e=0;e<1600;e++)a.fillStyle=c()>.5?`rgba(255, 224, 168, 0.045)`:`rgba(8, 5, 4, 0.14)`,a.beginPath(),a.arc(c()*n,c()*r,1.5+c()*5.5,0,Math.PI*2),a.fill();let l=480.7424/3;for(let e=1;e<=20;e++){let t=e-1,n=t%4,r=Math.floor(t/4),i=n*256,o=r*256;a.save(),a.translate(i,o);let c=a.createRadialGradient(128,l,8,128,l,128);c.addColorStop(0,e===20?`#3a2c1d`:`#2f2722`),c.addColorStop(.72,`#211b18`),c.addColorStop(1,`#14100e`),a.fillStyle=c,a.fillRect(0,0,256,256);let u=(e,t,n,r)=>{let i=G.lerp(15.36,128,t),a=G.lerp(240.64,128,t),o=G.lerp(225.28,l,t),s=G.lerp(30.1824,l,t);e.strokeStyle=n,e.lineWidth=r,e.lineJoin=`miter`,e.beginPath(),e.moveTo(128,s),e.lineTo(i,o),e.lineTo(a,o),e.closePath(),e.stroke()};u(a,.11,`rgba(218, 174, 86, 0.72)`,3),u(a,.17,`rgba(182, 136, 56, 0.35)`,1.2);let d=String(e),f=e>=10?74:84;a.font=`700 ${f}px Georgia, "Times New Roman", serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=`rgba(8, 4, 2, 0.85)`,a.fillText(d,130.5,163.74746666666667);let p=a.createLinearGradient(128,120.24746666666667,128,202.24746666666667);p.addColorStop(0,`#fff2c4`),p.addColorStop(.45,`#e8be64`),p.addColorStop(1,`#b8832c`),a.fillStyle=p,a.fillText(d,128,l),(e===6||e===9)&&(a.fillStyle=`#ecc46a`,a.fillRect(104,203.24746666666667,48,5.5)),e===20&&(a.fillStyle=`#ffe599`,a.beginPath(),a.moveTo(128,98.24746666666667),a.lineTo(136,108.24746666666667),a.lineTo(128,118.24746666666667),a.lineTo(120,108.24746666666667),a.closePath(),a.fill()),a.restore(),s.save(),s.translate(i,o),u(s,.11,`rgba(255, 196, 86, 0.42)`,2.4),s.font=`700 ${f}px Georgia, "Times New Roman", serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.shadowColor=`#ffaa28`,s.shadowBlur=12,s.fillStyle=e===20?`#ffebaa`:`#ffd070`,s.fillText(d,128,l),(e===6||e===9)&&s.fillRect(104,203.24746666666667,48,5.5),e===20&&(s.beginPath(),s.moveTo(128,98.24746666666667),s.lineTo(136,108.24746666666667),s.lineTo(128,118.24746666666667),s.lineTo(120,108.24746666666667),s.closePath(),s.fill()),s.restore()}let u=new Up(i);u.colorSpace=Bl,u.anisotropy=e,u.needsUpdate=!0;let d=new Up(o);return d.colorSpace=Bl,d.anisotropy=e,d.needsUpdate=!0,t.push(u,d),{albedo:u,emissive:d}}function Wv(e){let t=Math.min(8,Math.max(1,e)),n=new hg,r=[],i=Av(n,vv,2,2,t,2.4,.52,.9,r),a=Av(n,Ev,1,1,t,2.8,.68,.96,r),o=Av(n,xv,28,30,t,2.3,.72,.96,r),s=Av(n,yv,2,4,t,2.6,.72,.96,r),c=Av(n,bv,2,2,t,1.9,.16,.5,r),l=Av(n,Sv,3,3,t,2.4,.62,.92,r),u=Av(n,Cv,2.2,2.2,t,2.3,.56,.88,r),d=jv(wv,t,[52,86,28],1.8,r),f=jv(Tv,t,[34,68,28],2,r),p=Mv(),m=Nv(),h=Pv(),g=Rv(),_=Fv(),v=Iv(),y=Lv(),b=zv(),x=Bv(),S=Vv(),C=Hv(t,r),w=Uv(t,r);for(let e of[p,m,h,g,_,v,y,b,x,S])e.anisotropy=t,r.push(e);return{stone:i,cliffRock:a,ground:o,bark:s,metal:c,pineFoliage:l,oakFoliage:u,oakSprig:d,pineSprig:f,pineCluster:p,oakCluster:m,singleOakLeaf:h,woodlandFern:g,parchmentPage:_,roseWindow:v,runeCircle:y,tentCanvas:b,campRug:x,tacticalMap:S,cathedralDoor:C,d20Albedo:w.albedo,d20Emissive:w.emissive,dispose(){for(let e of r)e.dispose()}}}function Gv(){return{positions:[],normals:[],uvs:[],colors:[],indices:[]}}function Kv(e,t){let n=new Pf;return n.setAttribute(`position`,new Sf(e.positions,3)),n.setAttribute(`uv`,new Sf(e.uvs,2)),e.colors.length>0&&n.setAttribute(`color`,new Sf(e.colors,3)),n.setIndex(e.indices),t||e.normals.length===0?n.computeVertexNormals():n.setAttribute(`normal`,new Sf(e.normals,3)),n}function qv(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}var Jv=new q(0,1,0),Yv=new q,Xv=new q,Zv=new q,Qv=new q,$v=new q,ey=new Mu,ty=new Mu,ny=new q,ry=new q;function iy(e,t,n,r,i,a,o,s=!1){let c=e.positions.length/3;t.getTangent(0,Yv).normalize();let l=Math.abs(Yv.y)<.92?Jv:new q(1,0,0);Xv.crossVectors(Yv,l).normalize(),Zv.crossVectors(Yv,Xv).normalize();let u=Xv.clone(),d=Zv.clone(),f=Yv.clone(),p=new Mu;for(let c=0;c<=i;c++){let l=c/i;t.getPoint(l,Qv),t.getTangent(l,Yv).normalize(),c>0&&(p.setFromUnitVectors(f,Yv),u.applyQuaternion(p).normalize(),d.crossVectors(Yv,u).normalize(),f.copy(Yv));let m=G.lerp(n,r,l**.85);for(let t=0;t<=a;t++){let n=t/a,r=n*Math.PI*2,i=m;if(s&&l<.28){let e=1-l/.28,t=.5+.5*Math.cos(r*5);i*=1+e*e*(.32+t*.48)}let c=Math.cos(r),f=Math.sin(r),p=u.x*c+d.x*f,h=u.y*c+d.y*f,g=u.z*c+d.z*f;e.positions.push(Qv.x+p*i,Qv.y+h*i,Qv.z+g*i),e.normals.push(p,h,g),e.uvs.push(n*1.5,l*o)}}let m=a+1;for(let t=0;t<i;t++)for(let n=0;n<a;n++){let r=c+t*m+n,i=r+1,a=r+m,o=a+1;e.indices.push(r,i,a,i,o,a)}}function ay(e,t,n,r,i,a,o,s,c,l,u){let d=e.positions.length/3,f=n.clone().normalize();ey.setFromUnitVectors(Jv,f),ty.setFromAxisAngle(f,a),ey.premultiply(ty);for(let n=0;n<=3;n++){let a=n/3;for(let n=0;n<=2;n++){let d=n/2,f=(d-.5)*r,p=a*i,m=Math.sin(a*Math.PI*.85)*o-a*a*o*.65+-((d-.5)**2)*4*s*(.35+.65*a);$v.set(f,p,m).applyQuaternion(ey).add(t),e.positions.push($v.x,$v.y,$v.z),e.uvs.push(d,a),ny.set((d-.5)*.6,.25,1).normalize().applyQuaternion(ey),ry.subVectors($v,c);let h=G.clamp(ry.length()/Math.max(.5,l),0,1.25);ry.lengthSq()>1e-4?ry.normalize():ry.copy(Jv),ny.multiplyScalar(.24).addScaledVector(ry,.76).normalize(),e.normals.push(ny.x,ny.y,ny.z);let g=G.clamp(($v.y-(c.y-l*.6))/(l*1.45),0,1),_=G.lerp(.54,1.08,Math.min(1,h*.62+g*.48));e.colors.push(u.r*_,u.g*_,u.b*_)}}for(let t=0;t<3;t++)for(let n=0;n<2;n++){let r=d+t*3+n,i=r+1,a=r+3,o=a+1;e.indices.push(r,i,a,i,o,a)}}function oy(e,t){let n=qv(e),r=Gv(),i=Gv(),a=t?.trunkHeight??3.6,o=t?.trunkRadius??.38,s=t?.crownSpread??3.6,c=t?.primaryLimbs??6,l=t?.sprigScale??1,u=t?.sprawlRoots??0,d=(n()-.5)*.42,f=(n()-.5)*.42,p=new dm([new q(0,-.3,0),new q(d*.4,a*.36,f*.4),new q(d*.9,a*.72,f*.85),new q(d*.75,a,f*.75)]);iy(r,p,o,o*.52,8,9,2.8,!0);for(let e=0;e<u;e++){let t=e/u*Math.PI*2+(n()-.5)*.35,i=2.6+n()*1.1;iy(r,new dm([new q(Math.cos(t)*o*.55,1.35,Math.sin(t)*o*.55),new q(Math.cos(t)*i*.55,.48,Math.sin(t)*i*.55),new q(Math.cos(t)*i,-.22,Math.sin(t)*i)]),o*.42,o*.14,6,7,1.8)}let m=new q(d*.7,a+s*.72,f*.7),h=s*1.28,g=new J,_=(e,t,r,a)=>{for(let o=0;o<r;o++){let s=t.clone().add(new q((n()-.5)*1.05,.15+(n()-.4)*.85,(n()-.5)*1.05)).normalize(),c=(1.65+n()*.75)*a*l,u=(1.75+n()*.85)*a*l,d=o/Math.max(1,r)*Math.PI+(n()-.5)*1.2;g.setHSL(.24+(n()-.5)*.045,.12+n()*.08,.92+(n()-.5)*.14),g.setRGB(.94+(n()-.5)*.12,.98+(n()-.5)*.08,.9+(n()-.5)*.1),ay(i,e.clone().addScaledVector(s,-.22),s,c,u,d,.26+n()*.18,.22+n()*.16,m,h,g)}};for(let e=0;e<c;e++){let t=e===0?.94:G.lerp(.62,.98,e/c),i=p.getPoint(t),a=e===0,l=e/Math.max(1,c-1)*Math.PI*2+(n()-.5)*.45,u=a?s*.35:s*(.72+n()*.36),d=a?s*1.05:s*(.58+n()*.44),f=new q(i.x+Math.cos(l)*u*.56+(n()-.5)*.35,i.y+d*.58,i.z+Math.sin(l)*u*.56+(n()-.5)*.35),h=new q(i.x+Math.cos(l)*u,i.y+d,i.z+Math.sin(l)*u),g=new dm([i,f,h]),v=o*(a?.48:.44-e*.025),y=v*.34;iy(r,g,v,y,5,6,2);let b=a?4:3;for(let e=0;e<b;e++){let t=G.lerp(.45,.96,e/Math.max(1,b-1)),i=g.getPoint(t),a=l+(e%2==0?1:-1)*(.48+n()*.52),o=s*(.38+n()*.28),c=s*(.22+n()*.35),u=new q(i.x+Math.cos(a)*o*.52,i.y+c*.58,i.z+Math.sin(a)*o*.52),d=new q(i.x+Math.cos(a)*o,i.y+c,i.z+Math.sin(a)*o);iy(r,new dm([i,u,d]),y*1.15,y*.28,3,5,1.2);let f=u.clone().sub(m).normalize(),p=d.clone().sub(m).normalize();_(u,f,3,.95),_(d,p,4,1.05)}_(h,h.clone().sub(m).normalize(),4,1.05)}return{woodGeo:Kv(r,!1),foliageGeo:Kv(i,!1)}}function sy(e){let t=qv(e),n=Gv(),r=Gv(),i=10.6,a=(t()-.5)*.22,o=(t()-.5)*.22,s=new dm([new q(0,-.28,0),new q(a*.5,i*.35,o*.5),new q(a,i*.72,o),new q(a*.7,i,o*.7)]);iy(n,s,.32,.035,9,8,4.2,!0);let c=new q(a*.5,i*.52,o*.5),l=4.6,u=new J;for(let e=0;e<8;e++){let i=e/7,a=G.lerp(.17,.9,i),o=s.getPoint(a),d=e<4?6:e<6?5:4,f=G.lerp(2.75,.62,i**.92),p=G.lerp(.11,.032,i),m=e*.85+t()*.35;for(let a=0;a<d;a++){let s=m+a/d*Math.PI*2+(t()-.5)*.26,h=f*(.86+t()*.28),g=G.lerp(.58,.06,i),_=new q(o.x+Math.cos(s)*h*.56,o.y-g*.85,o.z+Math.sin(s)*h*.56),v=new q(o.x+Math.cos(s)*h,o.y-g*.45+.14,o.z+Math.sin(s)*h),y=new dm([o,_,v]);iy(n,y,p,p*.25,3,5,1);let b=v.clone().sub(o).normalize(),x=new q(-b.z,0,b.x).normalize(),S=e<5?4:3;for(let e=0;e<S;e++){let n=G.lerp(.28,.92,e/Math.max(1,S-1)),a=y.getPoint(n),o=e===S-1?0:e%2==0?1:-1,s=b.clone().addScaledVector(x,o*.42).add(new q(0,.14+(t()-.5)*.22,0)).normalize(),d=G.lerp(1.55,.72,i)*(.85+t()*.28);u.setRGB(.92+(t()-.5)*.12,.98+(t()-.5)*.08,.92+(t()-.5)*.1),ay(r,a,s,d*1.05,d*1.15,(t()-.5)*.55,.22,.18,c,l,u),(e===S-1||e===1)&&ay(r,a,s,d*.95,d*1.05,Math.PI*.45+(t()-.5)*.35,.18,.16,c,l,u)}}}let d=s.getPoint(.92);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=new q(Math.cos(t)*.26,.96,Math.sin(t)*.26).normalize();u.setRGB(.98,1.04,.94),ay(r,d,n,.95,1.55,t,.12,.12,c,l,u)}return{woodGeo:Kv(n,!1),foliageGeo:Kv(r,!1)}}function cy(e){let t=qv(e),n=Gv(),r=new q(0,.45,0),i=new J;for(let e=0;e<16;e++){let a=e<10?0:1,o=e/(a===0?10:6)*Math.PI*2+(t()-.5)*.45,s=a===0?.36+t()*.32:.72+t()*.25,c=new q(Math.cos(o)*Math.cos(s),Math.sin(s),Math.sin(o)*Math.cos(s)).normalize(),l=new q(Math.cos(o)*.14,.04+a*.14,Math.sin(o)*.14);i.setRGB(.86+(t()-.5)*.12,.96+(t()-.5)*.08,.82+(t()-.5)*.1),ay(n,l,c,.95+t()*.35,1.05+t()*.42,(t()-.5)*1.1,.24,.2,r,1.15,i)}return Kv(n,!1)}function ly(e=9011){let t=qv(e),n=[],r=[],i=[],a=[],o=[],s=new J(2308120),c=new J(5011498),l=new J(9680972),u=new J;for(let e=0;e<11;e++){let d=n.length/3,f=e/11*Math.PI*2+(t()-.5)*.42,p=t()*.16,m=Math.cos(f)*p,h=Math.sin(f)*p,g=.24+t()*.36,_=.028+t()*.018,v=.14+t()*.26,y=Math.cos(f),b=Math.sin(f),x=-b,S=y,C=(t()-.5)*.04;for(let e=0;e<=3;e++){let t=e/3,o=t*t*v,d=m+y*o,f=h+b*o,p=Math.sin(t*Math.PI*.52)*g,w=y*.28,T=.92,E=b*.28,D=Math.hypot(w,T,E);if(t<.5?u.copy(s).lerp(c,t*2):u.copy(c).lerp(l,(t-.5)*2),u.offsetHSL(C,0,0),e===3)n.push(d,p,f),r.push(w/D,T/D,E/D),i.push(.5,1),a.push(u.r,u.g,u.b);else{let e=_*(1-t*.82);n.push(d-x*e,p,f-S*e),r.push(w/D,T/D,E/D),i.push(0,t),a.push(u.r,u.g,u.b),n.push(d+x*e,p,f+S*e),r.push(w/D,T/D,E/D),i.push(1,t),a.push(u.r,u.g,u.b)}}for(let e=0;e<2;e++){let t=d+e*2,n=t+1,r=t+2,i=t+3;o.push(t,n,r,n,i,r)}let w=d+4;o.push(w,w+1,w+2)}let d=new Pf;return d.setAttribute(`position`,new Sf(n,3)),d.setAttribute(`normal`,new Sf(r,3)),d.setAttribute(`uv`,new Sf(i,2)),d.setAttribute(`color`,new Sf(a,3)),d.setIndex(o),d}function uy(e,t,n,r,i,a,o,s,c){for(let l=0;l<2;l++){let u=e.positions.length/3,d=o*Math.PI*2+Math.PI*.5*l,f=Math.cos(d),p=Math.sin(d),m=-p,h=f;for(let l=0;l<=7;l++){let u=l/7,d=u*u,g=t.x+i*d+Math.sin(u*Math.PI*1.4+o*6.28)*.08*u,_=t.z+a*d+Math.cos(u*Math.PI*1.2+o*6.28)*.08*u,v=t.y-u*n,y=r*(1-u*.86)*(.85+.15*Math.sin(u*Math.PI*3));e.positions.push(g-f*y,v,_-p*y),e.normals.push(m,.15,h),e.uvs.push(0,u),e.colors.push(o,s,c),e.positions.push(g+f*y,v,_+p*y),e.normals.push(m,.15,h),e.uvs.push(1,u),e.colors.push(o,s,c)}for(let t=0;t<7;t++){let n=u+t*2,r=n+1,i=n+2,a=n+3;e.indices.push(n,r,i,r,a,i)}}}function dy(e){let t=qv(e),n=Gv(),r=Gv(),i=Gv(),a=Gv(),o=new dm([new q(0,-.55,0),new q(.14,1.35,-.1),new q(-.08,3.1,.12),new q(.12,4.75,-.06),new q(0,6.5,0)]);iy(n,o,.84,.46,16,12,3.6,!0);let s=[];for(let e=0;e<6;e++){let r=e/6*Math.PI*2+(t()-.5)*.16,i=1.65+(t()-.5)*.25,a=[];for(let t=0;t<7;t++){let n=t/6,s=G.lerp(-.45,6.35,n),c=r+i*n**.92+Math.sin(n*Math.PI*2+e)*.1,l=Math.max(0,1-n*2.15)**2.1*.95,u=Math.max(0,(n-.62)/.38)**1.8*.72,d=.62+Math.sin(n*Math.PI+e*1.1)*.08+l+u,f=o.getPoint(Math.min(1,Math.max(0,n)));a.push(new q(f.x+Math.cos(c)*d,s,f.z+Math.sin(c)*d))}iy(n,new dm(a),.52+t()*.08,.34+t()*.05,20,10,4.2,!1),s.push({pos:a[a.length-1].clone(),angle:r+i})}for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.52,n=[];for(let e=0;e<=8;e++){let r=e/8,i=G.lerp(.15,7.199999999999999,r),a=t+1.72*r**.92,s=Math.max(0,1-r*2.15)**2.1*.82,c=Math.max(0,(r-.58)/.42)**1.65*1.25,l=.66+s+c,u=o.getPoint(Math.min(1,r));n.push(new q(u.x+Math.cos(a)*l,i,u.z+Math.sin(a)*l))}iy(i,new dm(n),.085,.025,20,6,3,!1)}for(let e=0;e<10;e++){let r=e/10*Math.PI*2+(t()-.5)*.24,i=e%2==0,a=i?5.2+t()*1.65:3.8+t()*1.25,o=i?2.25+t()*.45:1.55+t()*.35,s=(e%2==0?1:-1)*(.28+t()*.24),c=new dm([new q(Math.cos(r)*.78,o,Math.sin(r)*.78),new q(Math.cos(r+s*.2)*(a*.24),o*.56+.25,Math.sin(r+s*.2)*(a*.24)),new q(Math.cos(r+s*.48)*(a*.48),.58+t()*.28,Math.sin(r+s*.48)*(a*.48)),new q(Math.cos(r+s*.72)*(a*.74),.24+t()*.16,Math.sin(r+s*.72)*(a*.74)),new q(Math.cos(r+s*.92)*a,-.36,Math.sin(r+s*.92)*a)]);if(iy(n,c,i?.42:.28,i?.075:.05,14,8,2.8,!1),i){let i=c.getPoint(.42),a=r+s*.45+(e%4==0?.55:-.55),o=2.1+t()*1.1;iy(n,new dm([i,new q(i.x+Math.cos(a)*o*.55,Math.max(.22,i.y*.62),i.z+Math.sin(a)*o*.55),new q(i.x+Math.cos(a+.18)*o,-.32,i.z+Math.sin(a+.18)*o)]),.19,.04,8,6,1.6,!1)}}let c=new q(0,9.6,0),l=new J,u=(e,n,i,a,o=.62)=>{for(let s=0;s<i;s++){let u=s/Math.max(1,i)*Math.PI*2+t()*.85,d=.55+t()*.55,f=new q(n.x*.55+Math.cos(u)*d,Math.max(-.15,n.y*.45+(t()-.28)*o),n.z*.55+Math.sin(u)*d).normalize(),p=(1.72+t()*.78)*a,m=(1.85+t()*.85)*a,h=s/Math.max(1,i)*Math.PI+(t()-.5)*1.1,g=G.clamp((e.y-6.8)/5.5,0,1);l.setRGB(.9+g*.14+(t()-.5)*.08,.96+g*.08+(t()-.5)*.06,.86+(1-g)*.08+(t()-.5)*.08),ay(r,e.clone().addScaledVector(f,-.25),f,p,m,h,.28+t()*.22,.24+t()*.16,c,7.6,l)}},d=(e,n,r,i)=>{for(let o=0;o<n;o++){let s=G.lerp(.32,.96,(o+t()*.4)/n),c=e.getPoint(Math.min(.98,s));c.x+=(t()-.5)*.35,c.z+=(t()-.5)*.35,c.y-=.08;let l=G.lerp(r,i,t()),u=Math.min(l,Math.max(1.1,c.y-1.55));uy(a,c,u,.048+t()*.032,(t()-.5)*.38,(t()-.5)*.38,t(),.65+t()*.65,.72+t()*.35)}};for(let e=0;e<6;e++){let r=s[e],i=r.angle+(t()-.5)*.18,a=(e%2==0?1:-1)*(.24+t()*.18),o=5.6+t()*1.45,l=2.6+t()*1.05,f=r.pos.clone().add(new q(0,-.35,0)),p=new q(f.x+Math.cos(i+a*.25)*o*.32,f.y+l*.56,f.z+Math.sin(i+a*.25)*o*.32),m=new q(f.x+Math.cos(i+a*.6)*o*.68,f.y+l*1.02,f.z+Math.sin(i+a*.6)*o*.68),h=new q(f.x+Math.cos(i+a)*o,f.y+l*.78,f.z+Math.sin(i+a)*o),g=new dm([f,p,m,h]);iy(n,g,.36,.085,13,8,2.8,!1),d(g,6,2,4.1);for(let e=0;e<3;e++){let r=G.lerp(.36,.88,e/2),o=g.getPoint(r),s=e===1?0:e===0?-1:1,l=i+a*r+s*(.52+t()*.32),f=2.35+t()*1.15,p=e===1?1.55+t()*.55:.75+t()*.65,m=new q(o.x+Math.cos(l)*f*.54,o.y+p*.82,o.z+Math.sin(l)*f*.54),h=new q(o.x+Math.cos(l+s*.16)*f,o.y+p*.68,o.z+Math.sin(l+s*.16)*f),_=new dm([o,m,h]);iy(n,_,.15,.04,7,6,1.5,!1),d(_,2,1.5,3),u(m,m.clone().sub(c).normalize(),4,1.05,.52),u(h,h.clone().sub(c).normalize(),6,1.18,.48)}u(h,h.clone().sub(c).normalize(),6,1.22,.46)}for(let e=0;e<4;e++){let r=e/4*Math.PI*2+.48+(t()-.5)*.22,i=(e%2==0?-1:1)*.32,a=3.65+t()*1.15,o=4.45+t()*1.1,s=new q(Math.cos(r)*.35,5.949999999999999,Math.sin(r)*.35),l=new q(Math.cos(r+i*.35)*a*.38,s.y+o*.48,Math.sin(r+i*.35)*a*.38),f=new q(Math.cos(r+i*.72)*a*.76,s.y+o*.92,Math.sin(r+i*.72)*a*.76),p=new q(Math.cos(r+i)*a,s.y+o*.98,Math.sin(r+i)*a),m=new dm([s,l,f,p]);iy(n,m,.27,.068,12,7,2.5,!1),d(m,3,1.8,3.4);for(let e=0;e<3;e++){let a=G.lerp(.45,.94,e/2),o=m.getPoint(a),s=e%2==0?1:-1,l=r+i*a+s*(.48+t()*.35),d=1.9+t()*.9,f=.95+t()*.65,p=new q(o.x+Math.cos(l)*d*.55,o.y+f*.65,o.z+Math.sin(l)*d*.55),h=new q(o.x+Math.cos(l)*d,o.y+f,o.z+Math.sin(l)*d);iy(n,new dm([o,p,h]),.11,.032,6,5,1.3,!1),u(p,p.clone().sub(c).normalize(),4,1.08,.55),u(h,h.clone().sub(c).normalize(),5,1.15,.52)}u(p,p.clone().sub(c).normalize(),6,1.18,.54)}let f=new dm([new q(0,6,0),new q(.28,7.8999999999999995,-.22),new q(-.2,9.95,.24),new q(.12,11.55,-.08)]);iy(n,f,.24,.05,11,7,2.4,!1);for(let e=0;e<5;e++){let t=G.lerp(.45,.96,e/4),r=f.getPoint(t),i=e/5*Math.PI*2+.3,a=G.lerp(2.4,1.35,e/4),o=G.lerp(1.15,.85,e/4),s=new q(r.x+Math.cos(i)*a*.55,r.y+o*.72,r.z+Math.sin(i)*a*.55),c=new q(r.x+Math.cos(i)*a,r.y+o,r.z+Math.sin(i)*a);iy(n,new dm([r,s,c]),.1,.028,6,5,1.2,!1),u(c,new q(Math.cos(i)*.5,.85,Math.sin(i)*.5),6,1.16,.55)}return u(f.getPoint(1).clone().add(new q(0,.25,0)),new q(0,1,0),9,1.24,.52),{woodGeo:Kv(n,!1),foliageGeo:Kv(r,!1),veinsGeo:Kv(i,!1),tendrilsGeo:Kv(a,!1)}}function fy(e){return Math.sin(e*.032)*4.8+Math.cos(e*.015)*2.1}function py(e){return 5.2+Math.sin(e*.055+1.2)*1.1}var my=[{x:-7.8,z:-6,radius:6.8,targetY:.72},{x:11.4,z:-28,radius:6.5,targetY:1.05},{x:-10.8,z:-52,radius:8.4,targetY:1.15},{x:12.2,z:-76,radius:10.2,targetY:1.2},{x:-10.4,z:-102,radius:6.8,targetY:1.55},{x:0,z:-128,radius:5,targetY:-1.8},{x:10.6,z:-156,radius:12.8,targetY:3.15}];function hy(e,t,n){let r=G.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)}function gy(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453123;return n-Math.floor(n)}function _y(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=gy(n,r),l=gy(n+1,r),u=gy(n,r+1),d=gy(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function vy(e,t,n=4){let r=0,i=.54,a=1,o=1,s=e,c=t;for(let e=0;e<n;e++){let e=_y(s*a,c*a),t=1-Math.abs(e*2-1);t=t*t*o,o=G.clamp(t*1.65,.25,1),r+=t*i;let n=s*.8-c*.6+13.7,l=s*.6+c*.8-9.2;s=n,c=l,a*=2.08,i*=.48}return r}function yy(e,t){let n=fy(t),r=py(t),i=Math.abs(e-n),a=hy(r*.72,r*1.78,i),o=hy(20,72,i),s=hy(42,114,i),c=Math.sin(e*.065+t*.042)*1.25+Math.cos(e*.041-t*.058)*1.1+Math.sin(e*.13+t*.11)*.42,l=0;if(o>1e-4){let n=vy(e*.022+3.1,t*.022-1.7,4),r=vy(e*.046-5.4,t*.046+2.8,3);l=o*(6.2+n*14.5+r*3.8)+s*(11.5+n**1.35*32)}let u=0,d=hy(-168,-220,t);d>1e-4&&(u=d*(12+vy(e*.026+7.2,t*.026+4.1,4)**1.25*28));let f=-1.95+a*Math.max(2.18,2.72+c*.48)+l+u;for(let n=0;n<my.length;n++){let r=my[n];if(n===5)continue;let i=Math.hypot(e-r.x,t-r.z);if(i<r.radius*1.85){let e=1-hy(r.radius*.65,r.radius*1.85,i);f=G.lerp(f,r.targetY,e)}}return f}function by(e,t,n){let r=.28,i=yy(e-r,t),a=yy(e+r,t),o=yy(e,t-r),s=yy(e,t+r);return n.set(i-a,2*r,o-s).normalize()}function xy(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function Sy(e,t){let n=new Ad,r=[],i=xy(202607),a=new Th(330,48,32),o={uTime:{value:0},uTopColor:{value:new J(t.skyZenithHex)},uHorizonColor:{value:new J(t.skyHorizonHex)},uAccentColor:{value:new J(t.accentHex)},uFogColor:{value:new J(t.fogHex)}},s=new Ih({side:1,depthWrite:!1,fog:!1,uniforms:o,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uAccentColor;
      uniform vec3 uFogColor;
      varying vec3 vDir;

      float hash(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.45);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.04 + vec2(1.9, 5.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);

        // Rich multi-band atmospheric sunset/twilight gradient
        vec3 col = mix(uFogColor, uHorizonColor, smoothstep(0.0, 0.14, h));
        col = mix(col, uTopColor, smoothstep(0.08, 0.62, h));

        // Warm sunset glow hugging the northern valley horizon
        vec3 sunDir = normalize(vec3(-0.18, 0.14, -0.97));
        float sunAmt = max(0.0, dot(d, sunDir));
        col += uAccentColor * pow(sunAmt, 5.0) * 0.52 * smoothstep(0.55, 0.0, h);
        col += vec3(1.0, 0.72, 0.42) * pow(sunAmt, 24.0) * 0.48;

        // Soft volumetric drifting twilight cloud banks
        if (d.y > 0.02) {
          vec2 cloudUv = d.xz / (d.y + 0.18) * 1.15;
          float c1 = fbm(cloudUv + vec2(uTime * 0.012, -uTime * 0.008));
          float c2 = fbm(cloudUv * 2.1 - vec2(uTime * 0.018, uTime * 0.006));
          float cloudMask = smoothstep(0.46, 0.84, c1 * 0.68 + c2 * 0.32)
                          * smoothstep(0.02, 0.16, d.y)
                          * smoothstep(0.75, 0.25, d.y);
          vec3 cloudDark = mix(uTopColor * 0.85, uFogColor, 0.35);
          vec3 cloudLit = mix(uHorizonColor * 1.25, uAccentColor * 1.15, 0.45);
          vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.25, 0.85, sunAmt) * 0.72 + c2 * 0.28);
          col = mix(col, cloudCol, cloudMask * 0.72);
        }

        // Crisp luminous crescent moon overlooking the valley
        vec3 moonDir = normalize(vec3(0.24, 0.38, -0.89));
        float moonDist = length(d - moonDir);
        float moonHalo = exp(-moonDist * 14.0) * 0.26;
        float moonDisc = smoothstep(0.036, 0.032, moonDist);
        float moonCut = smoothstep(0.033, 0.029, length(d - normalize(moonDir + vec3(0.016, 0.007, 0.0))));
        float crescent = clamp(moonDisc - moonCut * 0.94, 0.0, 1.0);
        col += vec3(0.85, 0.92, 1.0) * moonHalo + vec3(1.0, 0.97, 0.88) * crescent * 1.35;

        // Crisp twinkling starfield in upper indigo zenith
        if (d.y > 0.18) {
          vec2 starGrid = floor(vec2(atan(d.x, d.z) * 52.0, d.y * 92.0));
          float sSeed = hash(starGrid);
          if (sSeed > 0.986) {
            vec2 f = fract(vec2(atan(d.x, d.z) * 52.0, d.y * 92.0)) - 0.5;
            float star = exp(-dot(f, f) * 48.0);
            float twinkle = 0.55 + 0.45 * sin(uTime * (2.2 + sSeed * 5.0) + sSeed * 60.0);
            col += vec3(0.92, 0.96, 1.0) * star * twinkle * smoothstep(0.18, 0.52, d.y) * 0.9;
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `}),c=new Y(a,s);c.frustumCulled=!1,n.add(c),r.push(a,s);let l=-.26,u=new Sh(240,260,200,220);u.rotateX(-Math.PI/2),u.translate(0,0,-90);let d=u.attributes.position,f=new Float32Array(d.count),p=new Float32Array(d.count*3),m=new J,h=new J(4938844),g=new J(0x9ca688),_=new J(0xe2ead4),v=new J(0x9ea5b0);for(let e=0;e<d.count;e++){let t=d.getX(e),n=d.getZ(e),r=yy(t,n);d.setY(e,r),f[e]=r;let i=Math.abs(t-fy(n)),a=py(n);r<-.55?m.copy(h):i<a*1.45?m.copy(g).lerp(_,hy(a*.9,a*1.45,i)):r>6.5?m.copy(_).lerp(v,hy(6.5,16,r)):m.copy(_),p[e*3]=m.r,p[e*3+1]=m.g,p[e*3+2]=m.b}u.setAttribute(`color`,new yf(p,3)),u.computeVertexNormals();let y=(e,t)=>{let n=(e+120)/240*200,r=(t- -220)/260*220,i=Math.max(0,Math.min(199,Math.floor(n))),a=Math.max(0,Math.min(219,Math.floor(r))),o=G.clamp(n-i,0,1),s=G.clamp(r-a,0,1),c=f[a*201+i],l=f[a*201+(i+1)],u=f[(a+1)*201+i],d=f[(a+1)*201+(i+1)];return o+s<=1?c+o*(l-c)+s*(u-c):d+(1-o)*(u-d)+(1-s)*(l-d)},b={uSnowAmount:{value:t.snowAmount},uStoneMap:{value:e.cliffRock.albedo}},x=new Rh({map:e.ground.albedo,normalMap:e.ground.normal,normalScale:new K(1.45,1.45),roughnessMap:e.ground.roughness,roughness:.9,metalness:.02,vertexColors:!0,color:t.groundTintHex});x.onBeforeCompile=e=>{e.uniforms.uSnowAmount=b.uSnowAmount,e.uniforms.uStoneMap=b.uStoneMap,e.vertexShader=`varying vec3 vTerrainWorldPos;
varying vec3 vTerrainWorldNorm;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <worldpos_vertex>`,`
      #include <worldpos_vertex>
      vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vTerrainWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
      `),e.fragmentShader=`uniform float uSnowAmount;
uniform sampler2D uStoneMap;
varying vec3 vTerrainWorldPos;
varying vec3 vTerrainWorldNorm;

      vec3 sampleTriplanarRock(sampler2D tex, vec3 wp, vec3 wn, float scale) {
        vec3 bw = pow(abs(wn), vec3(4.0));
        bw /= max(bw.x + bw.y + bw.z, 0.0001);
        vec3 tx = texture2D(tex, wp.zy * scale).rgb;
        vec3 ty = texture2D(tex, wp.xz * scale).rgb;
        vec3 tz = texture2D(tex, wp.xy * scale).rgb;
        return tx * bw.x + ty * bw.y + tz * bw.z;
      }
      `+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 wn = normalize(vTerrainWorldNorm);
      float slope = 1.0 - clamp(wn.y, 0.0, 1.0);

      // Multi-scale macro organic forest floor variation to eliminate repetitive tiling
      float macroA = sin(vTerrainWorldPos.x * 0.085 + vTerrainWorldPos.z * 0.072)
                   * cos(vTerrainWorldPos.x * 0.048 - vTerrainWorldPos.z * 0.095);
      float macroB = sin(vTerrainWorldPos.x * 0.24 - vTerrainWorldPos.z * 0.19) * 0.5 + 0.5;
      diffuseColor.rgb *= (0.88 + macroA * 0.14 + macroB * 0.08);

      // True world-space triplanar alpine granite rock + geological strata on steep walls & high crags (ZERO UV stretch!)
      float rockMask = clamp(
        smoothstep(0.14, 0.36, slope) + smoothstep(13.5, 27.0, vTerrainWorldPos.y) * smoothstep(0.05, 0.22, slope),
        0.0,
        1.0
      );
      if (rockMask > 0.005) {
        vec3 rockDetail = sampleTriplanarRock(uStoneMap, vTerrainWorldPos, wn, 0.075);
        vec3 rockMacro  = sampleTriplanarRock(uStoneMap, vTerrainWorldPos + vec3(19.3, 4.7, 11.1), wn, 0.022);
        float strataWarp = sin(vTerrainWorldPos.x * 0.055 + vTerrainWorldPos.z * 0.048) * 2.8;
        float strata = 0.86 + 0.14 * sin((vTerrainWorldPos.y + strataWarp) * 0.75)
                             + 0.08 * cos((vTerrainWorldPos.y * 1.6 - strataWarp * 0.5));
        // Natural alpine granite rock albedo directly from photorealistic scan + subtle strata relief
        vec3 alpineRock = mix(rockMacro, rockDetail, 0.65) * 1.18 * strata;
        // Subtle mossy lichen staining along lower cliff talus ledges
        float ledgeMoss = smoothstep(0.55, 0.82, wn.y) * (1.0 - smoothstep(12.0, 24.0, vTerrainWorldPos.y));
        alpineRock = mix(alpineRock, vec3(0.22, 0.29, 0.18), ledgeMoss * 0.36);
        diffuseColor.rgb = mix(diffuseColor.rgb, alpineRock, rockMask * 0.96);
      }

      // Damp dark riverbed gravel & wet shoreline band hugging the exact waterline (y = -0.26)
      float wetBank = 1.0 - smoothstep(-0.34, 0.16, vTerrainWorldPos.y);
      float bedPebble = 0.86 + 0.24 * sin(vTerrainWorldPos.x * 3.8 + vTerrainWorldPos.z * 3.1)
                                    * cos(vTerrainWorldPos.z * 4.4 - vTerrainWorldPos.x * 2.7);
      vec3 wetGravelCol = vec3(0.15, 0.18, 0.17) * bedPebble;
      diffuseColor.rgb = mix(diffuseColor.rgb, wetGravelCol, wetBank * 0.68);

      // Permanent high-altitude alpine snowfields on upper ridges + seasonal winter valley snow blanket
      float snowNoise = sin(vTerrainWorldPos.x * 0.14 + vTerrainWorldPos.z * 0.11) * 0.12
                      + cos(vTerrainWorldPos.x * 0.29 - vTerrainWorldPos.z * 0.24) * 0.06;
      float highAltSnow = smoothstep(18.5, 31.0, vTerrainWorldPos.y + snowNoise * 16.0)
                        * smoothstep(0.44, 0.76, wn.y + snowNoise);
      float winterSnow = uSnowAmount
                       * smoothstep(0.60, 0.86, wn.y + snowNoise)
                       * smoothstep(-0.08, 0.34, vTerrainWorldPos.y);
      float totalSnow = clamp(max(winterSnow, highAltSnow * 0.92), 0.0, 0.96);
      vec3 snowCol = mix(vec3(0.75, 0.83, 0.93), vec3(0.96, 0.98, 1.0), clamp(wn.y, 0.0, 1.0));
      diffuseColor.rgb = mix(diffuseColor.rgb, snowCol, totalSnow);
      `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      #ifdef USE_NORMALMAP_OBJECTSPACE
        normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        #ifdef FLIP_SIDED
          normal = - normal;
        #endif
        #ifdef DOUBLE_SIDED
          normal = normal * faceDirection;
        #endif
        normal = normalize( normalMatrix * normal );
      #elif defined( USE_NORMALMAP_TANGENTSPACE )
        vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        // Fade out top-down planar grass normal map on steep rocky mountain cliffs so it never stretches!
        float cliffNormFade = 1.0 - smoothstep(0.14, 0.38, 1.0 - clamp(normalize(vTerrainWorldNorm).y, 0.0, 1.0));
        mapN.xy *= normalScale * mix(0.18, 1.0, cliffNormFade);
        normal = normalize( tbn * mapN );
      #endif
      `),e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      // Glossy damp sheen on wet riverbanks just above & below the water edge
      float wetSheen = (1.0 - smoothstep(-0.30, 0.14, vTerrainWorldPos.y))
                     * smoothstep(-0.65, -0.26, vTerrainWorldPos.y);
      roughnessFactor = mix(roughnessFactor, 0.28, wetSheen * 0.78);
      `)};let S=new Y(u,x);S.receiveShadow=!0,n.add(S),r.push(u,x);let C=new Float32Array(17901),w=[];for(let e=0;e<=26;e++){let t=e/26,n=G.lerp(94,215,t),r=G.lerp(116,232,t),i=Math.sin(G.clamp(t*1.85,0,1)*Math.PI),a=Math.sin(G.clamp((t-.22)/.78,0,1)*Math.PI),o=t<.12?-10*(1-t/.12):0,s=t>.9?-14*((t-.9)/.1):0;for(let t=0;t<=220;t++){let c=t/220*Math.PI*2,l=Math.cos(c)*n,u=-92+Math.sin(c)*r,d=.72+.56*Math.max(0,-Math.sin(c)),f=.82+.34*Math.abs(Math.cos(c)),p=vy(l*.0145+11.4,u*.0145-6.8,5),m=Math.max(0,p)**1.42,h=vy(l*.032-3.9,u*.032+9.1,3),g=_y(l*.009+2.1,u*.009-4.3),_=(i*(22+m*44)+a*(34+m*76)+h*11*(.35+.65*a))*d*f*(.68+g*.52)+o+s,v=(e*221+t)*3;C[v]=l,C[v+1]=_,C[v+2]=u}}for(let e=0;e<26;e++)for(let t=0;t<220;t++){let n=e*221+t,r=n+1,i=n+221,a=i+1;w.push(n,r,i,r,a,i)}let T=new Pf;T.setAttribute(`position`,new yf(C,3)),T.setIndex(w),T.computeVertexNormals();let E={uStoneMap:{value:e.cliffRock.albedo},uHorizonColor:{value:new J(t.skyHorizonHex)},uFogColor:{value:new J(t.fogHex)},uSunColor:{value:new J(t.sunLightHex)},uPineColor:{value:new J(t.pineTintHex)},uSnowAmount:{value:t.snowAmount},uCameraPos:{value:new q}},D=new Ih({uniforms:E,side:2,vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uStoneMap;
      uniform vec3 uHorizonColor;
      uniform vec3 uFogColor;
      uniform vec3 uSunColor;
      uniform vec3 uPineColor;
      uniform float uSnowAmount;
      uniform vec3 uCameraPos;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise2(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
          mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      vec3 triplanarStone(vec3 wp, vec3 wn, float sc) {
        vec3 bw = pow(abs(wn), vec3(4.0));
        bw /= max(bw.x + bw.y + bw.z, 0.0001);
        vec3 tx = texture2D(uStoneMap, wp.zy * sc).rgb;
        vec3 ty = texture2D(uStoneMap, wp.xz * sc).rgb;
        vec3 tz = texture2D(uStoneMap, wp.xy * sc).rgb;
        return tx * bw.x + ty * bw.y + tz * bw.z;
      }

      void main() {
        vec3 n = normalize(vWorldNormal);
        // Ensure upward-facing normal orientation regardless of winding
        if (!gl_FrontFacing) n = -n;

        float h = vWorldPos.y;
        float slope = 1.0 - clamp(n.y, 0.0, 1.0);

        // Crisp multi-scale triplanar alpine granite + tilted geological sedimentary strata (ZERO texture stretch!)
        vec3 stoneHi  = triplanarStone(vWorldPos, n, 0.042);
        vec3 stoneLo  = triplanarStone(vWorldPos + vec3(31.0, 7.0, 17.0), n, 0.013);
        float strataBend = (noise2(vWorldPos.xz * 0.018) - 0.5) * 14.0;
        float strataBand = 0.84 + 0.16 * sin((h + strataBend) * 0.38)
                         + 0.09 * cos((h * 1.05 - strataBend * 0.5));
        float cragNoise = noise2(vWorldPos.xz * 0.065);

        // 1. Photorealistic weathered alpine granite & slate massif face
        vec3 rockAlbedo = mix(stoneLo, stoneHi, 0.62) * vec3(1.18, 1.15, 1.18) * strataBand;

        // 2. Lower sub-alpine evergreen pine-forest timberline belt (blends smoothly with valley pines!)
        float timberline = (1.0 - smoothstep(14.0, 32.0, h + cragNoise * 12.0))
                         * (1.0 - smoothstep(0.32, 0.56, slope));
        vec3 pineBelt = vec3(0.11, 0.18, 0.13) * mix(vec3(1.0), uPineColor * 1.15, 0.65)
                      * (0.76 + 0.36 * noise2(vWorldPos.xz * 0.14));
        vec3 albedo = mix(rockAlbedo, pineBelt, timberline * 0.88);

        // 3. Glacial alpine snowcaps, snow-filled couloirs & windswept summit ridges
        float snowLine = mix(33.0, 14.0, uSnowAmount);
        float snowHeightMask = smoothstep(snowLine - 10.0, snowLine + 16.0, h + (cragNoise - 0.5) * 18.0);
        // Steep sheer vertical cliff faces shed snow so dark jagged granite pokes dramatically through!
        float snowSlopeMask = smoothstep(0.34, 0.72, n.y + (cragNoise - 0.5) * 0.26);
        float snowMask = clamp(snowHeightMask * snowSlopeMask * 1.15, 0.0, 0.96);
        // Subtle wind-carved snow texture variation
        vec3 snowTint = mix(vec3(0.76, 0.84, 0.95), vec3(0.98, 0.98, 1.0), 0.45 + 0.55 * stoneHi.r);
        albedo = mix(albedo, snowTint, snowMask);

        // 4. Cinematic Golden-Hour Directional Sun + Cool Alpine Sky Bounce + Warm Alpenglow
        vec3 sunDir = normalize(vec3(-0.48, 0.52, -0.71));
        float ndl = max(dot(n, sunDir), 0.0);
        // Soft wrapped diffuse + crisp rock facet specular highlight on snow
        float shadowWrap = smoothstep(-0.18, 0.82, dot(n, sunDir));
        vec3 skyShadowCol = mix(vec3(0.24, 0.30, 0.44), uFogColor * 0.82, 0.45);
        vec3 litSunCol = mix(uSunColor, vec3(1.0, 0.86, 0.68), 0.35) * 1.38;

        vec3 litCol = albedo * (skyShadowCol * (0.48 + 0.32 * clamp(n.y, 0.0, 1.0)) + litSunCol * shadowWrap * 0.95);
        // Warm golden alpenglow grazing the highest snow-capped peaks
        float alpenglow = smoothstep(38.0, 82.0, h) * snowMask * pow(ndl, 1.4);
        litCol += vec3(1.0, 0.74, 0.46) * alpenglow * 0.28;

        // 5. True Atmospheric Aerial Perspective & Soft Valley Mist Blending into Sky Horizon
        float dist = length(vWorldPos - uCameraPos);
        float distHaze = 1.0 - exp(-pow(max(0.0, dist - 75.0) * 0.0052, 1.35));
        // Soft valley cloud/mist bank hugging the lower mountain bases
        float lowMist = (1.0 - smoothstep(-2.0, 36.0, h)) * 0.42;
        float hazeAmt = clamp(max(distHaze * 0.86, lowMist), 0.0, 0.92);

        vec3 viewDir = normalize(vWorldPos - uCameraPos);
        float sunScatter = pow(max(dot(viewDir, normalize(vec3(-0.18, 0.22, -0.96))), 0.0), 4.0);
        vec3 aerialCol = mix(uFogColor, uHorizonColor, clamp(0.45 + smoothstep(10.0, 75.0, h) * 0.45, 0.0, 1.0));
        aerialCol += vec3(1.0, 0.82, 0.58) * sunScatter * 0.22;

        vec3 finalCol = mix(litCol, aerialCol, hazeAmt);
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `}),O=new Y(T,D);O.frustumCulled=!1,n.add(O),r.push(T,D);let k=new Pf,A=[],j=[],ee=[],M=[];for(let e=0;e<=240;e++){let t=e/240,n=G.lerp(36,-196,t),r=fy(n),i=py(n)*2.05;for(let e=0;e<=52;e++){let t=(e/52-.5)*2*i,a=r+t,o=l-y(a,n);A.push(a,l,n),j.push(t,-n),ee.push(o)}}for(let e=0;e<240;e++)for(let t=0;t<52;t++){let n=e*53+t,r=n+1,i=n+53,a=i+1;M.push(n,r,i,r,a,i)}k.setAttribute(`position`,new Sf(A,3)),k.setAttribute(`aFlowPos`,new Sf(j,2)),k.setAttribute(`aDepth`,new Sf(ee,1)),k.setIndex(M),k.computeVertexNormals();let N={uTime:{value:0},uDeepColor:{value:new J(t.waterDeepHex)},uShallowColor:{value:new J(t.waterGlowHex)},uSkyReflect:{value:new J(t.skyHorizonHex).lerp(new J(0x98bdd6),.42)},uAccentColor:{value:new J(t.accentHex)},uFogColor:{value:new J(t.fogHex)},uFogDensity:{value:.0056},uRipplePos:{value:new q(0,l,-10)},uRippleTime:{value:15},uMagic:{value:.3}},te=new Ih({transparent:!0,depthWrite:!1,side:0,uniforms:N,vertexShader:`
      uniform float uTime;
      attribute vec2 aFlowPos;
      attribute float aDepth;
      varying vec2 vFlowPos;
      varying float vDepth;
      varying vec3 vWorldPos;

      void main() {
        vFlowPos = aFlowPos;
        vDepth = aDepth;
        vec3 p = position;
        // Dampen vertical wave height smoothly to 0 at the shoreline so water never clips or saws into banks
        float shoreCalm = smoothstep(0.0, 0.58, aDepth);
        float wave = (sin(aFlowPos.y * 0.85 + uTime * 2.2 + aFlowPos.x * 0.55) * 0.022
                    + cos(aFlowPos.y * 1.65 + uTime * 2.9 - aFlowPos.x * 0.95) * 0.011) * shoreCalm;
        p.y += wave;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyReflect;
      uniform vec3 uAccentColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uRipplePos;
      uniform float uRippleTime;
      uniform float uMagic;

      varying vec2 vFlowPos;
      varying float vDepth;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.45);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.02 + vec2(1.3, 4.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        // Cleanly discard dry under-bank skirt; depth-feathering handles the shoreline seamlessly
        if (vDepth <= 0.002) discard;
        float depth = vDepth;

        // Isotropic meter-scale river current flowing downstream from northern mountains (+Z)
        vec2 flowUvA = vec2(vFlowPos.x * 0.62, vFlowPos.y * 0.36 + uTime * 0.72);
        vec2 flowUvB = vec2(vFlowPos.x * 1.28 + 2.4, vFlowPos.y * 0.78 + uTime * 1.18);

        float h0 = fbm(flowUvA) * 0.58 + fbm(flowUvB) * 0.42;
        float hx = fbm(flowUvA + vec2(0.06, 0.0)) * 0.58 + fbm(flowUvB + vec2(0.06, 0.0)) * 0.42;
        float hz = fbm(flowUvA + vec2(0.0, 0.06)) * 0.58 + fbm(flowUvB + vec2(0.0, 0.06)) * 0.42;

        // Calmer micro-ripples in very shallow water near the banks, livelier current mid-stream
        float rippleAmp = mix(1.4, 3.2, smoothstep(0.0, 0.65, depth));
        vec3 N = normalize(vec3((h0 - hx) * rippleAmp, 1.0, (h0 - hz) * rippleAmp));

        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = max(0.0, dot(N, V));
        float fresnel = pow(1.0 - ndv, 3.4);

        // True Beer-Lambert depth absorption: clear aqua shallows -> deep alpine sapphire-teal
        float deepFactor = smoothstep(0.10, 1.38, depth);
        float shallowFactor = 1.0 - smoothstep(0.04, 0.62, depth);
        vec3 waterCol = mix(uShallowColor, uDeepColor, deepFactor);

        // Sunlit emerald-aqua refracted caustics visible through crystal-clear shallow margins
        float caustic = smoothstep(0.56, 0.84, fbm(vec2(vFlowPos.x * 1.05, vFlowPos.y * 0.62 + uTime * 0.82)));
        waterCol += vec3(0.14, 0.34, 0.38) * caustic * (0.25 + shallowFactor * 0.48) * smoothstep(0.02, 0.16, depth);

        // Clean cool atmospheric sky mirror reflection (gentler in thin shoreline film)
        vec3 coolSky = mix(uSkyReflect, vec3(0.68, 0.82, 0.92), 0.38);
        float reflectStrength = clamp((0.12 + fresnel * 0.66) * mix(0.42, 1.0, smoothstep(0.0, 0.45, depth)), 0.0, 0.80);
        waterCol = mix(waterCol, coolSky, reflectStrength);

        // Crisp sparkling sunlight specular highlights dancing on wave crests
        vec3 sunDir = normalize(vec3(-0.24, 0.36, -0.90));
        vec3 H = normalize(sunDir + V);
        float specSharp = pow(max(0.0, dot(N, H)), 110.0);
        float specSoft = pow(max(0.0, dot(N, H)), 24.0);
        vec3 glintCol = mix(vec3(0.96, 0.98, 1.0), uAccentColor, 0.25);
        waterCol += glintCol * (specSharp * 1.95 + specSoft * 0.20) * smoothstep(0.02, 0.22, depth);

        // Natural delicate foaming ripples lapping organically along the true shoreline & bridge piers
        float foamNoise = fbm(vec2(vFlowPos.x * 1.35, vFlowPos.y * 0.85 + uTime * 0.95));
        float lapRipple = sin(depth * 22.0 - uTime * 2.4 + foamNoise * 5.0) * 0.5 + 0.5;
        float shoreBand = (1.0 - smoothstep(0.05, 0.36, depth)) * smoothstep(0.015, 0.075, depth);
        float kissLine = (1.0 - smoothstep(0.02, 0.13, depth)) * smoothstep(0.006, 0.038, depth);
        float bankFoam = shoreBand * smoothstep(0.46, 0.80, foamNoise * 0.68 + lapRipple * 0.42) * 0.44
                       + kissLine * smoothstep(0.36, 0.72, foamNoise) * 0.38;
        float bridgeWake = exp(-pow((vWorldPos.z + 128.0) * 0.28, 2.0))
                         * smoothstep(0.18, 0.55, depth)
                         * smoothstep(0.46, 0.78, foamNoise) * 0.48;
        float streamStreak = smoothstep(0.72, 0.90, foamNoise) * deepFactor * 0.16;
        float totalFoam = clamp(bankFoam + bridgeWake + streamStreak, 0.0, 0.68);
        waterCol = mix(waterCol, vec3(0.91, 0.95, 0.98), totalFoam);

        // Interactive 3D click golden shockwave ripple ring
        float rDist = length(vWorldPos.xz - uRipplePos.xz);
        float rRad = uRippleTime * 6.5;
        float rRing = exp(-pow((rDist - rRad) * 1.45, 2.0)) * exp(-uRippleTime * 1.35);
        waterCol += mix(uAccentColor, vec3(1.0, 0.96, 0.82), 0.55) * rRing * (1.05 + uMagic * 0.5);

        // Match exact scene FogExp2 distance blend
        float camDist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
        waterCol = mix(waterCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

        // Seamless crystal shoreline feathering: fades smoothly to 0 at depth = 0, deepens mid-channel
        float shoreFeather = smoothstep(0.0, 0.24, depth);
        float bodyAlpha = mix(0.32, 0.90, smoothstep(0.0, 1.05, depth));
        float alpha = clamp((bodyAlpha + fresnel * 0.22 + totalFoam * 0.34) * shoreFeather, 0.0, 0.94);
        gl_FragColor = vec4(waterCol, alpha);
      }
    `}),ne=new Y(k,te);ne.renderOrder=1,n.add(ne),r.push(k,te);let re={uTime:{value:0},uStrength:{value:1}},ie=(e,t=!1)=>{e.onBeforeCompile=e=>{e.uniforms.uWindTime=re.uTime,e.uniforms.uWindStrength=re.uStrength,e.vertexShader=`uniform float uWindTime;
uniform float uWindStrength;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vec4 wInst = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wInst = instanceMatrix * wInst;
        #endif
        float gust = sin(uWindTime * 1.45 + wInst.x * 0.24 + wInst.z * 0.20) * 0.19
                   + sin(uWindTime * 3.2 + wInst.x * 0.72 - wInst.z * 0.54) * 0.065;
        ${t?`
        float crownBend = clamp((transformed.y - 1.2) / 6.5, 0.05, 1.25);
        float leafTipFlutter = uv.y * sin(uWindTime * 4.8 + wInst.x * 2.1 + wInst.z * 1.9) * 0.055;
        transformed.x += (gust * crownBend + leafTipFlutter) * uWindStrength;
        transformed.z += (gust * 0.58 * crownBend + leafTipFlutter * 0.7) * uWindStrength;
        `:`
        float tipBend = uv.y * uv.y * uWindStrength;
        transformed.x += gust * 1.15 * tipBend;
        transformed.z += gust * 0.72 * tipBend;
        `}
        `)}},ae=oy(11401,{trunkHeight:3.5,trunkRadius:.39,crownSpread:3.75,primaryLimbs:6,sprigScale:1.22}),oe=oy(28917,{trunkHeight:3.85,trunkRadius:.36,crownSpread:3.5,primaryLimbs:5,sprigScale:1.16}),se=sy(49203),ce=cy(77421),le=new Rh({map:e.bark.albedo,normalMap:e.bark.normal,normalScale:new K(1.65,1.65),roughnessMap:e.bark.roughness,roughness:.92,metalness:.02}),P=new Rh({map:e.oakSprig.albedo,normalMap:e.oakSprig.normal,normalScale:new K(1.25,1.25),alphaTest:.28,side:2,roughness:.68,metalness:.02,vertexColors:!0,color:t.oakTintHex});ie(P,!0);let ue=new Rh({map:e.pineSprig.albedo,normalMap:e.pineSprig.normal,normalScale:new K(1.3,1.3),alphaTest:.28,side:2,roughness:.74,metalness:.02,vertexColors:!0,color:t.pineTintHex});ie(ue,!0);let de=[],fe=(e,t,n,r,i,a)=>{let o=i-n,s=a-r,c=o*o+s*s,l=c>1e-4?G.clamp(((e-n)*o+(t-r)*s)/c,0,1):0;return Math.hypot(e-(n+o*l),t-(r+s*l))};for(let e=0;e<310&&de.length<138;e++){let e=24-i()*202,t=fy(e),n=py(e),r=t+(i()>.5?1:-1)*(n+3.8+i()**1.32*33),a=!1;for(let t=0;t<my.length;t++){let n=my[t],i=t===3?3.8:2.6;if(Math.hypot(r-n.x,e-n.z)<n.radius+i){a=!0;break}}if(fe(r,e,.2,-40.8,-10.8,-52)<8.6&&(a=!0),fe(r,e,-2.8,-62,12.2,-76)<10.8&&(a=!0),fe(r,e,.6,-40.5,-2.8,-62)<7.8&&(a=!0),Math.abs(e+128)<9.5&&Math.abs(r-fy(-128))<21&&(a=!0),e>-126&&e<-102&&Math.abs(r-(fy(-128)-8.2))<7.5&&(a=!0),a)continue;let o=!1;for(let t=0;t<de.length;t++)if(Math.hypot(r-de[t].x,e-de[t].z)<4.2){o=!0;break}if(o)continue;let s=yy(r,e);if(s<.08||s>18)continue;let c=i()<.54;de.push({x:r,y:s,z:e,scale:.8+i()*.68,isOak:c,variant:i()<.5?0:1,rot:i()*Math.PI*2})}let pe=de.filter(e=>e.isOak&&e.variant===0),me=de.filter(e=>e.isOak&&e.variant===1),he=de.filter(e=>!e.isOak),F=new kd,ge=new J,_e=[0xffffff,0xf2f8e4,0xf8e6c2,0xe4f0d8,0xf4dca8],ve=[0xf4faf2,0xe4f2e6,0xd8ecdc,0xecf6e8],ye=(e,t,r,a)=>{let o=Math.max(1,e.length),s=new hp(t.woodGeo,le,o),c=new hp(t.foliageGeo,r,o);s.castShadow=!0,s.receiveShadow=!0,c.castShadow=!0,c.receiveShadow=!0,e.forEach((e,t)=>{F.position.set(e.x,e.y-.14,e.z),F.rotation.set((i()-.5)*.06,e.rot,(i()-.5)*.06);let n=e.scale*(.9+i()*.22),r=e.scale*(.92+i()*.24);F.scale.set(n,r,n),F.updateMatrix(),s.setMatrixAt(t,F.matrix),c.setMatrixAt(t,F.matrix),ge.setHex(a[t%a.length]),c.setColorAt(t,ge)}),s.count=e.length,c.count=e.length,s.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),n.add(s,c)};ye(pe,ae,P,_e),ye(me,oe,P,_e),ye(he,se,ue,ve);let be=new hp(ce,P,120);be.castShadow=!0,be.receiveShadow=!0;let I=[0xd6ecbc,0xc8e4ae,0xe2f0c4,0xbcd8a4],xe=0;for(let e=0;e<300&&xe<120;e++){let e=16-i()*188,t=fy(e),n=py(e),r=t+(i()>.5?1:-1)*(n*1.14+i()**1.2*18),a=!1;for(let t of my)if(Math.hypot(r-t.x,e-t.z)<t.radius*.72){a=!0;break}if(a)continue;let o=yy(r,e);if(o<.05||o>11)continue;let s=.65+i()*.68;F.position.set(r,o-.04,e),F.rotation.set((i()-.5)*.16,i()*Math.PI*2,(i()-.5)*.16),F.scale.set(s*(.95+i()*.35),s*(.85+i()*.35),s*(.95+i()*.35)),F.updateMatrix(),be.setMatrixAt(xe,F.matrix),ge.setHex(I[xe%I.length]),be.setColorAt(xe,ge),xe++}be.count=xe,be.instanceMatrix.needsUpdate=!0,be.instanceColor&&(be.instanceColor.needsUpdate=!0),n.add(be);let L=ly(9421),Se=new Rh({vertexColors:!0,side:2,roughness:.72,metalness:.02,color:t.grassTintHex});ie(Se,!1);let Ce=2800,we=new hp(L,Se,Ce);we.receiveShadow=!0;let R=[0xcce09c,0xb8d486,0xd8e8a4,0xa8c87a,0xe2e498],Te=new q(0,1,0),z=new q,Ee=new Mu,De=new Mu,Oe=new fd,ke=0;for(let e=0;e<4600&&ke<Ce;e++){let t,n;if(e<1500){let r=my[e<460?0:Math.floor(i()*my.length)],a=i()*Math.PI*2,o=2.4+i()**.75*(r.radius*1.9);t=r.x+Math.cos(a)*o,n=r.z+Math.sin(a)*o}else if(e<2900){n=22-i()*196;let e=fy(n),r=py(n);t=e+(i()>.5?1:-1)*(r*(1.02+i()**1.25*1.15))}else{n=22-i()*196;let e=fy(n),r=py(n);t=e+(i()>.5?1:-1)*(r*1.3+i()*20)}let r=yy(t,n);if(r<-.06||r>9)continue;let a=!1;for(let e=0;e<my.length;e++){if(e===5)continue;let r=my[e],i=e===0?4.4:e===2?4.8:e===6?6.2:3.2;if(Math.hypot(t-r.x,n-r.z)<i){a=!0;break}}if(Math.hypot(t- -9.5,n- -7.2)<3.6&&(a=!0),a)continue;by(t,n,z),Ee.setFromUnitVectors(Te,z),Oe.set(0,i()*Math.PI*2,0),De.setFromEuler(Oe),F.quaternion.copy(Ee).multiply(De);let o=.72+i()*.92;F.position.set(t,r-.03,n),F.scale.set(o*(.9+i()*.35),o*(.75+i()*.65),o*(.9+i()*.35)),F.updateMatrix(),we.setMatrixAt(ke,F.matrix),ge.setHex(R[Math.floor(i()*R.length)]),we.setColorAt(ke,ge),ke++}we.count=ke,we.instanceMatrix.needsUpdate=!0,we.instanceColor&&(we.instanceColor.needsUpdate=!0),n.add(we);let Ae=new hp(L,Se,420);Ae.receiveShadow=!0;let je=[8956774,7312468,0x9ab46a,6324810,8298076],Me=0;for(let e=0;e<1800&&Me<420;e++){let e=18-i()*192,t=fy(e),n=py(e),r=t+(i()>.5?1:-1)*(n*(.86+i()*.68));if(Math.abs(e+128)<6.5||e>-10&&e<3&&r<2.2&&r>-11.5)continue;let a=y(r,e);if(a<-.4||a>.09999999999999998)continue;let o=2+Math.floor(i()*3);for(let t=0;t<o&&Me<420;t++){let t=r+(i()-.5)*.85,n=e+(i()-.5)*.85,a=y(t,n);if(a<-.44||a>.14)continue;F.position.set(t,a-.04,n),F.rotation.set((i()-.5)*.16,i()*Math.PI*2,(i()-.5)*.16);let o=1.15+i()*.95;F.scale.set(o*.72,o*(1.35+i()*.65),o*.72),F.updateMatrix(),Ae.setMatrixAt(Me,F.matrix),ge.setHex(je[Math.floor(i()*je.length)]),Ae.setColorAt(Me,ge),Me++}}Ae.count=Me,Ae.instanceMatrix.needsUpdate=!0,Ae.instanceColor&&(Ae.instanceColor.needsUpdate=!0),n.add(Ae),r.push(ae.woodGeo,ae.foliageGeo,oe.woodGeo,oe.foliageGeo,se.woodGeo,se.foliageGeo,ce,le,P,ue,L,Se);let Ne=new yh(1,2),Pe=Ne.attributes.position;for(let e=0;e<Pe.count;e++){let t=Pe.getX(e),n=Pe.getY(e),r=Pe.getZ(e),i=1+Math.sin(t*3.1+n*2.4)*.14+Math.cos(r*2.9-t*2.1)*.12;Pe.setXYZ(e,t*i*1.15,n*i*.72,r*i*1.05)}Ne.computeVertexNormals();let Fe=new Rh({map:e.stone.albedo,normalMap:e.stone.normal,normalScale:new K(1.4,1.4),roughnessMap:e.stone.roughness,roughness:.88,metalness:.05}),Ie=new hp(Ne,Fe,86);Ie.castShadow=!0,Ie.receiveShadow=!0;let Le=0;for(let e=0;e<172&&Le<86;e++){let t=18-i()*190,n=fy(t),r=py(t),a=n+(e%2==0?-1:1)*(r*(.94+i()*.42));if(t>-10&&t<4&&a<2.5&&a>-12.5)continue;let o=yy(a,t),s=.55+i()*1.35;F.position.set(a,o-s*.24,t),F.rotation.set(i()*.5,i()*Math.PI*2,i()*.5),F.scale.set(s*(.9+i()*.5),s*(.7+i()*.4),s*(.9+i()*.5)),F.updateMatrix(),Ie.setMatrixAt(Le,F.matrix),Le++}Ie.count=Le,Ie.instanceMatrix.needsUpdate=!0,n.add(Ie),r.push(Ne,Fe);let Re=new yh(1,2),ze=Re.attributes.position;for(let e=0;e<ze.count;e++){let t=ze.getX(e),n=ze.getY(e),r=ze.getZ(e),i=1+Math.sin(t*2.7+r*1.9)*.13+Math.cos(n*3.2-t*2.2)*.09+Math.sin(r*3.8+n*2.1)*.06;ze.setXYZ(e,t*i*1.18,n*i*.56,r*i*.94)}Re.computeVertexNormals();let Be=new Rh({map:e.stone.albedo,normalMap:e.stone.normal,normalScale:new K(1.15,1.15),roughnessMap:e.stone.roughness,roughness:.76,metalness:.06}),Ve=new hp(Re,Be,900);Ve.castShadow=!0,Ve.receiveShadow=!0;let He=[8554896,0x9c9284,7766638,6054763,0xa8957c,7236194],Ue=new q(0,1,0),We=new q,Ge=new Mu,Ke=new Mu,qe=new fd,Je=0;for(let e=0;e<440&&Je<900;e++){let t=18-i()*192,n=fy(t),r=py(t),a=n+(e%2==0?-1:1)*(r*(.76+i()**1.25*.78)),o=yy(a,t);if(o<-.68||o>5.5)continue;let s=.075+i()**1.8*.3,c=s*(.85+i()*.65),l=s*(.65+i()*.55),u=s*(.82+i()*.62);by(a,t,We),Ge.setFromUnitVectors(Ue,We),qe.set((i()-.5)*.45,i()*Math.PI*2,(i()-.5)*.45),Ke.setFromEuler(qe),Ge.multiply(Ke),F.position.set(a,o+l*.14,t),F.quaternion.copy(Ge),F.scale.set(c,l,u),F.updateMatrix(),Ve.setMatrixAt(Je,F.matrix),ge.setHex(He[Math.floor(i()*He.length)]),o<-.1&&ge.multiplyScalar(.76),Ve.setColorAt(Je,ge),Je++}for(let e=0;e<900&&Je<900;e++){let t,n;if(e<520){let r=my[e<130?0:Math.floor(i()*my.length)],a=i()*Math.PI*2,o=1.6+i()**.85*(r.radius*1.45);t=r.x+Math.cos(a)*o,n=r.z+Math.sin(a)*o}else{n=16-i()*188;let e=fy(n),r=py(n);t=e+(i()>.5?1:-1)*(r*1.1+i()*16)}let r=yy(t,n);if(r<-.35||r>9.5)continue;let a=.065+i()**1.9*.28,o=a*(.8+i()*.72),s=a*(.58+i()*.58),c=a*(.8+i()*.68);by(t,n,We),Ge.setFromUnitVectors(Ue,We),qe.set((i()-.5)*.35,i()*Math.PI*2,(i()-.5)*.35),Ke.setFromEuler(qe),Ge.multiply(Ke),F.position.set(t,r+s*.14,n),F.quaternion.copy(Ge),F.scale.set(o,s,c),F.updateMatrix(),Ve.setMatrixAt(Je,F.matrix),ge.setHex(He[Math.floor(i()*He.length)]),Ve.setColorAt(Je,ge),Je++}Ve.count=Je,Ve.instanceMatrix.needsUpdate=!0,Ve.instanceColor&&(Ve.instanceColor.needsUpdate=!0),n.add(Ve),r.push(Re,Be);let Ye=new Sh(.68,1.32,4,7);Ye.translate(0,.66,0);let Xe=Ye.attributes.position;for(let e=0;e<Xe.count;e++){let t=Xe.getX(e),n=Xe.getY(e),r=n/1.32,i=r**1.55*.78,a=n-r**2.35*.34,o=Math.abs(t)*.22*(1-r*.4);Xe.setXYZ(e,t,a,i-o)}Ye.computeVertexNormals();let Ze=new Rh({map:e.woodlandFern,alphaTest:.32,side:2,roughness:.78,metalness:.02,color:t.grassTintHex});ie(Ze);let Qe=new hp(Ye,Ze,280);Qe.receiveShadow=!0;let $e=[7245124,6061112,8100427,5205810],et=0;for(let e=0;e<220&&et<280;e++){let e=14-i()*184,t=fy(e),n=py(e),r=t+(i()>.5?1:-1)*(n*1.15+i()*14.5),a=!1;for(let t of my)if(Math.hypot(r-t.x,e-t.z)<t.radius*.58){a=!0;break}if(a)continue;let o=yy(r,e);if(o<.02||o>7.5)continue;let s=.62+i()*.58,c=i()*Math.PI*2;by(r,e,We),Ge.setFromUnitVectors(Ue,We);for(let t=0;t<5&&et<280;t++){let n=c+t/5*Math.PI*2+(i()-.5)*.42,a=.14+i()*.24;qe.set(a,n,(i()-.5)*.16,`YXZ`),Ke.setFromEuler(qe),F.quaternion.copy(Ge).multiply(Ke),F.position.set(r,o-.04,e);let l=s*(.82+i()*.34);F.scale.set(l,l,l),F.updateMatrix(),Qe.setMatrixAt(et,F.matrix),ge.setHex($e[(et+t)%$e.length]),Qe.setColorAt(et,ge),et++}}Qe.count=et,Qe.instanceMatrix.needsUpdate=!0,Qe.instanceColor&&(Qe.instanceColor.needsUpdate=!0),n.add(Qe),r.push(Ye,Ze);let tt=new Sh(16,4.2),nt={uTime:{value:0},uColor:{value:new J(t.fogHex).lerp(new J(0xc8d8e8),.38)},uOpacity:{value:.24}},rt=new Ih({transparent:!0,depthWrite:!1,side:2,uniforms:nt,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        float wisp = noise(vec2(vUv.x * 3.4 - uTime * 0.12, vUv.y * 2.1)) * 0.65
                   + noise(vec2(vUv.x * 6.8 + uTime * 0.08, vUv.y * 4.0)) * 0.35;
        float edge = smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x)
                   * smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
        float alpha = smoothstep(0.32, 0.82, wisp) * edge * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `}),it=[];for(let e=0;e<16;e++){let t=8-e*11.2,r=new Y(tt,rt);r.position.set(fy(t),.75+e%3*.28,t),r.rotation.y=(i()-.5)*.4,r.renderOrder=2,n.add(r),it.push(r)}r.push(tt,rt);let at=new Sh(.3,.4,5,6),ot=at.attributes.position;for(let e=0;e<ot.count;e++){let t=ot.getX(e),n=ot.getY(e),r=Math.cos(n/.2*Math.PI*.5)*.055,i=t/.15*(t/.15)*.068,a=Math.max(0,n/.2)**2*.032,o=t/.15*(n/.2)*.022;ot.setZ(e,r+i+a+o)}at.computeVertexNormals();let st=new Rh({map:e.singleOakLeaf,alphaTest:.34,side:2,roughness:.66,metalness:.04,color:t.fallenLeafTintHex});st.onBeforeCompile=e=>{e.uniforms.uWindTime=re.uTime,e.uniforms.uWindStrength=re.uStrength,e.vertexShader=`uniform float uWindTime;
uniform float uWindStrength;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vec4 lw = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        lw = instanceMatrix * lw;
      #endif
      float gustWave = sin(uWindTime * 1.9 + lw.x * 0.45 + lw.z * 0.35);
      float rustle = smoothstep(0.35, 1.0, gustWave) * uWindStrength;
      float edgeMask = smoothstep(0.0, 0.2, abs(uv.x - 0.5) + abs(uv.y - 0.5));
      transformed.z += sin(uWindTime * 7.5 + lw.x * 3.1 + lw.z * 2.7) * 0.028 * rustle * edgeMask;
      transformed.y += rustle * 0.014 * edgeMask;
      `)};let ct=new hp(at,st,680);ct.castShadow=!0,ct.receiveShadow=!0;let lt=[0xe6b44a,0xc97028,0xa2441c,0xc49234,8687418,0xd88832],ut=0;for(let e=0;e<1200&&ut<680;e++){let t,n;if(e<520){let r=my[e<150?0:e<260?3:Math.floor(i()*my.length)],a=i()*Math.PI*2,o=1.2+i()**.78*(r.radius*1.55);t=r.x+Math.cos(a)*o,n=r.z+Math.sin(a)*o}else if(e<820&&de.length>0){let e=de[Math.floor(i()*de.length)],r=i()*Math.PI*2,a=.8+i()*4.8;t=e.x+Math.cos(r)*a,n=e.z+Math.sin(r)*a}else{n=16-i()*188;let e=fy(n),r=py(n);t=e+(i()>.5?1:-1)*(r*1.02+i()*14.5)}let r=yy(t,n);if(r<-.22||r>9.5)continue;by(t,n,We),Ge.setFromUnitVectors(Ue,We),qe.set(-Math.PI/2+(i()-.5)*.44,i()*Math.PI*2,(i()-.5)*.44,`YXZ`),Ke.setFromEuler(qe),F.quaternion.copy(Ge).multiply(Ke);let a=.72+i()*.76,o=.042+i()*.055;F.position.set(t+We.x*o,r+We.y*o,n+We.z*o),F.scale.set(a,a*(.9+i()*.25),a),F.updateMatrix(),ct.setMatrixAt(ut,F.matrix),ge.setHex(lt[Math.floor(i()*lt.length)]),ct.setColorAt(ut,ge),ut++}ct.count=ut,ct.instanceMatrix.needsUpdate=!0,ct.instanceColor&&(ct.instanceColor.needsUpdate=!0),n.add(ct);let dt=new Rh({map:e.singleOakLeaf,alphaTest:.34,side:2,roughness:.72,metalness:.02,color:t.airborneTintHex}),ft=new hp(at,dt,150);ft.frustumCulled=!1;let pt=Array.from({length:150},(e,t)=>{let n=14-i()*182;return ge.setHex(lt[t%lt.length]),ft.setColorAt(t,ge),{baseX:fy(n)+(i()-.5)*28,baseZ:n,heightOffset:.35+i()*7.8,speed:.22+i()*.36,phase:i()*Math.PI*2,scale:.7+i()*.78,spin:(i()-.5)*3.1}});ft.instanceColor&&(ft.instanceColor.needsUpdate=!0),n.add(ft),r.push(at,st,dt);let mt=new Sh(.42,.56,4,6),ht={uTime:{value:0},uMap:{value:e.parchmentPage}},gt=new Ih({transparent:!0,depthWrite:!1,side:2,uniforms:ht,vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.z += sin(uTime * 3.2 + uv.x * 5.0 + uv.y * 4.0) * 0.05;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.1) discard;
        gl_FragColor = vec4(tex.rgb * 0.85, tex.a * 0.78);
      }
    `}),_t=Array.from({length:8},(e,t)=>{let r=new Y(mt,gt),i=-6-t*21;return n.add(r),{mesh:r,centerX:fy(i)+(t%2==0?-5.5:5.5),centerZ:i,phase:t*1.4}});r.push(mt,gt);let vt=new Pf,yt=new Float32Array([0,0,-.22,-.55,.08,.04,0,0,.24,-.55,.08,.04,-1.15,-.04,.22,-.45,.04,.16,0,0,-.22,0,0,.24,.55,.08,.04,.55,.08,.04,.45,.04,.16,1.15,-.04,.22]);vt.setAttribute(`position`,new yf(yt,3)),vt.computeVertexNormals();let bt={uTime:{value:0},uColor:{value:new J(1448740)}},xt=new Ih({side:2,uniforms:bt,vertexShader:`
      uniform float uTime;
      attribute float aPhase;
      void main() {
        vec3 p = position;
        float wingTip = abs(p.x);
        p.y += sin(uTime * 5.2 + aPhase) * wingTip * 0.36;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
      }
    `}),St=Array.from({length:10},(e,t)=>{let i=vt.clone(),a=new Float32Array(12).fill(t*1.15);i.setAttribute(`aPhase`,new yf(a,1));let o=new Y(i,xt),s=.55+t%3*.18;return o.scale.setScalar(s),n.add(o),r.push(i),{mesh:o,orbitZ:-25-t*16,orbitRadius:12+t%4*5,altitude:15+t%3*4.5,speed:.22+t%4*.04,phase:t*.9}});r.push(vt,xt);let Ct=new Float32Array(780),wt=new Float32Array(780);for(let e=0;e<260;e++){let t=14-i()*190,n=fy(t)+(i()-.5)*34,r=Math.max(.2,yy(n,t))+.4+i()*8.5;Ct[e*3]=n,Ct[e*3+1]=r,Ct[e*3+2]=t,wt[e*3]=i(),wt[e*3+1]=.5+i()*1.2,wt[e*3+2]=i()*Math.PI*2}let Tt=new Pf;Tt.setAttribute(`position`,new yf(Ct,3)),Tt.setAttribute(`aSeed`,new yf(wt,3));let Et={uTime:{value:0},uColorA:{value:new J(0xffb852)},uColorB:{value:new J(7133439)},uMagic:{value:.3}},Dt=new Ih({transparent:!0,depthWrite:!1,blending:2,uniforms:Et,vertexShader:`
      uniform float uTime;
      uniform float uMagic;
      attribute vec3 aSeed;
      varying float vAlpha;
      varying float vMix;
      void main() {
        vec3 p = position;
        float t = uTime * aSeed.y;
        p.x += sin(t * 0.8 + aSeed.z) * 1.1;
        p.y += sin(t * 1.1 + aSeed.z * 1.3) * 0.75 + mod(uTime * 0.35 * aSeed.y + aSeed.x * 6.0, 6.0) * 0.25;
        p.z += cos(t * 0.7 + aSeed.z) * 0.8;
        vAlpha = 0.3 + 0.7 * pow(0.5 + 0.5 * sin(t * 2.2 + aSeed.z), 2.0);
        vMix = step(0.62, aSeed.x);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((58.0 * (0.85 + uMagic * 0.55)) / max(1.0, -mv.z), 2.0, 12.0);
      }
    `,fragmentShader:`
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying float vAlpha;
      varying float vMix;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float glow = exp(-d * d * 18.0);
        vec3 col = mix(uColorA, uColorB, vMix);
        gl_FragColor = vec4(col * 1.6, glow * vAlpha * 0.85);
      }
    `}),Ot=new Bp(Tt,Dt);Ot.frustumCulled=!1,n.add(Ot),r.push(Tt,Dt);let kt=new Float32Array(1950),At=new Float32Array(1950);for(let e=0;e<650;e++){let t=22-i()*204,n=fy(t)+(i()-.5)*48,r=1+i()*19;kt[e*3]=n,kt[e*3+1]=r,kt[e*3+2]=t,At[e*3]=i(),At[e*3+1]=.65+i()*.95,At[e*3+2]=i()*Math.PI*2}let jt=new Pf;jt.setAttribute(`position`,new yf(kt,3)),jt.setAttribute(`aSeed`,new yf(At,3));let Mt={uTime:{value:0},uSnowOpacity:{value:t.snowAmount}},Nt=new Ih({transparent:!0,depthWrite:!1,uniforms:Mt,vertexShader:`
      uniform float uTime;
      attribute vec3 aSeed;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        float fallSpeed = 1.15 * aSeed.y;
        p.y = mod(p.y - uTime * fallSpeed + aSeed.x * 20.0, 20.0) - 0.4;
        p.x += sin(uTime * 0.75 * aSeed.y + aSeed.z) * 1.45;
        p.z += cos(uTime * 0.58 * aSeed.y + aSeed.z * 1.3) * 1.1;
        vAlpha = smoothstep(0.0, 1.8, p.y + 0.4) * smoothstep(20.0, 17.5, p.y + 0.4);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((52.0 * (0.65 + aSeed.x * 0.65)) / max(1.0, -mv.z), 2.0, 9.0);
      }
    `,fragmentShader:`
      uniform float uSnowOpacity;
      varying float vAlpha;
      void main() {
        if (uSnowOpacity < 0.01) discard;
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float soft = smoothstep(0.5, 0.08, d);
        gl_FragColor = vec4(0.94, 0.97, 1.0, soft * vAlpha * uSnowOpacity * 0.92);
      }
    `}),Pt=new Bp(jt,Nt);Pt.frustumCulled=!1,n.add(Pt),r.push(jt,Nt);let Ft=new J(t.skyZenithHex),It=new J(t.skyHorizonHex),Lt=new J(t.accentHex),Rt=new J(t.fogHex),zt=new J(t.waterDeepHex),Bt=new J(t.waterGlowHex),Vt=new J(t.skyHorizonHex).lerp(new J(0x98bdd6),.42),Ht=new J(t.oakTintHex),Ut=new J(t.pineTintHex),Wt=new J(t.grassTintHex),Gt=new J(t.groundTintHex),Kt=new J(t.fallenLeafTintHex),qt=new J(t.airborneTintHex),Jt=new J(0xffffff).lerp(new J(0xdceaf6),t.snowAmount*.38),B=new J(t.sunLightHex),Yt=new J,Xt=t.snowAmount;return{group:n,riverMesh:ne,terrainMesh:S,triggerWaterRipple(e){N.uRipplePos.value.copy(e),N.uRippleTime.value=0},applyFinish(e){Ft.setHex(e.skyZenithHex),It.setHex(e.skyHorizonHex),Lt.setHex(e.accentHex),Rt.setHex(e.fogHex),zt.setHex(e.waterDeepHex),Bt.setHex(e.waterGlowHex),Vt.setHex(e.skyHorizonHex).lerp(new J(0x98bdd6),.42),Ht.setHex(e.oakTintHex),Ut.setHex(e.pineTintHex),Wt.setHex(e.grassTintHex),Gt.setHex(e.groundTintHex),Kt.setHex(e.fallenLeafTintHex),qt.setHex(e.airborneTintHex),Jt.setHex(0xffffff).lerp(new J(0xdceaf6),e.snowAmount*.38),B.setHex(e.sunLightHex),Xt=e.snowAmount},update({elapsed:e,delta:t,cameraPos:n,magicIntensity:r,reducedMotion:i}){let a=i?e*.18:e,s=1-Math.exp(-3.2*t);o.uTime.value=a,o.uTopColor.value.lerp(Ft,s),o.uHorizonColor.value.lerp(It,s),o.uAccentColor.value.lerp(Lt,s),o.uFogColor.value.lerp(Rt,s),c.position.set(n.x*.5,0,n.z),N.uTime.value=a,N.uDeepColor.value.lerp(zt,s),N.uShallowColor.value.lerp(Bt,s),N.uSkyReflect.value.lerp(Vt,s),N.uAccentColor.value.lerp(Lt,s),N.uFogColor.value.lerp(Rt,s),N.uRippleTime.value=Math.min(20,N.uRippleTime.value+t),N.uMagic.value=r,P.color.lerp(Ht,s),ue.color.lerp(Ut,s),Se.color.lerp(Wt,s),Ze.color.lerp(Wt,s),x.color.lerp(Gt,s),st.color.lerp(Kt,s),dt.color.lerp(qt,s),Fe.color.lerp(Jt,s),Be.color.lerp(Jt,s),b.uSnowAmount.value=G.lerp(b.uSnowAmount.value,Xt,s),E.uHorizonColor.value.copy(o.uHorizonColor.value),E.uFogColor.value.copy(o.uFogColor.value),E.uSunColor.value.lerp(B,s),E.uPineColor.value.copy(ue.color),E.uSnowAmount.value=b.uSnowAmount.value,E.uCameraPos.value.copy(n),Mt.uTime.value=a,Mt.uSnowOpacity.value=b.uSnowAmount.value,Pt.visible=Mt.uSnowOpacity.value>.01,re.uTime.value=a,re.uStrength.value=.75+r*.65,nt.uTime.value=a,Yt.copy(o.uFogColor.value).lerp(new J(0xcbd8e6),.35),nt.uColor.value.copy(Yt),nt.uOpacity.value=.16+r*.12;for(let e=0;e<150;e++){let t=pt[e],n=(t.phase/(Math.PI*2)+a*t.speed*.14)%1,r=t.baseX+Math.sin(a*.9+t.phase)*2.2,i=t.baseZ+Math.cos(a*.7+t.phase)*1.4,o=Math.max(-.2,yy(r,i))+(1-n)*t.heightOffset+.12;F.position.set(r,o,i),F.rotation.set(a*t.spin+t.phase,a*t.spin*.8,Math.sin(a*2+t.phase)),F.scale.setScalar(t.scale),F.updateMatrix(),ft.setMatrixAt(e,F.matrix)}ft.instanceMatrix.needsUpdate=!0,ht.uTime.value=a;for(let e=0;e<_t.length;e++){let t=_t[e],n=t.centerX+Math.sin(a*.42+t.phase)*2.6,r=t.centerZ+Math.cos(a*.36+t.phase)*2.2,i=Math.max(.8,yy(n,r))+1.6+Math.sin(a*.8+t.phase)*.65;t.mesh.position.set(n,i,r),t.mesh.rotation.set(Math.sin(a*.8+t.phase)*.4,a*.35+t.phase,Math.cos(a*.9+t.phase)*.3)}bt.uTime.value=a;for(let e=0;e<St.length;e++){let t=St[e],n=a*t.speed+t.phase,r=fy(t.orbitZ)+Math.cos(n)*t.orbitRadius,i=t.orbitZ+Math.sin(n)*(t.orbitRadius*.6),o=t.altitude+Math.sin(n*2)*1.1;t.mesh.position.set(r,o,i),t.mesh.rotation.y=-n,t.mesh.rotation.z=Math.sin(n)*.18}Et.uTime.value=a,Et.uMagic.value=r,Et.uColorA.value.lerp(Lt,s)},dispose(){for(let e of r)e.dispose()}}}function $(e,t=7.4){e.computeVertexNormals();let n=e.attributes.position,r=e.attributes.normal,i=new Float32Array(n.count*2),a=1/t;for(let e=0;e<n.count;e++){let t=n.getX(e),o=n.getY(e),s=n.getZ(e),c=Math.abs(r.getX(e)),l=Math.abs(r.getY(e)),u=Math.abs(r.getZ(e));l>=c&&l>=u?(i[e*2]=t*a,i[e*2+1]=s*a):c>=u?(i[e*2]=s*a,i[e*2+1]=o*a):(i[e*2]=t*a,i[e*2+1]=o*a)}e.setAttribute(`uv`,new yf(i,2))}function Cy(e,t,n,r,i){let a=new Ad,o=new bh([new K(0,0),new K(.22,0),new K(.2,.08),new K(.14,.16),new K(.1,.34),new K(.075,.38),new K(.068,1.05),new K(.095,1.12),new K(.062,1.18),new K(.052,2.02),new K(.078,2.08),new K(.03,2.28),new K(0,2.34)],12),s=new Y(o,e);s.castShadow=!0,a.add(s);let c=new Dh(new dm([new q(0,1.72,0),new q(0,2.15,r*.22),new q(0,2.3,r*.56),new q(0,2.08,r*.68)]),14,.028,8,!1),l=new Y(c,e);l.castShadow=!0,a.add(l);let u=new Dh(new dm([new q(0,1.38,.04*r),new q(0,1.62,r*.26),new q(0,1.98,r*.34),new q(0,2.22,r*.44)]),12,.018,6,!1);a.add(new Y(u,e));let d=r*.68,f=new Ad;f.position.set(0,1.78,d);let p=new Eh(.045,.012,6,12),m=new Y(p,e);m.position.y=.29,f.add(m);let h=new Jp(.24,.2,6),g=new Y(h,e);g.position.y=.17,g.castShadow=!0,f.add(g);let _=new Z(.15,.09,.09,6),v=new Y(_,e);v.position.y=-.22,f.add(v);let y=new Jp(.055,.12,6);y.rotateX(Math.PI);let b=new Y(y,t);b.position.y=-.31,f.add(b);let x=new Z(.155,.12,.31,6),S=new Y(x,n);S.position.y=-.025,f.add(S);let C=new Z(.012,.012,.34,5);for(let t=0;t<6;t++){let n=t/6*Math.PI*2,r=new Y(C,e);r.position.set(Math.cos(n)*.152,-.025,Math.sin(n)*.152),r.rotation.z=Math.cos(n)*.08,r.rotation.x=-Math.sin(n)*.08,f.add(r)}return a.add(f),i.push(o,c,u,p,h,_,y,x,C),a}function wy(e,t,n,r,i){let a=new Ad,o=new Ih({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uTime:{value:0},uSeed:{value:t},uIntensity:{value:1}},vertexShader:`
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float h = uv.y;
        p.x += sin(uTime * 6.5 + h * 5.0 + uSeed) * 0.14 * h;
        p.z += cos(uTime * 5.8 + h * 4.5 + uSeed) * 0.14 * h;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSeed;
      uniform float uIntensity;
      varying vec2 vUv;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p); p = p * 2.05 + vec2(1.7, 3.1); a *= 0.5;
        }
        return v;
      }

      void main() {
        float dx = (vUv.x - 0.5) * 2.0;
        float dy = vUv.y;
        float cone = mix(0.92, 0.16, pow(dy, 0.85));
        float rad = abs(dx) / max(0.08, cone);

        vec2 nUv = vec2(dx * 2.2 + uSeed, dy * 2.8 - uTime * 3.6);
        float turb = fbm(nUv + vec2(fbm(nUv * 1.5 - vec2(0.0, uTime * 1.4)) * 0.85, 0.0));

        float base = smoothstep(0.0, 0.16, dy);
        float tip = 1.0 - smoothstep(0.42, 0.98, dy + (0.48 - turb) * 0.55);
        float body = (1.0 - smoothstep(0.14, 1.0, rad + (0.48 - turb) * 0.72)) * base * tip;
        if (body < 0.02) discard;

        float temp = clamp(body * (1.28 - dy * 0.5) + turb * 0.2, 0.0, 1.0);
        vec3 col = mix(vec3(0.92, 0.18, 0.02), vec3(1.0, 0.52, 0.08), smoothstep(0.1, 0.55, temp));
        col = mix(col, vec3(1.0, 0.95, 0.68), smoothstep(0.58, 0.96, temp));

        gl_FragColor = vec4(col * uIntensity * 1.25, body * 0.92);
      }
    `});n.push(o);let s=new Sh(1.45*e,2.2*e,6,10);s.translate(0,1.05*e,0);for(let e=0;e<3;e++){let t=new Y(s,o);t.rotation.y=e/3*Math.PI,t.renderOrder=3,a.add(t)}let c=new Ih({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:{value:0},uSeed:{value:t}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        float dx = (vUv.x - 0.5) * 2.0 - vUv.y * 0.25;
        float wisp = noise(vec2(dx * 2.4 + uSeed, vUv.y * 3.0 - uTime * 0.9)) * 0.65
                   + noise(vec2(dx * 5.0, vUv.y * 5.5 - uTime * 1.4)) * 0.35;
        float rad = 1.0 - smoothstep(0.25, 0.98, abs(dx) / (0.45 + vUv.y * 0.65));
        float fade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.35, vUv.y);
        float alpha = smoothstep(0.36, 0.82, wisp) * rad * fade * 0.28;
        vec3 col = mix(vec3(0.45, 0.34, 0.28), vec3(0.22, 0.24, 0.29), vUv.y);
        gl_FragColor = vec4(col, alpha);
      }
    `});r.push(c);let l=new Sh(2.1*e,4.4*e);l.translate(0,2.8*e,0);for(let e=0;e<2;e++){let t=new Y(l,c);t.rotation.y=e*Math.PI/2+.4,t.renderOrder=2,a.add(t)}let u=new jg(0xff8e36,5.5*e,22*e,1.6);return u.position.set(0,1.4*e,0),a.add(u),i.push(s,o,l,c),{group:a,light:u}}function Ty(e,t,n,r,i,a){let o=new Ad,s=new bh([new K(0,0),new K(.55,0),new K(.45,.16),new K(.22,.34),new K(.16,1.05),new K(.34,1.24),new K(.76,1.56),new K(.84,1.72),new K(.68,1.72),new K(.56,1.48),new K(0,1.42)],24),c=new Y(s,e);c.castShadow=!0,c.receiveShadow=!0,o.add(c);let l=new Th(.56,16,10,0,Math.PI*2,0,Math.PI*.5),u=new Rh({color:3871238,emissive:0xff5410,emissiveIntensity:2.2,roughness:.9}),d=new Y(l,u);d.position.y=1.42,d.scale.y=.42,o.add(d);let f=wy(.68,n,r,i,a);return f.group.position.y=1.48,o.add(f.group),o.scale.setScalar(t),a.push(s,l,u),{group:o,light:f.light}}function Ey(e,t){let n=new Ad,r=[],i=[],a=[],o=[],s=[],c=new Rh({map:e.stone.albedo,normalMap:e.stone.normal,normalScale:new K(1.5,1.5),roughnessMap:e.stone.roughness,roughness:.85,metalness:.06}),l=new Rh({color:6448750,map:e.stone.albedo,normalMap:e.stone.normal,normalScale:new K(1.6,1.6),roughnessMap:e.stone.roughness,roughness:.78,metalness:.14}),u=new zh({map:e.metal.albedo,normalMap:e.metal.normal,normalScale:new K(1.3,1.3),roughnessMap:e.metal.roughness,color:0x9aa2ab,metalness:.92,roughness:.34,clearcoat:.25}),d=new zh({map:e.metal.albedo,normalMap:e.metal.normal,normalScale:new K(.8,.8),color:0xd9a84e,metalness:.94,roughness:.22,clearcoat:.55}),f=new Rh({map:e.bark.albedo,normalMap:e.bark.normal,normalScale:new K(1.65,1.65),roughnessMap:e.bark.roughness,roughness:.92,metalness:.02}),p=new zh({color:6561319,roughness:.84,metalness:.05,sheen:.75,sheenColor:new J(0xc46b4c),sheenRoughness:.65,side:2}),m=new Rh({color:4533019,roughness:.82,metalness:.05});r.push(c,l,u,d,f,p,m);let h=(t,o,s,c,l,u,d,f,p,m=.08,h=1.85)=>{o.position.copy(s),n.add(o);let g=new Sh(l*h,l*h);g.rotateX(-Math.PI/2);let _=new Kf({map:e.runeCircle,color:d,transparent:!0,opacity:.12,blending:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),v=new Y(g,_);v.position.y=m,o.add(v);let y=new Z(l,l,u,12);y.translate(0,u*.5,0);let b=new Kf({visible:!1}),x=new Y(y,b);x.userData.nodeId=t,x.layers.set(1),o.add(x),a.push(x),r.push(g,_,y,b),i.push({id:t,group:o,anchorWorld:s.clone(),labelWorld:s.clone().add(new q(0,c,0)),hitProxy:x,auraMesh:v,auraMat:_,accentLight:f,baseLightIntensity:p,baseAccentColor:new J(d)})},g=new q(-7.8,yy(-7.8,-6),-6),_=new Ad,v=new Ad;v.position.set(-1.55,0,-1.15),v.rotation.y=.72,_.add(v);let y=new zh({map:e.tentCanvas,roughness:.88,metalness:.02,sheen:.55,sheenColor:new J(0xc88d64),sheenRoughness:.75,side:2}),b=new Rh({color:7031342,map:e.bark.albedo,normalMap:e.bark.normal,normalScale:new K(.85,.85),roughness:.84,metalness:.04}),x=new Rh({color:0xb79b6c,roughness:.94,metalness:0}),S=new Rh({map:e.campRug,roughness:.95,metalness:.02}),C=new Rh({map:e.tacticalMap,roughness:.86,metalness:.02,side:2}),w=new Rh({color:7217190,roughness:.94,metalness:.02}),T=new Rh({color:0xd4c3a3,roughness:.92,metalness:0}),E=new Rh({color:0xffd584,emissive:0xff9228,emissiveIntensity:3.4,roughness:.2}),D=new Z(2.68,2.78,.09,24),O=new Y(D,b);O.position.y=.035,O.receiveShadow=!0,v.add(O);let k=new X(3.35,.035,3.65),A=new Y(k,S);A.position.set(0,.095,.22),A.receiveShadow=!0,v.add(A);let j=new bh([new K(.06,4.78),new K(.45,4.18),new K(1.18,3.46),new K(2.08,2.84),new K(2.92,2.38),new K(2.96,2.12)],24),ee=j.attributes.position;for(let e=0;e<ee.count;e++){let t=ee.getX(e),n=ee.getY(e),r=ee.getZ(e),i=Math.hypot(t,r);if(i>.25&&n>2.2){let a=Math.abs(Math.sin(Math.atan2(r,t)*6))*.09*Math.min(1,i/2.6);ee.setY(e,n-a)}if(n<=2.16){let i=Math.sin(Math.atan2(r,t)*12)*.075;ee.setY(e,n+i)}}j.computeVertexNormals();let M=new Y(j,y);M.castShadow=!0,M.receiveShadow=!0,v.add(M);let N=.62,te=new Z(2.64,2.74,2.42,28,4,!0,N,Math.PI*2-N*2),ne=te.attributes.position;for(let e=0;e<ne.count;e++){let t=ne.getX(e),n=ne.getY(e),r=ne.getZ(e),i=Math.sin(Math.atan2(t,r)*14)*.045*(1-(n+1.21)/3),a=Math.hypot(t,r)||1;ne.setX(e,t+t/a*i),ne.setZ(e,r+r/a*i)}te.computeVertexNormals();let re=new Y(te,y);re.position.y=1.21,re.castShadow=!0,re.receiveShadow=!0,v.add(re);let ie=new bh([new K(.16,0),new K(.32,.35),new K(.24,.78),new K(.13,1.15),new K(.26,1.65),new K(.34,2.34)],12),ae=new Eh(.155,.028,8,18);ae.rotateX(Math.PI/2);for(let e of[-1,1]){let t=e*.57,n=Math.sin(t)*2.58,r=Math.cos(t)*2.58,i=new Y(ie,p);i.position.set(n,.04,r),i.scale.set(.85,1,.55),i.rotation.y=t,i.castShadow=!0,v.add(i);let a=new Y(ae,d);a.position.set(n,1.18,r),v.add(a)}let oe=new Z(.068,.088,4.82,12),se=new Y(oe,f);se.position.set(0,2.41,-.45),se.castShadow=!0,v.add(se);let ce=new Jp(.11,.52,14),le=new Y(ce,d);le.position.set(0,5.02,0),v.add(le);let P=new Sh(1.15,.34,8,2);P.translate(.575,0,0);let ue=P.attributes.position;for(let e=0;e<ue.count;e++){let t=ue.getX(e),n=ue.getY(e),r=1-t/1.15*.85;ue.setY(e,n*r)}P.computeVertexNormals();let de=new Y(P,p);de.position.set(0,4.92,0),de.rotation.y=-.35,v.add(de);let fe=new Z(.042,.052,2.42,8),pe=new Z(.025,.015,.36,6),me=new Z(.011,.011,2.68,5);for(let e=0;e<10;e++){let t=N+e/9*(Math.PI*2-N*2),n=Math.sin(t)*2.66,r=Math.cos(t)*2.66,i=new Y(fe,f);if(i.position.set(n,1.21,r),i.castShadow=!0,v.add(i),e%2==0||e===9){let e=Math.sin(t)*4.05,i=Math.cos(t)*4.05,a=new Y(pe,f);a.position.set(e,.14,i),a.rotation.z=-Math.sin(t)*.35,a.rotation.x=Math.cos(t)*.35,v.add(a);let o=new Y(me,x);o.position.set((n+e)*.5,1.24,(r+i)*.5),o.lookAt(e,.14,i),o.rotateX(Math.PI/2),v.add(o)}}let he=new Ad;he.position.set(-.98,.11,-.18),he.rotation.y=.48,v.add(he);let F=new X(1.38,.08,.78),ge=new Y(F,b);ge.position.y=.78,ge.castShadow=!0,ge.receiveShadow=!0,he.add(ge);let _e=new X(.08,.78,.08);for(let e of[-.56,.56])for(let t of[-.28,.28]){let n=new Y(_e,b);n.position.set(e,.39,t),n.castShadow=!0,he.add(n)}let ve=new X(1.16,.06,.07),ye=new Y(ve,b);ye.position.set(0,.22,0),he.add(ye);let be=new Sh(.76,.54);be.rotateX(-Math.PI/2);let I=new Y(be,C);I.position.set(-.08,.828,.02),I.rotation.y=.08,he.add(I);let xe=new Z(.025,.025,.55,8);xe.rotateX(Math.PI/2);for(let e of[-.46,.3]){let t=new Y(xe,T);t.position.set(e,.84,.02),he.add(t)}let L=new X(.28,.06,.21);[4987422,1980456,1911620].forEach((e,t)=>{let n=new Rh({color:e,roughness:.78,metalness:.08}),i=new Y(L,n);i.position.set(.45,.85+t*.062,-.14),i.rotation.y=(t-1)*.18,i.castShadow=!0,he.add(i),r.push(n)});let Se=new Z(.065,.08,.03,12),Ce=new Y(Se,d);Ce.position.set(.46,.835,.2),he.add(Ce);let we=new Z(.026,.03,.16,10),R=new Y(we,T);R.position.set(.46,.92,.2),he.add(R);let Te=new Jp(.022,.07,8),z=new Y(Te,E);z.position.set(.46,1.03,.2),he.add(z);let Ee=new Z(.24,.22,.06,14),De=new Y(Ee,b);De.position.set(.02,.46,.62),De.castShadow=!0,he.add(De);let Oe=new Z(.026,.022,.46,6);for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.3,n=new Y(Oe,b);n.position.set(.02+Math.cos(t)*.14,.23,.62+Math.sin(t)*.14),n.rotation.z=-Math.cos(t)*.15,n.rotation.x=Math.sin(t)*.15,he.add(n)}let ke=new Ad;ke.position.set(.96,.11,-.58),ke.rotation.y=-.32,v.add(ke);let Ae=new X(1.02,.22,1.88),je=new Y(Ae,b);je.position.y=.13,je.castShadow=!0,je.receiveShadow=!0,ke.add(je);let Me=new X(.94,.16,1.78),Ne=new Y(Me,T);Ne.position.y=.28,Ne.receiveShadow=!0,ke.add(Ne);let Pe=new X(.98,.11,1.18),Fe=new Y(Pe,w);Fe.position.set(0,.34,.26),Fe.castShadow=!0,ke.add(Fe);let Ie=new X(.68,.14,.34),Le=new Y(Ie,m);Le.position.set(0,.4,-.64),Le.rotation.x=.14,ke.add(Le);let Re=new Ad;Re.position.set(-.22,.11,-1.58),Re.rotation.y=.12,v.add(Re);let ze=new X(.96,.48,.56),Be=new Y(ze,b);Be.position.y=.24,Be.castShadow=!0,Be.receiveShadow=!0,Re.add(Be);let Ve=new Z(.28,.28,.96,12,1,!1,0,Math.PI);Ve.rotateZ(Math.PI/2);let He=new Y(Ve,b);He.position.y=.48,He.castShadow=!0,Re.add(He);let Ue=new X(.065,.5,.59);for(let e of[-.34,.34]){let t=new Y(Ue,u);t.position.set(e,.25,0),Re.add(t)}let We=new X(.11,.14,.06),Ge=new Y(We,d);Ge.position.set(0,.42,.29),Re.add(Ge);let Ke=new Ad;Ke.position.set(0,2.08,.85);let qe=new Z(.012,.012,.92,6),Je=new Y(qe,u);Je.position.y=.62,Ke.add(Je);let Ye=new Jp(.21,.18,6),Xe=new Y(Ye,u);Xe.position.y=.15,Ke.add(Xe);let Ze=new Z(.135,.105,.26,6),Qe=new Y(Ze,E);Qe.position.y=-.02,Ke.add(Qe);let $e=new Z(.13,.08,.07,6),et=new Y($e,u);et.position.y=-.18,Ke.add(et);let tt=new Z(.01,.01,.29,5);for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=new Y(tt,u);n.position.set(Math.cos(t)*.13,-.02,Math.sin(t)*.13),Ke.add(n)}v.add(Ke);let nt=new jg(0xffa042,5.2,11.5,1.5);nt.position.set(0,1.85,.45),v.add(nt);let rt=2.05,it=1.68,at=new Xp(.3,1);for(let e=0;e<11;e++){let t=e/11*Math.PI*2,n=new Y(at,c);n.position.set(rt+Math.cos(t)*1.02,.14,it+Math.sin(t)*1.02),n.scale.set(1.12,.65,.94),n.rotation.set(e*.5,t,e*.3),n.castShadow=!0,n.receiveShadow=!0,_.add(n)}let ot=new Z(.1,.12,1.48,10);for(let e=0;e<4;e++){let t=new Y(ot,f),n=e/4*Math.PI+.3;t.position.set(rt+Math.cos(n)*.14,.22,it+Math.sin(n)*.14),t.rotation.set(Math.PI/2-.32,n,.22),_.add(t)}let st=new Th(.54,14,8,0,Math.PI*2,0,Math.PI*.5),ct=new Rh({color:3871238,emissive:0xff4c0c,emissiveIntensity:2,roughness:.92}),lt=new Y(st,ct);lt.position.set(rt,.08,it),lt.scale.y=.36,_.add(lt);let ut=.92,dt=new q(0,1,0),ft=new q(ut,0,0),pt=new q(-.08,2.56,0),mt=new Z(.03,.044,ft.distanceTo(pt),8);for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.4,n=new q(rt+Math.cos(t)*ut,0,it+Math.sin(t)*ut),r=new q(rt-Math.cos(t)*.08,2.56,it-Math.sin(t)*.08),i=new q().subVectors(r,n).normalize(),a=new Y(mt,f);a.position.addVectors(n,r).multiplyScalar(.5),a.quaternion.setFromUnitVectors(dt,i),a.castShadow=!0,_.add(a)}let ht=new Eh(.075,.022,8,16);ht.rotateX(Math.PI/2);let gt=new Y(ht,u);gt.position.set(rt,2.36,it),_.add(gt);let _t=new Z(.013,.013,.54,6),vt=new Y(_t,u);vt.position.set(rt,2.1,it),_.add(vt);let yt=new Th(.34,20,14,0,Math.PI*2,1.02,Math.PI-1.02),bt=new Y(yt,u);bt.position.set(rt,1.36,it),bt.castShadow=!0,_.add(bt);let xt=new Eh(.292,.03,8,24);xt.rotateX(Math.PI/2);let St=new Y(xt,u);St.position.set(rt,1.54,it),_.add(St);let Ct=new Eh(.3,.014,8,20,Math.PI),wt=new Y(Ct,u);wt.position.set(rt,1.54,it),wt.rotation.y=.45,_.add(wt);let Tt=new qp(.275,18);Tt.rotateX(-Math.PI/2);let Et=new Rh({color:3809298,roughness:.25,metalness:.08}),Dt=new Y(Tt,Et);Dt.position.set(rt,1.49,it),_.add(Dt);let Ot=new Z(.22,.24,1.85,12);Ot.rotateZ(Math.PI/2);let kt=new Y(Ot,f);kt.position.set(.62,.22,3.05),kt.rotation.y=.58,kt.castShadow=!0,kt.receiveShadow=!0;let At=new Y(Ot,f);At.position.set(3.45,.22,2.35),At.rotation.y=-.85,At.castShadow=!0,At.receiveShadow=!0,_.add(kt,At);let jt=wy(.4,1.2,o,s,r);jt.group.position.set(rt,.12,it),jt.light.intensity=6.2,jt.light.distance=22,_.add(jt.group),r.push(st,ct,ht,xt,Ct,Tt,Et);let Mt=new yh(.92,2);$(Mt,5.2);let Nt=new Y(Mt,c);Nt.position.set(3.15,.34,-.78),Nt.scale.set(1.18,.7,1.05),Nt.castShadow=!0,Nt.receiveShadow=!0,_.add(Nt);let Pt=new Ad,Ft=new Mm;Ft.moveTo(0,0),Ft.lineTo(.11,.15),Ft.lineTo(.08,1.95),Ft.lineTo(0,2.25),Ft.lineTo(-.08,1.95),Ft.lineTo(-.11,.15),Ft.closePath();let It=new gh(Ft,{depth:.035,bevelEnabled:!0,bevelThickness:.018,bevelSize:.015,bevelSegments:3});It.center();let Lt=new Y(It,u);Lt.position.y=1.05,Lt.castShadow=!0,Pt.add(Lt);let Rt=new X(.76,.09,.12),zt=new Y(Rt,d);zt.position.y=2.18,Pt.add(zt);let Bt=new Z(.048,.056,.56,12),Vt=new Y(Bt,m);Vt.position.y=2.48,Pt.add(Vt);let Ht=new xh(.11,1),Ut=new Y(Ht,d);Ut.position.y=2.82,Pt.add(Ut),Pt.position.set(3.15,.44,-.78),Pt.rotation.set(.08,-.55,-.14),_.add(Pt),r.push(y,b,x,S,C,w,T,E,D,k,j,te,ie,ae,oe,ce,P,fe,pe,me,F,_e,ve,be,xe,L,Se,we,Te,Ee,Oe,Ae,Me,Pe,Ie,ze,Ve,Ue,We,qe,Ye,Ze,$e,tt,at,ot,mt,_t,yt,Ot,Mt,It,Rt,Bt,Ht),h(`me`,_,g,5.8,4.8,5.2,0xffa642,jt.light,6.2);let Wt=new q(11.4,yy(11.4,-28),-28),Gt=new Ad;Gt.rotation.y=-.62;let Kt=new Z(4.1,4.45,.44,32);$(Kt,5.8);let qt=new Z(3.35,3.65,.36,32);$(qt,5.4);let Jt=new Y(Kt,l);Jt.position.y=.22,Jt.castShadow=!0,Jt.receiveShadow=!0;let B=new Y(qt,c);B.position.y=.6,B.castShadow=!0,B.receiveShadow=!0,Gt.add(Jt,B);let Yt=new X(2.9,.26,.72);$(Yt,4.8);let Xt=new X(2.5,.26,.68);$(Xt,4.8);let Zt=new Y(Yt,l);Zt.position.set(0,.13,4.35),Zt.receiveShadow=!0;let Qt=new Y(Xt,c);Qt.position.set(0,.42,3.72),Qt.receiveShadow=!0,Gt.add(Zt,Qt);let $t=new Mm;$t.moveTo(-2.55,0),$t.lineTo(-2.55,3.3),$t.quadraticCurveTo(-2.42,5.65,0,6.72),$t.quadraticCurveTo(2.42,5.65,2.55,3.3),$t.lineTo(2.55,0),$t.lineTo(1.7,0),$t.lineTo(1.7,3.18),$t.quadraticCurveTo(1.62,4.92,0,5.76),$t.quadraticCurveTo(-1.62,4.92,-1.7,3.18),$t.lineTo(-1.7,0),$t.closePath();let en=new gh($t,{depth:1.04,bevelEnabled:!0,bevelThickness:.12,bevelSize:.1,bevelSegments:3,curveSegments:28});en.translate(0,.76,-.52),$(en,6.2);let tn=new Y(en,c);tn.castShadow=!0,tn.receiveShadow=!0,Gt.add(tn);let nn=new Mm;nn.moveTo(-1.74,0),nn.lineTo(-1.74,3.18),nn.quadraticCurveTo(-1.65,4.96,0,5.8),nn.quadraticCurveTo(1.65,4.96,1.74,3.18),nn.lineTo(1.74,0),nn.lineTo(1.42,0),nn.lineTo(1.42,3.06),nn.quadraticCurveTo(1.36,4.65,0,5.42),nn.quadraticCurveTo(-1.36,4.65,-1.42,3.06),nn.lineTo(-1.42,0),nn.closePath();let rn=new gh(nn,{depth:1.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2,curveSegments:28});rn.translate(0,.76,-.62),$(rn,5.4);let an=new Y(rn,l);an.castShadow=!0,an.receiveShadow=!0,Gt.add(an);let on=new X(1.38,.82,1.56);$(on,4.8);for(let e of[-1,1]){let t=new Y(on,l);t.position.set(e*2.12,1.15,0),t.castShadow=!0,t.receiveShadow=!0,Gt.add(t)}let sn=new X(.68,1.05,1.44);$(sn,4.4);let cn=new Y(sn,l);cn.position.set(0,7.12,0),cn.castShadow=!0,Gt.add(cn);let ln=new Rh({color:9367807,emissive:2541311,emissiveIntensity:3,roughness:.16,metalness:.15}),un=new xh(.16,0);for(let[e,t]of[[-2.12,2.2],[-2.12,3.6],[-1.78,5.05],[-.98,6.18],[0,7.12],[.98,6.18],[1.78,5.05],[2.12,3.6],[2.12,2.2]])for(let n of[-.64,.64]){let r=new Y(un,ln);r.position.set(e,t,n),r.scale.set(.75,1.35,.55),Gt.add(r)}let dn=new Mm;dn.moveTo(-1.46,0),dn.lineTo(-1.46,3.08),dn.quadraticCurveTo(-1.38,4.7,0,5.46),dn.quadraticCurveTo(1.38,4.7,1.46,3.08),dn.lineTo(1.46,0),dn.closePath();let fn=new Ch(dn,28);fn.translate(0,.76,0);let pn={uTime:{value:0},uMagic:{value:.3}},mn=new Ih({transparent:!0,depthWrite:!1,side:2,uniforms:pn,vertexShader:`
      varying vec2 vLocal;
      void main() {
        vLocal = position.xy - vec2(0.0, 3.30);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uMagic;
      varying vec2 vLocal;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p); p = p * 2.03 + vec2(1.7, 4.3); a *= 0.5;
        }
        return v;
      }
      mat2 rot2(float a) {
        float c = cos(a); float s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        // Normalized portal coordinates centered in the archway
        vec2 p = vLocal * vec2(0.70, 0.39);
        float r = length(p);

        // Seamless Cartesian differential rotation (stronger twist near core, ZERO atan branch cut!)
        vec2 sp1 = rot2(r * 3.4 - uTime * 1.15) * p;
        vec2 sp2 = rot2(-r * 2.1 + uTime * 0.65) * p;

        // Multi-layered domain-warped astral nebula plasma
        vec2 warp = vec2(
          fbm(sp1 * 2.6 + vec2(uTime * 0.28, -uTime * 0.22)),
          fbm(sp2 * 3.0 + vec2(-uTime * 0.24, uTime * 0.31))
        );
        float nebula = fbm(sp1 * 3.2 + (warp - 0.5) * 1.9);
        float tendrils = fbm(sp2 * 5.2 - (warp - 0.5) * 2.2 - vec2(0.0, uTime * 0.45));

        // Soft pulsing concentric arcane energy ripples (pure radial distance r -> 100% seamless)
        float pulseWave = 0.5 + 0.5 * sin(r * 14.0 - uTime * 3.4 + nebula * 3.2);
        float core = exp(-r * r * 3.2);
        float rimFade = smoothstep(1.08, 0.52, r);

        vec3 abyssIndigo = vec3(0.04, 0.10, 0.24);
        vec3 astralBlue  = vec3(0.10, 0.46, 0.78);
        vec3 arcaneCyan  = vec3(0.38, 0.88, 1.00);
        vec3 starWhite   = vec3(0.92, 0.98, 1.00);

        vec3 col = mix(abyssIndigo, astralBlue, smoothstep(0.22, 0.72, nebula));
        col = mix(col, arcaneCyan, smoothstep(0.45, 0.86, tendrils * 0.75 + pulseWave * 0.35));
        col = mix(col, starWhite, clamp(core * 0.72 + smoothstep(0.68, 0.94, nebula * tendrils * 1.35) * 0.65, 0.0, 1.0));

        // Delicate sparkling star motes swirling inside the portal rift
        float starField = pow(noise(sp1 * 18.0 + warp * 2.0), 10.0) * 1.8;
        col += starWhite * starField * rimFade;

        float alpha = clamp((0.68 + nebula * 0.26 + core * 0.14) * mix(0.65, 1.0, rimFade), 0.0, 0.96);
        gl_FragColor = vec4(col * (1.05 + uMagic * 0.32), alpha);
      }
    `}),hn=new Y(fn,mn);Gt.add(hn);let gn=new Ad;gn.position.set(0,3.75,0);let _n=new Xp(.24,0);$(_n,4);let vn=new Eh(.22,.025,6,12);for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=new Y(_n,l),r=2.65+e%2*.35;n.position.set(Math.cos(t)*r,Math.sin(t)*r*.92,Math.sin(t*2)*.45),n.scale.set(.72,1.48,.68),n.rotation.set(e*.5,t,e*.3),n.castShadow=!0;let i=new Y(vn,ln);i.rotation.x=Math.PI/2,n.add(i),gn.add(n)}Gt.add(gn);let yn=new Z(.3,.4,3.25,12);$(yn,5.2);let bn=new X(.86,.26,.86);$(bn,4.4);for(let e of[-1,1]){let t=e<0?1:.78,n=new Y(yn,c);n.position.set(e*3.15,1.62*t,1.35),n.scale.y=t,n.castShadow=!0,n.receiveShadow=!0,Gt.add(n);let r=new Y(bn,l);r.position.set(e*3.15,3.28*t,1.35),Gt.add(r);let i=new Y(un,ln);i.position.set(e*3.15,3.28*t+.42,1.35),i.scale.set(1.1,2,1.1),Gt.add(i)}let xn=new jg(5428479,7.8,26,1.45);xn.position.set(0,3.6,1.8),Gt.add(xn),r.push(Kt,qt,Yt,Xt,en,rn,on,sn,ln,un,fn,mn,_n,vn,yn,bn),h(`experiences`,Gt,Wt,7.8,4.6,7.6,5952767,xn,7.8);let Sn=new q(-10.8,yy(-10.8,-52),-52),Cn=new Ad;Cn.rotation.y=.78;let wn=new Rh({map:e.stone.albedo,normalMap:e.stone.normal,normalScale:new K(1.75,1.75),roughnessMap:e.stone.roughness,color:5659234,roughness:.84,metalness:.12}),Tn=new Rh({map:e.stone.albedo,normalMap:e.stone.normal,normalScale:new K(1.45,1.45),roughnessMap:e.stone.roughness,color:3422788,roughness:.8,metalness:.1}),En=new Rh({map:e.cathedralDoor.albedo,normalMap:e.cathedralDoor.normal,normalScale:new K(1.55,1.55),roughnessMap:e.cathedralDoor.roughness,color:8808527,roughness:.82,metalness:.04}),Dn=new zh({map:e.metal.albedo,normalMap:e.metal.normal,normalScale:new K(1.4,1.4),roughnessMap:e.metal.roughness,color:7107968,metalness:.92,roughness:.3,clearcoat:.25}),On=new zh({color:5057048,roughness:.76,metalness:.04,sheen:.4,sheenColor:new J(9196340)}),kn=new Rh({color:1710104,roughness:.92,metalness:.12}),An=new Rh({color:2755588,emissive:0xff4c08,emissiveIntensity:3.1,roughness:.72,metalness:.1}),jn=.44,Mn=new Z(4.85,5.18,.26,8);$(Mn,5.5);let Nn=new Z(4.45,4.62,.22,8);$(Nn,4.8);let Pn=new Y(Mn,wn);Pn.position.y=.13,Pn.receiveShadow=!0;let Fn=new Y(Nn,c);Fn.position.y=.33,Fn.receiveShadow=!0,Fn.castShadow=!0,Cn.add(Pn,Fn);let In=new X(2.65,.22,.72);$(In,4.2);let Ln=new X(2.35,.22,.56);$(Ln,4.2);let Rn=new Y(In,c);Rn.position.set(0,.11,4.48),Rn.receiveShadow=!0,Rn.castShadow=!0;let zn=new Y(Ln,c);zn.position.set(0,.33,4.08),zn.receiveShadow=!0,zn.castShadow=!0,Cn.add(Rn,zn);let Bn=new X(1.18,.14,2.38);$(Bn,3.6);let Vn=new Y(Bn,wn);Vn.scale.set(.16,1,1),Vn.position.set(-1.55-.52,.49,.52);let Hn=new Y(Bn,wn);Hn.scale.set(.16,1,1),Hn.position.set(-1.03,.49,.52);let Un=new X(1.24,.14,.2);$(Un,3.2);let Wn=new Y(Un,wn);Wn.position.set(-1.55,.49,1.66);let Gn=new Y(Un,wn);Gn.position.set(-1.55,.49,-.62),Cn.add(Vn,Hn,Wn,Gn);let Kn=new Sh(.92,2.15);Kn.rotateX(-Math.PI/2);let qn={uTime:{value:0}},Jn=new Ih({uniforms:qn,vertexShader:`
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec3 vPos;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(2.3, 1.7); a *= 0.5; }
        return v;
      }
      void main() {
        // Slowly flowing incandescent molten metal along the stone crucible channel
        vec2 p = vPos.xz * 2.4 - vec2(0.0, uTime * 0.42);
        vec2 warp = vec2(fbm(p + vec2(0.0, uTime * 0.25)), fbm(p * 1.4 - vec2(uTime * 0.18, 0.0)));
        float field = fbm(p * 1.6 + (warp - 0.5) * 1.35);
        float crust = smoothstep(0.32, 0.76, field);

        vec3 darkSlag   = vec3(0.09, 0.04, 0.03);
        vec3 deepRed    = vec3(0.76, 0.16, 0.01);
        vec3 brightLava = vec3(1.00, 0.46, 0.05);
        vec3 whiteHot   = vec3(1.00, 0.90, 0.52);

        vec3 col = mix(darkSlag, deepRed, smoothstep(0.15, 0.45, crust));
        col = mix(col, brightLava, smoothstep(0.42, 0.72, crust));
        col = mix(col, whiteHot, smoothstep(0.72, 0.94, crust));

        // Subtle cooler border against stone channel walls
        float edgeCool = smoothstep(0.46, 0.30, abs(vPos.x)) * smoothstep(1.08, 0.88, abs(vPos.z));
        col = mix(darkSlag * 1.2, col, mix(0.35, 1.0, edgeCool));
        gl_FragColor = vec4(col * 1.32, 1.0);
      }
    `}),Yn=new Y(Kn,Jn);Yn.position.set(-1.55,.5,.52),Cn.add(Yn);let Xn=new X(.96,.035,.045);for(let e=0;e<7;e++){let t=new Y(Xn,u);t.position.set(-1.55,.555,-.35+e*.29),t.castShadow=!0,Cn.add(t)}let Zn=new Ad;Zn.position.set(0,jn,-2.25);let Qn=new X(3.25,1.12,1.85);$(Qn,4.4);let $n=new Y(Qn,wn);$n.position.y=.56,$n.castShadow=!0,$n.receiveShadow=!0;let er=new X(3.48,.15,2.04);$(er,4.4);let tr=new Y(er,c);tr.position.y=1.18,tr.castShadow=!0,tr.receiveShadow=!0;let nr=new X(3.15,1.78,.48);$(nr,4.4);let rr=new Y(nr,wn);rr.position.set(0,2.12,-.68),rr.castShadow=!0,rr.receiveShadow=!0;let ir=new X(.68,1.68,1.38);$(ir,4.2);let ar=new Y(ir,wn);ar.position.set(-1.24,2.08,.08),ar.castShadow=!0,ar.receiveShadow=!0;let or=new Y(ir,wn);or.position.set(1.24,2.08,.08),or.castShadow=!0,or.receiveShadow=!0;let sr=new X(3.38,.34,1.56);$(sr,4.2);let cr=new Y(sr,c);cr.position.set(0,2.98,.08),cr.castShadow=!0,cr.receiveShadow=!0;let lr=new Mm;lr.moveTo(-1.05,0),lr.lineTo(-1.05,.72),lr.lineTo(1.05,.72),lr.lineTo(1.05,0),lr.absarc(0,0,.9,0,Math.PI,!1),lr.closePath();let ur=new gh(lr,{depth:.24,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2});$(ur,3.8);let dr=new Y(ur,c);dr.position.set(0,2.18,.66),dr.castShadow=!0;let fr=new Z(.95,2.18,1.55,4);fr.rotateY(Math.PI/4),$(fr,4.4);let pr=new Y(fr,wn);pr.scale.set(1.08,1,.68),pr.position.set(0,3.9,-.05),pr.castShadow=!0,pr.receiveShadow=!0;let mr=new X(1.32,2.55,1.18);$(mr,4.2);let hr=new Y(mr,wn);hr.position.set(0,5.88,-.18),hr.castShadow=!0,hr.receiveShadow=!0;let gr=new X(1.62,.24,1.48);$(gr,3.8);let _r=new Y(gr,c);_r.position.set(0,7.18,-.18),_r.castShadow=!0;let vr=new X(1.38,.08,1.24),yr=new Y(vr,u);yr.position.set(0,5.35,-.18);let br=new Y(vr,u);br.position.set(0,6.45,-.18);let xr=new Xp(.68,2),Sr=new Y(xr,An);Sr.scale.set(1.22,.42,.92),Sr.position.set(0,1.32,.05);let Cr=new Xp(.14,0);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,n=.45+e%3*.16,r=new Y(Cr,e%3==0?An:kn);r.position.set(Math.cos(t)*n*1.15,1.28+e%2*.08,.05+Math.sin(t)*n*.72),r.rotation.set(e*.8,e*1.1,e*.5),Zn.add(r)}let wr=wy(1.35,4.7,o,s,r);wr.group.position.set(0,1.38,.04),wr.light.intensity=9.5,wr.light.distance=22;let Tr=wy(1.25,12.1,o,s,r);Tr.group.position.set(0,7.12,-.18),Tr.group.children.forEach((e,t)=>{t<3&&(e.visible=!1)}),Tr.light.intensity=0,Zn.add($n,tr,rr,ar,or,cr,dr,pr,hr,_r,yr,br,Sr,wr.group,Tr.group),Cn.add(Zn);let Er=new Ad;Er.position.set(-2.38,jn,-1.9),Er.rotation.y=.22;let Dr=new X(.11,1.62,.11),Or=new Y(Dr,En);Or.position.set(-.35,.78,-.32),Or.rotation.z=-.14;let kr=new Y(Dr,En);kr.position.set(-.35,.78,.32),kr.rotation.z=-.14;let Ar=new X(.12,.12,.86),jr=new Y(Ar,En);jr.position.set(-.28,1.32,0),Er.add(Or,kr,jr);let Mr=new Mm;Mr.moveTo(.82,0),Mr.quadraticCurveTo(.25,.44,-.45,.42),Mr.quadraticCurveTo(-.88,.36,-.88,0),Mr.quadraticCurveTo(-.88,-.36,-.45,-.42),Mr.quadraticCurveTo(.25,-.44,.82,0);let Nr=new gh(Mr,{depth:.06,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:2});Nr.rotateX(Math.PI/2),$(Nr,2.5);let Pr=new Ad;Pr.position.set(0,1.42,0);let Fr=new Y(Nr,En);Fr.position.y=-.18,Fr.castShadow=!0;let Ir=new Ad;Ir.position.set(.76,0,0);let Lr=new Y(Nr,En);Lr.position.set(-.76,.24,0),Lr.castShadow=!0;let Rr=new Z(.025,.032,.85,8);Rr.rotateZ(Math.PI/2);let zr=new Y(Rr,u);zr.position.set(-1.72,.24,0),Ir.add(Lr,zr);let Br=new gh(Mr,{depth:.36,bevelEnabled:!1});Br.rotateX(Math.PI/2),Br.scale(.92,1,.92);let Vr=new Y(Br,On);Vr.position.y=.2,Vr.castShadow=!0;let Hr=new Z(.055,.105,.72,12);Hr.rotateZ(-Math.PI/2);let Ur=new Y(Hr,d);Ur.position.set(1.02,-.02,0),Ur.castShadow=!0,Pr.add(Fr,Vr,Ir,Ur),Er.add(Pr),Cn.add(Er);let Wr=new X(.46,.34,.46);$(Wr,2.8);let Gr=new X(.26,3.45,.26);$(Gr,3.2);let Kr=new X(.16,1.15,.16);$(Kr,2.6);for(let[e,t]of[[-3.15,-2.35],[3.15,-2.35],[-3.15,2.35],[3.15,2.35]]){let n=new Y(Wr,c);n.position.set(e,.61,t),n.castShadow=!0,n.receiveShadow=!0;let r=new Y(Gr,En);r.position.set(e,2.505,t),r.castShadow=!0,r.receiveShadow=!0,Cn.add(n,r);let i=new Y(Kr,En),a=e<0?1:-1;i.position.set(e+a*.42,3.76,t),i.rotation.z=a*-.78,i.castShadow=!0,Cn.add(i);let o=new Y(Kr,En),s=t<0?1:-1;o.position.set(e,3.76,t+s*.42),o.rotation.x=s*.78,o.castShadow=!0,Cn.add(o)}let qr=4.2,Jr=new X(6.95,.28,.28);$(Jr,3.8);let Yr=new X(.28,.28,5.45);$(Yr,3.8);let Xr=new Y(Jr,En);Xr.position.set(0,qr,2.35),Xr.castShadow=!0;let Zr=new Y(Jr,En);Zr.position.set(0,qr,-2.35),Zr.castShadow=!0;let Qr=new Y(Yr,En);Qr.position.set(-3.15,qr,0),Qr.castShadow=!0;let $r=new Y(Yr,En);$r.position.set(3.15,qr,0),$r.castShadow=!0,Cn.add(Xr,Zr,Qr,$r);let ei=.44,ti=new X(7.65,.16,3.55);$(ti,4.2);let ni=new Y(ti,Tn);ni.position.set(0,5.0200000000000005,1.56),ni.rotation.x=ei,ni.castShadow=!0,ni.receiveShadow=!0;let ri=new Y(ti,Tn);ri.position.set(0,5.0200000000000005,-1.56),ri.rotation.x=-.44,ri.castShadow=!0,ri.receiveShadow=!0;let ii=new X(7.78,.22,.24);$(ii,3.5);let ai=new Y(ii,En);ai.position.set(0,5.78,0),ai.castShadow=!0;let oi=new X(.2,1.48,.2);$(oi,2.8);let si=new Y(oi,En);si.position.set(0,4.98,2.35);let ci=new Y(oi,En);ci.position.set(0,4.98,-2.35),Cn.add(ni,ri,ai,si,ci);let li=new X(.12,.14,3.4);for(let e=-3;e<=3;e++){let t=e*1.12,n=new Y(li,En);n.position.set(t,4.92,1.56),n.rotation.x=ei;let r=new Y(li,En);r.position.set(t,4.92,-1.56),r.rotation.x=-.44,Cn.add(n,r)}let ui=new Ad;ui.position.set(.22,jn,.42),ui.rotation.y=-.26;let di=new Z(.56,.62,.74,20),fi=new Eh(.59,.028,8,24);fi.rotateX(Math.PI/2);let pi=new Y(di,f);pi.position.y=.37,pi.castShadow=!0,pi.receiveShadow=!0;let mi=new Y(fi,u);mi.position.y=.22;let hi=new Y(fi,u);hi.position.y=.56,ui.add(pi,mi,hi);let gi=new Mm;gi.moveTo(-.56,0),gi.lineTo(.56,0),gi.lineTo(.42,.16),gi.lineTo(.26,.38),gi.lineTo(.62,.5),gi.lineTo(.58,.62),gi.lineTo(-.74,.62),gi.lineTo(-.68,.44),gi.lineTo(-.28,.38),gi.lineTo(-.42,.16),gi.closePath();let _i=new gh(gi,{depth:.4,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:3});_i.translate(0,.74,-.2),$(_i,2.2);let vi=new Y(_i,Dn);vi.castShadow=!0,vi.receiveShadow=!0;let yi=new Jp(.165,.68,16);yi.rotateZ(-Math.PI/2),$(yi,2);let bi=new Y(yi,Dn);bi.position.set(.84,1.24,0),bi.castShadow=!0,bi.receiveShadow=!0;let xi=new X(.075,.02,.075),Si=new Y(xi,kn);Si.position.set(-.54,1.392,0),ui.add(vi,bi,Si);let Ci=new Ad;Ci.position.set(-.24,1.395,.05),Ci.rotation.y=.52;let wi=new Z(.074,.074,.24,8);wi.rotateZ(Math.PI/2),$(wi,1.4);let Ti=new Y(wi,Dn);Ti.position.set(0,.072,0),Ti.castShadow=!0;let Ei=new Z(.068,.074,.045,8);Ei.rotateZ(Math.PI/2);let Di=new Y(Ei,u);Di.position.set(.135,.072,0);let Oi=new X(.065,.13,.055),ki=new Y(Oi,u);ki.position.set(-.14,.072,0);let Ai=new X(.08,.15,.155),ji=new Y(Ai,d);ji.position.set(0,.074,0);let Mi=new Ad;Mi.position.set(0,.072,0),Mi.rotation.x=.072;let Ni=new Z(.022,.028,.56,10);Ni.rotateX(Math.PI/2);let Pi=new Y(Ni,En);Pi.position.set(0,0,.28),Pi.castShadow=!0;let Fi=new Z(.03,.031,.19,10);Fi.rotateX(Math.PI/2);let Ii=new Y(Fi,On);Ii.position.set(0,0,.45);let Li=new Th(.031,10,8),Ri=new Y(Li,d);Ri.position.set(0,0,.56),Mi.add(Pi,Ii,Ri),Ci.add(Ti,Di,ki,ji,Mi),ui.add(Ci);let zi=new X(.76,.032,.11),Bi=new Jp(.078,.22,4);Bi.rotateY(Math.PI/4),Bi.rotateZ(-Math.PI/2),Bi.scale(1,.29,1);let Vi=new Rh({color:4330502,emissive:0xff6214,emissiveIntensity:3.4,roughness:.42,metalness:.72}),Hi=new Ad;Hi.position.set(.24,1.413,-.06),Hi.rotation.y=-.35;let Ui=new Y(zi,Vi),Wi=new Y(Bi,Vi);Wi.position.set(.49,0,0);let Gi=new Z(.013,.015,.62,6);Gi.rotateZ(Math.PI/2);let Ki=new Y(Gi,u);Ki.position.set(-.56,.01,.035),Ki.rotation.y=.11;let qi=new Y(Gi,u);qi.position.set(-.56,.01,-.035),qi.rotation.y=-.11,Hi.add(Ui,Wi,Ki,qi),ui.add(Hi),Cn.add(ui);let Ji=new Ad;Ji.position.set(1.92,jn,.35);let Yi=new X(.145,.88,.055);$(Yi,2.2);for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=new Y(Yi,En);n.position.set(Math.cos(t)*.38,.44,Math.sin(t)*.38),n.rotation.y=-t+Math.PI/2,n.castShadow=!0,n.receiveShadow=!0,Ji.add(n)}let Xi=new Eh(.415,.019,8,24);Xi.rotateX(Math.PI/2);for(let e of[.16,.46,.74]){let t=new Y(Xi,u);t.position.y=e,Ji.add(t)}let Zi=new qp(.365,20);Zi.rotateX(-Math.PI/2);let V=new zh({color:861744,roughness:.08,metalness:.18,clearcoat:1,clearcoatRoughness:.06}),Qi=new Y(Zi,V);Qi.position.y=.78,Ji.add(Qi),Cn.add(Ji);let $i=new Ad;$i.position.set(2.38,jn,-1.25),$i.rotation.y=-.58;let ea=new X(.09,1.52,.09),ta=new X(1.48,.09,.12),na=new X(.14,.1,.56),ra=new Y(ea,En);ra.position.set(-.65,.76,0);let ia=new Y(ea,En);ia.position.set(.65,.76,0);let aa=new Y(na,En);aa.position.set(-.65,.05,0);let oa=new Y(na,En);oa.position.set(.65,.05,0);let sa=new Y(ta,En);sa.position.set(0,1.24,0);let H=new Y(ta,En);H.position.set(0,.34,0),$i.add(ra,ia,aa,oa,sa,H);let ca=new X(.065,1.18,.018),la=new X(.32,.036,.045),ua=new Z(.022,.024,.24,8),da=new Th(.036,8,8);for(let e=0;e<2;e++){let t=new Ad;t.position.set(-.34+e*.42,.06,.08),t.rotation.x=-.14;let n=new Y(ca,Dn);n.position.y=.62,n.castShadow=!0;let r=new Y(la,d);r.position.y=1.22;let i=new Y(ua,On);i.position.y=1.35;let a=new Y(da,d);a.position.y=1.49,t.add(n,r,i,a),$i.add(t)}let fa=new Z(.024,.028,1.18,8),pa=new X(.28,.14,.14),ma=new Ad;ma.position.set(.42,.04,.09),ma.rotation.x=-.16;let ha=new Y(fa,En);ha.position.y=.59;let ga=new Y(pa,u);ga.position.y=1.16,ma.add(ha,ga),$i.add(ma),Cn.add($i);let _a=new Ad;_a.position.set(-2.58,jn,1.12),_a.rotation.y=.35;let va=new X(.96,.56,.84);$(va,2.4);let ya=new Y(va,En);ya.position.y=.28,ya.castShadow=!0,ya.receiveShadow=!0;let ba=new Y(xr,kn);ba.scale.set(.62,.34,.54),ba.position.y=.58,_a.add(ya,ba);let xa=new X(.32,.075,.11);for(let[e,t,n]of[[.72,.038,-.1],[.72,.038,.04],[.72,.038,.18],[.72,.114,-.03],[.72,.114,.11],[.72,.19,.04]]){let r=new Y(xa,Dn);r.position.set(e,t,n),r.castShadow=!0,_a.add(r)}Cn.add(_a);let Sa=new Ad;Sa.position.set(1.78,4.0600000000000005,2.35);let Ca=new Z(.012,.012,.62,6),wa=new Y(Ca,u);wa.position.y=-.31;let Ta=new Jp(.18,.16,6),Ea=new Y(Ta,u);Ea.position.y=-.66;let Da=new Z(.125,.1,.26,6),Oa=new Rh({color:0xffd284,emissive:0xff8a24,emissiveIntensity:3.4,roughness:.25}),ka=new Y(Da,Oa);ka.position.y=-.84;let Aa=new Z(.11,.06,.07,6),ja=new Y(Aa,u);ja.position.y=-.99,Sa.add(wa,Ea,ka,ja),Cn.add(Sa);let Ma=new Float32Array(255),Na=new Float32Array(255);for(let e=0;e<85;e++){let t=e%3==0;Ma[e*3]=t?.28+(e*17%10-5)*.09:(e*23%14-7)*.11,Ma[e*3+1]=t?1.88:1.92,Ma[e*3+2]=t?.38+(e*13%10-5)*.08:-2.1+(e*19%8-4)*.09,Na[e*3]=e%17/17,Na[e*3+1]=.65+e*31%10*.08,Na[e*3+2]=(e*43%20-10)*.06}let Pa=new Pf;Pa.setAttribute(`position`,new yf(Ma,3)),Pa.setAttribute(`aMeta`,new yf(Na,3));let Fa={uTime:{value:0}},Ia=new Ih({transparent:!0,depthWrite:!1,blending:2,uniforms:Fa,vertexShader:`
      uniform float uTime;
      attribute vec3 aMeta;
      varying float vLife;
      void main() {
        float life = fract(aMeta.x + uTime * 0.42 * aMeta.y);
        vLife = life;
        vec3 p = position;
        p.y += life * (1.85 + aMeta.y * 1.15);
        p.x += sin(uTime * 3.6 + aMeta.x * 24.0) * 0.24 * life + aMeta.z * life;
        p.z += cos(uTime * 2.9 + aMeta.x * 19.0) * 0.22 * life + 0.25 * life;
        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((30.0 * (1.0 - life * 0.55)) / max(1.0, -mvPos.z), 2.5, 11.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying float vLife;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float glow = smoothstep(0.5, 0.05, d);
        glow *= glow;
        float fade = smoothstep(0.0, 0.12, vLife) * (1.0 - smoothstep(0.65, 1.0, vLife));
        vec3 col = mix(vec3(1.0, 0.94, 0.58), vec3(1.0, 0.34, 0.04), vLife);
        gl_FragColor = vec4(col * 1.5, glow * fade * 0.95);
      }
    `}),La=new Bp(Pa,Ia);Cn.add(La);let Ra=new jg(0xff7420,9.6,28,1.45);Ra.position.set(0,2.9899999999999998,-.35),Cn.add(Ra),r.push(wn,Tn,En,Dn,On,kn,An,Mn,Nn,In,Ln,Bn,Un,Kn,Jn,Xn,Qn,er,nr,ir,sr,ur,fr,mr,gr,vr,xr,Cr,Dr,Ar,Nr,Rr,Br,Hr,Wr,Gr,Kr,Jr,Yr,ti,ii,oi,li,di,fi,_i,yi,xi,wi,Ei,Oi,Ai,Ni,Fi,Li,zi,Bi,Vi,Gi,Yi,Xi,Zi,V,ea,ta,na,ca,la,ua,da,fa,pa,va,xa,Ca,Ta,Da,Oa,Aa,Pa,Ia),h(`skills`,Cn,Sn,7.6,5.4,7.4,0xff7b24,Ra,9.6);let za=new q(12.2,yy(12.2,-76),-76),Ba=new Ad,Va=dy(61709),Ha=new Rh({map:e.bark.albedo,normalMap:e.bark.normal,normalScale:new K(1.85,1.85),roughnessMap:e.bark.roughness,color:0xc8bca8,roughness:.88,metalness:.04}),Ua=new Y(Va.woodGeo,Ha);Ua.castShadow=!0,Ua.receiveShadow=!0;let Wa=new Rh({map:e.oakSprig.albedo,normalMap:e.oakSprig.normal,normalScale:new K(1.35,1.35),alphaTest:.26,side:2,roughness:.62,metalness:.02,vertexColors:!0,color:t.sacredOakTintHex}),Ga=new J(t.sacredOakTintHex),Ka=new Y(Va.foliageGeo,Wa);Ka.castShadow=!0,Ka.receiveShadow=!0;let qa={uTime:{value:0},uTint:{value:new J(t.sacredOakTintHex)}},Ja=new Ih({transparent:!0,depthWrite:!1,blending:2,uniforms:qa,vertexShader:`
      varying vec2 vUv;
      varying float vY;
      void main() {
        vUv = uv;
        vY = position.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTint;
      varying vec2 vUv;
      varying float vY;
      void main() {
        float flow = 0.55 + 0.45 * sin(vY * 2.1 - uTime * 2.2);
        float shimmer = 0.72 + 0.28 * sin(vY * 5.8 - uTime * 3.8 + vUv.x * 6.28);
        vec3 emeraldGold = mix(vec3(0.28, 0.94, 0.66), vec3(1.0, 0.88, 0.48), flow);
        vec3 col = mix(emeraldGold, uTint * 1.45, 0.22) * (0.85 + 0.55 * flow * shimmer);
        float endFade = smoothstep(0.0, 0.14, vUv.y / 3.0) * (1.0 - smoothstep(0.84, 1.0, vUv.y / 3.0));
        gl_FragColor = vec4(col, 0.62 * endFade * (0.65 + 0.35 * flow));
      }
    `}),Ya=new Y(Va.veinsGeo,Ja),Xa={uTime:{value:0},uTint:{value:new J(t.sacredOakTintHex)}},Za=new Ih({transparent:!0,depthWrite:!1,side:2,uniforms:Xa,vertexShader:`
      uniform float uTime;
      attribute vec3 color;
      varying vec2 vUv;
      varying vec3 vMeta;
      void main() {
        vUv = uv;
        vMeta = color;
        vec3 p = position;
        // Anchor cleanly at uv.y == 0 (branch), sway gracefully toward hanging tip (uv.y == 1)
        float phase = color.r * 6.28318;
        float amp = color.g * 0.24;
        float bend = uv.y * uv.y;
        p.x += sin(uTime * 1.35 + phase + position.z * 0.35) * amp * bend;
        p.z += cos(uTime * 1.12 + phase * 1.3 + position.x * 0.35) * amp * 0.85 * bend;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTint;
      varying vec2 vUv;
      varying vec3 vMeta;
      void main() {
        // Soft tapered filament mask across ribbon width & length
        float edgeMask = 1.0 - smoothstep(0.18, 0.5, abs(vUv.x - 0.5));
        float topFade = smoothstep(0.0, 0.12, vUv.y);
        float tipFade = 1.0 - smoothstep(0.86, 1.0, vUv.y);
        // Subtle luminous dewdrop beads shimmering down the willow vine
        float bead = 0.65 + 0.35 * sin(vUv.y * 22.0 - uTime * 2.4 + vMeta.r * 12.56);
        vec3 rootMoss = mix(vec3(0.24, 0.56, 0.34), uTint * 0.85, 0.45);
        vec3 tipGlow = mix(vec3(0.68, 1.0, 0.78), vec3(1.0, 0.92, 0.56), smoothstep(0.45, 1.0, vUv.y));
        vec3 col = mix(rootMoss, tipGlow * 1.25, smoothstep(0.12, 0.92, vUv.y)) * (0.78 + 0.32 * bead) * vMeta.b;
        float alpha = edgeMask * topFade * tipFade * mix(0.68, 0.92, vUv.y);
        if (alpha < 0.03) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),Qa=new Y(Va.tendrilsGeo,Za);Ba.add(Ua,Ka,Ya,Qa),r.push(Va.woodGeo,Va.foliageGeo,Va.veinsGeo,Va.tendrilsGeo,Ha,Wa,Ja,Za);let $a=new qp(4.45,56);$a.rotateX(-Math.PI/2);let eo={uTime:{value:0}},to=new Ih({transparent:!0,depthWrite:!1,uniforms:eo,vertexShader:`
      varying vec2 vPos;
      void main() {
        vPos = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vPos;

      float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise2(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
          mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        float r = length(vPos);
        // Seamless organic shoreline wobble (pure Cartesian noise, zero polar seam!)
        float edgeWobble = (noise2(vPos * 0.75) - 0.5) * 0.65;
        float distNorm = (r + edgeWobble) / 4.25;
        float shoreAlpha = 1.0 - smoothstep(0.68, 1.0, distNorm);
        if (shoreAlpha < 0.01) discard;

        // Subtle rippling emerald-aqua caustics radiating gently from the roots
        vec2 q = vPos * 1.15 + vec2(sin(uTime * 0.35), cos(uTime * 0.28)) * 0.4;
        float c1 = noise2(q + vec2(uTime * 0.18, -uTime * 0.14));
        float c2 = noise2(q * 1.85 - vec2(uTime * 0.15, uTime * 0.21));
        float caustic = smoothstep(0.42, 0.85, (c1 + c2) * 0.5);
        float ripple = 0.5 + 0.5 * sin(r * 5.2 - uTime * 1.65);

        vec3 deepWater = vec3(0.04, 0.20, 0.22);
        vec3 shallowEmerald = vec3(0.16, 0.58, 0.48);
        vec3 goldShimmer = vec3(0.75, 0.98, 0.78);
        vec3 col = mix(deepWater, shallowEmerald, smoothstep(0.18, 0.92, distNorm));
        col += goldShimmer * caustic * 0.34;
        col += vec3(0.32, 0.88, 0.68) * ripple * 0.14 * (1.0 - distNorm);

        gl_FragColor = vec4(col, shoreAlpha * 0.78);
      }
    `}),no=new Y($a,to);no.position.y=.055,Ba.add(no),r.push($a,to);let ro=new Rh({map:e.stone.albedo,normalMap:e.stone.normal,normalScale:new K(1.55,1.55),roughnessMap:e.stone.roughness,color:0x9aa996,roughness:.88,metalness:.04});r.push(ro);let io=(e,t,n,r,i=2,a=!1)=>{let o=new yh(1,i),s=o.attributes.position;for(let i=0;i<s.count;i++){let o=s.getX(i),c=s.getY(i),l=s.getZ(i),u=Math.sin(o*2.4+r)*Math.cos(c*2.1-r*.7)*Math.sin(l*2.3+r*1.3),d=Math.cos(o*4.7-l*3.9+r*1.7)*.45,f=1+u*.18+d*.09;if(a){let i=(c+1)*.5,a=G.lerp(1.18,.34,i**1.35),s=Math.sin(i*Math.PI*.85)*.14*Math.cos(r),d=Math.sin(i*Math.PI*.75)*.1*Math.sin(r);o=o*e*a*f+s,l=l*n*a*f+d,c=i*t*(.94+u*.06)}else{let r=c<0?.55:1;o=o*e*f,c=c*t*f*r,l=l*n*f}s.setXYZ(i,o,c,l)}return $(o,5.2),o},ao=[io(.72,.36,.54,1.4,2,!1),io(.55,.3,.46,3.8,2,!1),io(.88,.42,.64,6.2,2,!1)];r.push(...ao);for(let e=0;e<18;e++){let t=e/18*Math.PI*2+e%3*.14,n=3.55+e%4*.44+Math.sin(e*2.7)*.28,r=new Y(ao[e%ao.length],ro),i=.68+e*37%10*.075;r.position.set(Math.cos(t)*n,.04,Math.sin(t)*n),r.scale.set(i,i*(.75+e%3*.18),i),r.rotation.y=t+e*.9,r.castShadow=!0,r.receiveShadow=!0,Ba.add(r)}let oo=new Rh({color:8323016,emissive:4124832,emissiveIntensity:2.1,roughness:.18,metalness:.15}),so=new xh(.16,1);so.scale(.65,2.8,.45),r.push(oo,so);for(let e=0;e<5;e++){let t=e/5*Math.PI*2+.55,n=6.25+e%2*.72,i=2.45+e%3*.55,a=io(.56,i,.42,11.3+e*3.7,3,!0);r.push(a);let o=new Y(a,ro);o.position.set(Math.cos(t)*n,-.14,Math.sin(t)*n),o.lookAt(0,i*.45,0),o.rotateX(-.08+e%2*.05),o.rotateZ((e%2==0?1:-1)*.05),o.castShadow=!0,o.receiveShadow=!0;let s=new Y(so,oo);s.position.set(0,i*.48,.24),o.add(s),Ba.add(o)}let co=new Z(2.6,5.4,13,32,1,!0),lo={uTime:{value:0}},uo=new Ih({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:lo,vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        // Soft edge fade using view alignment so cylinder silhouette completely disappears
        float viewSoft = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 1.75);
        float vertFade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.62, 1.0, vUv.y));
        float rays = 0.65 + 0.35 * sin(vUv.x * 37.699 + uTime * 0.35) * cos(vUv.x * 18.849 - uTime * 0.22);
        vec3 col = mix(vec3(0.55, 1.0, 0.78), vec3(1.0, 0.90, 0.56), vUv.y);
        gl_FragColor = vec4(col, viewSoft * vertFade * rays * 0.095);
      }
    `}),fo=new Y(co,uo);fo.position.set(-.6,6.4,-.4),fo.rotation.z=-.18,Ba.add(fo);let po=new Float32Array(330),mo=new Float32Array(330);for(let e=0;e<110;e++){let t=e/110*Math.PI*2*5+e%7*.45,n=1.45+e*53%100*.056,r=.6+e*29%100*.112;po[e*3]=Math.cos(t)*n,po[e*3+1]=r,po[e*3+2]=Math.sin(t)*n,mo[e*3]=t,mo[e*3+1]=n,mo[e*3+2]=e%19/19}let ho=new Pf;ho.setAttribute(`position`,new yf(po,3)),ho.setAttribute(`aPhase`,new yf(mo,3));let go={uTime:{value:0}},_o=new Ih({transparent:!0,depthWrite:!1,blending:2,uniforms:go,vertexShader:`
      uniform float uTime;
      attribute vec3 aPhase;
      varying float vBlink;
      varying float vHue;
      void main() {
        float ang = aPhase.x + uTime * (0.14 + aPhase.z * 0.10);
        float rad = aPhase.y + sin(uTime * 0.65 + aPhase.x) * 0.38;
        float y = mod(position.y + uTime * (0.28 + aPhase.z * 0.22), 11.6) + 0.45;
        vec3 p = vec3(cos(ang) * rad, y, sin(ang) * rad);
        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        vBlink = 0.45 + 0.55 * sin(uTime * 2.4 + aPhase.x * 3.1);
        vHue = aPhase.z;
        gl_PointSize = clamp((38.0 + aPhase.z * 26.0) / max(1.0, -mvPos.z), 3.0, 14.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying float vBlink;
      varying float vHue;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float glow = smoothstep(0.5, 0.04, d);
        glow *= glow;
        vec3 col = mix(vec3(0.45, 1.0, 0.72), vec3(1.0, 0.90, 0.48), vHue);
        gl_FragColor = vec4(col * 1.35, glow * vBlink * 0.85);
      }
    `}),vo=new Bp(ho,_o);Ba.add(vo);let yo=new jg(0xffd882,8.2,32,1.4);yo.position.set(0,6.2,0);let bo=new jg(5173416,4.4,18,1.6);bo.position.set(0,1.4,0),Ba.add(yo,bo),r.push(co,uo,ho,_o),h(`education`,Ba,za,11.4,7.6,11.2,7399590,yo,8.2);let xo=new q(-10.4,yy(-10.4,-102),-102),So=new Ad,Co=new bh([new K(0,0),new K(3.6,0),new K(3.5,.34),new K(2.9,.42),new K(2.75,.82),new K(2.2,.94),new K(2.05,1.55),new K(2.35,1.72),new K(2.25,1.92),new K(0,1.92)],36),wo=new Y(Co,c);wo.castShadow=!0,wo.receiveShadow=!0,So.add(wo);let To=new Eh(2.15,.08,12,42);To.rotateX(Math.PI/2);let Eo=new Y(To,d);Eo.position.y=1.94,So.add(Eo);let Do=new Ad;Do.position.y=4.65;let Oo=new Ad,ko=new yh(1.26,0),Ao=ko.index?ko.toNonIndexed():ko;ko.index&&ko.dispose();let jo=Ao.attributes.position,Mo=Math.floor(jo.count/3),No=[],Po=[],Fo=new q,Io=new q,Lo=new q,Ro=new q,zo=new q;for(let e=0;e<Mo;e++){Fo.fromBufferAttribute(jo,e*3),Io.fromBufferAttribute(jo,e*3+1),Lo.fromBufferAttribute(jo,e*3+2);let t=new q().add(Fo).add(Io).add(Lo).multiplyScalar(1/3);Ro.subVectors(Io,Fo),zo.subVectors(Lo,Fo);let n=new q().crossVectors(Ro,zo).normalize();No.push(n),Po.push(t)}let Bo=Array(Mo).fill(0),Vo=20;for(let e=0;e<Mo;e++){if(Bo[e]!==0)continue;Bo[e]=Vo;let t=-1,n=1;for(let r=e+1;r<Mo;r++){if(Bo[r]!==0)continue;let i=No[e].dot(No[r]);i<n&&(n=i,t=r)}t!==-1&&(Bo[t]=21-Vo),Vo--}let Ho=new Float32Array(jo.count*2);for(let e=0;e<Mo;e++){let t=Math.max(1,Math.min(20,Bo[e]||e+1))-1,n=t%4,r=Math.floor(t/4),i=n/4,a=.25,o=(4-r)/5,s=.2,c=i+.5*a,l=o+.8821*s,u=i+.06*a,d=i+.94*a,f=o+.12*s,p=No[e].dot(Po[e])>=0,m=e*6;Ho[m]=c,Ho[m+1]=l,p?(Ho[m+2]=u,Ho[m+3]=f,Ho[m+4]=d,Ho[m+5]=f):(Ho[m+2]=d,Ho[m+3]=f,Ho[m+4]=u,Ho[m+5]=f)}Ao.setAttribute(`uv`,new yf(Ho,2)),Ao.computeVertexNormals();let Uo=new zh({map:e.d20Albedo,normalMap:e.metal.normal,normalScale:new K(.42,.42),metalness:.84,roughness:.28,clearcoat:.65,emissive:0xffc65c,emissiveMap:e.d20Emissive,emissiveIntensity:1.55}),Wo=new Y(Ao,Uo);Wo.castShadow=!0,Oo.add(Wo);let Go=new tm(Ao),Ko=new Sp({color:0xffe084,transparent:!0,opacity:.95}),qo=new Pp(Go,Ko);qo.scale.setScalar(1.008),Oo.add(qo),Do.add(Oo);let Jo=new Eh(1.98,.065,14,56),Yo=new Eh(2.44,.055,14,60),Xo=new Eh(2.9,.048,14,64),Zo=new Y(Jo,d),Qo=new Y(Yo,d),$o=new Y(Xo,d);Zo.rotation.x=.65,Qo.rotation.y=.9,$o.rotation.z=.45,Do.add(Zo,Qo,$o),So.add(Do);let es=new Z(.32,.36,5.6,18),ts=new X(.95,.32,.95);for(let e=0;e<4;e++){let t=Math.PI*.72+e/3*Math.PI*.85,n=new Y(es,c);n.position.set(Math.cos(t)*4.5,2.8,Math.sin(t)*4.5),n.castShadow=!0,n.receiveShadow=!0;let r=new Y(ts,c);r.position.y=2.92,n.add(r),So.add(n)}let ns=new jg(0xffd470,8,26,1.5);ns.position.set(0,4.7,0),So.add(ns),r.push(Co,To,Ao,Uo,Go,Ko,Jo,Yo,Xo,es,ts),h(`certifications`,So,xo,8,4.8,7.6,0xffd470,ns,8);let rs=-128,is=fy(rs),as=new q(is,0,rs),os=new Ad,ss=17.5,cs=4.6,ls=e=>{let t=G.clamp(e/ss,-1,1);return 1.38+2.52*(1-t*t*.92)},us=new Mm;us.moveTo(-17.5,-3.4),us.lineTo(-17.5,ls(-17.5));for(let e=1;e<=32;e++){let t=G.lerp(-17.5,ss,e/32);us.lineTo(t,ls(t))}us.lineTo(ss,-3.4);let ds=[{cx:7.4,springY:.12,r:2.35},{cx:0,springY:-.05,r:3.35},{cx:-7.4,springY:.12,r:2.35}];for(let e of ds)us.lineTo(e.cx+e.r,-3.4),us.lineTo(e.cx+e.r,e.springY),us.absarc(e.cx,e.springY,e.r,0,Math.PI,!1),us.lineTo(e.cx-e.r,-3.4);us.closePath();let fs=new gh(us,{depth:cs,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:2,curveSegments:24});fs.translate(0,0,-2.3),$(fs,7.6);let ps=new Y(fs,c);ps.castShadow=!0,ps.receiveShadow=!0,os.add(ps);let ms=l;for(let e of ds){let t=new Mm,n=e.r+.42,i=e.r-.03;t.absarc(e.cx,e.springY,n,0,Math.PI,!1),t.absarc(e.cx,e.springY,i,Math.PI,0,!0),t.closePath();let a=new gh(t,{depth:4.9399999999999995,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2,curveSegments:24});a.translate(0,0,-2.4699999999999998),$(a,6.2);let o=new Y(a,ms);o.castShadow=!0,o.receiveShadow=!0,os.add(o);let s=new X(.46,.62,5.08);$(s,5.2);let c=new Y(s,ms);c.position.set(e.cx,e.springY+e.r+.24,0),c.castShadow=!0,os.add(c),r.push(a,s)}let hs=[-11,-4.15,4.15,11],gs=new Mm;gs.moveTo(-.78,0),gs.lineTo(.78,0),gs.lineTo(0,1.38),gs.closePath();let _s=new gh(gs,{depth:4.5,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2});_s.rotateX(-Math.PI/2),$(_s,6.4);let vs=new Jp(1.06,.92,3);$(vs,5.2);for(let e of hs){let t=Math.min(ls(e)-.55,2.55);for(let n of[-1,1]){let r=new Y(_s,c);r.position.set(e,t-4.45,n*(cs/2-.08)),r.rotation.y=n>0?0:Math.PI,r.castShadow=!0,r.receiveShadow=!0,os.add(r);let i=new Y(vs,ms);i.position.set(e,t+.46,n*2.7399999999999998),i.rotation.y=n>0?Math.PI:0,i.castShadow=!0,os.add(i)}}r.push(_s,vs);let ys=(e,t,n,i,a)=>{let o=new Mm;o.moveTo(-17.5,ls(-17.5)+e);for(let t=1;t<=32;t++){let n=G.lerp(-17.5,ss,t/32);o.lineTo(n,ls(n)+e)}for(let e=32;e>=0;e--){let n=G.lerp(-17.5,ss,e/32);o.lineTo(n,ls(n)+t)}o.closePath();let s=new gh(o,{depth:n,bevelEnabled:!0,bevelThickness:.035,bevelSize:.03,bevelSegments:2});s.translate(0,0,i-n/2),$(s,6.8);let c=new Y(s,a);c.castShadow=!0,c.receiveShadow=!0,os.add(c),r.push(s)};ys(-.08,.08,3.88,0,l),ys(-.22,.04,4.96,0,ms);for(let e of[-1,1]){let t=e*(cs/2-.18);ys(0,.92,.4,t,c),ys(.9,1.06,.54,t,ms)}let bs=new X(.76,1.24,.72);$(bs,5.4);let xs=new X(.92,.16,.88);$(xs,5.4);let Ss=new Rh({color:0xffd27a,emissive:0xff8c24,emissiveIntensity:3.4,roughness:.18,metalness:.05});for(let e of[-16,-10.8,-4.15,4.15,10.8,16]){let t=ls(e),n=Math.abs(e)<13;for(let i of[-1,1]){let a=i*(cs/2-.16),o=new Y(bs,c);o.position.set(e,t+.62,a),o.castShadow=!0,o.receiveShadow=!0,os.add(o);let s=new Y(xs,ms);if(s.position.set(e,t+1.3,a),s.castShadow=!0,os.add(s),n){let n=Cy(u,d,Ss,-i,r);n.position.set(e,t+1.38,a),os.add(n)}}}let Cs=new jg(0xffa442,7.6,36,1.35);Cs.position.set(0,ls(0)+3.4,2.2),os.add(Cs),r.push(fs,bs,xs,Ss),h(`languages`,os,as,8.2,7.6,7.6,0xffaa44,Cs,7.6,ls(0)+.12,.58);let ws=new q(10.6,yy(10.6,-156),-156),U=new Ad;U.rotation.y=-.48;let Ts=2.1,Es=new X(20.6,4.6,16.8);$(Es,7.6);let Ds=new Y(Es,c);Ds.position.set(0,-.19999999999999973,-.4),Ds.castShadow=!0,Ds.receiveShadow=!0,U.add(Ds);let Os=new X(21.1,.34,17.3);$(Os,7);let ks=new Y(Os,l);ks.position.set(0,1.96,-.4),ks.receiveShadow=!0,U.add(ks);let As=new X(6.2,1.05,.56);$(As,5.5);let Ms=new X(6.4,.18,.74);$(Ms,5.5);let Ns=new X(.56,1.05,16.4);$(Ns,6.5);let Ps=new X(1.05,1.65,1.05);$(Ps,5);for(let e of[-1,1]){let t=new Y(As,c);t.position.set(e*7.1,2.62,7.75),t.castShadow=!0,t.receiveShadow=!0,U.add(t);let n=new Y(Ms,l);n.position.set(e*7.1,3.22,7.75),U.add(n);let r=new Y(Ns,c);r.position.set(e*10.05,2.62,-.4),r.castShadow=!0,U.add(r);for(let t of[e*4.05,e*10.05]){let e=new Y(Ps,l);e.position.set(t,2.92,7.75),e.castShadow=!0,U.add(e)}}for(let e=0;e<7;e++){let t=e/7,n=7.4+e*.24,i=new X(n,.74,.62);$(i,5.8);let a=new Y(i,e%2==0?c:l);if(a.position.set(0,Ts-.34*(e+.5)-.2,8.2+e*.56),a.castShadow=!0,a.receiveShadow=!0,U.add(a),r.push(i),e%2==0){let i=new X(.68,1.15,1.25);$(i,4.8);for(let r of[-1,1]){let a=new Y(i,l);a.position.set(r*(n*.5+.32),Ts-t*1.9+.22,8.35+e*.56),a.castShadow=!0,U.add(a)}r.push(i)}}let Fs=new Mm;Fs.moveTo(-5.9,0),Fs.lineTo(5.9,0),Fs.lineTo(5.9,11.6),Fs.lineTo(0,17.2),Fs.lineTo(-5.9,11.6),Fs.closePath();let Is=new gh(Fs,{depth:10.2,bevelEnabled:!0,bevelThickness:.14,bevelSize:.12,bevelSegments:3});Is.translate(0,2.0500000000000003,-9.6),$(Is,8.2);let Ls=new Y(Is,c);Ls.castShadow=!0,Ls.receiveShadow=!0,U.add(Ls);let Rs=new Rh({map:e.stone.albedo,normalMap:e.stone.normal,normalScale:new K(1.2,1.2),color:3488840,roughness:.72,metalness:.18}),zs=new Mm;zs.moveTo(-6.35,11.2),zs.lineTo(0,17.45),zs.lineTo(6.35,11.2),zs.lineTo(5.95,10.85),zs.lineTo(0,16.65),zs.lineTo(-5.95,10.85),zs.closePath();let Bs=new gh(zs,{depth:9.799999999999999,bevelEnabled:!1});Bs.translate(0,2.0500000000000003,-9.48),$(Bs,6.5);let Vs=new Y(Bs,Rs);Vs.castShadow=!0,U.add(Vs);let Hs=new Z(.06,.14,2.6,8),Us=new Y(Hs,d);Us.position.set(0,20.3,.5),U.add(Us);let Ws=new Z(.32,.46,3.4,8),Gs=new Jp(.42,4.2,8),Ks=new Y(Ws,l);Ks.position.set(0,20.1,-4.5);let qs=new Y(Gs,Rs);qs.position.set(0,23.8,-4.5),U.add(Ks,qs);let Js=new X(3.8,9.2,7.8);$(Js,7.2);let Ys=new X(.75,.72,.56);$(Ys,4);let Xs=new Rh({color:0xffd27a,emissive:0xffa638,emissiveIntensity:1.55,roughness:.24,metalness:.1}),Zs=new Mm;Zs.moveTo(-.54,0),Zs.lineTo(-.54,2.95),Zs.quadraticCurveTo(-.46,3.85,0,4.35),Zs.quadraticCurveTo(.46,3.85,.54,2.95),Zs.lineTo(.54,0),Zs.closePath();let Qs=new Ch(Zs,16),$s=new Mm;$s.moveTo(-.74,-.14),$s.lineTo(-.74,3),$s.quadraticCurveTo(-.62,4.05,0,4.62),$s.quadraticCurveTo(.62,4.05,.74,3),$s.lineTo(.74,-.14),$s.closePath(),$s.holes.push(Zs);let ec=new gh($s,{depth:.28,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});$(ec,4.5);for(let e of[-1,1]){let t=new Y(Js,c);t.position.set(e*7.6,6.65,-3.7),t.castShadow=!0,t.receiveShadow=!0,U.add(t);for(let t=0;t<3;t++){let n=new Y(Ys,l);n.position.set(e*(6.4+t*1.2),11.58,0),U.add(n)}let n=new Y(Qs,Xs);n.position.set(e*7.6,4.6,.24),U.add(n);let r=new Y(ec,l);r.position.set(e*7.6,4.6,.08),U.add(r)}let tc=new X(.96,12.2,1.38);$(tc,6.4);let nc=new X(1.18,.34,1.62);$(nc,5.2);let rc=new Jp(.74,2.35,4);rc.rotateY(Math.PI/4),$(rc,5);let ic=new Th(.11,8,8);for(let e of[-5.85,-3.62,3.62,5.85]){let t=Math.abs(e)<4.5,n=t?1.06:.94,r=t?.96:.76,i=new Y(tc,l);i.position.set(e,Ts+6*n,r),i.scale.y=n,i.castShadow=!0,i.receiveShadow=!0,U.add(i);for(let t of[4.8,8.6,12*n]){let n=new Y(nc,c);n.position.set(e,Ts+t,r+.04),U.add(n)}let a=new Y(rc,l);a.position.set(e,Ts+12.1*n+1.18,r),a.castShadow=!0,U.add(a);let o=new Y(ic,d);o.position.set(e,Ts+12.1*n+2.42,r),U.add(o)}let ac=2.64;for(let e=0;e<3;e++){let t=new X(7-e*.65,.2,2.3-e*.42);$(t,5.4);let n=new Y(t,e===2?l:c);n.position.set(0,2.19+e*.18,1.9500000000000002-e*.22),n.castShadow=!0,n.receiveShadow=!0,U.add(n),r.push(t)}let oc=(e,t,n,i,a,o,s,c)=>{let l=new Mm;l.moveTo(-e,0),l.lineTo(-e,n),l.quadraticCurveTo(-e*.88,i*.86,0,i),l.quadraticCurveTo(e*.88,i*.86,e,n),l.lineTo(e,0),l.lineTo(t,0),l.lineTo(t,n-.06),l.quadraticCurveTo(t*.88,a*.86,0,a),l.quadraticCurveTo(-t*.88,a*.86,-t,n-.06),l.lineTo(-t,0),l.closePath();let u=new gh(l,{depth:o,bevelEnabled:!0,bevelThickness:.055,bevelSize:.045,bevelSegments:2,curveSegments:24});u.translate(0,ac,s),$(u,5.2);let d=new Y(u,c);d.castShadow=!0,d.receiveShadow=!0,U.add(d),r.push(u)};oc(3.05,2.54,3.72,6.55,6.02,.56,1.52,c),oc(2.58,2.12,3.68,6.06,5.56,.54,1.1,l),oc(2.16,1.72,3.62,5.6,5.14,.48,.74,c);let sc=new Z(.115,.135,3.45,12),cc=new X(.32,.24,.32),lc=new X(.36,.34,.36),uc=[{x:2.74,z:1.8399999999999999},{x:2.32,z:1.44},{x:1.9,z:1.06}];for(let e of[-1,1])for(let t of uc){let n=new Y(sc,l);n.position.set(e*t.x,4.49,t.z),n.castShadow=!0,U.add(n);let r=new Y(lc,c);r.position.set(e*t.x,2.81,t.z),U.add(r);let i=new Y(cc,c);i.position.set(e*t.x,6.26,t.z),U.add(i)}let dc=new Mm;dc.moveTo(-3.26,3.65),dc.lineTo(0,7.65),dc.lineTo(3.26,3.65),dc.lineTo(2.85,3.65),dc.lineTo(0,7.12),dc.lineTo(-2.85,3.65),dc.closePath();let fc=new gh(dc,{depth:.38,bevelEnabled:!0,bevelThickness:.045,bevelSize:.04,bevelSegments:2});fc.translate(0,ac,1.8199999999999998),$(fc,5);let pc=new Y(fc,l);pc.castShadow=!0,U.add(pc);let mc=new Y(ic,d);mc.scale.setScalar(1.45),mc.position.set(0,10.46,2),U.add(mc);let hc=new X(3.85,.36,.52);$(hc,4.6);let gc=new Y(hc,l);gc.position.set(0,6.300000000000001,.94),gc.castShadow=!0,U.add(gc);let _c=new Mm;_c.moveTo(-1.76,3.74),_c.quadraticCurveTo(-1.54,4.62,0,5.18),_c.quadraticCurveTo(1.54,4.62,1.76,3.74),_c.closePath();let vc=new gh(_c,{depth:.24,bevelEnabled:!1});vc.translate(0,ac,.6599999999999999),$(vc,4.4);let yc=new Y(vc,l);U.add(yc);let bc=new Eh(.46,.055,10,28),xc=new Y(bc,d);xc.position.set(0,7.02,.9299999999999999),U.add(xc);let Sc=new xh(.18,0),Cc=new Y(Sc,d);Cc.position.set(0,7.02,.95),U.add(Cc);let wc=new X(.05,.86,.05);for(let e=0;e<4;e++){let t=new Y(wc,d);t.position.set(0,7.02,.9299999999999999),t.rotation.z=e/4*Math.PI,U.add(t)}let Tc=new X(.3,3.55,.42);$(Tc,4.2);let Ec=new Y(Tc,l);Ec.position.set(0,4.42,.94),Ec.castShadow=!0,U.add(Ec);let Dc=new X(.46,.24,.54),Oc=new Y(Dc,c);Oc.position.set(0,6.08,.95),U.add(Oc);let kc=new Rh({map:e.cathedralDoor.albedo,normalMap:e.cathedralDoor.normal,normalScale:new K(1.85,1.85),roughnessMap:e.cathedralDoor.roughness,roughness:.78,metalness:.08}),Ac=new X(1.54,3.56,.22),jc=new X(.11,3.56,.06),Mc=new X(1.24,.1,.045),Nc=new X(.22,.22,.045),Pc=new Z(.042,.042,.24,8),Fc=new Th(.026,8,6),Ic=new Z(.15,.17,.045,16);Ic.rotateX(Math.PI/2);let Lc=new Eh(.115,.024,10,22);for(let e of[-1,1]){let t=e*.92,n=new Y(Ac,kc);n.position.set(t,4.42,.8),n.castShadow=!0,n.receiveShadow=!0,U.add(n);for(let e of[-1,1]){let n=new Y(jc,m);n.position.set(t+e*.71,4.42,.91),U.add(n)}for(let n of[.62,1.78,2.94]){let r=new Y(Mc,u);r.position.set(t+e*.11,ac+n,.93),r.castShadow=!0,U.add(r);let i=new Y(Nc,u);i.position.set(t-e*.5,ac+n,.935),i.rotation.z=Math.PI/4,U.add(i);let a=new Y(Pc,u);a.position.set(t+e*.73,ac+n,.9400000000000001),U.add(a);for(let r=0;r<4;r++){let i=new Y(Fc,d);i.position.set(t+e*(.58-r*.34),ac+n,.9550000000000001),U.add(i)}}let r=t-e*.44,i=new Y(Ic,u);i.position.set(r,4.08,.93),U.add(i);let a=new Y(Lc,d);a.position.set(r,3.97,.9700000000000001),a.rotation.x=.22,U.add(a)}let Rc=new X(.1,.1,.65),zc=new Z(.18,.13,.44,6,1,!0),Bc=new Z(.12,.09,.34,8),Vc=new Jp(.24,.24,6);for(let e of[-1,1]){let t=e*3.36,n=new Y(Rc,u);n.position.set(t,5.949999999999999,1.9000000000000001),U.add(n);let r=new Y(Vc,u);r.position.set(t,5.869999999999999,2.2),U.add(r);let i=new Y(zc,u);i.position.set(t,5.569999999999999,2.2),U.add(i);let a=new Y(Bc,Ss);a.position.set(t,5.569999999999999,2.2),U.add(a)}let Hc=new jg(0xffaa44,6.4,18,1.6);Hc.position.set(0,5.4399999999999995,3.2),U.add(Hc);let Uc=new X(11.6,.3,.62);$(Uc,6.2);let Wc=new Y(Uc,l);Wc.position.set(0,10.45,.86);let Gc=new Y(Uc,l);Gc.position.set(0,11.78,.86),U.add(Wc,Gc);let Kc=new Z(.085,.095,1.25,10);for(let e=-4;e<=4;e++){if(Math.abs(e)<=1)continue;let t=new Y(Kc,c);t.position.set(e*1.18,11.12,.9199999999999999),U.add(t)}let qc=14.25,Jc=new qp(2.48,42),Yc=new Rh({map:e.roseWindow,emissiveMap:e.roseWindow,emissive:0xffb84d,emissiveIntensity:1.65,roughness:.28}),Xc=new Y(Jc,Yc);Xc.position.set(0,qc,.74),U.add(Xc);let Zc=new Eh(2.58,.28,14,42),Qc=new Y(Zc,l);Qc.position.set(0,qc,.72),U.add(Qc);let $c=new Eh(2.86,.14,12,42),el=new Y($c,c);el.position.set(0,qc,.82),U.add(el);let tl=new X(4.1,4.8,4.1);$(tl,6.8);let nl=new Z(1.62,1.92,15.2,16);$(nl,7.6);let rl=new Eh(1.82,.18,10,24);rl.rotateX(Math.PI/2);let il=new Z(2.04,1.72,.85,16);$(il,6);let al=new Jp(1.94,8.2,16);$(al,6.5);let ol=new X(.62,2.15,.14);for(let e of[-1,1]){let t=e*7.15,n=-1.65,r=new Y(tl,l);r.position.set(t,4.45,n),r.castShadow=!0,r.receiveShadow=!0,U.add(r);let i=new Y(nl,c);i.position.set(t,13.5,n),i.castShadow=!0,i.receiveShadow=!0,U.add(i);for(let e of[5.2,10,14.8,18.6]){let r=new Y(rl,l);r.position.set(t,Ts+e,n),U.add(r)}let a=new Y(il,l);a.position.set(t,21.200000000000003,n),a.castShadow=!0,U.add(a);for(let e=0;e<4;e++){let r=e/4*Math.PI*2,i=new Y(ol,Xs);i.position.set(t+Math.sin(r)*1.66,18.900000000000002,n+Math.cos(r)*1.66),i.rotation.y=r,U.add(i)}let o=new Y(al,Rs);o.position.set(t,25.6,n),o.castShadow=!0,U.add(o);let s=new Y(Hs,d);s.scale.setScalar(.85),s.position.set(t,30.5,n),U.add(s)}let sl=Ty(u,1.15,8.1,o,s,r);sl.group.position.set(-4.05,3.72,7.75);let cl=Ty(u,1.15,11.4,o,s,r);cl.group.position.set(4.05,3.72,7.75);let ll=Ty(u,1,14.7,o,s,r);ll.group.position.set(-10.05,3.72,7.75);let ul=Ty(u,1,17.2,o,s,r);ul.group.position.set(10.05,3.72,7.75),U.add(sl.group,cl.group,ll.group,ul.group);let dl=new jg(0xffbe5c,9.6,44,1.35);dl.position.set(0,12.6,4.8),U.add(dl),r.push(Es,Os,As,Ms,Ns,Ps,Is,Rs,Bs,Hs,Ws,Gs,Js,Ys,Xs,Qs,ec,tc,nc,rc,ic,sc,cc,lc,fc,hc,vc,bc,Sc,wc,Tc,Dc,kc,Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Uc,Kc,Jc,Yc,Zc,$c,tl,nl,rl,il,al,ol),h(`hobbies`,U,ws,22,10.5,22,0xffbe5c,dl,9.6,2.18,.92);let fl=[{chapterId:`overview`,progress:js[0].progress,position:new q(4.8,6.8,14.2),lookAt:new q(-2.6,1.9,-11.5)},{chapterId:`me`,progress:js[1].progress,position:new q(.4,3.25,2.35),lookAt:g.clone().add(new q(-.35,1.55,-.35))},{chapterId:`experiences`,progress:js[2].progress,position:new q(1.2,4.4,-17.5),lookAt:Wt.clone().add(new q(0,3.4,0))},{chapterId:`skills`,progress:js[3].progress,position:new q(.2,4.35,-40.8),lookAt:Sn.clone().add(new q(0,2.55,0))},{chapterId:`education`,progress:js[4].progress,position:new q(-2.8,6.2,-62),lookAt:za.clone().add(new q(0,5.8,0))},{chapterId:`certifications`,progress:js[5].progress,position:new q(1.8,5.8,-89.5),lookAt:xo.clone().add(new q(0,4.5,0))},{chapterId:`languages`,progress:js[6].progress,position:new q(is-8.2,5.2,-108.5),lookAt:as.clone().add(new q(1.2,2.8,0))},{chapterId:`hobbies`,progress:js[7].progress,position:new q(-6.4,10.6,-132.5),lookAt:ws.clone().add(new q(.4,9.2,-.4))}],pl=0;return{group:n,landmarks:i,hitProxies:a,cameraKeyframes:fl,applyFinish(e){Ga.setHex(e.sacredOakTintHex)},triggerPulse(){pl=1},update({elapsed:e,delta:t,hoveredId:n,activeId:r,magicIntensity:a,reducedMotion:c}){let l=c?e*.18:e;pl=G.damp(pl,0,3,t);let u=1-Math.exp(-3.2*t);Wa.color.lerp(Ga,u),qa.uTime.value=l,qa.uTint.value.copy(Wa.color),Xa.uTime.value=l,Xa.uTint.value.copy(Wa.color),eo.uTime.value=l,lo.uTime.value=l,go.uTime.value=l,de.rotation.y=-.35+Math.sin(l*2.4)*.14,Ke.rotation.z=Math.sin(l*1.35)*.045,Ke.rotation.x=Math.cos(l*1.1)*.03,nt.intensity=4.9+Math.sin(l*6.4)*.35+Math.cos(l*11.2)*.18;for(let e of o)e.uniforms.uTime.value=l,e.uniforms.uIntensity.value=.95+a*.35+pl*.3;for(let e of s)e.uniforms.uTime.value=l;pn.uTime.value=l,pn.uMagic.value=a,gn.rotation.z=l*.38,qn.uTime.value=l,Fa.uTime.value=l;let d=.5+.5*Math.sin(l*1.45);Ir.rotation.z=-.16+d*.14,Vr.scale.y=.62+d*.42,An.emissiveIntensity=2.65+d*1.15+Math.sin(l*7.2)*.25,Vi.emissiveIntensity=2.95+Math.sin(l*3.1)*.45,Sa.rotation.z=Math.sin(l*1.55)*.055,Sa.rotation.x=Math.cos(l*1.2)*.035,Do.position.y=4.65+Math.sin(l*1.45)*.24,Oo.rotation.y=l*.42,Oo.rotation.x=Math.sin(l*.55)*.52,Oo.rotation.z=Math.cos(l*.36)*.26,Zo.rotation.y=l*.62,Zo.rotation.z=Math.sin(l*.4)*.35,Qo.rotation.x=-l*.48,Qo.rotation.z=l*.25,$o.rotation.y=-l*.34,$o.rotation.x=Math.cos(l*.35)*.42;for(let e=0;e<i.length;e++){let o=i[e],s=o.id===n||o.id===r;o.auraMesh.rotation.y=l*(s?.45:.14);let c=o.id===r?.42:o.id===n?.32:.08;o.auraMat.opacity=G.damp(o.auraMat.opacity,c,6,t);let u=.88+Math.sin(l*7.8+e*1.7)*.08+Math.cos(l*14.5+e*2.3)*.05,d=(s?1.35:1)+a*.28+pl*.45;o.accentLight.intensity=o.baseLightIntensity*u*d}},dispose(){for(let e of r)e.dispose()}}}function Dy(){try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return!0;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,r=String(e.getParameter(n)??``);return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(r)}catch{return!0}}var Oy=new q,ky=new q,Ay=new q,jy=new n_,My=new q,Ny=new K,Py=class{container;callbacks;isSoftwareGl;reducedMotion;renderer;scene;camera;clock;envRenderTarget;pbrLibrary;valleyWorld;landmarksRig;posCurve;lookCurve;fog;keyLight;rimLight;hemiLight;targetFogColor;targetKeyColor;targetHemiSky;targetHemiGround;targetKeyIntensity;targetHemiIntensity;landmarkRaycaster;worldRaycaster;frameId=0;isDisposed=!1;scrollTarget=0;scrollCurrent=0;lastReportedChapter=`overview`;magicIntensityTarget=.3;orbitRadiusBiasTarget=0;orbitRadiusBiasCurrent=0;activeNodeId=null;hoveredNodeId=null;pointerX=0;pointerY=0;isDragging=!1;orbitYawTarget=0;orbitPitchTarget=0;orbitYawCurrent=0;orbitPitchCurrent=0;dragStartX=0;dragStartY=0;dragStartYaw=0;dragStartPitch=0;pointerDownPos={x:0,y:0};lastLabelPushTime=0;lastRaycastTime=0;constructor(e,t,n){this.container=e,this.callbacks=t,this.isSoftwareGl=Dy(),this.reducedMotion=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;let r=ks.find(e=>e.id===n)??ks[0];this.renderer=new hv({antialias:!this.isSoftwareGl,powerPreference:`high-performance`}),this.renderer.outputColorSpace=Bl,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.06,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=2;let i=e.clientWidth||window.innerWidth,a=e.clientHeight||window.innerHeight;this.renderer.setSize(i,a),this.renderer.domElement.style.cursor=`grab`,e.appendChild(this.renderer.domElement),this.scene=new zd,this.scene.background=new J(r.backgroundHex),this.fog=new Rd(r.fogHex,.0056),this.scene.fog=this.fog;let o=new E_(this.renderer);this.envRenderTarget=o.fromScene(new gv,.04),this.scene.environment=this.envRenderTarget.texture,this.scene.environmentIntensity=.42,o.dispose(),this.camera=new kg(48,i/Math.max(1,a),.2,360),this.camera.layers.enable(0),this.hemiLight=new _g(r.hemiSkyHex,r.hemiGroundHex,r.hemiIntensity),this.scene.add(this.hemiLight),this.keyLight=new Pg(r.sunLightHex,r.sunIntensity),this.keyLight.position.set(-28,30,-22),this.keyLight.castShadow=!this.isSoftwareGl,this.keyLight.shadow.mapSize.width=2048,this.keyLight.shadow.mapSize.height=2048,this.keyLight.shadow.camera.near=2,this.keyLight.shadow.camera.far=110,this.keyLight.shadow.camera.left=-36,this.keyLight.shadow.camera.right=36,this.keyLight.shadow.camera.top=36,this.keyLight.shadow.camera.bottom=-36,this.keyLight.shadow.bias=-5e-4,this.keyLight.shadow.normalBias=.03,this.scene.add(this.keyLight),this.scene.add(this.keyLight.target),this.rimLight=new Pg(8959204,.72),this.rimLight.position.set(24,18,-60),this.scene.add(this.rimLight),this.targetFogColor=new J(r.fogHex),this.targetKeyColor=new J(r.sunLightHex),this.targetHemiSky=new J(r.hemiSkyHex),this.targetHemiGround=new J(r.hemiGroundHex),this.targetKeyIntensity=r.sunIntensity,this.targetHemiIntensity=r.hemiIntensity,this.pbrLibrary=Wv(this.renderer.capabilities.getMaxAnisotropy()),this.valleyWorld=Sy(this.pbrLibrary,r),this.landmarksRig=Ey(this.pbrLibrary,r),this.scene.add(this.valleyWorld.group),this.scene.add(this.landmarksRig.group),this.posCurve=new dm(this.landmarksRig.cameraKeyframes.map(e=>e.position.clone()),!1,`centripetal`,.5),this.lookCurve=new dm(this.landmarksRig.cameraKeyframes.map(e=>e.lookAt.clone()),!1,`centripetal`,.5),this.landmarkRaycaster=new Qg,this.landmarkRaycaster.layers.set(1),this.worldRaycaster=new Qg,this.camera.position.copy(this.landmarksRig.cameraKeyframes[0].position),this.camera.lookAt(this.landmarksRig.cameraKeyframes[0].lookAt),this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),this.clock=new t_,this.bindEvents(),this.startLoop()}bindEvents(){window.addEventListener(`resize`,this.handleResize);let e=this.renderer.domElement;e.addEventListener(`pointermove`,this.handlePointerMove),e.addEventListener(`pointerleave`,this.handlePointerLeave),e.addEventListener(`pointerdown`,this.handlePointerDown),window.addEventListener(`pointerup`,this.handlePointerUp),e.addEventListener(`webglcontextlost`,this.handleContextLost,!1),e.addEventListener(`webglcontextrestored`,this.handleContextRestored,!1)}handleContextLost=e=>{e.preventDefault(),cancelAnimationFrame(this.frameId),window.clearTimeout(this.frameId),this.callbacks.onContextLost()};handleContextRestored=()=>{this.callbacks.onContextRestored(),this.startLoop()};handleResize=()=>{if(this.isDisposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};handlePointerLeave=()=>{this.pointerX=0,this.pointerY=0,this.hoveredNodeId!==null&&(this.hoveredNodeId=null,this.callbacks.onNodeHover(null))};raycastLandmark(e,t){Ny.set(e,t),this.landmarkRaycaster.setFromCamera(Ny,this.camera);let n=this.landmarkRaycaster.intersectObjects(this.landmarksRig.hitProxies,!1);return n.length>0?n[0].object.userData.nodeId??null:null}handlePointerMove=e=>{let t=this.renderer.domElement.getBoundingClientRect(),n=(e.clientX-t.left)/Math.max(1,t.width)*2-1,r=-((e.clientY-t.top)/Math.max(1,t.height))*2+1;if(this.pointerX=G.clamp(n,-1,1),this.pointerY=G.clamp(r,-1,1),this.isDragging){let n=(e.clientX-this.dragStartX)/Math.max(1,t.width),r=(e.clientY-this.dragStartY)/Math.max(1,t.height);this.orbitYawTarget=G.clamp(this.dragStartYaw-n*2.2,-1.05,1.05),this.orbitPitchTarget=G.clamp(this.dragStartPitch+r*.95,-.28,.48),this.callbacks.onUserInteract();return}let i=performance.now();if(i-this.lastRaycastTime<36)return;this.lastRaycastTime=i;let a=this.raycastLandmark(this.pointerX,this.pointerY);a!==this.hoveredNodeId&&(this.hoveredNodeId=a,this.renderer.domElement.style.cursor=a?`pointer`:`grab`,this.callbacks.onNodeHover(a))};handlePointerDown=e=>{this.pointerDownPos.x=e.clientX,this.pointerDownPos.y=e.clientY,this.isDragging=!0,this.dragStartX=e.clientX,this.dragStartY=e.clientY,this.dragStartYaw=this.orbitYawTarget,this.dragStartPitch=this.orbitPitchTarget,this.renderer.domElement.style.cursor=`grabbing`};handlePointerUp=e=>{if(!this.isDragging||(this.isDragging=!1,this.renderer.domElement.style.cursor=this.hoveredNodeId?`pointer`:`grab`,Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>7))return;let t=this.renderer.domElement.getBoundingClientRect(),n=(e.clientX-t.left)/Math.max(1,t.width)*2-1,r=-((e.clientY-t.top)/Math.max(1,t.height))*2+1,i=this.raycastLandmark(n,r);if(i){this.landmarksRig.triggerPulse(),i===this.activeNodeId?this.callbacks.onCorePulse():this.callbacks.onNodeSelect(i);return}Ny.set(n,r),this.worldRaycaster.setFromCamera(Ny,this.camera);let a=this.worldRaycaster.intersectObjects([this.valleyWorld.riverMesh,this.valleyWorld.terrainMesh],!1);a.length>0&&(this.valleyWorld.triggerWaterRipple(a[0].point),this.landmarksRig.triggerPulse()),this.callbacks.onFloorRipple()};setScrollTarget(e){this.scrollTarget=G.clamp(e,0,1),this.orbitRadiusBiasTarget=0}setExploded(e){this.magicIntensityTarget=G.clamp(e,0,1)}setFinish(e){let t=ks.find(t=>t.id===e)??ks[0];this.targetFogColor.setHex(t.fogHex),this.targetKeyColor.setHex(t.sunLightHex),this.targetHemiSky.setHex(t.hemiSkyHex),this.targetHemiGround.setHex(t.hemiGroundHex),this.targetKeyIntensity=t.sunIntensity,this.targetHemiIntensity=t.hemiIntensity,this.valleyWorld.applyFinish(t),this.landmarksRig.applyFinish(t),this.landmarksRig.triggerPulse()}focusCameraPreset(e){e===`camp`?(this.scrollTarget=js[0].progress,this.orbitRadiusBiasTarget=0):e===`valley`?(this.scrollTarget=js[4].progress,this.orbitRadiusBiasTarget=3.5):(this.scrollTarget=js[7].progress,this.orbitRadiusBiasTarget=-1.5),this.orbitYawTarget=0,this.orbitPitchTarget=0,this.landmarksRig.triggerPulse()}projectLandmarkLabels(e,t){let n=this.camera.position;return As.map(r=>{let i=this.landmarksRig.landmarks.find(e=>e.id===r.id);if(!i)return{id:r.id,index:r.index,label:r.shortLabel,landmarkName:r.landmarkName,x:-500,y:-500,visible:!1,isActive:!1,isHovered:!1};let a=n.distanceTo(i.anchorWorld);My.copy(i.labelWorld).project(this.camera);let o=My.z>-1&&My.z<1,s=(My.x*.5+.5)*e,c=(-My.y*.5+.5)*t,l=s>48&&s<e-48&&c>76&&c<t-110,u=o&&l&&a<44;return{id:r.id,index:r.index,label:r.shortLabel,landmarkName:r.landmarkName,x:s,y:c,visible:u,isActive:r.id===this.activeNodeId,isHovered:r.id===this.hoveredNodeId}})}afterDraw(e){let t=this.renderer.getContext();if(typeof t.fenceSync==`function`){let n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let r=()=>{this.isDisposed||((n&&t.getSyncParameter(n,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(r,5):(n&&t.deleteSync(n),this.frameId=window.setTimeout(e,80)))};this.frameId=window.setTimeout(r,5)}else this.frameId=window.setTimeout(e,80)}startLoop(){let e=()=>{if(this.isDisposed)return;let t=this.clock.getDelta(),n=Math.min(t,.1),r=this.clock.getElapsedTime(),i=this.scrollCurrent;this.scrollCurrent=G.damp(this.scrollCurrent,this.scrollTarget,this.reducedMotion?16:4.2,n),this.orbitRadiusBiasCurrent=G.damp(this.orbitRadiusBiasCurrent,this.orbitRadiusBiasTarget,4,n),this.isDragging||(this.orbitYawTarget=G.damp(this.orbitYawTarget,0,.35,n),this.orbitPitchTarget=G.damp(this.orbitPitchTarget,0,.35,n)),this.orbitYawCurrent=G.damp(this.orbitYawCurrent,this.orbitYawTarget,6,n),this.orbitPitchCurrent=G.damp(this.orbitPitchCurrent,this.orbitPitchTarget,6,n);let a=Ns(this.scrollTarget);this.activeNodeId=a===`overview`?null:a,(a!==this.lastReportedChapter||Math.abs(this.scrollCurrent-i)>4e-4)&&(this.lastReportedChapter=a,this.callbacks.onScrollSync(this.scrollCurrent,a));let o=G.clamp(this.scrollCurrent,0,1);this.posCurve.getPoint(o,Oy),this.lookCurve.getPoint(o,ky),Ay.copy(Oy).sub(ky),jy.setFromVector3(Ay),jy.radius=Math.max(5.5,jy.radius+this.orbitRadiusBiasCurrent),jy.theta+=this.orbitYawCurrent+(this.reducedMotion?0:-this.pointerX*.08),jy.phi=G.clamp(jy.phi-this.orbitPitchCurrent+(this.reducedMotion?0:this.pointerY*.045),.48,1.48),Ay.setFromSpherical(jy),this.camera.position.copy(ky).add(Ay),this.reducedMotion||(this.camera.position.y+=Math.sin(r*.75)*.09),this.camera.lookAt(ky),this.keyLight.position.set(ky.x-24,ky.y+32,ky.z-18),this.keyLight.target.position.copy(ky);let s=1-Math.exp(-3.2*n);this.fog.color.lerp(this.targetFogColor,s),this.scene.background instanceof J&&this.scene.background.lerp(this.targetFogColor,s),this.keyLight.color.lerp(this.targetKeyColor,s),this.keyLight.intensity=G.lerp(this.keyLight.intensity,this.targetKeyIntensity,s),this.hemiLight.color.lerp(this.targetHemiSky,s),this.hemiLight.groundColor.lerp(this.targetHemiGround,s),this.hemiLight.intensity=G.lerp(this.hemiLight.intensity,this.targetHemiIntensity,s),this.valleyWorld.update({elapsed:r,delta:n,cameraPos:this.camera.position,magicIntensity:this.magicIntensityTarget,reducedMotion:this.reducedMotion}),this.landmarksRig.update({elapsed:r,delta:n,hoveredId:this.hoveredNodeId,activeId:this.activeNodeId,magicIntensity:this.magicIntensityTarget,reducedMotion:this.reducedMotion}),this.renderer.render(this.scene,this.camera);let c=performance.now();if(c-this.lastLabelPushTime>32){this.lastLabelPushTime=c;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight,n=this.projectLandmarkLabels(e,t);this.callbacks.onLabelsUpdate(n)}this.isSoftwareGl?this.afterDraw(e):this.frameId=requestAnimationFrame(e)};e()}dispose(){this.isDisposed=!0,cancelAnimationFrame(this.frameId),window.clearTimeout(this.frameId),window.removeEventListener(`resize`,this.handleResize);let e=this.renderer.domElement;e.removeEventListener(`pointermove`,this.handlePointerMove),e.removeEventListener(`pointerleave`,this.handlePointerLeave),e.removeEventListener(`pointerdown`,this.handlePointerDown),window.removeEventListener(`pointerup`,this.handlePointerUp),e.removeEventListener(`webglcontextlost`,this.handleContextLost),e.removeEventListener(`webglcontextrestored`,this.handleContextRestored),this.landmarksRig.dispose(),this.valleyWorld.dispose(),this.pbrLibrary.dispose(),this.envRenderTarget.dispose(),this.renderer.dispose(),e.parentElement===this.container&&this.container.removeChild(e)}},Fy={class:`relative w-full h-full overflow-hidden bg-[#0C0A08]`},Iy=[`aria-label`],Ly={key:0,class:`absolute inset-0 z-10 flex items-center justify-center p-8 bg-[#0C0A08]`},Ry={class:`max-w-md text-center space-y-3`},zy={class:`font-display text-2xl font-semibold text-[#F5EFE4]`},By={class:`text-sm text-[#B5A998] leading-relaxed`},Vy=[`aria-label`],Hy={class:`font-mono-tabular text-[#E5C483]`},Uy={class:`font-display text-[#F5EFE4] font-medium whitespace-nowrap`},Wy={class:`font-mono-tabular text-[#C8B9A4]`},Gy=[`aria-label`],Ky={class:`pointer-events-auto space-y-2.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]`},qy={class:`text-xs font-medium tracking-wide text-[#EFE2CE]`},Jy={class:`font-mono-tabular text-[#F2D18B]`},Yy={class:`font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#FBF6EC] leading-tight`},Xy={class:`text-xs sm:text-sm text-[#EDE3D4] leading-relaxed`},Zy={class:`pt-1 flex flex-wrap items-center gap-3`},Qy={class:`inline-flex items-center gap-1.5 text-xs text-[#E3D5C0]`},$y=ar({__name:`SceneViewport`,props:{activeChapter:{},scrollTarget:{},scrollCurrent:{},exploded:{},finish:{},cameraPreset:{},cameraTrigger:{},hudHidden:{type:Boolean},tourActive:{type:Boolean}},emits:[`select-chapter`,`scroll-step`,`scroll-sync`,`toggle-tour`,`user-interact`],setup(e,{emit:t}){let n=e,r=t,{ui:i,format:a}=xs(),{profile:o,journeyStops:s}=Ps(),c=Kt(null),l=Kt(!1),u=ws(),d=null,f=0,p=0,m=0,h=null,g=Ba(()=>s.value.find(e=>e.id===n.activeChapter)??s.value[0]),_=Ba(()=>Math.round(Math.min(100,Math.max(0,n.scrollCurrent*100))));function v(e){let t=e.target,n=t?.closest(`.dossier-scroll`);if(n){let t=n.scrollTop+n.clientHeight<n.scrollHeight-2,r=n.scrollTop>2;if(e.deltaY>0&&t||e.deltaY<0&&r)return}if(t?.closest(`[role="dialog"]`))return;e.preventDefault();let i=performance.now();if(i-m<520)return;let a=e.deltaMode===1?e.deltaY*28:e.deltaMode===2?e.deltaY*320:e.deltaY;if(p+=a,h!==null&&window.clearTimeout(h),h=window.setTimeout(()=>{p=0},180),Math.abs(p)>=32){let e=p>0?1:-1;p=0,m=i,r(`scroll-step`,e)}}function y(e){e.touches.length===1&&(f=e.touches[0].clientY)}function b(e){if(e.touches.length!==1)return;let t=e.target;if(t?.closest(`.dossier-scroll`)||t?.closest(`[role="dialog"]`))return;let n=performance.now();if(n-m<520)return;let i=e.touches[0].clientY,a=f-i;Math.abs(a)>=48&&(f=i,m=n,r(`scroll-step`,a>0?1:-1))}return br(()=>{if(window.addEventListener(`wheel`,v,{passive:!1}),window.addEventListener(`touchstart`,y,{passive:!0}),window.addEventListener(`touchmove`,b,{passive:!0}),c.value)try{d=new Py(c.value,{onNodeHover:e=>{e&&Ls.playHover()},onNodeSelect:e=>{r(`select-chapter`,e)},onCorePulse:()=>{Ls.playSelect(392)},onFloorRipple:()=>{Ls.playHover()},onLabelsUpdate:()=>{},onScrollSync:(e,t)=>{r(`scroll-sync`,e,t)},onUserInteract:()=>{r(`user-interact`)},onContextLost:()=>{l.value=!0},onContextRestored:()=>{l.value=!1}},n.finish)}catch{l.value=!0}}),Cr(()=>{window.removeEventListener(`wheel`,v),window.removeEventListener(`touchstart`,y),window.removeEventListener(`touchmove`,b),d?.dispose(),d=null}),Rn(()=>n.scrollTarget,e=>{d?.setScrollTarget(e)}),Rn(()=>n.exploded,e=>{d?.setExploded(e)}),Rn(()=>n.finish,e=>{d?.setFinish(e)}),Rn(()=>n.cameraTrigger,()=>{d?.focusCameraPreset(n.cameraPreset)}),(t,n)=>(V(),na(`main`,Fy,[H(`div`,{ref_key:`canvasMountRef`,ref:c,class:`absolute inset-0 w-full h-full`,"aria-label":B(i).viewport.canvasAria},null,8,Iy),l.value?(V(),na(`div`,Ly,[H(`div`,Ry,[ca(B(sc),{class:`w-10 h-10 mx-auto text-[#D6AE66]`}),H(`h1`,zy,I(B(o).name),1),H(`p`,By,I(B(i).viewport.webglFallback),1)])])):pa(``,!0),e.hudHidden?pa(``,!0):(V(),na(`nav`,{key:1,"aria-label":B(i).viewport.breadcrumbAria,class:`fixed top-20 left-5 md:left-8 z-20 flex items-center gap-2 text-xs text-[#D5C9B6] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]`},[H(`button`,{type:`button`,class:de([`hover:text-[#F5EFE4] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66] rounded-sm`,e.activeChapter===`overview`?`text-[#F5EFE4] font-medium`:``]),onClick:n[0]||=e=>r(`select-chapter`,`overview`)},I(B(i).viewport.breadcrumbRoot),3),e.activeChapter===`overview`?pa(``,!0):(V(),na(Ki,{key:0},[ca(B(ac),{class:`w-3.5 h-3.5 text-[#9C8D78] shrink-0`}),H(`span`,Hy,I(g.value.index),1),H(`span`,Uy,I(g.value.label),1)],64)),n[2]||=H(`span`,{"aria-hidden":`true`,class:`mx-1 text-[#8C7D68]`},`·`,-1),H(`span`,Wy,I(_.value)+`%`,1)],8,Vy)),e.activeChapter===`overview`&&!e.hudHidden?(V(),na(`section`,{key:2,class:`pointer-events-none fixed top-28 left-5 md:left-8 z-20 max-w-xs sm:max-w-sm transition-opacity duration-200`,"aria-label":B(i).viewport.introAria},[H(`div`,Ky,[H(`p`,qy,[fa(I(B(o).role)+` `,1),n[3]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#B8A181]`},`·`,-1),H(`span`,Jy,I(B(a)(B(i).viewport.yearsExperience,{years:B(u)})),1)]),H(`h1`,Yy,I(B(o).headline),1),H(`p`,Xy,I(B(i).viewport.introHint),1),H(`div`,Zy,[H(`button`,{type:`button`,class:de([`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,e.tourActive?`bg-[#D6AE66]/25 border-[#D6AE66]/75 text-[#F5DDA8] hover:bg-[#D6AE66]/32`:`bg-[#120E0B]/92 border-[#C8A464]/35 text-[#F5EFE4] hover:border-[#D6AE66]/65 hover:text-[#F2D59B]`]),onClick:n[1]||=e=>r(`toggle-tour`)},[e.tourActive?(V(),ra(B(mc),{key:0,class:`w-3.5 h-3.5`})):(V(),ra(B(fc),{key:1,class:`w-3.5 h-3.5`})),H(`span`,null,I(e.tourActive?B(i).viewport.stopTour:B(i).viewport.startTour),1)],2),H(`span`,Qy,[ca(B(dc),{class:`w-3.5 h-3.5 text-[#D6AE66]`}),H(`span`,null,I(B(i).viewport.scrollHint),1)])])])],8,Gy)):pa(``,!0)]))}}),e2={class:`fixed bottom-4 left-1/2 z-30 w-[min(980px,95vw)] -translate-x-1/2 flex flex-col items-center pointer-events-none`},t2=[`aria-expanded`,`aria-label`],n2={class:`px-4 pt-3 pb-2.5 border-b border-[#C8A464]/16`},r2={class:`flex items-center justify-between gap-3`},i2={class:`relative flex-1 overflow-x-auto pb-0.5`},a2={class:`hidden md:block absolute left-4 right-4 top-[11px] h-[2px] bg-[#C8A464]/18 rounded-full pointer-events-none`,"aria-hidden":`true`},o2=[`aria-label`],s2=[`aria-current`,`onClick`],c2={class:`hidden sm:flex items-center gap-1 shrink-0 pl-2.5 border-l border-[#C8A464]/16`},l2=[`aria-label`],u2=[`aria-label`],d2={class:`flex flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2.5 text-xs`},f2={class:`flex items-center gap-2.5 min-w-[175px] flex-1 max-w-[235px]`},p2={class:`text-[#D8CFC2] font-medium whitespace-nowrap shrink-0`},m2=[`value`,`aria-label`],h2={class:`font-mono-tabular text-[11px] text-[#A59887] w-8 text-right shrink-0`},g2={class:`flex items-center gap-1 shrink-0`},_2=[`onClick`],v2=[`aria-pressed`],y2=ar({__name:`BottomDock`,props:{activeChapter:{},scrollProgress:{},exploded:{},cameraPreset:{},audioEnabled:{type:Boolean},hudHidden:{type:Boolean}},emits:[`select-chapter`,`step-chapter`,`update:exploded`,`select-camera`,`toggle-audio`,`toggle-hud`],setup(e,{emit:t}){let n=e,r=t,{ui:i}=xs(),{journeyStops:a,cameraPresets:o}=Ps();function s(e){let t=e.target;r(`update:exploded`,Number(t.value))}function c(e){return n.scrollProgress>=e-.025}return(t,n)=>(V(),na(`div`,e2,[H(`button`,{type:`button`,class:`pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#120E0B]/95 border border-[#C8A464]/28 text-[11px] font-medium text-[#D8CFC2] hover:text-[#F5EFE4] hover:border-[#D6AE66]/55 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,"aria-expanded":!e.hudHidden,"aria-label":B(i).dock.toggleControlsAria,onClick:n[0]||=e=>r(`toggle-hud`)},[e.hudHidden?(V(),ra(B(oc),{key:0,class:`w-3.5 h-3.5 text-[#D6AE66]`})):(V(),ra(B(rc),{key:1,class:`w-3.5 h-3.5 text-[#A59887]`})),H(`span`,null,I(e.hudHidden?B(i).dock.showControls:B(i).dock.hideControls),1)],8,t2),H(`div`,{class:de([`pointer-events-auto w-full rounded-xl bg-[#120E0B]/95 border border-[#C8A464]/28 shadow-2xl transition-all duration-200 overflow-hidden`,e.hudHidden?`translate-y-[120%] opacity-0 pointer-events-none max-h-0 border-transparent`:`translate-y-0 opacity-100 max-h-72`])},[H(`div`,n2,[H(`div`,r2,[H(`div`,i2,[H(`div`,a2,[H(`div`,{class:`h-full bg-[#D6AE66] rounded-full origin-left`,style:se({transform:`scaleX(${Math.min(1,Math.max(0,e.scrollProgress))})`})},null,4)]),H(`ol`,{class:`relative flex items-center justify-between gap-1.5 min-w-[620px]`,"aria-label":B(i).dock.timelineAria},[(V(!0),na(Ki,null,Ar(B(a),t=>(V(),na(`li`,{key:t.id,class:`flex flex-col items-center`},[H(`button`,{type:`button`,class:`group flex flex-col items-center gap-1 px-1.5 py-0.5 rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,"aria-current":e.activeChapter===t.id?`step`:void 0,onClick:e=>r(`select-chapter`,t.id)},[H(`span`,{class:de([`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-transform duration-150`,e.activeChapter===t.id?`bg-[#D6AE66] border-[#F7DFB0] scale-125`:c(t.progress)?`bg-[#120E0B] border-[#D6AE66]`:`bg-[#120E0B] border-[#665949] group-hover:border-[#BFA98A]`])},null,2),H(`span`,{class:de([`text-[11px] font-medium transition-colors`,e.activeChapter===t.id?`text-[#F2D59B] font-semibold`:c(t.progress)?`text-[#DFD5C6] group-hover:text-[#F5EFE4]`:`text-[#8E8170] group-hover:text-[#DFD5C6]`])},I(t.label),3)],8,s2)]))),128))],8,o2)]),H(`div`,c2,[H(`button`,{type:`button`,"aria-label":B(i).dock.prevStepAria,class:`p-1.5 rounded-md text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/12 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,onClick:n[1]||=e=>r(`step-chapter`,-1)},[ca(B(ic),{class:`w-4 h-4`})],8,l2),H(`button`,{type:`button`,"aria-label":B(i).dock.nextStepAria,class:`p-1.5 rounded-md text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/12 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,onClick:n[2]||=e=>r(`step-chapter`,1)},[ca(B(ac),{class:`w-4 h-4`})],8,u2)])])]),H(`div`,d2,[H(`label`,f2,[ca(B(uc),{class:`w-3.5 h-3.5 text-[#D6AE66] shrink-0`}),H(`span`,p2,I(B(i).dock.intensityLabel),1),H(`input`,{type:`range`,min:`0`,max:`1`,step:`0.01`,value:e.exploded,class:`spatial-slider flex-1`,"aria-label":B(i).dock.intensityAria,onInput:s},null,40,m2),H(`span`,h2,I(Math.round(e.exploded*100))+`% `,1)]),H(`div`,g2,[ca(B(tc),{class:`w-3.5 h-3.5 text-[#A59887] mr-1 hidden sm:block shrink-0`}),(V(!0),na(Ki,null,Ar(B(o),t=>(V(),na(`button`,{key:t.id,type:`button`,class:de([`px-2.5 py-1 rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,e.cameraPreset===t.id&&e.activeChapter===`overview`?`bg-[#C8A464]/20 text-[#F5EFE4]`:`text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/10`]),onClick:e=>r(`select-camera`,t.id)},I(t.label),11,_2))),128))]),H(`button`,{type:`button`,class:de([`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,e.audioEnabled?`bg-[#D6AE66]/18 border-[#D6AE66]/55 text-[#F2D59B]`:`bg-transparent border-[#C8A464]/25 text-[#B5A998] hover:text-[#F5EFE4] hover:border-[#C8A464]/45`]),"aria-pressed":e.audioEnabled,onClick:n[3]||=e=>r(`toggle-audio`)},[e.audioEnabled?(V(),ra(B(hc),{key:0,class:`w-3.5 h-3.5`})):(V(),ra(B(gc),{key:1,class:`w-3.5 h-3.5`})),H(`span`,null,I(e.audioEnabled?B(i).dock.audioActive:B(i).dock.audioInactive),1)],10,v2)])],2)]))}}),b2=[`aria-label`],x2={class:`px-6 pt-5 pb-4 border-b border-[#C8A464]/18 flex items-start justify-between gap-4 shrink-0`},S2={class:`min-w-0 space-y-1`},C2={class:`text-xs font-medium text-[#D6AE66]`},w2={class:`font-mono-tabular`},T2={class:`font-display text-xl font-semibold text-[#F7F1E5] tracking-wide`},E2={class:`text-xs text-[#B5A998] leading-relaxed`},D2=[`aria-label`],O2={class:`dossier-scroll flex-1 overflow-y-auto px-6 py-5 space-y-6`},k2={class:`space-y-4`},A2={class:`text-sm text-[#E8DFD1] leading-relaxed`},j2={class:`text-xs text-[#B5A998] leading-relaxed`},M2={class:`font-mono-tabular text-[#E5C483]`},N2={class:`font-mono-tabular text-[#DFD5C6]`},P2={class:`grid grid-cols-3 gap-4 pt-5 border-t border-[#C8A464]/18`},F2={class:`font-display font-mono-tabular text-2xl font-semibold text-[#F7F1E5]`},I2={class:`text-xs text-[#B5A998] mt-1 leading-snug`},L2={class:`pt-5 border-t border-[#C8A464]/18 flex items-center gap-3`},R2=[`href`],z2={key:1,class:`divide-y divide-[#C8A464]/16`},B2={class:`text-xs text-[#B5A998]`},V2={class:`font-mono-tabular text-[#D6AE66]`},H2={class:`font-display text-base font-semibold text-[#F7F1E5]`},U2={class:`text-sm text-[#DFD5C6] leading-relaxed`},W2={class:`text-xs text-[#E5C483] leading-relaxed`},G2={class:`text-xs text-[#A59887] pt-1`},K2=[`aria-label`],q2=[`aria-selected`],J2=[`aria-selected`,`onClick`],Y2={class:`divide-y divide-[#C8A464]/16`},X2={class:`font-display text-sm font-semibold text-[#F7F1E5]`},Z2={class:`text-xs text-[#B5A998] mt-0.5`},Q2={class:`space-y-3`},$2={class:`flex items-baseline justify-between gap-3`},e4={class:`text-sm font-medium text-[#F5EFE4]`},t4={class:`font-mono-tabular text-xs text-[#D6AE66]`},n4={class:`h-1.5 w-full rounded-full bg-[#C8A464]/16 overflow-hidden`},r4={class:`text-xs text-[#A59887]`},i4={key:3,class:`divide-y divide-[#C8A464]/16`},a4={class:`text-xs text-[#B5A998]`},o4={class:`font-mono-tabular text-[#D6AE66]`},s4={class:`font-display text-base font-semibold text-[#F7F1E5]`},c4={class:`text-sm text-[#DFD5C6] leading-relaxed`},l4={class:`space-y-1.5 pt-1 text-xs text-[#B5A998] list-disc pl-4`},u4={key:4,class:`divide-y divide-[#C8A464]/16`},d4={class:`text-xs text-[#B5A998]`},f4={class:`font-mono-tabular text-[#D6AE66]`},p4={class:`font-display text-sm font-semibold text-[#F7F1E5]`},m4={class:`text-xs text-[#DFD5C6] leading-relaxed`},h4={key:5,class:`divide-y divide-[#C8A464]/16`},g4={class:`flex items-baseline justify-between gap-2`},_4={class:`font-display text-base font-semibold text-[#F7F1E5]`},v4={class:`text-xs text-[#D6AE66] font-medium`},y4={class:`h-1.5 w-full rounded-full bg-[#C8A464]/16 overflow-hidden`},b4={class:`text-xs text-[#DFD5C6] leading-relaxed`},x4={key:6,class:`divide-y divide-[#C8A464]/16`},S4={class:`text-xs text-[#D6AE66]`},C4={class:`font-display text-base font-semibold text-[#F7F1E5]`},w4={class:`text-sm text-[#DFD5C6] leading-relaxed`},T4={class:`px-6 py-3.5 border-t border-[#C8A464]/18 flex items-center justify-between gap-3 shrink-0 bg-[#0E0B09]`},E4=ar({__name:`ChapterDrawer`,props:{chapterId:{}},emits:[`close`,`step`,`open-contact`],setup(e,{emit:t}){let n=e,r=t,{ui:i,format:a}=xs(),{profile:o,nodes:s,experiences:c,education:l,certifications:u,skillGroups:d,languages:f,hobbies:p}=Ps(),m=Kt(`all`),h=ws(),g=Cs(),_=U(),v=Ba(()=>s.value.find(e=>e.id===n.chapterId)??null),y=Ba(()=>m.value===`all`?d.value:d.value.filter(e=>e.id===m.value));return(e,t)=>(V(),ra(no,{"enter-active-class":`transition-all duration-250 ease-out`,"enter-from-class":`opacity-0 translate-y-4 scale-[0.985]`,"enter-to-class":`opacity-100 translate-y-0 scale-100`,"leave-active-class":`transition-all duration-150 ease-in`,"leave-from-class":`opacity-100 translate-y-0 scale-100`,"leave-to-class":`opacity-0 translate-y-3 scale-[0.985]`},{default:jn(()=>[v.value?(V(),na(`aside`,{key:0,class:`fixed top-20 right-4 md:right-8 bottom-36 z-20 w-[min(460px,calc(100vw-2rem))] flex flex-col rounded-xl bg-[#120E0B]/95 border border-[#C8A464]/35 shadow-2xl overflow-hidden`,"aria-label":B(a)(B(i).drawer.ariaLabel,{title:v.value.title})},[t[14]||=H(`div`,{class:`h-[2px] w-full bg-gradient-to-r from-transparent via-[#D6AE66]/80 to-transparent shrink-0`,"aria-hidden":`true`},null,-1),H(`div`,x2,[H(`div`,S2,[H(`p`,C2,[H(`span`,w2,I(v.value.index),1),t[5]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,null,I(v.value.landmarkName),1)]),H(`h2`,T2,I(v.value.title),1),H(`p`,E2,I(v.value.subtitle),1)]),H(`button`,{type:`button`,"aria-label":B(i).drawer.closeAria,class:`p-2 rounded-md text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/12 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AE66]`,onClick:t[0]||=e=>r(`close`)},[ca(B(_c),{class:`w-4 h-4`})],8,D2)]),H(`div`,O2,[ca(no,{mode:`out-in`,"enter-active-class":`transition-all duration-200 ease-out`,"enter-from-class":`opacity-0 translate-x-2`,"enter-to-class":`opacity-100 translate-x-0`,"leave-active-class":`transition-all duration-120 ease-in`,"leave-from-class":`opacity-100 translate-x-0`,"leave-to-class":`opacity-0 -translate-x-2`},{default:jn(()=>[(V(),na(`div`,{key:v.value.id,class:`space-y-6`},[v.value.id===`me`?(V(),na(Ki,{key:0},[H(`div`,k2,[H(`p`,A2,I(B(o).bio),1),H(`div`,j2,[H(`span`,null,I(B(o).role),1),t[6]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,M2,I(B(a)(B(i).drawer.age,{age:B(g)})),1),t[7]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,null,I(B(o).location),1),t[8]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,N2,I(B(a)(B(i).drawer.since,{year:B(_),years:B(h)})),1)])]),H(`div`,P2,[(V(!0),na(Ki,null,Ar(B(o).metrics,e=>(V(),na(`div`,{key:e.label,class:`transition-transform duration-200 hover:-translate-y-0.5`},[H(`div`,F2,I(e.value),1),H(`div`,I2,I(e.label),1)]))),128))]),H(`div`,L2,[H(`button`,{type:`button`,class:`px-4 py-2 text-xs font-semibold text-[#120E0A] bg-[#D6AE66] hover:bg-[#E5C483] rounded-md transition-colors whitespace-nowrap cursor-pointer`,onClick:t[1]||=e=>r(`open-contact`)},I(B(i).drawer.discussProject),1),H(`a`,{href:B(o).githubUrl,target:`_blank`,rel:`noopener noreferrer`,class:`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#E8DFD1] hover:text-[#F5EFE4] border border-[#C8A464]/30 hover:border-[#D6AE66]/60 rounded-md transition-colors whitespace-nowrap`},[H(`span`,null,I(B(i).drawer.github),1),ca(B(lc),{class:`w-3.5 h-3.5`})],8,R2)])],64)):v.value.id===`experiences`?(V(),na(`div`,z2,[(V(!0),na(Ki,null,Ar(B(c),e=>(V(),na(`article`,{key:e.id,class:`py-5 first:pt-0 last:pb-0 space-y-2.5 transition-colors duration-150`},[H(`div`,B2,[H(`span`,V2,I(e.period),1),t[9]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,null,I(e.company),1),t[10]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,null,I(e.location),1)]),H(`h3`,H2,I(e.role),1),H(`p`,U2,I(e.summary),1),H(`p`,W2,I(B(i).drawer.impactPrefix)+` `+I(e.impact),1),H(`p`,G2,I(e.stack.join(` · `)),1)]))),128))])):v.value.id===`skills`?(V(),na(Ki,{key:2},[H(`div`,{class:`flex items-center gap-1 p-1 rounded-md bg-[#C8A464]/10 overflow-x-auto`,role:`tablist`,"aria-label":B(i).drawer.skillsFilterAria},[H(`button`,{type:`button`,role:`tab`,"aria-selected":m.value===`all`,class:de([`px-2.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer`,m.value===`all`?`bg-[#D6AE66] text-[#120E0A] font-semibold`:`text-[#B5A998] hover:text-[#F5EFE4]`]),onClick:t[2]||=e=>m.value=`all`},I(B(i).drawer.skillsAll),11,q2),(V(!0),na(Ki,null,Ar(B(d),e=>(V(),na(`button`,{key:e.id,type:`button`,role:`tab`,"aria-selected":m.value===e.id,class:de([`px-2.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer`,m.value===e.id?`bg-[#D6AE66] text-[#120E0A] font-semibold`:`text-[#B5A998] hover:text-[#F5EFE4]`]),onClick:t=>m.value=e.id},I(e.category),11,J2))),128))],8,K2),H(`div`,Y2,[(V(!0),na(Ki,null,Ar(y.value,e=>(V(),na(`section`,{key:e.id,class:`py-5 first:pt-1 last:pb-0 space-y-4`},[H(`div`,null,[H(`h3`,X2,I(e.category),1),H(`p`,Z2,I(e.description),1)]),H(`div`,Q2,[(V(!0),na(Ki,null,Ar(e.items,e=>(V(),na(`div`,{key:e.name,class:`space-y-1.5`},[H(`div`,$2,[H(`span`,e4,I(e.name),1),H(`span`,t4,I(e.level)+`%`,1)]),H(`div`,n4,[H(`div`,{class:`h-full rounded-full bg-[#D6AE66] transition-all duration-300`,style:se({width:`${e.level}%`})},null,4)]),H(`p`,r4,I(e.context),1)]))),128))])]))),128))])],64)):v.value.id===`education`?(V(),na(`div`,i4,[(V(!0),na(Ki,null,Ar(B(l),e=>(V(),na(`article`,{key:e.id,class:`py-5 first:pt-0 last:pb-0 space-y-2.5`},[H(`div`,a4,[H(`span`,o4,I(e.period),1),t[11]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,null,I(e.institution),1)]),H(`h3`,s4,I(e.degree),1),H(`p`,c4,I(e.focus),1),H(`ul`,l4,[(V(!0),na(Ki,null,Ar(e.highlights,e=>(V(),na(`li`,{key:e},I(e),1))),128))])]))),128))])):v.value.id===`certifications`?(V(),na(`div`,u4,[(V(!0),na(Ki,null,Ar(B(u),e=>(V(),na(`article`,{key:e.id,class:`py-4 first:pt-0 last:pb-0 space-y-1.5`},[H(`div`,d4,[H(`span`,f4,I(e.year),1),t[12]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,null,I(e.issuer),1),t[13]||=H(`span`,{"aria-hidden":`true`,class:`mx-1.5 text-[#7A6B58]`},`·`,-1),H(`span`,null,I(e.domain),1)]),H(`h3`,p4,I(e.title),1),H(`p`,m4,I(e.credentialNote),1)]))),128))])):v.value.id===`languages`?(V(),na(`div`,h4,[(V(!0),na(Ki,null,Ar(B(f),e=>(V(),na(`article`,{key:e.name,class:`py-5 first:pt-0 last:pb-0 space-y-2`},[H(`div`,g4,[H(`h3`,_4,I(e.name),1),H(`span`,v4,I(e.level),1)]),H(`div`,y4,[H(`div`,{class:`h-full rounded-full bg-[#D6AE66]`,style:se({width:`${e.score}%`})},null,4)]),H(`p`,b4,I(e.details),1)]))),128))])):v.value.id===`hobbies`?(V(),na(`div`,x4,[(V(!0),na(Ki,null,Ar(B(p),e=>(V(),na(`article`,{key:e.title,class:`py-4 first:pt-0 last:pb-0 space-y-1.5`},[H(`p`,S4,I(e.domain),1),H(`h3`,C4,I(e.title),1),H(`p`,w4,I(e.description),1)]))),128))])):pa(``,!0)]))]),_:1})]),H(`div`,T4,[H(`button`,{type:`button`,class:`inline-flex items-center gap-1.5 text-xs font-medium text-[#D8CFC2] hover:text-[#F5EFE4] transition-colors cursor-pointer whitespace-nowrap`,onClick:t[3]||=e=>r(`step`,-1)},[ca(B($s),{class:`w-3.5 h-3.5`}),H(`span`,null,I(B(i).drawer.prev),1)]),H(`button`,{type:`button`,class:`inline-flex items-center gap-1.5 text-xs font-medium text-[#D6AE66] hover:text-[#E5C483] transition-colors cursor-pointer whitespace-nowrap`,onClick:t[4]||=e=>r(`step`,1)},[H(`span`,null,I(B(i).drawer.next),1),ca(B(ec),{class:`w-3.5 h-3.5`})])])],8,b2)):pa(``,!0)]),_:1}))}}),D4={class:`w-full max-w-lg rounded-xl bg-[#120E0B] border border-[#C8A464]/30 shadow-2xl overflow-hidden`},O4={class:`px-6 py-5 border-b border-[#C8A464]/18 flex items-start justify-between gap-4`},k4={class:`space-y-1`},A4={class:`text-xs font-medium text-[#D6AE66]`},j4={id:`contact-modal-title`,class:`font-display text-xl font-semibold text-[#F7F1E5]`},M4=[`aria-label`],N4={class:`p-6 space-y-6`},P4={class:`flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#C8A464]/18`},F4={class:`space-y-0.5`},I4={class:`text-xs text-[#B5A998]`},L4={class:`font-mono-tabular text-sm text-[#F5EFE4]`},R4={class:`flex items-center gap-2`},z4=[`href`],B4={key:0,class:`py-6 text-center space-y-3`},V4={class:`w-10 h-10 mx-auto rounded-full bg-[#D6AE66]/15 border border-[#D6AE66]/45 flex items-center justify-center text-[#D6AE66]`},H4={class:`font-display text-lg font-semibold text-[#F7F1E5]`},U4={class:`text-sm text-[#DFD5C6] leading-relaxed`},W4={class:`grid grid-cols-1 sm:grid-cols-2 gap-4`},G4={class:`block space-y-1.5`},K4={class:`text-xs font-medium text-[#DFD5C6]`},q4=[`placeholder`],J4={class:`block space-y-1.5`},Y4={class:`text-xs font-medium text-[#DFD5C6]`},X4=[`placeholder`],Z4={class:`block space-y-1.5`},Q4={class:`text-xs font-medium text-[#DFD5C6]`},$4=[`placeholder`],e3={class:`flex items-center justify-end gap-3 pt-1`},t3={type:`submit`,class:`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#120E0A] bg-[#D6AE66] hover:bg-[#E5C483] rounded-md transition-colors cursor-pointer`},n3=ar({__name:`ContactModal`,props:{open:{type:Boolean}},emits:[`close`],setup(e,{emit:t}){let n=t,{ui:r,format:i}=xs(),{profile:a}=Ps(),o=Kt(!1),s=Kt(``),c=Kt(``),l=Kt(``),u=Kt(!1);async function d(){try{await navigator.clipboard.writeText(a.value.email),o.value=!0,window.setTimeout(()=>{o.value=!1},2200)}catch{o.value=!1}}function f(){s.value.trim()&&c.value.trim()&&l.value.trim()&&(u.value=!0)}function p(){u.value=!1,s.value=``,c.value=``,l.value=``,n(`close`)}return(t,n)=>(V(),ra(no,{"enter-active-class":`transition-opacity duration-150`,"enter-from-class":`opacity-0`,"enter-to-class":`opacity-100`,"leave-active-class":`transition-opacity duration-150`,"leave-from-class":`opacity-100`,"leave-to-class":`opacity-0`},{default:jn(()=>[e.open?(V(),na(`div`,{key:0,class:`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`contact-modal-title`,onClick:rs(p,[`self`])},[H(`div`,D4,[H(`div`,O4,[H(`div`,k4,[H(`p`,A4,I(B(a).location),1),H(`h2`,j4,I(B(i)(B(r).contact.title,{name:B(a).name})),1)]),H(`button`,{type:`button`,"aria-label":B(r).contact.closeAria,class:`p-2 rounded-md text-[#B5A998] hover:text-[#F5EFE4] hover:bg-[#C8A464]/12 transition-colors cursor-pointer`,onClick:p},[ca(B(_c),{class:`w-4 h-4`})],8,M4)]),H(`div`,N4,[H(`div`,P4,[H(`div`,F4,[H(`p`,I4,I(B(r).contact.directAddress),1),H(`p`,L4,I(B(a).email),1)]),H(`div`,R4,[H(`button`,{type:`button`,class:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[#C8A464]/30 text-[#E8DFD1] hover:text-[#F5EFE4] hover:border-[#D6AE66]/60 transition-colors cursor-pointer whitespace-nowrap`,onClick:d},[o.value?(V(),ra(B(nc),{key:0,class:`w-3.5 h-3.5 text-[#D6AE66]`})):(V(),ra(B(cc),{key:1,class:`w-3.5 h-3.5`})),H(`span`,null,I(o.value?B(r).contact.copied:B(r).contact.copy),1)]),H(`a`,{href:B(a).githubUrl,target:`_blank`,rel:`noopener noreferrer`,class:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[#C8A464]/30 text-[#E8DFD1] hover:text-[#F5EFE4] hover:border-[#D6AE66]/60 transition-colors whitespace-nowrap`},[H(`span`,null,I(B(r).contact.github),1),ca(B(lc),{class:`w-3.5 h-3.5`})],8,z4)])]),u.value?(V(),na(`div`,B4,[H(`div`,V4,[ca(B(nc),{class:`w-5 h-5`})]),H(`h3`,H4,I(B(r).contact.successTitle),1),H(`p`,U4,I(B(i)(B(r).contact.successBody,{name:s.value,email:B(a).email})),1),H(`button`,{type:`button`,class:`mt-2 px-4 py-2 text-xs font-semibold text-[#120E0A] bg-[#D6AE66] hover:bg-[#E5C483] rounded-md transition-colors cursor-pointer`,onClick:p},I(B(r).contact.backToScene),1)])):(V(),na(`form`,{key:1,class:`space-y-4`,onSubmit:rs(f,[`prevent`])},[H(`div`,W4,[H(`label`,G4,[H(`span`,K4,I(B(r).contact.nameLabel),1),Mn(H(`input`,{"onUpdate:modelValue":n[0]||=e=>s.value=e,type:`text`,required:``,placeholder:B(r).contact.namePlaceholder,class:`w-full px-3 py-2 text-sm text-[#F5EFE4] bg-[#C8A464]/8 border border-[#C8A464]/24 rounded-md focus:outline-none focus:border-[#D6AE66]`},null,8,q4),[[es,s.value]])]),H(`label`,J4,[H(`span`,Y4,I(B(r).contact.emailLabel),1),Mn(H(`input`,{"onUpdate:modelValue":n[1]||=e=>c.value=e,type:`email`,required:``,placeholder:B(r).contact.emailPlaceholder,class:`w-full px-3 py-2 text-sm text-[#F5EFE4] bg-[#C8A464]/8 border border-[#C8A464]/24 rounded-md focus:outline-none focus:border-[#D6AE66]`},null,8,X4),[[es,c.value]])])]),H(`label`,Z4,[H(`span`,Q4,I(B(r).contact.messageLabel),1),Mn(H(`textarea`,{"onUpdate:modelValue":n[2]||=e=>l.value=e,rows:`3`,required:``,placeholder:B(r).contact.messagePlaceholder,class:`w-full px-3 py-2 text-sm text-[#F5EFE4] bg-[#C8A464]/8 border border-[#C8A464]/24 rounded-md focus:outline-none focus:border-[#D6AE66] resize-none`},null,8,$4),[[es,l.value]])]),H(`div`,e3,[H(`button`,{type:`button`,class:`px-4 py-2 text-xs font-medium text-[#B5A998] hover:text-[#F5EFE4] transition-colors cursor-pointer`,onClick:p},I(B(r).contact.cancel),1),H(`button`,t3,[ca(B(pc),{class:`w-3.5 h-3.5`}),H(`span`,null,I(B(r).contact.send),1)])])],32))])])])):pa(``,!0)]),_:1}))}}),r3={class:`relative w-screen h-screen overflow-hidden bg-[#0C0A08] text-[#F5EFE4]`},i3=ar({__name:`App`,setup(e){let t=Kt(`overview`),n=Kt(0),r=Kt(0),i=Kt(.3),a=Ts(),o=Kt(`camp`),s=Kt(0),c=Kt(!0),l=Kt(!1),u=Kt(!1),d=Kt(!1),f=0,p=0,m=Ba(()=>t.value===`overview`?null:t.value);function h(){f&&=(cancelAnimationFrame(f),0),d.value=!1}function g(e){h(),t.value=e,n.value=Ms(e);let r=js.findIndex(t=>t.id===e),i=r>0?310+r*42:293.66;Ls.playSelect(i)}function _(e){h();let n=js.findIndex(e=>e.id===t.value),r=Math.max(0,Math.min(js.length-1,n+e));r!==n&&g(js[r].id)}function v(e,n){if(r.value=e,d.value&&n!==t.value){t.value=n;let e=js.findIndex(e=>e.id===n);e>0&&Ls.playSelect(310+e*42)}}function y(e){h(),g(js[(js.findIndex(e=>e.id===t.value)+e+js.length)%js.length].id)}function b(e){h(),t.value=`overview`,o.value=e,s.value++,Ls.playSelect(392)}function x(){c.value=Ls.toggle()}function S(){if(d.value){h();return}d.value=!0,n.value>=.98&&(n.value=0),p=performance.now(),Ls.playSelect(349.23);let e=t=>{if(!d.value)return;let r=Math.min((t-p)/1e3,.1);p=t;let i=n.value+r*.032;i>=1?(n.value=1,h()):(n.value=i,f=requestAnimationFrame(e))};f=requestAnimationFrame(e)}function C(e){let n=e.target?.tagName;if(n===`INPUT`||n===`TEXTAREA`)return;if(e.key===`Escape`){u.value?u.value=!1:t.value!==`overview`&&g(`overview`);return}if(e.key.toLowerCase()===`h`){l.value=!l.value;return}if(e.key===`ArrowRight`||e.key===`ArrowDown`){y(1);return}if(e.key===`ArrowLeft`||e.key===`ArrowUp`){y(-1);return}let r=Number(e.key);r>=0&&r<js.length&&g(js[r].id)}return br(()=>{window.addEventListener(`keydown`,C),Ls.initSeasonAudio(a)}),Cr(()=>{h(),window.removeEventListener(`keydown`,C),Ls.dispose()}),(e,f)=>(V(),na(`div`,r3,[ca(Us,{"active-chapter":t.value,onSelectChapter:g,onOpenContact:f[0]||=e=>u.value=!0},null,8,[`active-chapter`]),ca($y,{"active-chapter":t.value,"scroll-target":n.value,"scroll-current":r.value,exploded:i.value,finish:B(a),"camera-preset":o.value,"camera-trigger":s.value,"hud-hidden":l.value,"tour-active":d.value,onSelectChapter:g,onScrollStep:_,onScrollSync:v,onToggleTour:S,onUserInteract:h},null,8,[`active-chapter`,`scroll-target`,`scroll-current`,`exploded`,`finish`,`camera-preset`,`camera-trigger`,`hud-hidden`,`tour-active`]),ca(E4,{"chapter-id":m.value,onClose:f[1]||=e=>g(`overview`),onStep:y,onOpenContact:f[2]||=e=>u.value=!0},null,8,[`chapter-id`]),ca(y2,{"active-chapter":t.value,"scroll-progress":r.value,exploded:i.value,"camera-preset":o.value,"audio-enabled":c.value,"hud-hidden":l.value,onSelectChapter:g,onStepChapter:y,"onUpdate:exploded":f[3]||=e=>i.value=e,onSelectCamera:b,onToggleAudio:x,onToggleHud:f[4]||=e=>l.value=!l.value},null,8,[`active-chapter`,`scroll-progress`,`exploded`,`camera-preset`,`audio-enabled`,`hud-hidden`]),ca(n3,{open:u.value,onClose:f[5]||=e=>u.value=!1},null,8,[`open`])]))}});Fs(),ss(i3).mount(`#app`);