(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Md={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gv;function iE(){if(gv)return hl;gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:f}}return hl.Fragment=e,hl.jsx=i,hl.jsxs=i,hl}var vv;function aE(){return vv||(vv=1,Md.exports=iE()),Md.exports}var B=aE(),Ed={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xv;function sE(){if(xv)return le;xv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(A){return A===null||typeof A!="object"?null:(A=M&&A[M]||A["@@iterator"],typeof A=="function"?A:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function L(A,j,dt){this.props=A,this.context=j,this.refs=x,this.updater=dt||R}L.prototype.isReactComponent={},L.prototype.setState=function(A,j){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,j,"setState")},L.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function P(){}P.prototype=L.prototype;function N(A,j,dt){this.props=A,this.context=j,this.refs=x,this.updater=dt||R}var W=N.prototype=new P;W.constructor=N,S(W,L.prototype),W.isPureReactComponent=!0;var H=Array.isArray;function z(){}var k={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(A,j,dt){var ft=dt.ref;return{$$typeof:o,type:A,key:j,ref:ft!==void 0?ft:null,props:dt}}function V(A,j){return w(A.type,j,A.props)}function ct(A){return typeof A=="object"&&A!==null&&A.$$typeof===o}function ot(A){var j={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(dt){return j[dt]})}var xt=/\/+/g;function pt(A,j){return typeof A=="object"&&A!==null&&A.key!=null?ot(""+A.key):j.toString(36)}function q(A){switch(A.status){case"fulfilled":return A.value;case"rejected":throw A.reason;default:switch(typeof A.status=="string"?A.then(z,z):(A.status="pending",A.then(function(j){A.status==="pending"&&(A.status="fulfilled",A.value=j)},function(j){A.status==="pending"&&(A.status="rejected",A.reason=j)})),A.status){case"fulfilled":return A.value;case"rejected":throw A.reason}}throw A}function st(A,j,dt,ft,Rt){var Gt=typeof A;(Gt==="undefined"||Gt==="boolean")&&(A=null);var wt=!1;if(A===null)wt=!0;else switch(Gt){case"bigint":case"string":case"number":wt=!0;break;case"object":switch(A.$$typeof){case o:case e:wt=!0;break;case v:return wt=A._init,st(wt(A._payload),j,dt,ft,Rt)}}if(wt)return Rt=Rt(A),wt=ft===""?"."+pt(A,0):ft,H(Rt)?(dt="",wt!=null&&(dt=wt.replace(xt,"$&/")+"/"),st(Rt,j,dt,"",function(re){return re})):Rt!=null&&(ct(Rt)&&(Rt=V(Rt,dt+(Rt.key==null||A&&A.key===Rt.key?"":(""+Rt.key).replace(xt,"$&/")+"/")+wt)),j.push(Rt)),1;wt=0;var Ct=ft===""?".":ft+":";if(H(A))for(var Pt=0;Pt<A.length;Pt++)ft=A[Pt],Gt=Ct+pt(ft,Pt),wt+=st(ft,j,dt,Gt,Rt);else if(Pt=b(A),typeof Pt=="function")for(A=Pt.call(A),Pt=0;!(ft=A.next()).done;)ft=ft.value,Gt=Ct+pt(ft,Pt++),wt+=st(ft,j,dt,Gt,Rt);else if(Gt==="object"){if(typeof A.then=="function")return st(q(A),j,dt,ft,Rt);throw j=String(A),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return wt}function Q(A,j,dt){if(A==null)return A;var ft=[],Rt=0;return st(A,ft,"","",function(Gt){return j.call(dt,Gt,Rt++)}),ft}function Mt(A){if(A._status===-1){var j=A._result,dt=j();dt.then(function(ft){(A._status===0||A._status===-1)&&(A._status=1,A._result=ft,dt.status===void 0&&(dt.status="fulfilled",dt.value=ft))},function(ft){(A._status===0||A._status===-1)&&(A._status=2,A._result=ft,dt.status===void 0&&(dt.status="rejected",dt.reason=ft))}),A._status===-1&&(A._status=0,A._result=dt)}if(A._status===1)return A._result.default;throw A._result}var Et=typeof reportError=="function"?reportError:function(A){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof A=="object"&&A!==null&&typeof A.message=="string"?String(A.message):String(A),error:A});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",A);return}console.error(A)};function I(A){var j=k.T,dt={};dt.types=j!==null?j.types:null,k.T=dt;try{var ft=A(),Rt=k.S;Rt!==null&&Rt(dt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(z,Et)}catch(Gt){Et(Gt)}finally{j!==null&&dt.types!==null&&(j.types=dt.types),k.T=j}}function ut(A){var j=k.T;if(j!==null){var dt=j.types;dt===null?j.types=[A]:dt.indexOf(A)===-1&&dt.push(A)}else I(ut.bind(null,A))}var yt={map:Q,forEach:function(A,j,dt){Q(A,function(){j.apply(this,arguments)},dt)},count:function(A){var j=0;return Q(A,function(){j++}),j},toArray:function(A){return Q(A,function(j){return j})||[]},only:function(A){if(!ct(A))throw Error("React.Children.only expected to receive a single React element child.");return A}};return le.Activity=m,le.Children=yt,le.Component=L,le.Fragment=i,le.Profiler=l,le.PureComponent=N,le.StrictMode=r,le.Suspense=p,le.ViewTransition=y,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,le.__COMPILER_RUNTIME={__proto__:null,c:function(A){return k.H.useMemoCache(A)}},le.addTransitionType=ut,le.cache=function(A){return function(){return A.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(A,j,dt){if(A==null)throw Error("The argument must be a React element, but you passed "+A+".");var ft=S({},A.props),Rt=A.key;if(j!=null)for(Gt in j.key!==void 0&&(Rt=""+j.key),j)!D.call(j,Gt)||Gt==="key"||Gt==="__self"||Gt==="__source"||Gt==="ref"&&j.ref===void 0||(ft[Gt]=j[Gt]);var Gt=arguments.length-2;if(Gt===1)ft.children=dt;else if(1<Gt){for(var wt=Array(Gt),Ct=0;Ct<Gt;Ct++)wt[Ct]=arguments[Ct+2];ft.children=wt}return w(A.type,Rt,ft)},le.createContext=function(A){return A={$$typeof:h,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null},A.Provider=A,A.Consumer={$$typeof:f,_context:A},A},le.createElement=function(A,j,dt){var ft,Rt={},Gt=null;if(j!=null)for(ft in j.key!==void 0&&(Gt=""+j.key),j)D.call(j,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Rt[ft]=j[ft]);var wt=arguments.length-2;if(wt===1)Rt.children=dt;else if(1<wt){for(var Ct=Array(wt),Pt=0;Pt<wt;Pt++)Ct[Pt]=arguments[Pt+2];Rt.children=Ct}if(A&&A.defaultProps)for(ft in wt=A.defaultProps,wt)Rt[ft]===void 0&&(Rt[ft]=wt[ft]);return w(A,Gt,Rt)},le.createRef=function(){return{current:null}},le.forwardRef=function(A){return{$$typeof:d,render:A}},le.isValidElement=ct,le.lazy=function(A){return{$$typeof:v,_payload:{_status:-1,_result:A},_init:Mt}},le.memo=function(A,j){return{$$typeof:g,type:A,compare:j===void 0?null:j}},le.startTransition=I,le.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},le.use=function(A){return k.H.use(A)},le.useActionState=function(A,j,dt){return k.H.useActionState(A,j,dt)},le.useCallback=function(A,j){return k.H.useCallback(A,j)},le.useContext=function(A){return k.H.useContext(A)},le.useDebugValue=function(){},le.useDeferredValue=function(A,j){return k.H.useDeferredValue(A,j)},le.useEffect=function(A,j){return k.H.useEffect(A,j)},le.useEffectEvent=function(A){return k.H.useEffectEvent(A)},le.useId=function(){return k.H.useId()},le.useImperativeHandle=function(A,j,dt){return k.H.useImperativeHandle(A,j,dt)},le.useInsertionEffect=function(A,j){return k.H.useInsertionEffect(A,j)},le.useLayoutEffect=function(A,j){return k.H.useLayoutEffect(A,j)},le.useMemo=function(A,j){return k.H.useMemo(A,j)},le.useOptimistic=function(A,j){return k.H.useOptimistic(A,j)},le.useReducer=function(A,j,dt){return k.H.useReducer(A,j,dt)},le.useRef=function(A){return k.H.useRef(A)},le.useState=function(A){return k.H.useState(A)},le.useSyncExternalStore=function(A,j,dt){return k.H.useSyncExternalStore(A,j,dt)},le.useTransition=function(){return k.H.useTransition()},le.version="19.3.1",le}var yv;function Qp(){return yv||(yv=1,Ed.exports=sE()),Ed.exports}var De=Qp(),bd={exports:{}},dl={},Td={exports:{}},Ad={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sv;function rE(){return Sv||(Sv=1,(function(o){function e(q,st){var Q=q.length;q.push(st);t:for(;0<Q;){var Mt=Q-1>>>1,Et=q[Mt];if(0<l(Et,st))q[Mt]=st,q[Q]=Et,Q=Mt;else break t}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var st=q[0],Q=q.pop();if(Q!==st){q[0]=Q;t:for(var Mt=0,Et=q.length,I=Et>>>1;Mt<I;){var ut=2*(Mt+1)-1,yt=q[ut],A=ut+1,j=q[A];if(0>l(yt,Q))A<Et&&0>l(j,yt)?(q[Mt]=j,q[A]=Q,Mt=A):(q[Mt]=yt,q[ut]=Q,Mt=ut);else if(A<Et&&0>l(j,Q))q[Mt]=j,q[A]=Q,Mt=A;else break t}}return st}function l(q,st){var Q=q.sortIndex-st.sortIndex;return Q!==0?Q:q.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,m=null,y=3,M=!1,b=!1,R=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function N(q){for(var st=i(g);st!==null;){if(st.callback===null)r(g);else if(st.startTime<=q)r(g),st.sortIndex=st.expirationTime,e(p,st);else break;st=i(g)}}function W(q){if(R=!1,N(q),!b)if(i(p)!==null)b=!0,H||(H=!0,ct());else{var st=i(g);st!==null&&pt(W,st.startTime-q)}}var H=!1,z=-1,k=5,D=-1;function w(){return S?!0:!(o.unstable_now()-D<k)}function V(){if(S=!1,H){var q=o.unstable_now();D=q;var st=!0;try{t:{b=!1,R&&(R=!1,L(z),z=-1),M=!0;var Q=y;try{e:{for(N(q),m=i(p);m!==null&&!(m.expirationTime>q&&w());){var Mt=m.callback;if(typeof Mt=="function"){m.callback=null,y=m.priorityLevel;var Et=Mt(m.expirationTime<=q);if(q=o.unstable_now(),typeof Et=="function"){m.callback=Et,N(q),st=!0;break e}m===i(p)&&r(p),N(q)}else r(p);m=i(p)}if(m!==null)st=!0;else{var I=i(g);I!==null&&pt(W,I.startTime-q),st=!1}}break t}finally{m=null,y=Q,M=!1}st=void 0}}finally{st?ct():H=!1}}}var ct;if(typeof P=="function")ct=function(){P(V)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,xt=ot.port2;ot.port1.onmessage=V,ct=function(){xt.postMessage(null)}}else ct=function(){x(V,0)};function pt(q,st){z=x(function(){q(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(q){switch(y){case 1:case 2:case 3:var st=3;break;default:st=y}var Q=y;y=st;try{return q()}finally{y=Q}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(q,st){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Q=y;y=q;try{return st()}finally{y=Q}},o.unstable_scheduleCallback=function(q,st,Q){var Mt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?Mt+Q:Mt):Q=Mt,q){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=Q+Et,q={id:v++,callback:st,priorityLevel:q,startTime:Q,expirationTime:Et,sortIndex:-1},Q>Mt?(q.sortIndex=Q,e(g,q),i(p)===null&&q===i(g)&&(R?(L(z),z=-1):R=!0,pt(W,Q-Mt))):(q.sortIndex=Et,e(p,q),b||M||(b=!0,H||(H=!0,ct()))),q},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(q){var st=y;return function(){var Q=y;y=st;try{return q.apply(this,arguments)}finally{y=Q}}}})(Ad)),Ad}var Mv;function oE(){return Mv||(Mv=1,Td.exports=rE()),Td.exports}var Rd={exports:{}},Pn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ev;function lE(){if(Ev)return Pn;Ev=1;var o=Qp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Pn.browser=function(v){return{$$typeof:f,_reason:v}},Pn.createPortal=function(v,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,y)},Pn.flushSync=function(v){var m=p.T,y=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=m,r.p=y,r.d.f()}},Pn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},Pn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Pn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var y=m.as,M=g(y,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,R=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:R}):y==="script"&&r.d.X(v,{crossOrigin:M,integrity:b,fetchPriority:R,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Pn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=g(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},Pn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,M=g(y,m.crossOrigin);r.d.L(v,y,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Pn.preloadModule=function(v,m){if(typeof v=="string")if(m){var y=g(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},Pn.requestFormReset=function(v){r.d.r(v)},Pn.unstable_batchedUpdates=function(v,m){return v(m)},Pn.useFormState=function(v,m,y){return p.H.useFormState(v,m,y)},Pn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Pn.version="19.3.1",Pn}var bv;function uE(){if(bv)return Rd.exports;bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Rd.exports=lE(),Rd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tv;function cE(){if(Tv)return dl;Tv=1;var o=oE(),e=Qp(),i=uE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===s)return p(u),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=c;else{for(var _=!1,E=u.child;E;){if(E===a){_=!0,a=u,s=c;break}if(E===s){_=!0,s=u,a=c;break}E=E.sibling}if(!_){for(E=c.child;E;){if(E===a){_=!0,a=c,s=u;break}if(E===s){_=!0,s=c,a=u;break}E=E.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,u,c))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=y(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,L=null;function P(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function N(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(x=t),!0):!1}function W(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var c=n;c;c=a(c))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,k=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),ct=Symbol.for("react.strict_mode"),ot=Symbol.for("react.profiler"),xt=Symbol.for("react.consumer"),pt=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),I=Symbol.for("react.activity"),ut=Symbol.for("react.legacy_hidden"),yt=Symbol.for("react.memo_cache_sentinel"),A=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),dt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=dt&&t[dt]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Symbol.for("react.client.reference");function Gt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ot:return"Profiler";case ct:return"StrictMode";case st:return"Suspense";case Q:return"SuspenseList";case I:return"Activity";case A:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case pt:return t.displayName||"Context";case xt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:Gt(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return Gt(t(n))}catch{}}return null}var wt=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},F=[],rn=-1;function oe(t){return{current:t}}function Qt(t){0>rn||(t.current=F[rn],F[rn]=null,rn--)}function Dt(t,n){rn++,F[rn]=t.current,t.current=n}var Se=oe(null),qt=oe(null),U=oe(null),T=oe(null);function it(t,n){switch(Dt(U,n),Dt(qt,t),Dt(Se,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Ag(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Ag(n),t=Rg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(Se),Dt(Se,t)}function vt(){Qt(Se),Qt(qt),Qt(U)}function bt(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,Dt(T,t)),n=Se.current;var a=Rg(n,t.type);n!==a&&(Dt(qt,t),Dt(Se,a))}function gt(t){qt.current===t&&(Qt(Se),Qt(qt)),T.current===t&&(Qt(T),Hr._currentValue=re)}var Yt,Bt;function Zt(t){if(Yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Bt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+t+Bt}var te=!1;function Tt(t,n){if(!t||te)return"";te=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Lt){var Y=Lt}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(Lt){Y=Lt}_t=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){Y=Lt}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Lt){if(Lt&&Y&&typeof Lt.stack=="string")return[Lt.stack,Y.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),_=c[0],E=c[1];if(_&&E){var O=_.split(`
`),K=E.split(`
`);for(u=s=0;s<O.length&&!O[s].includes("DetermineComponentFrameRoot");)s++;for(;u<K.length&&!K[u].includes("DetermineComponentFrameRoot");)u++;if(s===O.length||u===K.length)for(s=O.length-1,u=K.length-1;1<=s&&0<=u&&O[s]!==K[u];)u--;for(;1<=s&&0<=u;s--,u--)if(O[s]!==K[u]){if(s!==1||u!==1)do if(s--,u--,0>u||O[s]!==K[u]){var at=`
`+O[s].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=s&&0<=u);break}}}finally{te=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Zt(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return Zt(t.type);case 16:return Zt("Lazy");case 13:return t.child!==n&&n!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return Tt(t.type,!1);case 11:return Tt(t.type.render,!1);case 1:return Tt(t.type,!0);case 31:return Zt("Activity");case 30:return Zt("ViewTransition");default:return""}}function ee(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ie=Object.prototype.hasOwnProperty,kt=o.unstable_scheduleCallback,_e=o.unstable_cancelCallback,ce=o.unstable_shouldYield,Ie=o.unstable_requestPaint,X=o.unstable_now,Ft=o.unstable_getCurrentPriorityLevel,ht=o.unstable_ImmediatePriority,St=o.unstable_UserBlockingPriority,It=o.unstable_NormalPriority,Ht=o.unstable_LowPriority,ue=o.unstable_IdlePriority,Je=o.log,xn=o.unstable_setDisableYieldValue,Ae=null,Ze=null;function yn(t){if(typeof Je=="function"&&xn(t),Ze&&typeof Ze.setStrictMode=="function")try{Ze.setStrictMode(Ae,t)}catch{}}var zn=Math.clz32?Math.clz32:So,Dl=Math.log,ia=Math.LN2;function So(t){return t>>>=0,t===0?32:31-(Dl(t)/ia|0)|0}var vs=256,xs=262144,aa=4194304;function Hi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function sa(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?u=Hi(s):(_&=E,_!==0?u=Hi(_):a||(a=E&~t,a!==0&&(u=Hi(a))))):(E=s&~c,E!==0?u=Hi(E):_!==0?u=Hi(_):a||(a=s&~t,a!==0&&(u=Hi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Na(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-zn(a),u=1<<s;n|=t[s],a&=~u}return n}function Zc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nl(){var t=aa;return aa<<=1,(aa&62914560)===0&&(aa=4194304),t}function Eo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ys(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Kc(t,n,a,s,u,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,O=t.expirationTimes,K=t.hiddenUpdates;for(a=_&~a;0<a;){var at=31-zn(a),_t=1<<at;E[at]=0,O[at]=-1;var Y=K[at];if(Y!==null)for(K[at]=null,at=0;at<Y.length;at++){var nt=Y[at];nt!==null&&(nt.lane&=-536870913)}a&=~_t}s!==0&&Ul(t,s,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function Ul(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-zn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function C(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-zn(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function J(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function $(){var t=Pt.p;return t!==0?t:(t=window.event,t===void 0?32:cv(t.type))}function At(t,n){var a=Pt.p;try{return Pt.p=t,n()}finally{Pt.p=a}}var Ut=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Ut,Ot="__reactProps$"+Ut,$t="__reactContainer$"+Ut,ae="__reactEvents$"+Ut,Jt="__reactListeners$"+Ut,Re="__reactHandles$"+Ut,we="__reactResources$"+Ut,Ye="__reactMarker$"+Ut,ke="__reactLoad$"+Ut;function ge(t){delete t[Nt],delete t[Ot],delete t[Jt],delete t[Re]}function Wt(t){var n;if(n=t[Nt])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[Nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Xg(t);t!==null;){if(a=t[Nt])return a;t=Xg(t)}return n}t=a,a=t.parentNode}return null}function $e(t){if(t=t[Nt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Sn(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ke(t){t[Ye]=!0}function Bn(t){t[ke]=void 0}var Ua=new Set,Xe={};function ln(t,n){pn(t,n),pn(t+"Capture",n)}function pn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Ua.add(n[t])}var Cn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wn={},ir={};function ra(t){return ie.call(ir,t)?!0:ie.call(wn,t)?!1:Cn.test(t)?ir[t]=!0:(wn[t]=!0,!1)}var Ne=!1;function hm(){var t=Ne;return Ne=!1,t}function Ll(t,n,a){if(ra(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ol(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function oa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function dm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ey(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Qc(t){if(!t._valueTracker){var n=dm(t)?"checked":"value";t._valueTracker=Ey(t,n,""+t[n])}}function pm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=dm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var by=/[\n"\\]/g;function pi(t){return t.replace(by,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Jc(t,n,a,s,u,c,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?$c(t,ni(t.value)):$c(t,ni(n)):a!=null?$c(t,ni(a)):s!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function mm(t,n,a,s,u,c,_,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Qc(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Qc(t)}function $c(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function _m(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function gm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(wt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Qc(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ty=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Ty.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function xm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ne=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(vm(t,u,s),Ne=!0)}else for(var c in n)n.hasOwnProperty(c)&&vm(t,c,n[c])}function tf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ay=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ry=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pl(t){return Ry.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Gi(){}var ef=null;function nf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function ym(t){var n=$e(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(Jc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Ot]||null;if(!u)throw Error(r(90));Jc(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&pm(s)}break t;case"textarea":_m(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var af=!1;function Sm(t,n,a){if(af)return t(n,a);af=!0;try{var s=t(n);return s}finally{if(af=!1,(rr!==null||or!==null)&&(Pu(),rr&&(n=rr,t=or,or=rr=null,ym(n),t)))for(n=0;n<t.length;n++)ym(t[n])}}function bo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ot]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var la=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sf=!1;if(la)try{var To={};Object.defineProperty(To,"passive",{get:function(){sf=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{sf=!1}var La=null,rf=null,zl=null;function Mm(){if(zl)return zl;var t,n=rf,a=n.length,s,u="value"in La?La.value:La.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===u[c-s];s++);return zl=u.slice(t,1<s?1-s:void 0)}function Bl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Il(){return!0}function Em(){return!1}function Gn(t){function n(a,s,u,c,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Il:Em,this.isPropagationStopped=Em,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Il)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Il)},persist:function(){},isPersistent:Il}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fl=Gn(Oa),Ao=z({},Oa,{view:0,detail:0}),Cy=Gn(Ao),of,lf,Ro,Hl=z({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ro&&(Ro&&t.type==="mousemove"?(of=t.screenX-Ro.screenX,lf=t.screenY-Ro.screenY):lf=of=0,Ro=t),of)},movementY:function(t){return"movementY"in t?t.movementY:lf}}),bm=Gn(Hl),wy=z({},Hl,{dataTransfer:0}),Dy=Gn(wy),Ny=z({},Ao,{relatedTarget:0}),uf=Gn(Ny),Uy=z({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ly=Gn(Uy),Oy=z({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Py=Gn(Oy),zy=z({},Oa,{data:0}),Tm=Gn(zy),By={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Iy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Fy[t])?!!n[t]:!1}function cf(){return Hy}var Gy=z({},Ao,{key:function(t){if(t.key){var n=By[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Iy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cf,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Vy=Gn(Gy),ky=z({},Hl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Am=Gn(ky),Xy=z({},Oa,{submitter:0}),jy=Gn(Xy),Yy=z({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cf}),qy=Gn(Yy),Wy=z({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zy=Gn(Wy),Ky=z({},Hl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Qy=Gn(Ky),Jy=z({},Oa,{newState:0,oldState:0,source:0}),$y=Gn(Jy),tS=[9,13,27,32],ff=la&&"CompositionEvent"in window,Co=null;la&&"documentMode"in document&&(Co=document.documentMode);var eS=la&&"TextEvent"in window&&!Co,Rm=la&&(!ff||Co&&8<Co&&11>=Co),Cm=" ",wm=!1;function Dm(t,n){switch(t){case"keyup":return tS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function nS(t,n){switch(t){case"compositionend":return Nm(n);case"keypress":return n.which!==32?null:(wm=!0,Cm);case"textInput":return t=n.data,t===Cm&&wm?null:t;default:return null}}function iS(t,n){if(lr)return t==="compositionend"||!ff&&Dm(t,n)?(t=Mm(),zl=rf=La=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rm&&n.locale!=="ko"?null:n.data;default:return null}}var aS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!aS[t.type]:n==="textarea"}function Lm(t,n,a,s){rr?or?or.push(s):or=[s]:rr=s,n=Gu(n,"onChange"),0<n.length&&(a=new Fl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var wo=null,Do=null;function sS(t){yg(t,0)}function Gl(t){var n=Me(t);if(pm(n))return t}function Om(t,n){if(t==="change")return n}var Pm=!1;if(la){var hf;if(la){var df="oninput"in document;if(!df){var zm=document.createElement("div");zm.setAttribute("oninput","return;"),df=typeof zm.oninput=="function"}hf=df}else hf=!1;Pm=hf&&(!document.documentMode||9<document.documentMode)}function Bm(){wo&&(wo.detachEvent("onpropertychange",Im),Do=wo=null)}function Im(t){if(t.propertyName==="value"&&Gl(Do)){var n=[];Lm(n,Do,t,nf(t)),Sm(sS,n)}}function rS(t,n,a){t==="focusin"?(Bm(),wo=n,Do=a,wo.attachEvent("onpropertychange",Im)):t==="focusout"&&Bm()}function oS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gl(Do)}function lS(t,n){if(t==="click")return Gl(n)}function uS(t,n){if(t==="input"||t==="change")return Gl(n)}function cS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:cS;function No(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!ie.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function pf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Fm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Hm(t,n){var a=Fm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Fm(a)}}function Gm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Gm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Vm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=pf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=pf(t.document)}return n}function mf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var fS=la&&"documentMode"in document&&11>=document.documentMode,ur=null,_f=null,Uo=null,gf=!1;function km(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;gf||ur==null||ur!==pf(s)||(s=ur,"selectionStart"in s&&mf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Uo&&No(Uo,s)||(Uo=s,s=Gu(_f,"onSelect"),0<s.length&&(n=new Fl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ur)))}function Ss(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cr={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},vf={},Xm={};la&&(Xm=document.createElement("div").style,"AnimationEvent"in window||(delete cr.animationend.animation,delete cr.animationiteration.animation,delete cr.animationstart.animation),"TransitionEvent"in window||delete cr.transitionend.transition);function Ms(t){if(vf[t])return vf[t];if(!cr[t])return t;var n=cr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Xm)return vf[t]=n[a];return t}var jm=Ms("animationend"),Ym=Ms("animationiteration"),qm=Ms("animationstart"),hS=Ms("transitionrun"),dS=Ms("transitionstart"),pS=Ms("transitioncancel"),Wm=Ms("transitionend"),Zm=new Map,xf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xf.push("scrollEnd");function Ri(t,n){Zm.set(t,n),ln(n,[t])}var mS=0;function ua(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ni.identifierPrefix;var a=mS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Km(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ca(t,n){return t=Km(t),n=Km(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Vl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],fr=0,yf=0;function kl(){for(var t=fr,n=yf=fr=0;n<t;){var a=mi[n];mi[n++]=null;var s=mi[n];mi[n++]=null;var u=mi[n];mi[n++]=null;var c=mi[n];if(mi[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}c!==0&&Qm(a,u,c)}}function Xl(t,n,a,s){mi[fr++]=t,mi[fr++]=n,mi[fr++]=a,mi[fr++]=s,yf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Sf(t,n,a,s){return Xl(t,n,a,s),jl(t)}function Es(t,n){return Xl(t,null,null,n),jl(t)}function Qm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-zn(a),t=c.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),c):null}function jl(t){if(50<tl)throw tl=0,Ou=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function _S(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,s){return new _S(t,n,a,s)}function Mf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function fa(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Jm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Yl(t,n,a,s,u,c){var _=0;if(s=t,typeof s=="function")Mf(s)&&(_=1);else if(typeof s=="string")_=XM(t,a,Se.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case I:return t=Zn(31,a,n,u),t.elementType=I,t.lanes=c,t;case V:return bs(a.children,u,c,n);case ct:_=8,u|=24;break;case ot:return t=Zn(12,a,n,u|2),t.elementType=ot,t.lanes=c,t;case st:return t=Zn(13,a,n,u),t.elementType=st,t.lanes=c,t;case Q:return t=Zn(19,a,n,u),t.elementType=Q,t.lanes=c,t;case ut:case A:return t=u|32,t=Zn(30,a,n,t),t.elementType=A,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case pt:_=10;break t;case xt:_=9;break t;case q:_=11;break t;case Mt:_=14;break t;case Et:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Zn(_,a,n,u),n.elementType=t,n.type=s,n.lanes=c,n}function bs(t,n,a,s){return t=Zn(7,t,s,n),t.lanes=a,t}function Ef(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function $m(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function bf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var t0=new WeakMap;function _i(t,n){if(typeof t=="object"&&t!==null){var a=t0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ee(n)},t0.set(t,n),n)}return{value:t,source:n,stack:ee(n)}}var dr=[],pr=0,ql=null,Lo=0,gi=[],vi=0,Pa=null,Vi=1,ki="";function ha(t,n){dr[pr++]=Lo,dr[pr++]=ql,ql=t,Lo=n}function e0(t,n,a){gi[vi++]=Vi,gi[vi++]=ki,gi[vi++]=Pa,Pa=t;var s=Vi;t=ki;var u=32-zn(s)-1;s&=~(1<<u),a+=1;var c=32-zn(n)+u;if(30<c){var _=u-u%5;c=(s&(1<<_)-1).toString(32),s>>=_,u-=_,Vi=1<<32-zn(n)+u|a<<u|s,ki=c+t}else Vi=1<<c|a<<u|s,ki=t}function Wl(t){t.return!==null&&(ha(t,1),e0(t,1,0))}function Tf(t){for(;t===ql;)ql=dr[--pr],dr[pr]=null,Lo=dr[--pr],dr[pr]=null;for(;t===Pa;)Pa=gi[--vi],gi[vi]=null,ki=gi[--vi],gi[vi]=null,Vi=gi[--vi],gi[vi]=null}function n0(t,n){gi[vi++]=Vi,gi[vi++]=ki,gi[vi++]=Pa,Vi=n.id,ki=n.overflow,Pa=t}var Mn=null,qe=null,me=!1,za=null,xi=!1,Af=Error(r(519));function Ba(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(_i(n,t)),Af}function i0(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Nt]=t,n[Ot]=s,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)xe(nl[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),mm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),gm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||bg(n.textContent,a)?(s.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),s.onScroll!=null&&xe("scroll",n),s.onScrollEnd!=null&&xe("scrollend",n),s.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||Ba(t,!0)}function Zl(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:xi=!1;return;case 27:case 3:xi=!0;return;default:Mn=Mn.return}}function mr(t){if(t!==Mn)return!1;if(!me)return Zl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||nd(t.type,t.memoizedProps)),a=!a),a&&qe&&Ba(t),Zl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=kg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=kg(t)}else n===27?(n=qe,$a(t.type)?(t=fd,fd=null,qe=t):qe=n):qe=Mn?Si(t.stateNode.nextSibling):null;return!0}function Ts(){qe=Mn=null,me=!1}function Rf(){var t=za;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),za=null),t}function Oo(t){za===null?za=[t]:za.push(t)}var Cf=oe(null),As=null,da=null;function Ia(t,n,a){Dt(Cf,n._currentValue),n._currentValue=a}function pa(t){t._currentValue=Cf.current,Qt(Cf)}function Kl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function wf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var _=u.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=u;for(var O=0;O<n.length;O++)if(E.context===n[O]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),Kl(c.return,a,t),s||(_=null);break t}c=E.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),Kl(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),Kl(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Rs(t,n,a,s){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var E=u.type;ii(u.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(u===T.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}u=u.return}return t!==null&&wf(n,t,a,s),n.flags|=262144,t!==null}function Ql(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Cs(t){As=t,da=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Dn(t){return a0(As,t)}function Jl(t,n){return As===null&&Cs(t),a0(t,n)}function a0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},da===null){if(t===null)throw Error(r(308));da=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else da=da.next=n;return a}var gS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},vS=o.unstable_scheduleCallback,xS=o.unstable_NormalPriority,un={$$typeof:pt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Df(){return{controller:new gS,data:new Map,refCount:0}}function Po(t){t.refCount--,t.refCount===0&&vS(xS,function(){t.controller.abort()})}function s0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var zo=null;function yS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Bo=null,Nf=0,ws=0,_r=null;function SS(t,n){if(Bo===null){var a=Bo=[];Nf=0,ws=qh(),_r={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Nf++,n.then(r0,r0),n}function r0(){if(--Nf===0&&(zo=null,Bo!==null)){_r!==null&&(_r.status="fulfilled");var t=Bo;Bo=null,ws=0,_r=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function MS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var o0=Ct.S;Ct.S=function(t,n){if($_=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&SS(t,n),zo!==null)for(var a=Or;a!==null;)s0(a,zo),a=a.next;if(a=t.types,a!==null){for(var s=Or;s!==null;)s0(s,a),s=s.next;if(ws!==0){s=zo,s===null&&(s=zo=[]);for(var u=0;u<a.length;u++){var c=a[u];s.indexOf(c)===-1&&s.push(c)}}}o0!==null&&o0(t,n)};var Ds=oe(null);function Uf(){var t=Ds.current;return t!==null?t:je.pooledCache}function $l(t,n){n===null?Dt(Ds,Ds.current):Dt(Ds,n.pool)}function l0(){var t=Uf();return t===null?null:{parent:un._currentValue,pool:t}}var gr=Error(r(460)),Lf=Error(r(474)),tu=Error(r(542)),eu={then:function(){}};function u0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function c0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,h0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,h0(t),t}throw Us=n,gr}}function Ns(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Us=a,gr):a}}var Us=null;function f0(){if(Us===null)throw Error(r(459));var t=Us;return Us=null,t}function h0(t){if(t===gr||t===tu)throw Error(r(483))}var vr=null,Io=0;function nu(t){var n=Io;return Io+=1,vr===null&&(vr=[]),c0(vr,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function iu(t,n){throw n.$$typeof===k?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function d0(t){function n(Z,G){if(t){var et=Z.deletions;et===null?(Z.deletions=[G],Z.flags|=16):et.push(G)}}function a(Z,G){if(!t)return null;for(;G!==null;)n(Z,G),G=G.sibling;return null}function s(Z){for(var G=new Map;Z!==null;)Z.key===null?G.set(Z.index,Z):G.set(Z.key,Z),Z=Z.sibling;return G}function u(Z,G){return Z=fa(Z,G),Z.index=0,Z.sibling=null,Z}function c(Z,G,et){return Z.index=et,t?(et=Z.alternate,et!==null?(et=et.index,et<G?(Z.flags|=2,G):et):(Z.flags|=134217730,G)):(Z.flags|=1048576,G)}function _(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,G,et,mt){return G===null||G.tag!==6?(G=Ef(et,Z.mode,mt),G.return=Z,G):(G=u(G,et),G.return=Z,G)}function O(Z,G,et,mt){var Vt=et.type;return Vt===V?(Z=at(Z,G,et.props.children,mt,et.key),Fa(Z,et),Z):G!==null&&(G.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===Et&&Ns(Vt)===G.type)?(G=u(G,et.props),Fa(G,et),G.return=Z,G):(G=Yl(et.type,et.key,et.props,null,Z.mode,mt),Fa(G,et),G.return=Z,G)}function K(Z,G,et,mt){return G===null||G.tag!==4||G.stateNode.containerInfo!==et.containerInfo||G.stateNode.implementation!==et.implementation?(G=bf(et,Z.mode,mt),G.return=Z,G):(G=u(G,et.children||[]),G.return=Z,G)}function at(Z,G,et,mt,Vt){return G===null||G.tag!==7?(G=bs(et,Z.mode,mt,Vt),G.return=Z,G):(G=u(G,et),G.return=Z,G)}function _t(Z,G,et){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Ef(""+G,Z.mode,et),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case D:return et=Yl(G.type,G.key,G.props,null,Z.mode,et),Fa(et,G),et.return=Z,et;case w:return G=bf(G,Z.mode,et),G.return=Z,G;case Et:return G=Ns(G),_t(Z,G,et)}if(wt(G)||ft(G))return G=bs(G,Z.mode,et,null),G.return=Z,G;if(typeof G.then=="function")return _t(Z,nu(G),et);if(G.$$typeof===pt)return _t(Z,Jl(Z,G),et);iu(Z,G)}return null}function Y(Z,G,et,mt){var Vt=G!==null?G.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Vt!==null?null:E(Z,G,""+et,mt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case D:return et.key===Vt?O(Z,G,et,mt):null;case w:return et.key===Vt?K(Z,G,et,mt):null;case Et:return et=Ns(et),Y(Z,G,et,mt)}if(wt(et)||ft(et))return Vt!==null?null:at(Z,G,et,mt,null);if(typeof et.then=="function")return Y(Z,G,nu(et),mt);if(et.$$typeof===pt)return Y(Z,G,Jl(Z,et),mt);iu(Z,et)}return null}function nt(Z,G,et,mt,Vt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Z=Z.get(et)||null,E(G,Z,""+mt,Vt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case D:return Z=Z.get(mt.key===null?et:mt.key)||null,O(G,Z,mt,Vt);case w:return Z=Z.get(mt.key===null?et:mt.key)||null,K(G,Z,mt,Vt);case Et:return mt=Ns(mt),nt(Z,G,et,mt,Vt)}if(wt(mt)||ft(mt))return Z=Z.get(et)||null,at(G,Z,mt,Vt,null);if(typeof mt.then=="function")return nt(Z,G,et,nu(mt),Vt);if(mt.$$typeof===pt)return nt(Z,G,et,Jl(G,mt),Vt);iu(G,mt)}return null}function Lt(Z,G,et,mt){for(var Vt=null,be=null,Kt=G,ne=G=0,hn=null;Kt!==null&&ne<et.length;ne++){Kt.index>ne?(hn=Kt,Kt=null):hn=Kt.sibling;var Ce=Y(Z,Kt,et[ne],mt);if(Ce===null){Kt===null&&(Kt=hn);break}t&&Kt&&Ce.alternate===null&&n(Z,Kt),G=c(Ce,G,ne),be===null?Vt=Ce:be.sibling=Ce,be=Ce,Kt=hn}if(ne===et.length)return a(Z,Kt),me&&ha(Z,ne),Vt;if(Kt===null){for(;ne<et.length;ne++)Kt=_t(Z,et[ne],mt),Kt!==null&&(G=c(Kt,G,ne),be===null?Vt=Kt:be.sibling=Kt,be=Kt);return me&&ha(Z,ne),Vt}for(Kt=s(Kt);ne<et.length;ne++)hn=nt(Kt,Z,ne,et[ne],mt),hn!==null&&(t&&(Ce=hn.alternate,Ce!==null&&Kt.delete(Ce.key===null?ne:Ce.key)),G=c(hn,G,ne),be===null?Vt=hn:be.sibling=hn,be=hn);return t&&Kt.forEach(function(as){return n(Z,as)}),me&&ha(Z,ne),Vt}function jt(Z,G,et,mt){if(et==null)throw Error(r(151));for(var Vt=null,be=null,Kt=G,ne=G=0,hn=null,Ce=et.next();Kt!==null&&!Ce.done;ne++,Ce=et.next()){Kt.index>ne?(hn=Kt,Kt=null):hn=Kt.sibling;var as=Y(Z,Kt,Ce.value,mt);if(as===null){Kt===null&&(Kt=hn);break}t&&Kt&&as.alternate===null&&n(Z,Kt),G=c(as,G,ne),be===null?Vt=as:be.sibling=as,be=as,Kt=hn}if(Ce.done)return a(Z,Kt),me&&ha(Z,ne),Vt;if(Kt===null){for(;!Ce.done;ne++,Ce=et.next())Ce=_t(Z,Ce.value,mt),Ce!==null&&(G=c(Ce,G,ne),be===null?Vt=Ce:be.sibling=Ce,be=Ce);return me&&ha(Z,ne),Vt}for(Kt=s(Kt);!Ce.done;ne++,Ce=et.next())Ce=nt(Kt,Z,ne,Ce.value,mt),Ce!==null&&(t&&(hn=Ce.alternate,hn!==null&&Kt.delete(hn.key===null?ne:hn.key)),G=c(Ce,G,ne),be===null?Vt=Ce:be.sibling=Ce,be=Ce);return t&&Kt.forEach(function(nE){return n(Z,nE)}),me&&ha(Z,ne),Vt}function he(Z,G,et,mt){if(typeof et=="object"&&et!==null&&et.type===V&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case D:t:{for(var Vt=et.key;G!==null;){if(G.key===Vt){if(Vt=et.type,Vt===V){if(G.tag===7){a(Z,G.sibling),mt=u(G,et.props.children),Fa(mt,et),mt.return=Z,Z=mt;break t}}else if(G.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===Et&&Ns(Vt)===G.type){a(Z,G.sibling),mt=u(G,et.props),Fa(mt,et),mt.return=Z,Z=mt;break t}a(Z,G);break}else n(Z,G);G=G.sibling}et.type===V?(mt=bs(et.props.children,Z.mode,mt,et.key),Fa(mt,et),mt.return=Z,Z=mt):(mt=Yl(et.type,et.key,et.props,null,Z.mode,mt),Fa(mt,et),mt.return=Z,Z=mt)}return _(Z);case w:t:{for(Vt=et.key;G!==null;){if(G.key===Vt)if(G.tag===4&&G.stateNode.containerInfo===et.containerInfo&&G.stateNode.implementation===et.implementation){a(Z,G.sibling),mt=u(G,et.children||[]),mt.return=Z,Z=mt;break t}else{a(Z,G);break}else n(Z,G);G=G.sibling}mt=bf(et,Z.mode,mt),mt.return=Z,Z=mt}return _(Z);case Et:return et=Ns(et),he(Z,G,et,mt)}if(wt(et))return Lt(Z,G,et,mt);if(ft(et)){if(Vt=ft(et),typeof Vt!="function")throw Error(r(150));return et=Vt.call(et),jt(Z,G,et,mt)}if(typeof et.then=="function")return he(Z,G,nu(et),mt);if(et.$$typeof===pt)return he(Z,G,Jl(Z,et),mt);iu(Z,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,G!==null&&G.tag===6?(a(Z,G.sibling),mt=u(G,et),mt.return=Z,Z=mt):(a(Z,G),mt=Ef(et,Z.mode,mt),mt.return=Z,Z=mt),_(Z)):a(Z,G)}return function(Z,G,et,mt){try{Io=0;var Vt=he(Z,G,et,mt);return vr=null,Vt}catch(Kt){if(Kt===gr||Kt===tu)throw Kt;var be=Zn(29,Kt,null,Z.mode);return be.lanes=mt,be.return=Z,be}finally{}}}var Ls=d0(!0),p0=d0(!1),Ha=!1;function Of(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Pf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=jl(t),Qm(t,null,a),n}return Xl(t,s,n,a),jl(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,C(t,a)}}function zf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Bf=!1;function Ho(){if(Bf){var t=_r;if(t!==null)throw t}}function Go(t,n,a,s){Bf=!1;var u=t.updateQueue;Ha=!1;var c=u.firstBaseUpdate,_=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var O=E,K=O.next;O.next=null,_===null?c=K:_.next=K,_=O;var at=t.alternate;at!==null&&(at=at.updateQueue,E=at.lastBaseUpdate,E!==_&&(E===null?at.firstBaseUpdate=K:E.next=K,at.lastBaseUpdate=O))}if(c!==null){var _t=u.baseState;_=0,at=K=O=null,E=c;do{var Y=E.lane&-536870913,nt=Y!==E.lane;if(nt?(Ee&Y)===Y:(s&Y)===Y){Y!==0&&Y===ws&&(Bf=!0),at!==null&&(at=at.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Lt=t,jt=E;Y=n;var he=a;switch(jt.tag){case 1:if(Lt=jt.payload,typeof Lt=="function"){_t=Lt.call(he,_t,Y);break t}_t=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=jt.payload,Y=typeof Lt=="function"?Lt.call(he,_t,Y):Lt,Y==null)break t;_t=z({},_t,Y);break t;case 2:Ha=!0}}Y=E.callback,Y!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=u.callbacks,nt===null?u.callbacks=[Y]:nt.push(Y))}else nt={lane:Y,tag:E.tag,payload:E.payload,callback:E.callback,next:null},at===null?(K=at=nt,O=_t):at=at.next=nt,_|=Y;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;nt=E,E=nt.next,nt.next=null,u.lastBaseUpdate=nt,u.shared.pending=null}}while(!0);at===null&&(O=_t),u.baseState=O,u.firstBaseUpdate=K,u.lastBaseUpdate=at,c===null&&(u.shared.lanes=0),Za|=_,t.lanes=_,t.memoizedState=_t}}function m0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function _0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)m0(a[t],n)}var ka=oe(null),au=oe(0);function g0(t,n){t=xa,Dt(au,t),Dt(ka,n),xa=t|n.baseLanes}function If(){Dt(au,xa),Dt(ka,ka.current)}function Ff(){xa=au.current,Qt(ka),Qt(au)}var Nn=oe(null),In=null;function Xa(t){var n=t.alternate;Dt(Un,Un.current&1),Dt(Nn,t),In===null&&(n===null||ka.current!==null||n.memoizedState!==null)&&(In=t)}function Hf(t){Dt(Un,Un.current),Dt(Nn,t),In===null&&(In=t)}function v0(t){t.tag===22?(Dt(Un,Un.current),Dt(Nn,t),In===null&&(In=t)):ja()}function ja(){Dt(Un,Un.current),Dt(Nn,Nn.current)}function ai(t){Qt(Nn),In===t&&(In=null),Qt(Un)}var Un=oe(0);function Vo(t,n){Dt(Nn,Nn.current),Dt(Un,n)}function Gf(t){Qt(Un),Qt(Nn),In===t&&(In=null)}function su(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ud(a)||cd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ma=0,fe=null,Fe=null,cn=null,ru=!1,xr=!1,Os=!1,ou=0,ko=0,yr=null,ES=0;function nn(){throw Error(r(321))}function Vf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function kf(t,n,a,s,u,c){return ma=c,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?e_:n_,Os=!1,c=a(s,u),Os=!1,xr&&(c=y0(n,a,s,u)),x0(t),c}function x0(t){Ct.H=pu;var n=Fe!==null&&Fe.next!==null;if(ma=0,cn=Fe=fe=null,ru=!1,ko=0,yr=null,n)throw Error(r(300));t===null||fn||(t=t.dependencies,t!==null&&Ql(t)&&(fn=!0))}function y0(t,n,a,s){fe=t;var u=0;do{if(xr&&(yr=null),ko=0,xr=!1,25<=u)throw Error(r(301));if(u+=1,cn=Fe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Ct.H=NS,c=n(a,s)}while(xr);return c}function bS(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?Xo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(fe.flags|=1024),n}function Xf(){var t=ou!==0;return ou=0,t}function jf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Yf(t){if(ru){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ru=!1}ma=0,cn=Fe=fe=null,xr=!1,ko=ou=0,yr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?fe.memoizedState=cn=t:cn=cn.next=t,cn}function on(){if(Fe===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=cn===null?fe.memoizedState:cn.next;if(n!==null)cn=n,Fe=t;else{if(t===null)throw fe.alternate===null?Error(r(467)):Error(r(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},cn===null?fe.memoizedState=cn=t:cn=cn.next=t}return cn}function lu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(t){var n=ko;return ko+=1,yr===null&&(yr=[]),t=c0(yr,t,n),n=fe,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?e_:n_),t}function uu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Xo(t);if(t.$$typeof===j)return;if(t.$$typeof===pt)return Dn(t)}throw Error(r(438,String(t)))}function qf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=fe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=lu(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=yt;return n.index++,a}function _a(t,n){return typeof n=="function"?n(t):n}function cu(t){var n=on();return Wf(n,Fe,t)}function Wf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,c=s.pending;if(c!==null){if(u!==null){var _=u.next;u.next=c.next,c.next=_}n.baseQueue=u=c,s.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var E=_=null,O=null,K=n,at=!1;do{var _t=K.lane&-536870913;if(_t!==K.lane?(Ee&_t)===_t:(ma&_t)===_t){var Y=K.revertLane;if(Y===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),_t===ws&&(at=!0);else if((ma&Y)===Y){K=K.next,Y===ws&&(at=!0);continue}else _t={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},O===null?(E=O=_t,_=c):O=O.next=_t,fe.lanes|=Y,Za|=Y;_t=K.action,Os&&a(c,_t),c=K.hasEagerState?K.eagerState:a(c,_t)}else Y={lane:_t,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},O===null?(E=O=Y,_=c):O=O.next=Y,fe.lanes|=_t,Za|=_t;K=K.next}while(K!==null&&K!==n);if(O===null?_=c:O.next=E,!ii(c,t.memoizedState)&&(fn=!0,at&&(a=_r,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=O,s.lastRenderedState=c}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Zf(t){var n=on(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do c=t(c,_.action),_=_.next;while(_!==u);ii(c,n.memoizedState)||(fn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function S0(t,n,a){var s=fe,u=on(),c=me;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ii((Fe||u).memoizedState,a);if(_&&(u.memoizedState=a,fn=!0),u=u.queue,Jf(b0.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||_||cn!==null&&(cn.memoizedState.tag&1)!==0,Sr(t?9:8,{destroy:void 0},E0.bind(null,s,u,a,n),null),t){if(s.flags|=2048,je===null)throw Error(r(349));c||(ma&127)!==0||M0(s,n,a)}return a}function M0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=lu(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function E0(t,n,a,s){n.value=a,n.getSnapshot=s,T0(n)&&A0(t)}function b0(t,n,a){return a(function(){T0(n)&&A0(t)})}function T0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function A0(t){var n=Es(t,2);n!==null&&$n(n,t,2)}function Kf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Os){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},n}function R0(t,n,a,s){return t.baseState=a,Wf(t,Fe,typeof s=="function"?s:_a)}function TS(t,n,a,s,u){if(du(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Ct.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,C0(n,c)):(c.next=a.next,n.pending=a.next=c)}}function C0(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var c=Ct.T,_={};_.types=c!==null?c.types:null,Ct.T=_;try{var E=a(u,s),O=Ct.S;O!==null&&O(_,E),w0(t,n,E)}catch(K){Qf(t,n,K)}finally{c!==null&&_.types!==null&&(c.types=_.types),Ct.T=c}}else try{c=a(u,s),w0(t,n,c)}catch(K){Qf(t,n,K)}}function w0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){D0(t,n,s)},function(s){return Qf(t,n,s)}):D0(t,n,a)}function D0(t,n,a){n.status="fulfilled",n.value=a,N0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,C0(t,a)))}function Qf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,N0(n),n=n.next;while(n!==s)}t.action=null}function N0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function U0(t,n){return n}function L0(t,n){if(me){var a=je.formState;if(a!==null){t:{var s=fe;if(me){if(qe){e:{for(var u=qe,c=xi;u.nodeType!==8;){if(!c){u=null;break e}if(u=Si(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){qe=Si(u.nextSibling),s=u.data==="F!";break t}}Ba(s)}s=!1}s&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:U0,lastRenderedState:n},a.queue=s,a=J0.bind(null,fe,s),s.dispatch=a,s=Kf(!1),c=ih.bind(null,fe,!1,s.queue),s=Vn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=TS.bind(null,fe,u,c,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function O0(t){var n=on();return P0(n,Fe,t)}function P0(t,n,a){if(n=Wf(t,n,U0)[0],t=cu(_a)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Xo(n)}catch(_){throw _===gr?tu:_}else s=n;n=on();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,Sr(9,{destroy:void 0},AS.bind(null,u,a),null)),[s,c,t]}function AS(t,n){t.action=n}function z0(t){var n=on(),a=Fe;if(a!==null)return P0(n,a,t);on(),n=n.memoizedState,a=on();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Sr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=fe.updateQueue,n===null&&(n=lu(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function B0(){return on().memoizedState}function fu(t,n,a,s){var u=Vn();fe.flags|=t,u.memoizedState=Sr(1|n,{destroy:void 0},a,s===void 0?null:s)}function hu(t,n,a,s){var u=on();s=s===void 0?null:s;var c=u.memoizedState.inst;Fe!==null&&s!==null&&Vf(s,Fe.memoizedState.deps)?u.memoizedState=Sr(n,c,a,s):(fe.flags|=t,u.memoizedState=Sr(1|n,c,a,s))}function I0(t,n){fu(8390656,8,t,n)}function Jf(t,n){hu(2048,8,t,n)}function RS(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=lu(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function F0(t){var n=on().memoizedState;return RS({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function H0(t,n){return hu(4,2,t,n)}function G0(t,n){return hu(4,4,t,n)}function V0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function k0(t,n,a){a=a!=null?a.concat([t]):null,hu(4,4,V0.bind(null,n,t),a)}function $f(){}function X0(t,n){var a=on();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Vf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function j0(t,n){var a=on();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Vf(n,s[1]))return s[0];if(s=t(),Os){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[s,n],s}function th(t,n,a){return a===void 0||(ma&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=eg(),fe.lanes|=t,Za|=t,a)}function Y0(t,n,a,s){return ii(a,n)?a:ka.current!==null?(t=th(t,a,s),ii(t,n)||(fn=!0),t):(ma&106)===0||(ma&1073741824)!==0&&(Ee&261930)===0?(fn=!0,t.memoizedState=a):(t=eg(),fe.lanes|=t,Za|=t,n)}function q0(t,n,a,s,u){var c=Pt.p;Pt.p=c!==0&&8>c?c:8;var _=Ct.T,E={};E.types=_!==null?_.types:null,Ct.T=E,ih(t,!1,n,a);try{var O=u(),K=Ct.S;if(K!==null&&K(E,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var at=MS(O,s);jo(t,n,at,li(t))}else jo(t,n,s,li(t))}catch(_t){jo(t,n,{then:function(){},status:"rejected",reason:_t},li())}finally{Pt.p=c,_!==null&&E.types!==null&&(_.types=E.types),Ct.T=_}}function CS(){}function eh(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=W0(t).queue;q0(t,u,n,re,a===null?CS:function(){return Z0(t),a(s)})}function W0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Z0(t){var n=W0(t);n.next===null&&(n=t.alternate.memoizedState),jo(t,n.next.queue,{},li())}function nh(){return Dn(Hr)}function K0(){return on().memoizedState}function Q0(){return on().memoizedState}function wS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ga(a);var s=Va(n,t,a);s!==null&&($n(s,n,a),Fo(s,n,a)),n={cache:Df()},t.payload=n;return}n=n.return}}function DS(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},du(t)?$0(n,a):(a=Sf(t,n,a,s),a!==null&&($n(a,t,s),t_(a,n,s)))}function J0(t,n,a){var s=li();jo(t,n,a,s)}function jo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(du(t))$0(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,E=c(_,a);if(u.hasEagerState=!0,u.eagerState=E,ii(E,_))return Xl(t,n,u,0),je===null&&kl(),!1}catch{}finally{}if(a=Sf(t,n,u,s),a!==null)return $n(a,t,s),t_(a,n,s),!0}return!1}function ih(t,n,a,s){if(s={lane:2,revertLane:qh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},du(t)){if(n)throw Error(r(479))}else n=Sf(t,a,s,2),n!==null&&$n(n,t,2)}function du(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function $0(t,n){xr=ru=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function t_(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,C(t,a)}}var pu={readContext:Dn,use:uu,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},e_={readContext:Dn,use:uu,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Dn,useEffect:I0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,fu(4194308,4,V0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return fu(4194308,4,t,n)},useInsertionEffect:function(t,n){fu(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var s=t();if(Os){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Vn();if(a!==void 0){var u=a(n);if(Os){yn(!0);try{a(n)}finally{yn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=DS.bind(null,fe,t),[s.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Kf(t);var n=t.queue,a=J0.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:$f,useDeferredValue:function(t,n){var a=Vn();return th(a,t,n)},useTransition:function(){var t=Kf(!1);return t=q0.bind(null,fe,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=fe,u=Vn();if(me){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),je===null)throw Error(r(349));(Ee&127)!==0||M0(s,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,I0(b0.bind(null,s,c,t),[t]),s.flags|=2048,Sr(9,{destroy:void 0},E0.bind(null,s,c,a,n),null),a},useId:function(){var t=Vn(),n=je.identifierPrefix;if(me){var a=ki,s=Vi;a=(s&~(1<<32-zn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ou++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ES++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:nh,useFormState:L0,useActionState:L0,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ih.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:qf,useCacheRefresh:function(){return Vn().memoizedState=wS.bind(null,fe)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},n_={readContext:Dn,use:uu,useCallback:X0,useContext:Dn,useEffect:Jf,useImperativeHandle:k0,useInsertionEffect:H0,useLayoutEffect:G0,useMemo:j0,useReducer:cu,useRef:B0,useState:function(){return cu(_a)},useDebugValue:$f,useDeferredValue:function(t,n){var a=on();return Y0(a,Fe.memoizedState,t,n)},useTransition:function(){var t=cu(_a)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:S0,useId:K0,useHostTransitionStatus:nh,useFormState:O0,useActionState:O0,useOptimistic:function(t,n){var a=on();return R0(a,Fe,t,n)},useMemoCache:qf,useCacheRefresh:Q0,useEffectEvent:F0},NS={readContext:Dn,use:uu,useCallback:X0,useContext:Dn,useEffect:Jf,useImperativeHandle:k0,useInsertionEffect:H0,useLayoutEffect:G0,useMemo:j0,useReducer:Zf,useRef:B0,useState:function(){return Zf(_a)},useDebugValue:$f,useDeferredValue:function(t,n){var a=on();return Fe===null?th(a,t,n):Y0(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Zf(_a)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:S0,useId:K0,useHostTransitionStatus:nh,useFormState:z0,useActionState:z0,useOptimistic:function(t,n){var a=on();return Fe!==null?R0(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:qf,useCacheRefresh:Q0,useEffectEvent:F0};function ah(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var sh={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),u=Ga(s);u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,s),n!==null&&($n(n,t,s),Fo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),u=Ga(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,s),n!==null&&($n(n,t,s),Fo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=Ga(a);s.tag=2,n!=null&&(s.callback=n),n=Va(t,s,a),n!==null&&($n(n,t,a),Fo(n,t,a))}};function i_(t,n,a,s,u,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,_):n.prototype&&n.prototype.isPureReactComponent?!No(a,s)||!No(u,c):!0}function a_(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&sh.enqueueReplaceState(n,n.state,null)}function Ps(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function s_(t){Vl(t)}function r_(t){console.error(t)}function o_(t){Vl(t)}function mu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function l_(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function rh(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){mu(t,n)},a}function u_(t){return t=Ga(t),t.tag=3,t}function c_(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=s.value;t.payload=function(){return u(c)},t.callback=function(){l_(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){l_(n,a,s),typeof u!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function US(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Rs(n,a,u,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return In===null?zu():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===eu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Xh(t,s,u)),!1;case 22:return a.flags|=65536,s===eu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Xh(t,s,u)),!1}throw Error(r(435,a.tag))}return Xh(t,s,u),zu(),!1}if(me)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==Af&&(t=Error(r(422),{cause:s}),Oo(_i(t,a)))):(s!==Af&&(n=Error(r(423),{cause:s}),Oo(_i(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=_i(s,a),u=rh(t.stateNode,s,u),zf(t,u),an!==4&&(an=2)),!1;var c=Error(r(520),{cause:s});if(c=_i(c,a),$o===null?$o=[c]:$o.push(c),an!==4&&(an=2),n===null)return!0;s=_i(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=rh(a.stateNode,s,t),zf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ka===null||!Ka.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=u_(u),c_(u,t,a,s),zf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var oh=Error(r(461)),fn=!1;function mn(t,n,a,s){n.child=t===null?p0(n,null,a,s):Ls(n,t.child,a,s)}function f_(t,n,a,s,u){a=a.render;var c=n.ref;if("ref"in s){var _={};for(var E in s)E!=="ref"&&(_[E]=s[E])}else _=s;return Cs(n),s=kf(t,n,a,_,c,u),E=Xf(),t!==null&&!fn?(jf(t,n,u),ga(t,n,u)):(me&&E&&Wl(n),n.flags|=1,mn(t,n,s,u),n.child)}function h_(t,n,a,s,u){if(t===null){var c=a.type;return typeof c=="function"&&!Mf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,d_(t,n,c,s,u)):(t=Yl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!mh(t,u)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(_,s)&&t.ref===n.ref)return ga(t,n,u)}return n.flags|=1,t=fa(c,s),t.ref=n.ref,t.return=n,n.child=t}function d_(t,n,a,s,u){if(t!==null){var c=t.memoizedProps;if(No(c,s)&&t.ref===n.ref)if(fn=!1,n.pendingProps=s=c,mh(t,u))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ga(t,n,u)}return lh(t,n,a,s,u)}function p_(t,n,a,s){var u=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~c}else s=0,n.child=null;return m_(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&$l(n,c!==null?c.cachePool:null),c!==null?g0(n,c):If(),v0(n);else return s=n.lanes=536870912,m_(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?($l(n,c.cachePool),g0(n,c),ja(),n.memoizedState=null):(t!==null&&$l(n,null),If(),ja());return mn(t,n,u,a),n.child}function Yo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function m_(t,n,a,s,u){var c=Uf();return c=c===null?null:{parent:un._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&$l(n,null),If(),v0(n),t!==null&&Rs(t,n,s,!0),n.childLanes=u,null}function _u(t,n){return n=gu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function __(t,n,a){return Ls(n,t.child,null,a),t=_u(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function LS(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(s.mode==="hidden")return t=_u(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Yo(null,t);if(Hf(n),(t=qe)?(t=Vg(t,xi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Vi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,Mn=n,qe=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return _u(n,s)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(Hf(n),u)if(n.flags&256)n.flags&=-257,n=__(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(fn||Rs(t,n,a,!1),u=(a&t.childLanes)!==0,fn||u){if(ka.current===null){if(s=je,s!==null&&(_=J(s,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,Es(t,_),$n(s,t,_),oh;zu()}n=__(t,n,a)}else t=c.treeContext,qe=Si(_.nextSibling),Mn=n,me=!0,za=null,xi=!1,t!==null&&n0(n,t),n=_u(n,s),n.flags|=134221824;return n}return t=fa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function lh(t,n,a,s,u){return Cs(n),a=kf(t,n,a,s,void 0,u),s=Xf(),t!==null&&!fn?(jf(t,n,u),ga(t,n,u)):(me&&s&&Wl(n),n.flags|=1,mn(t,n,a,u),n.child)}function g_(t,n,a,s,u,c){return Cs(n),n.updateQueue=null,a=y0(n,s,a,u),x0(t),s=Xf(),t!==null&&!fn?(jf(t,n,c),ga(t,n,c)):(me&&s&&Wl(n),n.flags|=1,mn(t,n,a,c),n.child)}function v_(t,n,a,s,u){if(Cs(n),n.stateNode===null){var c=hr,_=a.contextType;typeof _=="object"&&_!==null&&(c=Dn(_)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=sh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Of(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?Dn(_):hr,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(ah(n,a,_,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&sh.enqueueReplaceState(c,c.state,null),Go(n,s,c,u),Ho(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,O=Ps(a,E);c.props=O;var K=c.context,at=a.contextType;_=hr,typeof at=="object"&&at!==null&&(_=Dn(at));var _t=a.getDerivedStateFromProps;at=typeof _t=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,at||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||K!==_)&&a_(n,c,s,_),Ha=!1;var Y=n.memoizedState;c.state=Y,Go(n,s,c,u),Ho(),K=n.memoizedState,E||Y!==K||Ha?(typeof _t=="function"&&(ah(n,a,_t,s),K=n.memoizedState),(O=Ha||i_(n,a,O,s,Y,K,_))?(at||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=K),c.props=s,c.state=K,c.context=_,s=O):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Pf(t,n),_=n.memoizedProps,at=Ps(a,_),c.props=at,_t=n.pendingProps,Y=c.context,K=a.contextType,O=hr,typeof K=="object"&&K!==null&&(O=Dn(K)),E=a.getDerivedStateFromProps,(K=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==_t||Y!==O)&&a_(n,c,s,O),Ha=!1,Y=n.memoizedState,c.state=Y,Go(n,s,c,u),Ho();var nt=n.memoizedState;_!==_t||Y!==nt||Ha||t!==null&&t.dependencies!==null&&Ql(t.dependencies)?(typeof E=="function"&&(ah(n,a,E,s),nt=n.memoizedState),(at=Ha||i_(n,a,at,s,Y,nt,O)||t!==null&&t.dependencies!==null&&Ql(t.dependencies))?(K||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,nt,O),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,nt,O)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=nt),c.props=s,c.state=nt,c.context=O,s=at):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Mr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Ls(n,t.child,null,u),n.child=Ls(n,null,a,u)):mn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=ga(t,n,u),t}function x_(t,n,a,s){return Ts(),n.flags|=256,mn(t,n,a,s),n.child}var uh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ch(t){return{baseLanes:t,cachePool:l0()}}function fh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function y_(t,n,a){var s=n.pendingProps,u=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(u?Xa(n):ja(),(t=qe)?(t=Vg(t,xi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Vi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,Mn=n,qe=null)):t=null,t===null)throw Ba(n);return cd(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,u?(ja(),u=n.mode,c=gu({mode:"hidden",children:c},u),s=bs(s,u,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=ch(a),s.childLanes=fh(t,_,a),n.memoizedState=uh,Yo(null,s)):(Xa(n),hh(n,c))}var E=t.memoizedState;if(E!==null){var O=E.dehydrated;if(O!==null)return OS(t,n,c,_,s,O,E,a)}return u?(ja(),u=s.fallback,c=n.mode,E=t.child,O=E.sibling,s=fa(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,O!==null?u=fa(O,u):(u=bs(u,c,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,Yo(null,s),s=n.child,u=t.child.memoizedState,u===null?u=ch(a):(c=u.cachePool,c!==null?(E=un._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=l0(),u={baseLanes:u.baseLanes|a,cachePool:c}),s.memoizedState=u,s.childLanes=fh(t,_,a),n.memoizedState=uh,Yo(t.child,s)):(Xa(n),a=t.child,t=a.sibling,a=fa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function hh(t,n){return n=gu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function gu(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function vu(t,n,a){return Ls(n,t.child,null,a),t=hh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function OS(t,n,a,s,u,c,_,E){if(a)return n.flags&256?(Xa(n),n.flags&=-257,vu(t,n,E)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),c=u.fallback,_=n.mode,u=gu({mode:"visible",children:u.children},_),c=bs(c,_,E,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Ls(n,t.child,null,E),u=n.child,u.memoizedState=ch(E),u.childLanes=fh(t,s,E),n.memoizedState=uh,Yo(null,u));if(Xa(n),cd(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var O=s.dgst;return s=O,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Oo({value:u,source:null,stack:null})),vu(t,n,E)}if(fn||Rs(t,n,E,!1),s=(E&t.childLanes)!==0,fn||s){if(ka.current!==null)return vu(t,n,E);if(s=je,s!==null&&(u=J(s,E),u!==0&&u!==_.retryLane))throw _.retryLane=u,Es(t,u),$n(s,t,u),oh;return ud(c)||zu(),vu(t,n,E)}return ud(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,qe=Si(c.nextSibling),Mn=n,me=!0,za=null,xi=!1,t!==null&&n0(n,t),n=hh(n,u.children),n.flags|=134221824,n)}function S_(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Kl(t.return,n,a)}function M_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&su(a)===null&&(n=t),t=t.sibling}return n}function xu(t,n,a,s,u,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=c)}function dh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ph(t,n,a){var s=n.pendingProps,u=s.revealOrder,c=s.tail;s=s.children;var _=Un.current;if(n.flags&128)return Vo(n,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,Vo(n,_),u==="backwards"&&t!==null?(dh(t),mn(t,n,s,a),dh(t)):mn(t,n,s,a),s=me?Lo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&S_(t,a,n);else if(t.tag===19)S_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=M_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,dh(n)),xu(n,!0,u,null,c,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&su(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}xu(n,!0,a,null,c,s);break;case"together":xu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=M_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),xu(n,!1,u,a,c,s)}return n.child}function E_(t,n,a){var s=n.pendingProps;return Ia(n,n.type,s.value),mn(t,n,s.children,a),n.child}function ga(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Rs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=fa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=fa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function mh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Ql(t)))}function PS(t,n,a){switch(n.tag){case 3:it(n,n.stateNode.containerInfo),Ia(n,un,t.memoizedState.cache),Ts();break;case 27:case 5:bt(n);break;case 4:it(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Hf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Xa(n),n.flags|=128,null;s=Rs(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?y_(t,n,a):(Xa(n),t=ga(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return ph(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Rs(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return ph(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Vo(n,Un.current),s)break;return null;case 22:return n.lanes=0,p_(t,n,a,n.pendingProps);case 24:Ia(n,un,t.memoizedState.cache)}return ga(t,n,a)}function b_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!mh(t,a)&&(n.flags&128)===0)return fn=!1,PS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,me&&(n.flags&1048576)!==0&&e0(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ns(n.elementType),n.type=t,typeof t=="function")Mf(t)?(s=Ps(t,s),n.tag=1,n=v_(null,n,t,s,a)):(n.tag=0,n=lh(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=f_(null,n,t,s,a);break t}else if(u===Mt){n.tag=14,n=h_(null,n,t,s,a);break t}else if(u===pt){n.tag=10,n.type=t,n=E_(null,n,a);break t}}throw n=Gt(t)||t,Error(r(306,n,""))}}return n;case 0:return lh(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Ps(s,n.pendingProps),v_(t,n,s,u,a);case 3:t:{if(it(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;u=c.element,Pf(t,n),Go(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Ia(n,un,s),s!==c.cache&&wf(n,[un],a,!0),Ho(),s=_.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=x_(t,n,s,a);break t}else if(s!==u){u=_i(Error(r(424)),n),Oo(u),n=x_(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=Si(t.firstChild),Mn=n,me=!0,za=null,xi=!0,a=p0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ts(),s===u){n=ga(t,n,a);break t}mn(t,n,s,a)}n=n.child}return n;case 26:return Mr(t,n),t===null?(a=Zg(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=Cg(n.type,n.pendingProps,U.current,n)):n.memoizedState=Zg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return bt(n),t===null&&me&&(s=n.stateNode=jg(n.type,n.pendingProps,U.current),Mn=n,xi=!0,u=qe,$a(n.type)?(fd=u,qe=Si(s.firstChild)):qe=u),mn(t,n,n.pendingProps.children,a),Mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((u=s=qe)&&(s=wM(s,n.type,n.pendingProps,xi),s!==null?(n.stateNode=s,Mn=n,qe=Si(s.firstChild),xi=!1,u=!0):u=!1),u||Ba(n)),bt(n),u=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,s=c.children,nd(u,c)?s=null:_!==null&&nd(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=kf(t,n,bS,null,null,a),Hr._currentValue=u),Mr(t,n),mn(t,n,s,a),n.child;case 6:return t===null&&me&&((t=a=qe)&&(a=DM(a,n.pendingProps,xi),a!==null?(n.stateNode=a,Mn=n,qe=null,t=!0):t=!1),t||Ba(n)),null;case 13:return y_(t,n,a);case 4:return it(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ls(n,null,s,a):mn(t,n,s,a),n.child;case 11:return f_(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Mr(t,n),mn(t,n,s,a),n.child;case 8:return mn(t,n,n.pendingProps.children,a),n.child;case 12:return mn(t,n,n.pendingProps.children,a),n.child;case 10:return E_(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Cs(n),u=Dn(u),s=s(u),n.flags|=1,mn(t,n,s,a),n.child;case 14:return h_(t,n,n.type,n.pendingProps,a);case 15:return d_(t,n,n.type,n.pendingProps,a);case 19:return ph(t,n,a);case 31:return LS(t,n,a);case 22:return p_(t,n,a,n.pendingProps);case 24:return Cs(n),s=Dn(un),t===null?(u=Uf(),u===null&&(u=je,c=Df(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:s,cache:u},Of(n),Ia(n,un,u)):((t.lanes&a)!==0&&(Pf(t,n),Go(n,null,null,a),Ho()),u=t.memoizedState,c=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ia(n,un,s)):(s=c.cache,Ia(n,un,s),s!==u.cache&&wf(n,[un],a,!0))),mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Wl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Mr(t,n),mn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function va(t){t.flags|=4}function _h(t,n,a,s,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?$g(n,s):$g(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(sg())t.flags|=8192;else throw Us=eu,Lf}else t.flags&=-16777217}function T_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!tv(n))if(sg())t.flags|=8192;else throw Us=eu,Lf}function yu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Nl():536870912,t.lanes|=n,Rr|=n)}function qo(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function zS(t,n,a){var s=n.pendingProps;switch(Tf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),pa(un),vt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?va(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Rf())),We(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(va(n),c!==null?(We(n),T_(n,c)):(We(n),_h(n,u,null,s,a))):c?c!==t.memoizedState?(va(n),We(n),T_(n,c)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&va(n),We(n),_h(n,u,t,s,a)),null;case 27:if(gt(n),a=U.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&va(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return We(n),n.subtreeFlags&=-33554433,null}t=Se.current,mr(n)?i0(n):(t=jg(u,s,a),n.stateNode=t,va(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&va(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return We(n),n.subtreeFlags&=-33554433,null}if(c=Se.current,mr(n))i0(n);else{var _=al(U.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}c[Nt]=n,c[Ot]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(On(c,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&va(n)}}return We(n),n.subtreeFlags&=-33554433,_h(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&va(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=U.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||bg(t.nodeValue,a)),t||Ba(n,!0)}else t=al(t).createTextNode(s),t[Nt]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=mr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Nt]=n}else Ts(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=Rf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return We(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=mr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Nt]=n}else Ts(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),u=!1}else u=Rf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yu(n,n.updateQueue),We(n),null);case 4:return vt(),t===null&&Qh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return pa(n.type),We(n),null;case 19:if(Gf(n),s=n.memoizedState,s===null)return We(n),null;if(u=(n.flags&128)!==0,c=s.rendering,c===null)if(u)qo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=su(t),c!==null){for(n.flags|=128,qo(s,!1),t=c.updateQueue,n.updateQueue=t,yu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Jm(a,t),a=a.sibling;return Vo(n,Un.current&1|2),me&&ha(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>Uu&&(n.flags|=128,u=!0,qo(s,!1),n.lanes=4194304)}else{if(!u)if(t=su(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,yu(n,t),qo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!me)return We(n),null}else 2*X()-s.renderingStartTime>Uu&&a!==536870912&&(n.flags|=128,u=!0,qo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,c=Un.current,c=u?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||me?Vo(n,c):(a=c,Dt(Nn,n),Dt(Un,a),In===null&&(In=n)),me&&ha(n,s.treeForkCount),t}return We(n),null;case 22:case 23:return ai(n),Ff(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&yu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Qt(Ds),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),pa(un),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(r(156,n.tag))}function BS(t,n){switch(Tf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return pa(un),vt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Ts()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ts()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Gf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return vt(),null;case 10:return pa(n.type),null;case 22:case 23:return ai(n),Ff(),t!==null&&Qt(Ds),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return pa(un),null;case 25:return null;default:return null}}function A_(t,n){switch(Tf(n),n.tag){case 3:pa(un),vt();break;case 26:case 27:case 5:gt(n);break;case 4:vt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Gf(n);break;case 10:pa(n.type);break;case 22:case 23:ai(n),Ff(),t!==null&&Qt(Ds);break;case 24:pa(un)}}function Wo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var c=a.create,_=a.inst;s=c(),_.destroy=s}a=a.next}while(a!==u)}}catch(E){ze(n,n.return,E)}}function Ya(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var c=u.next;s=c;do{if((s.tag&t)===t){var _=s.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,u=n;var O=a,K=E;try{K()}catch(at){ze(u,O,at)}}}s=s.next}while(s!==c)}}catch(at){ze(n,n.return,at)}}function R_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{_0(n,a)}catch(s){ze(t,t.return,s)}}}function C_(t,n,a){a.props=Ps(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ze(t,n,s)}}function Xi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,c=ua(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=Pg(c)),s=u.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);m(t.child,!1,RM,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){ze(t,n,E)}}function Ln(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){ze(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ze(t,n,u)}else a.current=null}function Su(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Gg(t.stateNode,n[a])}function w_(t){for(var n=t.return;n!==null&&(vh(n)&&Gg(t.stateNode,n.stateNode),!gh(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(vh(n)&&CM(t.stateNode,n.stateNode),!gh(n));)n=n.return}function gh(t){return t.tag===5||t.tag===3||t.tag===27}function vh(t){return t&&t.tag===7&&t.stateNode!==null}function xh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){ze(t,t.return,u)}}function yh(t,n,a){try{var s=t.stateNode;uM(s,t.type,a,n),s[Ot]=n}catch(u){ze(t,t.return,u)}}function D_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function Sh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||D_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi)),Su(t,s),Ne=!0;else if(u!==4&&(u===27&&(Su(t,s),s=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Mh(t,n,a,s),t=t.sibling;t!==null;)Mh(t,n,a,s),t=t.sibling}function Mu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Su(t,s),Ne=!0;else if(u!==4&&(u===27&&(Su(t,s),s=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mu(t,n,a,s),t=t.sibling;t!==null;)Mu(t,n,a,s),t=t.sibling}function N_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);On(n,s,a),n[Nt]=t,n[Ot]=a}catch(c){ze(t,t.return,c)}}var Eu=!1,si=null;function U_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Eu=!0)}var ji=null;function L_(){var t=ji;return ji=null,t}var Kn=0;function Er(t,n,a,s,u){return Kn=0,O_(t.child,n,a,s,u)}function O_(t,n,a,s,u){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var E=sd(_);s.push(E),E.view&&(c=!0)}else c||sd(_).view&&(c=!0);Eu=!0,Lg(_,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||O_(t.child,n,a,s,u)&&(c=!0));t=t.sibling}return c}function Yi(t,n){for(;t!==null;)t.tag===5?Og(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Yi(t.child,n)),t=t.sibling}function bu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(bu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ca(n.default,n.share),n!=="none"&&(Er(t,a,n,null,!1)||Yi(t.child,!1))}t=t.sibling}}function Eh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=ua(s,a),c=ca(s.default,a.paired?s.share:s.enter);c!=="none"?Er(t,u,c,null,!1)?(bu(t),a.paired||n||Nr(t,s.onEnter)):Yi(t.child,!1):bu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Eh(t,n),t=t.sibling;else bu(t)}function bh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var c=ca(a.default,a.share);if(c!=="none"&&(Er(t,s,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Nr(t,a.onShare)):Yi(t.child,!1)),n.delete(s),n.size===0)break}}}bh(t)}t=t.sibling}}}function Th(t){if(t.tag===30){var n=t.memoizedProps,a=ua(n,t.stateNode),s=si!==null?si.get(a):void 0,u=ca(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(Er(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,si.delete(a),Nr(t,n.onShare)):Nr(t,n.onExit):Yi(t.child,!1)),si!==null&&bh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Th(t),t=t.sibling;else si!==null&&bh(t)}function P_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ua(n,t.stateNode);n=ca(n.default,n.update),t.flags&=-5,n!=="none"&&Er(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&P_(t);t=t.sibling}}function Ah(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Yi(t.child,!1))}Ah(t)}t=t.sibling}}function Tu(t){if(t.tag===30)t.stateNode.paired=null,Yi(t.child,!1),Ah(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Tu(t),t=t.sibling;else Ah(t)}function z_(t){for(t=t.child;t!==null;)t.tag===30?Yi(t.child,!1):(t.subtreeFlags&33554432)!==0&&z_(t),t=t.sibling}function Rh(t,n,a,s,u,c,_){for(var E=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(c!==null&&Kn<c.length){var K=c[Kn],at=sd(O);(K.view||at.view)&&(E=!0);var _t;if(_t=(t.flags&4)===0)if(at.clip)_t=!0;else{_t=K.rect;var Y=at.rect;_t=_t.y!==Y.y||_t.x!==Y.x||_t.height!==Y.height||_t.width!==Y.width}_t&&(t.flags|=4),at.abs?at=!K.abs:(K=K.rect,at=at.rect,at=K.height!==at.height||K.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Lg(O,Kn===0?a:a+"_"+Kn,u),E&&(t.flags&4)!==0||(ji===null&&(ji=[]),ji.push(O,Kn===0?s:s+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Rh(t,n.child,a,s,u,c,_)&&(E=!0));n=n.sibling}return E}function B_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=ua(a,s),c=ca(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Kn=0,u=Rh(s,E,u,u,c,_,!1),(t.flags&4)!==0&&u&&Nr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&B_(t);t=t.sibling}}var En=!1,Oe=!1,qi=!1,Ch=!1,I_=typeof WeakSet=="function"?WeakSet:Set,bn=null,Wi=!1,Ko=!1,Au=!1,wh=!1;function IS(t,n,a){if(t=t.containerInfo,td=Gr,t=Vm(t),mf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var c=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var E=0,O=-1,K=-1,at=0,_t=0,Y=t,nt=null;e:for(;;){for(var Lt;Y!==s||c!==0&&Y.nodeType!==3||(O=E+c),Y!==_||u!==0&&Y.nodeType!==3||(K=E+u),Y.nodeType===3&&(E+=Y.nodeValue.length),(Lt=Y.firstChild)!==null;)nt=Y,Y=Lt;for(;;){if(Y===t)break e;if(nt===s&&++at===c&&(O=E),nt===_&&++_t===u&&(K=E),(Lt=Y.nextSibling)!==null)break;Y=nt,nt=Y.parentNode}Y=Lt}s=O===-1||K===-1?null:{start:O,end:K}}else s=null}s=s||{start:0,end:0}}else s=null;for(ed={focusedElem:t,selectionRange:s},Gr=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&Th(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&U_(t),Ru(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Th(s),Ru(a);continue}else if(s!==null&&s.memoizedState!==null){a&&U_(t),Ru(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,bn=s):(a&&P_(t),Ru(a))}}si=null}function Ru(t){for(;bn!==null;){var n=bn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var _=Ps(n.type,u);a=c.getSnapshotBeforeUpdate(_,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){ze(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)ld(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":ld(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ua(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=ca(u.default,u.update),u!=="none"&&Er(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,bn=s;break}bn=n.return}}function F_(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Zi(t,a),s&4&&Wo(5,a);break;case 1:if(Zi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){ze(a,a.return,_)}else{var u=Ps(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){ze(a,a.return,_)}}s&64&&R_(a),s&512&&Xi(a,a.return);break;case 3:if(Zi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{_0(t,n)}catch(_){ze(a,a.return,_)}}break;case 27:n===null&&s&4&&N_(a);case 26:case 5:Zi(t,a),n===null&&s&4&&xh(a),s&512&&Xi(a,a.return);break;case 12:Zi(t,a);break;case 31:Zi(t,a),s&4&&k_(t,a);break;case 13:Zi(t,a),s&4&&X_(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=KS.bind(null,a),NM(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var c=n!==null&&n.memoizedState!==null||Oe;n=En,u=Oe,En=s,(Oe=c)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Di(t,a,s)):Zi(t,a),En=n,Oe=u}break;case 30:Zi(t,a),s&512&&Xi(a,a.return);break;case 7:s&512&&Xi(a,a.return);default:Zi(t,a)}}function Dh(t,n){for(t=t.child;t!==null;)H_(t,n),t=t.sibling}function H_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(O){ze(t,t.return,O)}Nh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(O){ze(t,t.return,O)}break;case 18:try{var E=t.stateNode;n?Ug(E,!0):Ug(t.stateNode,!1)}catch(O){ze(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&Dh(t,n);break;default:Dh(t,n)}}function Nh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:H_(a,s);break t;case 22:a.memoizedState===null&&Nh(a,s);break t;default:Nh(a,s)}}t=t.sibling}}function G_(t){var n=t.alternate;n!==null&&(t.alternate=null,G_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ge(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Qn=!1;function Ci(t,n,a){for(a=a.child;a!==null;)V_(t,n,a),a=a.sibling}function V_(t,n,a){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Oe||Ln(a,n),Ci(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Ln(a,n),Zo(a);var s=tn,u=Qn;$a(a.type)&&(tn=a.stateNode,Qn=!1),Ci(t,n,a),Yg(a.stateNode,a.type,a.memoizedProps),tn=s,Qn=u;break;case 5:Oe||Ln(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),s=tn,u=Qn,tn=null,Ci(t,n,a),tn=s,Qn=u,tn!==null)if(Qn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Ne=!0}catch(c){ze(a,n,c)}else try{tn.removeChild(a.stateNode),Ne=!0}catch(c){ze(a,n,c)}break;case 18:tn!==null&&(Qn?(t=tn,Ng(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):Ng(tn,a.stateNode));break;case 4:s=tn,u=Qn,tn=a.stateNode.containerInfo,Qn=!0,Ci(t,n,a),tn=s,Qn=u;break;case 0:case 11:case 14:case 15:Ya(2,a,n),Oe||Ya(4,a,n),Ci(t,n,a);break;case 1:Oe||(Ln(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&C_(a,n,s)),Ci(t,n,a);break;case 21:Ci(t,n,a);break;case 22:Oe=(s=Oe)||a.memoizedState!==null,Ci(t,n,a),Oe=s;break;case 30:Ln(a,n),Ci(t,n,a);break;case 7:Oe||Ln(a,n),Ci(t,n,a);break;default:Ci(t,n,a)}}function k_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){ze(n,n.return,a)}}}function X_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){ze(n,n.return,a)}}function FS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new I_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new I_),n;default:throw Error(r(435,t.tag))}}function Cu(t,n){var a=FS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=QS.bind(null,t,s);s.then(u,u)}})}function kn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var c=s[u],_=t,E=n,O=E;t:for(;O!==null;){switch(O.tag){case 27:if($a(O.type)){tn=O.stateNode,Qn=!1;break t}break;case 5:tn=O.stateNode,Qn=!1;break t;case 3:case 4:tn=O.stateNode.containerInfo,Qn=!0;break t}O=O.return}if(tn===null)throw Error(r(160));V_(_,E,c),tn=null,Qn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)j_(n,t,a),n=n.sibling}var wi=null;function j_(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var _=s[c];_.ref.impl=_.nextImpl}kn(n,t,a),Xn(t),u&4&&(Ya(3,t,t.return),Wo(3,t),Ya(5,t,t.return));break;case 1:kn(n,t,a),Xn(t),u&512&&(Oe||s===null||Ln(s,s.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=wi,kn(n,t,a),Xn(t),u&512&&(Oe||s===null||Ln(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=Cg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ye]||s[Nt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),On(s,n,a),s[Nt]=t,Ke(s),n=s;break t;case"link":if(c=Jg("link","href",u).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}s=u.createElement(n),On(s,n,a),u.head.appendChild(s);break;case"meta":if(c=Jg("meta","content",u).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}s=u.createElement(n),On(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Nt]=t,Ke(s),n=s}t.stateNode=n}else En||md(c,t.type,t.stateNode);else t.stateNode=Qg(c,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Oe||n.parentNode.removeChild(n)):u.count--,a===null?En||md(c,t.type,t.stateNode):Qg(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&yh(t,t.memoizedProps,s.memoizedProps);break;case 27:kn(n,t,a),Xn(t),u&512&&(Oe||s===null||Ln(s,s.return)),s!==null&&u&4&&yh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=qi,qi=!1,kn(n,t,a),qi=c,Xn(t),u&512&&(Oe||s===null||Ln(s,s.return)),t.flags&32){n=t.stateNode;try{sr(n,""),Ne=!0}catch(at){ze(t,t.return,at)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,yh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(Ch=!0);break;case 6:if(kn(n,t,a),Xn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(at){ze(t,t.return,at)}}break;case 3:if(Ne=!1,ku=null,c=wi,wi=sl(n.containerInfo),kn(n,t,a),wi=c,Xn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(at){ze(t,t.return,at)}Ch&&(Ch=!1,Y_(t)),Ne=!1;break;case 4:u=qi,qi=En,s=hm(),c=wi,wi=sl(t.stateNode.containerInfo),kn(n,t,a),Xn(t),wi=c,Ne&&Ko&&(Au=!0),Ne=s,qi=u;break;case 12:kn(n,t,a),Xn(t);break;case 31:kn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cu(t,n)));break;case 13:kn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Nu=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cu(t,n)));break;case 22:c=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var E=En,O=Oe,K=qi;En=E||c,qi=K||c,Oe=O||_,kn(n,t,a),Oe=O,qi=K,En=E,Xn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||_||En||Oe||(n=_||Oe,a=En,s=Oe,En=c||En,Oe=n,qa(t,2),En=a,Oe=s),!c&&qi||Dh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Cu(t,a))));break;case 19:kn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Cu(t,n)));break;case 30:u&512&&(Oe||s===null||Ln(s,s.return)),u=hm(),c=Ko,_=(a&335544064)===a,E=t.memoizedProps,Ko=_&&ca(E.default,E.update)!=="none",kn(n,t,a),Xn(t),_&&s!==null&&Ne&&(t.flags|=4),Ko=c,Ne=u;break;case 21:break;case 7:u&512&&(Oe||s===null||Ln(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:kn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(D_(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(vh(u)){var c=u.stateNode;s===null?s=[c]:s.push(c)}if(gh(u))break;u=u.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,O=Sh(t);Mu(t,O,E,_);break;case 5:var K=a.stateNode;a.flags&32&&(sr(K,""),a.flags&=-33);var at=Sh(t);Mu(t,at,K,_);break;case 3:case 4:var _t=a.stateNode.containerInfo,Y=Sh(t);Mh(t,Y,_t,_);break;default:throw Error(r(161))}}catch(nt){ze(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Y_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Y_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function br(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)q_(n,t),n=n.sibling;else B_(n)}function q_(t,n){var a=t.alternate;if(a===null)Eh(t,!1);else switch(t.tag){case 3:if(wh=Wi=!1,L_(),br(n,t),!Wi&&!Au){if(t=ji,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];Og(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),wh=!0}ji=null;break;case 5:br(n,t);break;case 4:s=Wi,Wi=!1,br(n,t),Wi&&(Au=!0),Wi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Eh(t,!1):br(n,t));break;case 30:s=Wi,u=L_(),Wi=!1,br(n,t),Wi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=ua(c,_),_=ua(a.memoizedProps,_);var E=ca(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=Rh(t,a,n,_,E,c,!0),Kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Nr(t,t.memoizedProps.onUpdate),ji=u):u!==null&&(u.push.apply(u,ji),ji=u),Wi=(t.flags&32)!==0?!0:s;break;default:br(n,t)}}function Zi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)F_(t,n.alternate,n),n=n.sibling}function qa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Ya(4,a,a.return),qa(a,s);break;case 1:Ln(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&C_(a,a.return,u),qa(a,s);break;case 27:(s&2)!==0&&Yg(a.stateNode,a.type,a.memoizedProps);case 5:Ln(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),qa(a,s);break;case 6:Zo(a);break;case 26:Ln(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Oe||u.parentNode.removeChild(u),qa(a,s);break;case 22:a.memoizedState===null&&qa(a,s);break;case 30:Ln(a,a.return),qa(a,s);break;case 7:Ln(a,a.return);default:qa(a,s)}t=t.sibling}}function Di(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,c=n,_=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Di(u,c,a),Wo(4,c);break;case 1:if(Di(u,c,a),s=c,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(at){ze(s,s.return,at)}if(s=c,u=s.updateQueue,u!==null){var O=s.stateNode;try{var K=u.shared.hiddenCallbacks;if(K!==null)for(u.shared.hiddenCallbacks=null,u=0;u<K.length;u++)m0(K[u],O)}catch(at){ze(s,s.return,at)}}E&&_&64&&R_(c),Xi(c,c.return);break;case 27:(a&2)!==0&&N_(c);case 5:c.tag!==5&&c.tag!==27||w_(c),Di(u,c,a),E&&s===null&&_&4&&xh(c),Xi(c,c.return);break;case 6:w_(c);break;case 26:O=c.stateNode,c.memoizedState!==null||O===null||En||md(sl(O.ownerDocument),c.type,O),Di(u,c,a),E&&s===null&&_&4&&xh(c),Xi(c,c.return);break;case 12:Di(u,c,a);break;case 31:Di(u,c,a),E&&_&4&&k_(u,c);break;case 13:Di(u,c,a),E&&_&4&&X_(u,c);break;case 22:c.memoizedState===null&&Di(u,c,a),Xi(c,c.return);break;case 30:Di(u,c,a),Xi(c,c.return);break;case 7:Xi(c,c.return);default:Di(u,c,a)}n=n.sibling}}function Uh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Po(a))}function Lh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Po(t))}function yi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)W_(t,n,a,s),n=n.sibling;else u&&z_(n)}function W_(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Tu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,s),c&2048&&Wo(9,n);break;case 1:yi(t,n,a,s);break;case 3:yi(t,n,a,s),u&&wh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Po(c)));break;case 12:if(c&2048){yi(t,n,a,s),c=n.stateNode;try{var _=n.memoizedProps,E=_.id,O=_.onPostCommit;typeof O=="function"&&O(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(K){ze(n,n.return,K)}}else yi(t,n,a,s);break;case 31:yi(t,n,a,s);break;case 13:yi(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Tu(E),_._visibility&2?yi(t,n,a,s):Qo(t,n)):(u&&E!==null&&E.memoizedState!==null&&Tu(n),_._visibility&2?yi(t,n,a,s):(_._visibility|=2,Tr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Uh(E,n);break;case 24:yi(t,n,a,s),c&2048&&Lh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(Yi(c.child,!0),Yi(n.child,!0))),yi(t,n,a,s);break;default:yi(t,n,a,s)}}function Tr(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,E=a,O=s,K=_.flags;switch(_.tag){case 0:case 11:case 15:Tr(c,_,E,O,u),Wo(8,_);break;case 23:break;case 22:var at=_.stateNode;_.memoizedState!==null?at._visibility&2?Tr(c,_,E,O,u):Qo(c,_):(at._visibility|=2,Tr(c,_,E,O,u)),u&&K&2048&&Uh(_.alternate,_);break;case 24:Tr(c,_,E,O,u),u&&K&2048&&Lh(_.alternate,_);break;default:Tr(c,_,E,O,u)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:Qo(a,s),u&2048&&Uh(s.alternate,s);break;case 24:Qo(a,s),u&2048&&Lh(s.alternate,s);break;default:Qo(a,s)}n=n.sibling}}var zs=8192;function Bs(t,n,a){if(t.subtreeFlags&zs)for(t=t.child;t!==null;)Z_(t,n,a),t=t.sibling}function Z_(t,n,a){switch(t.tag){case 26:Bs(t,n,a),t.flags&zs&&(t.memoizedState!==null?jM(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&nv(a,t)));break;case 5:Bs(t,n,a),t.flags&zs&&(t=t.stateNode,(n&335544128)===n&&nv(a,t));break;case 3:case 4:var s=wi;wi=sl(t.stateNode.containerInfo),Bs(t,n,a),wi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=zs,zs=16777216,Bs(t,n,a),zs=s):Bs(t,n,a));break;case 30:if((t.flags&zs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(s,u)}Bs(t,n,a);break;default:Bs(t,n,a)}}function K_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];bn=s,J_(s,t)}K_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Q_(t),t=t.sibling}function Q_(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&Ya(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,wu(t)):Jo(t);break;default:Jo(t)}}function wu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];bn=s,J_(s,t)}K_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ya(8,n,n.return),wu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,wu(n));break;default:wu(n)}t=t.sibling}}function J_(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Ya(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Po(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,bn=s;else t:for(a=t;bn!==null;){s=bn;var u=s.sibling,c=s.return;if(G_(s),s===a){bn=null;break t}if(u!==null){u.return=c,bn=u;break t}bn=c}}}var HS={getCacheForType:function(t){var n=Dn(un),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Dn(un).controller.signal}},GS=typeof WeakMap=="function"?WeakMap:Map,Le=0,je=null,ve=null,Ee=0,Pe=0,ri=null,Wa=!1,Ar=!1,Oh=!1,xa=0,an=0,Za=0,Is=0,Du=0,oi=0,Rr=0,$o=null,Jn=null,Ph=!1,Nu=0,$_=0,Uu=1/0,Lu=null,Ka=null,en=0,Ni=null,Fs=null,Ki=0,zh=0,Bh=null,tg=null,Cr=null,wr=null,Dr=null,tl=0,Ou=null;function li(){return(Le&2)!==0&&Ee!==0?Ee&-Ee:Ct.T!==null?qh():$()}function eg(){if(oi===0)if((Ee&536870912)===0||me){var t=xs;xs<<=1,(xs&3932160)===0&&(xs=262144),oi=t}else oi=536870912;return t=Nn.current,t!==null&&(t.flags|=32),oi}function Nr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Pg(ua(t.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,s))}}function $n(t,n,a){(t===je&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Ur(t,0),Qa(t,Ee,oi,!1)),ys(t,a),((Le&2)===0||t!==je)&&(t===je&&((Le&2)===0&&(Is|=a),an===4&&Qa(t,Ee,oi,!1)),Qi(t))}function ng(t,n,a){if((Le&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Na(t,n),u=s?XS(t,n):Fh(t,n,!0),c=s;do{if(u===0){Ar&&!s&&Qa(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!VS(a)){u=Fh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;u=$o;var O=E.current.memoizedState.isDehydrated;if(O&&(Ur(E,_).flags|=256),_=Fh(E,_,!1),_!==2&&_!==6){if(Oh&&!O){E.errorRecoveryDisabledLanes|=c,Is|=c,u=4;break t}c=Jn,Jn=u,c!==null&&(Jn===null?Jn=c:Jn.push.apply(Jn,c))}u=_}if(c=!1,u!==2)continue}}if(u===1){Ur(t,0),Qa(t,n,0,!0);break}t:{switch(s=t,c=u,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Qa(s,n,oi,!Wa);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Nu+300-X(),10<u)){if(Qa(s,n,oi,!Wa),sa(s,0,!0)!==0)break t;Ki=n,s.timeoutHandle=ad(ig.bind(null,s,a,Jn,Lu,Ph,n,oi,Is,Rr,Wa,c,"Throttled",-0,0),u);break t}ig(s,a,Jn,Lu,Ph,n,oi,Is,Rr,Wa,c,null,-0,0)}}break}while(!0);Qi(t)}function ig(t,n,a,s,u,c,_,E,O,K,at,_t,Y,nt){t.timeoutHandle=-1;var Lt=n.subtreeFlags,jt=(c&335544064)===c;if(_t=null,(jt||Lt&8192||(Lt&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},si=null,Z_(n,c,_t),jt&&(Lt=_t,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=ll.bind(Lt),jt.finished.then(Lt,Lt))),Lt=(c&62914560)===c?Nu-X():(c&4194048)===c?$_-X():0,Lt=YM(_t,Lt),Lt!==null)){Ki=c,t.cancelPendingCommit=Lt(fg.bind(null,t,n,c,a,s,u,_,E,O,K,at,_t,null,Y,nt)),Qa(t,c,_,!K);return}fg(t,n,c,a,s,u,_,E,O,K,at,_t)}function VS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],c=u.getSnapshot;u=u.value;try{if(!ii(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qa(t,n,a,s){n=Mo(t,n),n&=~Du,n&=~Is,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var c=31-zn(u),_=1<<c;s[c]=-1,u&=~_}a!==0&&Ul(t,a,n)}function Pu(){return(Le&6)===0?(el(0),!1):!0}function Ih(){if(ve!==null){if(Pe===0)var t=ve.return;else t=ve,da=As=null,Yf(t),vr=null,Io=0,t=ve;for(;t!==null;)A_(t.alternate,t),t=t.return;ve=null}}function Ur(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,hM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ki=0,Ih(),je=t,ve=a=fa(t.current,null),Ee=n,Pe=0,ri=null,Wa=!1,Ar=Na(t,n),Oh=!1,Rr=oi=Du=Is=Za=an=0,Jn=$o=null,Ph=!1,xa=Mo(t,n),kl(),a}function ag(t,n){fe=null,Ct.H=pu,n===gr||n===tu?(n=f0(),Pe=3):n===Lf?(n=f0(),Pe=4):Pe=n===oh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,ve===null&&(an=1,mu(t,_i(n,t.current)))}function sg(){var t=Nn.current;return t===null?!0:(Ee&4194048)===Ee?In===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===In:!1}function rg(){var t=Ct.H;return Ct.H=pu,t===null?pu:t}function og(){var t=Ct.A;return Ct.A=HS,t}function zu(){an=4,Wa||(Ee&4194048)!==Ee&&Nn.current!==null||(Ar=!0),(Za&134217727)===0&&(Is&134217727)===0||je===null||Qa(je,Ee,oi,!1)}function Fh(t,n,a){var s=Le;Le|=2;var u=rg(),c=og();(je!==t||Ee!==n)&&(Lu=null,Ur(t,n)),n=!1;var _=an;t:do try{if(Pe!==0&&ve!==null){var E=ve,O=ri;switch(Pe){case 8:Ih(),_=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var K=Pe;if(Pe=0,ri=null,Lr(t,E,O,K),a&&Ar){_=0;break t}break;default:K=Pe,Pe=0,ri=null,Lr(t,E,O,K)}}kS(),_=an;break}catch(at){ag(t,at)}while(!0);return n&&t.shellSuspendCounter++,da=As=null,Le=s,Ct.H=u,Ct.A=c,ve===null&&(je=null,Ee=0,kl()),_}function kS(){for(;ve!==null;)lg(ve)}function XS(t,n){var a=Le;Le|=2;var s=rg(),u=og();je!==t||Ee!==n?(Lu=null,Uu=X()+500,Ur(t,n)):Ar=Na(t,n);t:do try{if(Pe!==0&&ve!==null){n=ve;var c=ri;e:switch(Pe){case 1:Pe=0,ri=null,Lr(t,n,c,1);break;case 2:case 9:if(u0(c)){Pe=0,ri=null,ug(n);break}n=function(){Pe!==2&&Pe!==9||je!==t||(Pe=7),Qi(t)},c.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:u0(c)?(Pe=0,ri=null,ug(n)):(Pe=0,ri=null,Lr(t,n,c,7));break;case 5:var _=null;switch(ve.tag){case 26:_=ve.memoizedState;case 5:case 27:var E=ve;if(_?tv(_):E.stateNode.complete){Pe=0,ri=null;var O=E.sibling;if(O!==null)ve=O;else{var K=E.return;K!==null?(ve=K,Bu(K)):ve=null}break e}}Pe=0,ri=null,Lr(t,n,c,5);break;case 6:Pe=0,ri=null,Lr(t,n,c,6);break;case 8:Ih(),an=6;break t;default:throw Error(r(462))}}jS();break}catch(at){ag(t,at)}while(!0);return da=As=null,Ct.H=s,Ct.A=u,Le=a,ve!==null?0:(je=null,Ee=0,kl(),an)}function jS(){for(;ve!==null&&!ce();)lg(ve)}function lg(t){var n=b_(t.alternate,t,xa);t.memoizedProps=t.pendingProps,n===null?Bu(t):ve=n}function ug(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=g_(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=g_(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Yf(n);var s=n;s===Mn&&(me?(Zl(s),s.tag===5&&s.stateNode!=null&&(qe=s.stateNode)):(Zl(s),me=!0));default:A_(a,n),n=ve=Jm(n,xa),n=b_(a,n,xa)}t.memoizedProps=t.pendingProps,n===null?Bu(t):ve=n}function Lr(t,n,a,s){da=As=null,Yf(n),vr=null,Io=0;var u=n.return;try{if(US(t,u,n,a,Ee)){an=1,mu(t,_i(a,t.current)),ve=null;return}}catch(c){if(u!==null)throw ve=u,c;an=1,mu(t,_i(a,t.current)),ve=null;return}n.flags&32768?(me||s===1?t=!0:Ar||(Ee&536870912)!==0?t=!1:(Wa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Nn.current,s!==null&&s.tag===13&&(s.flags|=16384))),cg(n,t)):Bu(n)}function Bu(t){var n=t;do{if((n.flags&32768)!==0){cg(n,Wa);return}t=n.return;var a=zS(n.alternate,n,xa);if(a!==null){ve=a;return}if(n=n.sibling,n!==null){ve=n;return}ve=n=t}while(n!==null);an===0&&(an=5)}function cg(t,n){do{var a=BS(t.alternate,t);if(a!==null){a.flags&=32767,ve=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ve=t;return}ve=t=a}while(t!==null);an=6,ve=null}function fg(t,n,a,s,u,c,_,E,O,K,at,_t){t.cancelPendingCommit=null;do Iu();while(en!==0);if((Le&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===je&&(ve=je=null,Ee=0),Fs=n,Ni=t,Ki=a,Bh=u,tg=s,YS(t,n,a,_,E,O,_t)}}function YS(t,n,a,s,u,c,_){var E=n.lanes|n.childLanes;if(zh=E,E|=yf,Kc(t,a,E,s,u,c),wr=null,(a&335544064)===a?(Dr=yS(t),s=10262):(Dr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,JS(It,function(){return kh(),null})):(t.callbackNode=null,t.callbackPriority=0),Eu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Ct.T,Ct.T=null,u=Pt.p,Pt.p=2,c=Le,Le|=4;try{IS(t,n,a)}finally{Le=c,Pt.p=u,Ct.T=s}}en=1,Eu?Cr=vM(_,t.containerInfo,Dr,Hh,Gh,WS,Vh,kh,qS):(Hh(),Gh(),Vh())}function qS(t){if(en!==0){var n=Ni.onRecoverableError;n(t,{componentStack:null})}}function WS(){en===3&&(en=0,q_(Fs,Ni),en=4)}function Hh(){if(en===1){en=0;var t=Ni,n=Fs,a=Ki,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Ct.T,Ct.T=null;var u=Pt.p;Pt.p=2;var c=Le;Le|=4;try{Ko=Au=!1,j_(n,t,a),a=ed;var _=Vm(t.containerInfo),E=a.focusedElem,O=a.selectionRange;if(_!==E&&E&&E.ownerDocument&&Gm(E.ownerDocument.documentElement,E)){if(O!==null&&mf(E)){var K=O.start,at=O.end;if(at===void 0&&(at=K),"selectionStart"in E)E.selectionStart=K,E.selectionEnd=Math.min(at,E.value.length);else{var _t=E.ownerDocument||document,Y=_t&&_t.defaultView||window;if(Y.getSelection){var nt=Y.getSelection(),Lt=E.textContent.length,jt=Math.min(O.start,Lt),he=O.end===void 0?jt:Math.min(O.end,Lt);!nt.extend&&jt>he&&(_=he,he=jt,jt=_);var Z=Hm(E,jt),G=Hm(E,he);if(Z&&G&&(nt.rangeCount!==1||nt.anchorNode!==Z.node||nt.anchorOffset!==Z.offset||nt.focusNode!==G.node||nt.focusOffset!==G.offset)){var et=_t.createRange();et.setStart(Z.node,Z.offset),nt.removeAllRanges(),jt>he?(nt.addRange(et),nt.extend(G.node,G.offset)):(et.setEnd(G.node,G.offset),nt.addRange(et))}}}}for(_t=[],nt=E;nt=nt.parentNode;)nt.nodeType===1&&_t.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<_t.length;E++){var mt=_t[E];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Gr=!!td,ed=td=null}finally{Le=c,Pt.p=u,Ct.T=s}}t.current=n,en=2}}function Gh(){if(en===2){en=0;var t=Ni,n=Fs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var s=Pt.p;Pt.p=2;var u=Le;Le|=4;try{F_(t,n.alternate,n)}finally{Le=u,Pt.p=s,Ct.T=a}}en=3}}function Vh(){if(en===4||en===3){en=0;var t=Cr;Cr=null,Ie();var n=Ni,a=Fs,s=Ki,u=tg,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?en=5:(en=0,Fs=Ni=null,hg(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ka=null),lt(s),a=a.stateNode,Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Ct.T,c=Pt.p,Pt.p=2,Ct.T=null;try{for(var _=n.onRecoverableError,E=0;E<u.length;E++){var O=u[E];_(O.value,{componentStack:O.stack})}}finally{Ct.T=a,Pt.p=c}}if(u=wr,_=Dr,Dr=null,u!==null&&(wr=null,_===null&&(_=[]),t!==null))for(O=0;O<u.length;O++)a=(0,u[O])(_),a!==void 0&&t.finished.finally(a);(Ki&3)!==0&&Iu(),Qi(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Ou?tl++:(tl=0,Ou=n):(tl=0,Ou=null),el(0)}}function hg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Po(n)))}function Iu(){return Cr!==null&&(Cr.skipTransition(),Cr=null),Hh(),Gh(),Vh(),kh()}function kh(){if(en!==5)return!1;var t=Ni,n=zh;zh=0;var a=lt(Ki),s=Ct.T,u=Pt.p;try{Pt.p=32>a?32:a,Ct.T=null,a=Bh,Bh=null;var c=Ni,_=Ki;if(en=0,Fs=Ni=null,Ki=0,(Le&6)!==0)throw Error(r(331));var E=Le;if(Le|=4,Q_(c.current),W_(c,c.current,_,a),Le=E,el(0,!1),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Ae,c)}catch{}return!0}finally{Pt.p=u,Ct.T=s,hg(t,n)}}function dg(t,n,a){n=_i(a,n),n=rh(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(ys(t,2),Qi(t))}function ze(t,n,a){if(t.tag===3)dg(t,t,a);else for(;n!==null;){if(n.tag===3){dg(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ka===null||!Ka.has(s))){t=_i(a,t),a=u_(2),s=Va(n,a,2),s!==null&&(c_(a,s,n,t),ys(s,2),Qi(s));break}}n=n.return}}function Xh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new GS;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Oh=!0,u.add(a),t=ZS.bind(null,t,n,a),n.then(t,t))}function ZS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(Ee&a)===a&&((an===4||an===3&&(Ee&62914560)===Ee&&300>X()-Nu)&&(Le&2)===0?Ur(t,0):Du|=a,Rr===Ee&&(Rr=0)),Qi(t)}function pg(t,n){n===0&&(n=Nl()),t=Es(t,n),t!==null&&(ys(t,n),Qi(t))}function KS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),pg(t,a)}function QS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),pg(t,a)}function JS(t,n){return kt(t,n)}var Or=null,Pr=null,jh=!1,Fu=!1,Yh=!1,Ja=0;function Qi(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Fu=!0,jh||(jh=!0,tM())}function el(t,n){if(!Yh&&Fu){Yh=!0;do for(var a=!1,s=Or;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var c=0;else{var _=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-zn(42|t)+1)-1,c&=u&~(_&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,vg(s,c))}else c=Ee,c=sa(s,s===je?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Na(s,c)||(a=!0,vg(s,c));s=s.next}while(a);Yh=!1}}function $S(){mg()}function mg(){Fu=jh=!1;var t=0;Ja!==0&&fM()&&(t=Ja);for(var n=X(),a=null,s=Or;s!==null;){var u=s.next,c=_g(s,n);c===0?(s.next=null,a===null?Or=u:a.next=u,u===null&&(Pr=a)):(a=s,(t!==0||(c&3)!==0)&&(Fu=!0)),s=u}en!==0&&en!==5||el(t),Ja!==0&&(Ja=0)}function _g(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-zn(c),E=1<<_,O=u[_];O===-1?((E&a)===0||(E&s)!==0)&&(u[_]=Zc(E,n)):O<=n&&(t.expiredLanes|=E),c&=~E}if(n=je,a=Ee,a=sa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&_e(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Na(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&_e(s),lt(a)){case 2:case 8:a=St;break;case 32:a=It;break;case 268435456:a=ue;break;default:a=It}return s=gg.bind(null,t),a=kt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&_e(s),t.callbackPriority=2,t.callbackNode=null,2}function gg(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Iu()&&t.callbackNode!==a)return null;var s=Ee;return s=sa(t,t===je?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(ng(t,s,n),_g(t,X()),t.callbackNode!=null&&t.callbackNode===a?gg.bind(null,t):null)}function vg(t,n){if(Iu())return null;ng(t,n,!0)}function tM(){dM(function(){(Le&6)!==0?kt(ht,$S):mg()})}function qh(){if(Ja===0){var t=ws;t===0&&(t=vs,vs<<=1,(vs&261888)===0&&(vs=256)),Ja=t}return Ja}function xg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Pl(t)}function eM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var c=xg((u[Ot]||null).action),_=s.submitter;_&&(n=(n=_[Ot]||null)?xg(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var E=new Fl("action","action",null,s,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ja!==0){var O=new FormData(u,_);eh(a,{pending:!0,data:O,method:u.method,action:c},null,O)}}else typeof c=="function"&&(E.preventDefault(),O=new FormData(u,_),eh(a,{pending:!0,data:O,method:u.method,action:c},c,O))},currentTarget:u}]})}}for(var Wh=0;Wh<xf.length;Wh++){var Zh=xf[Wh],nM=Zh.toLowerCase(),iM=Zh[0].toUpperCase()+Zh.slice(1);Ri(nM,"on"+iM)}Ri(jm,"onAnimationEnd"),Ri(Ym,"onAnimationIteration"),Ri(qm,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(hS,"onTransitionRun"),Ri(dS,"onTransitionStart"),Ri(pS,"onTransitionCancel"),Ri(Wm,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function yg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var _=s.length-1;0<=_;_--){var E=s[_],O=E.instance,K=E.currentTarget;if(E=E.listener,O!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=K;try{c(u)}catch(at){Vl(at)}u.currentTarget=null,c=O}else for(_=0;_<s.length;_++){if(E=s[_],O=E.instance,K=E.currentTarget,E=E.listener,O!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=K;try{c(u)}catch(at){Vl(at)}u.currentTarget=null,c=O}}}}function xe(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var s=t+"__bubble";a.has(s)||(Sg(n,t,2,!1),a.add(s))}function Kh(t,n,a){var s=0;n&&(s|=4),Sg(a,t,s,n)}var Hu="_reactListening"+Math.random().toString(36).slice(2);function Qh(t){if(!t[Hu]){t[Hu]=!0,Ua.forEach(function(a){a!=="selectionchange"&&(aM.has(a)||Kh(a,!1,t),Kh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Hu]||(n[Hu]=!0,Kh("selectionchange",!1,n))}}function Sg(t,n,a,s){switch(cv(n)){case 2:var u=KM;break;case 8:u=QM;break;default:u=gd}a=u.bind(null,n,a,t),u=void 0,!sf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Jh(t,n,a,s,u){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var E=s.stateNode.containerInfo;if(E===u)break;if(_===4)for(_=s.return;_!==null;){var O=_.tag;if((O===3||O===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;E!==null;){if(_=Wt(E),_===null)return;if(O=_.tag,O===5||O===6||O===26||O===27){s=c=_;continue t}E=E.parentNode}}s=s.return}Sm(function(){var K=c,at=nf(a),_t=[];t:{var Y=Zm.get(t);if(Y!==void 0){var nt=Fl,Lt=t;switch(t){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":nt=Vy;break;case"focusin":Lt="focus",nt=uf;break;case"focusout":Lt="blur",nt=uf;break;case"beforeblur":case"afterblur":nt=uf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=Dy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=qy;break;case jm:case Ym:case qm:nt=Ly;break;case Wm:nt=Zy;break;case"scroll":case"scrollend":nt=Cy;break;case"wheel":nt=Qy;break;case"copy":case"cut":case"paste":nt=Py;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=Am;break;case"submit":nt=jy;break;case"toggle":case"beforetoggle":nt=$y}var jt=(n&4)!==0,he=!jt&&(t==="scroll"||t==="scrollend"),Z=jt?Y!==null?Y+"Capture":null:Y;jt=[];for(var G=K,et;G!==null;){var mt=G;if(et=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||et===null||Z===null||(mt=bo(G,Z),mt!=null&&jt.push(il(G,mt,et))),he)break;G=G.return}0<jt.length&&(Y=new nt(Y,Lt,null,a,at),_t.push({event:Y,listeners:jt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",nt&&a!==ef&&(Lt=a.relatedTarget||a.fromElement)&&(Wt(Lt)||Lt[$t]))break t;(Y||nt)&&(Lt=at.window===at?at:(nt=at.ownerDocument)?nt.defaultView||nt.parentWindow:window,Y?(nt=a.relatedTarget||a.toElement,Y=K,nt=nt?Wt(nt):null,nt!==null&&(he=f(nt),jt=nt.tag,nt!==he||jt!==5&&jt!==27&&jt!==6)&&(nt=null)):(Y=null,nt=K),Y!==nt&&(jt=bm,mt="onMouseLeave",Z="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Am,mt="onPointerLeave",Z="onPointerEnter",G="pointer"),he=Y==null?Lt:Me(Y),et=nt==null?Lt:Me(nt),Lt=new jt(mt,G+"leave",Y,a,at),Lt.target=he,Lt.relatedTarget=et,mt=null,Wt(at)===K&&(jt=new jt(Z,G+"enter",nt,a,at),jt.target=et,jt.relatedTarget=he,mt=jt),he=mt,jt=Y&&nt?H(Y,nt,sM):null,Y!==null&&Mg(_t,Lt,Y,jt,!1),nt!==null&&he!==null&&Mg(_t,he,nt,jt,!0)))}t:{if(Y=K?Me(K):window,nt=Y.nodeName&&Y.nodeName.toLowerCase(),nt==="select"||nt==="input"&&Y.type==="file")var Vt=Om;else if(Um(Y))if(Pm)Vt=uS;else{Vt=oS;var be=rS}else nt=Y.nodeName,!nt||nt.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?K&&tf(K.elementType)&&(Vt=Om):Vt=lS;if(Vt&&(Vt=Vt(t,K))){Lm(_t,Vt,a,at);break t}be&&be(t,Y,K)}switch(be=K?Me(K):window,t){case"focusin":(Um(be)||be.contentEditable==="true")&&(ur=be,_f=K,Uo=null);break;case"focusout":Uo=_f=ur=null;break;case"mousedown":gf=!0;break;case"contextmenu":case"mouseup":case"dragend":gf=!1,km(_t,a,at);break;case"selectionchange":if(fS)break;case"keydown":case"keyup":km(_t,a,at)}var Kt;if(ff)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else lr?Dm(t,a)&&(ne="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(Rm&&a.locale!=="ko"&&(lr||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&lr&&(Kt=Mm()):(La=at,rf="value"in La?La.value:La.textContent,lr=!0)),be=Gu(K,ne),0<be.length&&(ne=new Tm(ne,t,null,a,at),_t.push({event:ne,listeners:be}),Kt?ne.data=Kt:(Kt=Nm(a),Kt!==null&&(ne.data=Kt)))),(Kt=eS?nS(t,a):iS(t,a))&&(ne=Gu(K,"onBeforeInput"),0<ne.length&&(be=new Tm("onBeforeInput","beforeinput",null,a,at),_t.push({event:be,listeners:ne}),be.data=Kt)),eM(_t,t,K,a,at)}yg(_t,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Gu(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=bo(t,a),u!=null&&s.unshift(il(t,u,c)),u=bo(t,n),u!=null&&s.push(il(t,u,c))),t.tag===3)return s;t=t.return}return[]}function sM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Mg(t,n,a,s,u){for(var c=n._reactName,_=[];a!==null&&a!==s;){var E=a,O=E.alternate,K=E.stateNode;if(E=E.tag,O!==null&&O===s)break;E!==5&&E!==26&&E!==27||K===null||(O=K,u?(K=bo(a,c),K!=null&&_.unshift(il(a,K,O))):u||(K=bo(a,c),K!=null&&_.push(il(a,K,O)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var rM=/\r\n?/g,oM=/\u0000|\uFFFD/g;function Eg(t){return(typeof t=="string"?t:""+t).replace(rM,`
`).replace(oM,"")}function bg(t,n){return n=Eg(n),Eg(t)===n}function Be(t,n,a,s,u,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||sr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&sr(t,""+s);else return;break;case"className":Ol(t,"class",s);break;case"tabIndex":Ol(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Ol(t,a,s);break;case"style":xm(t,s,c);return;case"data":if(n!=="object"){Ol(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Pl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",u.name,u,null),Be(t,n,"formEncType",u.formEncType,u,null),Be(t,n,"formMethod",u.formMethod,u,null),Be(t,n,"formTarget",u.formTarget,u,null)):(Be(t,n,"encType",u.encType,u,null),Be(t,n,"method",u.method,u,null),Be(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Pl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Gi);return;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Pl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":xe("beforetoggle",t),xe("toggle",t),Ll(t,"popover",s);break;case"xlinkActuate":oa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":oa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":oa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":oa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":oa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":oa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":oa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":oa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":oa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ll(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ay.get(a)||a,Ll(t,a,s);else return}Ne=!0}function $h(t,n,a,s,u,c){switch(a){case"style":xm(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")sr(t,s);else if(typeof s=="number"||typeof s=="bigint")sr(t,""+s);else return;break;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Gi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,u);break t}Ne=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ll(t,a,s)}return}Ne=!0}function On(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var s=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,c,_,a,null)}}u&&Be(t,n,"srcSet",a.srcSet,a,null),s&&Be(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var E=c=_=u=null,O=null,K=null;for(s in a)if(a.hasOwnProperty(s)){var at=a[s];if(at!=null)switch(s){case"name":u=at;break;case"type":_=at;break;case"checked":O=at;break;case"defaultChecked":K=at;break;case"value":c=at;break;case"defaultValue":E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:Be(t,n,s,at,a,null)}}mm(t,c,E,O,K,_,u,!1);return;case"select":xe("invalid",t),s=_=c=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":c=E;break;case"defaultValue":_=E;break;case"multiple":s=E;default:Be(t,n,u,E,a,null)}n=c,a=_,t.multiple=!!s,n!=null?ar(t,!!s,n,!1):a!=null&&ar(t,!!s,a,!0);return;case"textarea":xe("invalid",t),c=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":s=E;break;case"defaultValue":u=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Be(t,n,_,E,a,null)}gm(t,s,u,c);return;case"option":for(O in a)if(a.hasOwnProperty(O)&&(s=a[O],s!=null))switch(O){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Be(t,n,O,s,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(s=0;s<nl.length;s++)xe(nl[s],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(s=a[K],s!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,K,s,a,null)}return;default:if(tf(n)){for(at in a)a.hasOwnProperty(at)&&(s=a[at],s!==void 0&&$h(t,n,at,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Be(t,n,E,s,a,null))}var lM={};function uM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,_=null,E=null,O=null,K=null,at=null;for(nt in a){var _t=a[nt];if(a.hasOwnProperty(nt)&&_t!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":O=_t;default:s.hasOwnProperty(nt)||Be(t,n,nt,null,s,_t)}}for(var Y in s){var nt=s[Y];if(_t=a[Y],s.hasOwnProperty(Y)&&(nt!=null||_t!=null))switch(Y){case"type":nt!==_t&&(Ne=!0),c=nt;break;case"name":nt!==_t&&(Ne=!0),u=nt;break;case"checked":nt!==_t&&(Ne=!0),K=nt;break;case"defaultChecked":nt!==_t&&(Ne=!0),at=nt;break;case"value":nt!==_t&&(Ne=!0),_=nt;break;case"defaultValue":nt!==_t&&(Ne=!0),E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(r(137,n));break;default:nt!==_t&&Be(t,n,Y,nt,s,_t)}}Jc(t,_,E,O,K,at,c,u);return;case"select":nt=_=E=Y=null;for(c in a)if(O=a[c],a.hasOwnProperty(c)&&O!=null)switch(c){case"value":break;case"multiple":nt=O;default:s.hasOwnProperty(c)||Be(t,n,c,null,s,O)}for(u in s)if(c=s[u],O=a[u],s.hasOwnProperty(u)&&(c!=null||O!=null))switch(u){case"value":c!==O&&(Ne=!0),Y=c;break;case"defaultValue":c!==O&&(Ne=!0),E=c;break;case"multiple":c!==O&&(Ne=!0),_=c;default:c!==O&&Be(t,n,u,c,s,O)}n=E,a=_,s=nt,Y!=null?ar(t,!!a,Y,!1):!!s!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":nt=Y=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Be(t,n,E,null,s,u)}for(_ in s)if(u=s[_],c=a[_],s.hasOwnProperty(_)&&(u!=null||c!=null))switch(_){case"value":u!==c&&(Ne=!0),Y=u;break;case"defaultValue":u!==c&&(Ne=!0),nt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==c&&Be(t,n,_,u,s,c)}_m(t,Y,nt);return;case"option":for(var Lt in a)if(Y=a[Lt],a.hasOwnProperty(Lt)&&Y!=null&&!s.hasOwnProperty(Lt))switch(Lt){case"selected":t.selected=!1;break;default:Be(t,n,Lt,null,s,Y)}for(O in s)if(Y=s[O],nt=a[O],s.hasOwnProperty(O)&&Y!==nt&&(Y!=null||nt!=null))switch(O){case"selected":Y!==nt&&(Ne=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Be(t,n,O,Y,s,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)Y=a[jt],a.hasOwnProperty(jt)&&Y!=null&&!s.hasOwnProperty(jt)&&Be(t,n,jt,null,s,Y);for(K in s)if(Y=s[K],nt=a[K],s.hasOwnProperty(K)&&Y!==nt&&(Y!=null||nt!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:Be(t,n,K,Y,s,nt)}return;default:if(tf(n)){for(var he in a)Y=a[he],a.hasOwnProperty(he)&&Y!==void 0&&!s.hasOwnProperty(he)&&$h(t,n,he,void 0,s,Y);for(at in s)Y=s[at],nt=a[at],!s.hasOwnProperty(at)||Y===nt||Y===void 0&&nt===void 0||$h(t,n,at,Y,s,nt);return}}for(var Z in a)Y=a[Z],a.hasOwnProperty(Z)&&Y!=null&&!s.hasOwnProperty(Z)&&Be(t,n,Z,null,s,Y);for(_t in s)Y=s[_t],nt=a[_t],!s.hasOwnProperty(_t)||Y===nt||Y==null&&nt==null||Be(t,n,_t,Y,s,nt)}function Tg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function cM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],c=u.transferSize,_=u.initiatorType,E=u.duration;if(c&&E&&Tg(_)){for(_=0,E=u.responseEnd,s+=1;s<a.length;s++){var O=a[s],K=O.startTime;if(K>E)break;var at=O.transferSize,_t=O.initiatorType;at&&Tg(_t)&&(O=O.responseEnd,_+=at*(O<E?1:(E-K)/(O-K)))}if(--s,n+=8*(c+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var td=null,ed=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function Ag(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Rg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Cg(t,n,a,s){return a=al(a).createElement(t),a[Nt]=s,a[Ot]=n,On(a,t,n),Ke(a),a}function nd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var id=null;function fM(){var t=window.event;return t&&t.type==="popstate"?t===id?!1:(id=t,!0):(id=null,!1)}var ad=typeof setTimeout=="function"?setTimeout:void 0,hM=typeof clearTimeout=="function"?clearTimeout:void 0,wg=typeof Promise=="function"?Promise:void 0,Dg=typeof requestAnimationFrame=="function"?requestAnimationFrame:ad,dM=typeof queueMicrotask=="function"?queueMicrotask:typeof wg<"u"?function(t){return wg.resolve(null).then(t).catch(pM)}:ad;function pM(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function Ng(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Vr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")hd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,hd(a);for(var c=a.firstChild;c;){var _=c.nextSibling,E=c.nodeName;c[Ye]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&hd(t.ownerDocument.body);a=u}while(a);Vr(n)}function Ug(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Lg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Og(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function mM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function sd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return mM(n,a,t)}function _M(t){return t.documentElement.clientHeight}function gM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function vM(t,n,a,s,u,c,_,E,O){var K=n.nodeType===9?n:n.ownerDocument;try{var at=K.startViewTransition({update:function(){var Y=K.defaultView,nt=Y.navigation&&Y.navigation.transition,Lt=K.fonts.status;s();var jt=[];if(Lt==="loaded"&&(_M(K),K.fonts.status==="loading"&&jt.push(K.fonts.ready)),Lt=jt.length,t!==null)for(var he=t.suspenseyImages,Z=0,G=0;G<he.length;G++){var et=he[G];if(!et.complete){var mt=et.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<Y.innerHeight&&mt.left<Y.innerWidth){if(Z+=ev(et),Z>Xu){jt.length=Lt;break}et=new Promise(gM.bind(et)),jt.push(et)}}}if(0<jt.length)return Y=Promise.race([Promise.all(jt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(u,u),(nt?Promise.allSettled([nt.finished,Y]):Y).then(c,c);if(u(),nt)return nt.finished.then(c,c);c()},types:a});K.__reactViewTransition=at;var _t=[];return at.ready.then(function(){for(var Y=K.documentElement.getAnimations({subtree:!0}),nt=0;nt<Y.length;nt++){var Lt=Y[nt],jt=Lt.effect,he=jt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){_t.push(Lt),Lt=jt.getKeyframes();for(var Z=he=void 0,G=!0,et=0;et<Lt.length;et++){var mt=Lt[et],Vt=mt.width;if(he===void 0)he=Vt;else if(he!==Vt){G=!1;break}if(Vt=mt.height,Z===void 0)Z=Vt;else if(Z!==Vt){G=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}G&&he!==void 0&&Z!==void 0&&(jt.setKeyframes(Lt),G=getComputedStyle(jt.target,jt.pseudoElement),G.width!==he||G.height!==Z)&&(G=Lt[0],G.width=he,G.height=Z,G=Lt[Lt.length-1],G.width=he,G.height=Z,jt.setKeyframes(Lt))}}_()},function(Y){K.__reactViewTransition===at&&(K.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&O(Y)}finally{s(),u(),_()}}),at.finished.finally(function(){for(var Y=0;Y<_t.length;Y++)_t[Y].cancel();K.__reactViewTransition===at&&(K.__reactViewTransition=null),E()}),at}catch{return s(),u(),_(),null}}function Hs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Hs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Hs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[u])}return s},Hs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pg(t){return{name:t,group:new Hs("group",t),imagePair:new Hs("image-pair",t),old:new Hs("old",t),new:new Hs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Bg(c,t,n,a)===-1){var _=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(O){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),s!==null&&(u=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=zr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),m(this._fragmentFiber.child,!1,xM,t,E,s)}this._eventListeners=c}};function xM(t,n,a,s){return S(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Bg(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var c=u.cleanup;u=zr(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,yM,t,a,u),s.splice(n,1),c!==null&&c()}};function yM(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function zg(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Bg(t,n,a,s){if(t.length===0)return-1;s=zg(s);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&zg(c.optionsOrUseCapture)===s)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];s.addEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],s.removeEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Ig,t,void 0,void 0)};function Ig(t,n){return t.tag===6?!1:(t=S(t),UM(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,rd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Ig(n[a],t);a--);};function rd(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=al(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,SM,t,void 0,void 0))};function SM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,MM,t,void 0,void 0)};function MM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,EM,t,void 0,void 0);for(var a=n=0;a<Ui.length;a++){var s=Ui[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ui[n++]=s}Ui.length=n}};function EM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ui=[],od=!1;function bM(t,n,a){Ui.push({fragmentInstance:t,observer:n,instance:a}),od||(od=!0,LM(function(){od=!1;var s=Ui;Ui=[];for(var u=0;u<s.length;u++){var c=s[u];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,TM,t,void 0,void 0),t};function TM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,rd,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),O=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&u===t||O||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||AM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function AM(t,n,a,s,u){var c=Wt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=y(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=H(a,c,W),n===null?n=!1:(m(n,!0,P,c,a),c=x,x=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=H(s,c,W),n===null?n=!1:(m(n,!0,N,c,s),c=x,L=x=null,n=c!==null)),n):!1}function Fg(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,rd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=b(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),Fg(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=S(u),Fg(u,a)):S(u).scrollIntoView(t),s+=a?-1:1}};function RM(t,n){return t=S(t),Hg(t,n),!1}function Hg(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Gg(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,E=0;E<Ui.length;E++){var O=Ui[E];(O.fragmentInstance!==n||O.observer!==c||O.instance!==t)&&(Ui[_++]=O)}Ui.length=_,c.observe(t)}),Hg(t,n))}function CM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?bM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ld(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ld(a),ge(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function wM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function DM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function Vg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function ud(t){return t.data==="$?"||t.data==="$~"}function cd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function NM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var fd=null;function kg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Xg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function UM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function LM(t){Dg(function(){Dg(function(n){return t(n)})})}function jg(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Yg(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Be(t,n,s,null,lM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Gi&&(t.onclick=null),ge(t)}function hd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ge(t)}var Mi=new Map,qg=new Set;function sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ya=Pt.d;Pt.d={f:OM,r:PM,D:zM,C:BM,L:IM,m:FM,X:GM,S:HM,M:VM};function OM(){var t=ya.f(),n=Pu();return t||n}function PM(t){var n=$e(t);n!==null&&n.tag===5&&n.type==="form"?Z0(n):ya.r(t)}var Br=typeof document>"u"?null:document;function Wg(t,n,a){var s=Br;if(s&&typeof n=="string"&&n){var u=pi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),qg.has(u)||(qg.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),On(n,"link",t),Ke(n),s.head.appendChild(n)))}}function zM(t){ya.D(t),Wg("dns-prefetch",t,null)}function BM(t,n){ya.C(t,n),Wg("preconnect",t,n)}function IM(t,n,a){ya.L(t,n,a);var s=Br;if(s&&t&&n){var u='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+pi(a.imageSizes)+'"]')):u+='[href="'+pi(t)+'"]';var c=u;switch(n){case"style":c=Ir(t);break;case"script":c=Fr(t)}if(!(Mi.has(c)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Mi.set(c,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(rl(c))||n==="script"&&s.querySelector(ol(c))))){var _=s.createElement("link");On(_,"link",t),n==="style"&&(_[ke]=!0,_.onload=_.onerror=function(){Bn(_)}),Ke(_),s.head.appendChild(_)}}}function FM(t,n){ya.m(t,n);var a=Br;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(t)+'"]',c=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Fr(t)}if(!Mi.has(c)&&(t=z({rel:"modulepreload",href:t},n),Mi.set(c,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(c)))return}s=a.createElement("link"),On(s,"link",t),Ke(s),a.head.appendChild(s)}}}function HM(t,n,a){ya.S(t,n,a);var s=Br;if(s&&t){var u=Sn(s).hoistableStyles,c=Ir(t);n=n||"default";var _=u.get(c);if(!_){var E={loading:0,preload:null};if(_=s.querySelector(rl(c)))E.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Mi.get(c))&&dd(t,a);var O=_=s.createElement("link");Ke(O),On(O,"link",t),O._p=new Promise(function(K,at){O.onload=K,O.onerror=at}),O.addEventListener("load",function(){E.loading|=1}),O.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Vu(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:E},u.set(c,_)}}}function GM(t,n){ya.X(t,n);var a=Br;if(a&&t){var s=Sn(a).hoistableScripts,u=Fr(t),c=s.get(u);c||(c=a.querySelector(ol(u)),c||(t=z({src:t,async:!0},n),(n=Mi.get(u))&&pd(t,n),c=a.createElement("script"),Ke(c),On(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function VM(t,n){ya.M(t,n);var a=Br;if(a&&t){var s=Sn(a).hoistableScripts,u=Fr(t),c=s.get(u);c||(c=a.querySelector(ol(u)),c||(t=z({src:t,async:!0,type:"module"},n),(n=Mi.get(u))&&pd(t,n),c=a.createElement("script"),Ke(c),On(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function Zg(t,n,a,s){var u=(u=U.current)?sl(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ir(a.href),n=Sn(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ir(a.href);var c=Sn(u).hoistableStyles,_=c.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=u.querySelector(rl(t)))?c._p||(_.instance=c,_.state.loading=5):(c=Mi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(t,c)),kM(u,t,c,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=Sn(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ir(t){return'href="'+pi(t)+'"'}function rl(t){return'link[rel="stylesheet"]['+t+"]"}function Kg(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function kM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ke]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[ke]=!0,n.onload=n.onerror=Bn.bind(null,n),On(n,"link",a),Ke(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Fr(t){return'[src="'+pi(t)+'"]'}function ol(t){return"script[async]"+t}function Qg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(s)return n.instance=s,Ke(s),s;var u=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ke(s),On(s,"style",u),Vu(s,a.precedence,t),n.instance=s;case"stylesheet":u=Ir(a.href);var c=t.querySelector(rl(u));if(c)return n.state.loading|=4,n.instance=c,Ke(c),c;s=Kg(a),(u=Mi.get(u))&&dd(s,u),c=(t.ownerDocument||t).createElement("link"),Ke(c);var _=c;return _._p=new Promise(function(E,O){_.onload=E,_.onerror=O}),On(c,"link",s),n.state.loading|=4,Vu(c,a.precedence,t),n.instance=c;case"script":return c=Fr(a.src),(u=t.querySelector(ol(c)))?(n.instance=u,Ke(u),u):(s=a,(u=Mi.get(c))&&(s=z({},a),pd(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ke(u),On(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Vu(s,a.precedence,t));return n.instance}function Vu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,c=u,_=0;_<s.length;_++){var E=s[_];if(E.dataset.precedence===n)c=E;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function dd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function pd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ku=null;function Jg(t,n,a){if(ku===null){var s=new Map,u=ku=new Map;u.set(a,s)}else u=ku,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Ye]||c[Nt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var E=s.get(_);E?E.push(c):s.set(_,[c])}}return s}function md(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function XM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function $g(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function tv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ev(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function nv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=ev(n),t.suspenseyImages.push(n)),t=qM.bind(t),n.decode().then(t,t))}function jM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Ir(s.href),c=n.querySelector(rl(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ke(c);return}c=n.ownerDocument||n,s=Kg(s),(u=Mi.get(u))&&dd(s,u),c=c.createElement("link"),Ke(c);var _=c;_._p=new Promise(function(E,O){_.onload=E,_.onerror=O}),On(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Xu=0;function YM(t,n){return t.stylesheets&&t.count===0&&Yu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Yu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Xu===0&&(Xu=62500*cM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Yu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Xu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function iv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Yu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,iv(this)}function qM(){this.imgCount--,iv(this)}var ju=null;function Yu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ju=new Map,n.forEach(WM,t),ju=null,ll.call(t))}function WM(t,n){if(!(n.state.loading&4)){var a=ju.get(t);if(a)var s=a.get(null);else{a=new Map,ju.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var _=u[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),c=a.get(_)||s,c===s&&a.set(null,u),a.set(_,u),this.count++,s=ll.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:pt,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function ZM(t,n,a,s,u,c,_,E,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function av(t,n,a,s,u,c,_,E,O,K,at,_t){return t=new ZM(t,n,a,_,O,K,at,_t,E),n=1,c===!0&&(n|=24),c=Zn(3,null,null,n),t.current=c,c.stateNode=t,n=Df(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Of(c),t}function sv(t){return t?(t=hr,t):hr}function rv(t,n,a,s,u,c){u=sv(u),s.context===null?s.context=u:s.pendingContext=u,s=Ga(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Va(t,s,n),a!==null&&($n(a,t,n),Fo(a,t,n))}function ov(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function _d(t,n){ov(t,n),(t=t.alternate)&&ov(t,n)}function lv(t){if(t.tag===13||t.tag===31){var n=Es(t,67108864);n!==null&&$n(n,t,67108864),_d(t,67108864)}}function uv(t){if(t.tag===13||t.tag===31){var n=li();n=rt(n);var a=Es(t,n);a!==null&&$n(a,t,n),_d(t,n)}}var Gr=!0;function KM(t,n,a,s){var u=Ct.T;Ct.T=null;var c=Pt.p;try{Pt.p=2,gd(t,n,a,s)}finally{Pt.p=c,Ct.T=u}}function QM(t,n,a,s){var u=Ct.T;Ct.T=null;var c=Pt.p;try{Pt.p=8,gd(t,n,a,s)}finally{Pt.p=c,Ct.T=u}}function gd(t,n,a,s){if(Gr){var u=vd(s);if(u===null)Jh(t,n,s,qu,a),fv(t,s);else if($M(u,t,n,a,s))s.stopPropagation();else if(fv(t,s),n&4&&-1<JM.indexOf(t)){for(;u!==null;){var c=$e(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=Hi(c.pendingLanes);if(_!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var O=1<<31-zn(_);E.entanglements[1]|=O,_&=~O}Qi(c),(Le&6)===0&&(Uu=X()+500,el(0))}}break;case 31:case 13:E=Es(c,2),E!==null&&$n(E,c,2),Pu(),_d(c,2)}if(c=vd(s),c===null&&Jh(t,n,s,qu,a),c===u)break;u=c}u!==null&&s.stopPropagation()}else Jh(t,n,s,null,a)}}function vd(t){return t=nf(t),xd(t)}var qu=null;function xd(t){if(qu=null,t=Wt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return qu=t,null}function cv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ft()){case ht:return 2;case St:return 8;case It:case Ht:return 32;case ue:return 268435456;default:return 32}default:return 32}}var yd=!1,ts=null,es=null,ns=null,ul=new Map,cl=new Map,is=[],JM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fv(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(n.pointerId)}}function fl(t,n,a,s,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[u]},n!==null&&(n=$e(n),n!==null&&lv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function $M(t,n,a,s,u){switch(n){case"focusin":return ts=fl(ts,t,n,a,s,u),!0;case"dragenter":return es=fl(es,t,n,a,s,u),!0;case"mouseover":return ns=fl(ns,t,n,a,s,u),!0;case"pointerover":var c=u.pointerId;return ul.set(c,fl(ul.get(c)||null,t,n,a,s,u)),!0;case"gotpointercapture":return c=u.pointerId,cl.set(c,fl(cl.get(c)||null,t,n,a,s,u)),!0}return!1}function hv(t){var n=Wt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,At(t.priority,function(){uv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,At(t.priority,function(){uv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Wu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=vd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);ef=s,a.target.dispatchEvent(s),ef=null}else return n=$e(a),n!==null&&lv(n),t.blockedOn=a,!1;n.shift()}return!0}function dv(t,n,a){Wu(t)&&a.delete(n)}function tE(){yd=!1,ts!==null&&Wu(ts)&&(ts=null),es!==null&&Wu(es)&&(es=null),ns!==null&&Wu(ns)&&(ns=null),ul.forEach(dv),cl.forEach(dv)}function Zu(t,n){t.blockedOn===n&&(t.blockedOn=null,yd||(yd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,tE)))}var Ku=null;function pv(t){Ku!==t&&(Ku=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ku===t&&(Ku=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(xd(s||a)===null)continue;break}var c=$e(a);c!==null&&(t.splice(n,3),n-=3,eh(c,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Vr(t){function n(O){return Zu(O,t)}ts!==null&&Zu(ts,t),es!==null&&Zu(es,t),ns!==null&&Zu(ns,t),ul.forEach(n),cl.forEach(n);for(var a=0;a<is.length;a++){var s=is[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)hv(a),a.blockedOn===null&&is.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],c=a[s+1],_=u[Ot]||null;if(typeof c=="function")_||pv(a);else if(_){var E=null;if(c&&c.hasAttribute("formAction")){if(u=c,_=c[Ot]||null)E=_.formAction;else if(xd(u)!==null)continue}else E=_.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),pv(a)}}}function mv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Sd(t){this._internalRoot=t}Qu.prototype.render=Sd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();rv(a,s,t,n,null,null)},Qu.prototype.unmount=Sd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;rv(t.current,2,null,t,null,null),Pu(),n[$t]=null}};function Qu(t){this._internalRoot=t}Qu.prototype.unstable_scheduleHydration=function(t){if(t){var n=$();t={blockedOn:null,target:t,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,t),a===0&&hv(t)}};var _v=e.version;if(_v!=="19.3.1")throw Error(r(527,_v,"19.3.1"));Pt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var eE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ju.isDisabled&&Ju.supportsFiber)try{Ae=Ju.inject(eE),Ze=Ju}catch{}}return dl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=s_,c=r_,_=o_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=av(t,1,!1,null,null,a,s,null,u,c,_,mv),t[$t]=n.current,Qh(t),new Sd(n)},dl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",c=s_,_=r_,E=o_,O=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=av(t,1,!0,n,a??null,s,u,O,c,_,E,mv),n.context=sv(null),a=n.current,s=li(),s=rt(s),u=Ga(s),u.callback=null,Va(a,u,s),a=s,n.current.lanes=a,ys(n,a),Qi(n),t[$t]=n.current,Qh(t),new Qu(n)},dl.version="19.3.1",dl}var Av;function fE(){if(Av)return bd.exports;Av=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),bd.exports=cE(),bd.exports}var hE=fE();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),pE=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,r)=>r?r.toUpperCase():i.toLowerCase()),Rv=o=>{const e=pE(o);return e.charAt(0).toUpperCase()+e.slice(1)},Fx=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim(),mE=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _E={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=De.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:f,iconNode:h,...d},p)=>De.createElement("svg",{ref:p,..._E,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:Fx("lucide",l),...!f&&!mE(d)&&{"aria-hidden":"true"},...d},[...h.map(([g,v])=>De.createElement(g,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rn=(o,e)=>{const i=De.forwardRef(({className:r,...l},f)=>De.createElement(gE,{ref:f,iconNode:e,className:Fx(`lucide-${dE(Rv(o))}`,`lucide-${o}`,r),...l}));return i.displayName=Rv(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],xE=Rn("circle-check",vE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],SE=Rn("circle-help",yE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],EE=Rn("circle-x",ME);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bE=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],TE=Rn("clipboard-list",bE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AE=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],RE=Rn("compass",AE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Cv=Rn("download",CE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],DE=Rn("external-link",wE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],UE=Rn("funnel",NE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],OE=Rn("moon",LE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"7g6ntu"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"ijws7r"}],["path",{d:"M7 21h10",key:"1b0cd5"}],["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",key:"3gwbw2"}]],Hx=Rn("scale",PE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],BE=Rn("search",zE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IE=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],FE=Rn("share-2",IE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],GE=Rn("shield-check",HE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VE=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Gx=Rn("star",VE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],XE=Rn("sun",kE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],YE=Rn("triangle-alert",jE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],WE=Rn("upload",qE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],KE=Rn("x",ZE);function Vx(o){if(o==null||Number.isNaN(o))return"N/A";const e=o<0?"-":"",i=Math.abs(o);return i>=1e12?`${e}$${(i/1e12).toFixed(2)}T`:i>=1e9?`${e}$${(i/1e9).toFixed(2)}B`:i>=1e6?`${e}$${(i/1e6).toFixed(1)}M`:i>=1e3?`${e}$${(i/1e3).toFixed(1)}K`:`${e}$${i.toFixed(0)}`}function bi(o){return o==null||Number.isNaN(o)?"N/A":`${o>=0?"+":""}${o.toFixed(2)}%`}function uo(o){return o==null||Number.isNaN(o)?"N/A":`$${o.toFixed(2)}`}const QE=({candidate:o,dark:e})=>{var R,S;const i=o.sec_fundamentals_snapshot;if(!i)return B.jsx("div",{className:`rounded-xl border p-3 text-xs ${e?"border-slate-700 bg-slate-800/60 text-slate-400":"border-slate-200 bg-slate-50 text-slate-500"}`,children:"ยังไม่มีข้อมูลงบ SEC XBRL ในรอบนี้ — ไม่สามารถวาดแผนภาพเส้นทางเงินสดได้"});const r=x=>x&&!x.stale&&typeof x.value=="number"?x.value:null,l=r(i.revenue),f=r(i.operating_income),h=r(i.cfo),d=r(i.capex),p=r(i.sbc),g=r(i.fcf),v=r(i.fcf_after_sbc),m=(R=i.cfo)!=null&&R.end_date?`${i.cfo.form??"SEC"} ณ ${i.cfo.end_date}${i.cfo.period_type?` (${i.cfo.period_type})`:""}`:(S=i.revenue)!=null&&S.end_date?`${i.revenue.form??"SEC"} ณ ${i.revenue.end_date}`:"SEC XBRL",y=Math.max(Math.abs(l??0),Math.abs(h??0),Math.abs(d??0),Math.abs(v??g??0),1),M=x=>x===null?0:Math.max(6,Math.min(100,Math.abs(x)/y*100)),b=[{label:"1. รายได้ (Revenue)",sub:"เงินไหลเข้าธุรกิจ",value:l,color:"bg-sky-500"},{label:"2. กำไรดำเนินงาน (Op. Income)",sub:l&&f!==null&&l>0?`Margin ${(f/l*100).toFixed(1)}%`:"กำไรหลักทางบัญชี",value:f,color:f!==null&&f>=0?"bg-indigo-500":"bg-rose-500"},{label:"3. เงินสดจากการดำเนินงาน (CFO)",sub:"เงินสดจริงที่เก็บได้",value:h,color:h!==null&&h>0?"bg-teal-500":"bg-rose-500"},{label:"4. หัก งบลงทุน (CapEx)",sub:h&&d!==null&&h>0?`${(Math.abs(d)/h*100).toFixed(0)}% ของ CFO`:"รายจ่ายลงทุนเครื่องจักร/AI",value:d!==null?-Math.abs(d):null,color:"bg-amber-500",isDeduction:!0},{label:"5. หัก หุ้นพนักงาน (SBC)",sub:g&&p!==null&&g>0?`${(Math.abs(p)/g*100).toFixed(1)}% ของ FCF`:"ต้นทุน Dilution ผู้ถือหุ้น",value:p!==null?-Math.abs(p):null,color:"bg-orange-500",isDeduction:!0},{label:"6. เงินสดอิสระแท้จริง (True FCF)",sub:v!==null?"CFO − CapEx − SBC":g!==null?"แสดง FCF (ยังไม่หัก SBC)":"ข้อมูลไม่ครบ/ช่วงเวลาไม่ตรงกัน",value:v??g,color:(v??g??-1)>0?"bg-emerald-500":"bg-rose-600"}];return B.jsxs("div",{className:`rounded-xl border p-3.5 ${e?"border-slate-700 bg-slate-900/70":"border-slate-200 bg-slate-50/80"}`,children:[B.jsxs("div",{className:"mb-2.5 flex flex-wrap items-center justify-between gap-2",children:[B.jsx("span",{className:`text-xs font-bold ${e?"text-slate-200":"text-slate-800"}`,children:'💸 เส้นทางเงินสดจับ "หุ้นรวยปลอม" (Cash-Flow Pipe)'}),B.jsx("span",{className:`text-[11px] ${e?"text-slate-400":"text-slate-500"}`,children:m})]}),B.jsx("div",{className:"space-y-2",children:b.map(x=>{const L=M(x.value),P=x.value!==null&&x.value<0;return B.jsxs("div",{className:"space-y-0.5",children:[B.jsxs("div",{className:"flex items-baseline justify-between gap-2 text-xs",children:[B.jsxs("div",{className:"truncate",children:[B.jsx("span",{className:`font-semibold ${e?"text-slate-200":"text-slate-800"}`,children:x.label}),B.jsx("span",{className:`ml-1.5 text-[11px] ${e?"text-slate-400":"text-slate-500"}`,children:x.sub})]}),B.jsx("span",{className:`shrink-0 font-mono text-xs font-bold ${x.value===null?"text-slate-400":x.isDeduction?"text-amber-600 dark:text-amber-400":P?"text-rose-600 dark:text-rose-400":"text-emerald-600 dark:text-emerald-400"}`,children:Vx(x.value)})]}),B.jsx("div",{className:`h-2 w-full overflow-hidden rounded-full ${e?"bg-slate-800":"bg-slate-200/80"}`,children:x.value!==null&&B.jsx("div",{className:`h-full rounded-full transition-all duration-500 ${x.color}`,style:{width:`${L}%`}})})]},x.label)})}),o.sec_missing_fields&&o.sec_missing_fields.length>0&&B.jsxs("p",{className:"mt-2.5 text-[11px] text-amber-600 dark:text-amber-400",children:["⚠️ ฟิลด์ SEC ที่ขาดหายหรือเก่าเกินเกณฑ์: ",B.jsx("code",{children:o.sec_missing_fields.join(", ")})]})]})},wv=({candidate:o,rank:e,starred:i,compared:r,onToggleStar:l,onToggleCompare:f,dark:h})=>{const d=o.quality_assessment,p=(d==null?void 0:d.traffic_light)??"RED",g=p==="GREEN"?"border-l-emerald-500":p==="YELLOW"?"border-l-amber-500":"border-l-rose-500",v=p==="GREEN"?"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30":p==="YELLOW"?"bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30":"bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",m=Math.min(100,Math.max(0,Math.abs(o.pct_from_52w_high??0))),y=Math.max(4,Math.min(100,100-m)),M=async()=>{const b=`${o.ticker} (${o.company})
ราคา: ${uo(o.price_usd)} | 52W High: ${bi(o.pct_from_52w_high)}
ไฟจราจร: ${(d==null?void 0:d.traffic_light_label_th)??"รอประเมิน"}
สรุป: ${(d==null?void 0:d.one_line_verdict_th)??"อยู่ระหว่างศึกษาต่อ (valuation_status: not_ready)"}
ดูเต็มๆ: https://tangmogithub.github.io/stock-me-briefing/`;if(navigator.share)try{await navigator.share({title:`Stock Me — ${o.ticker}`,text:b});return}catch{}try{await navigator.clipboard.writeText(b),alert(`คัดลอกสรุป ${o.ticker} ลงคลิปบอร์ดแล้วครับ`)}catch{}};return B.jsxs("article",{className:`rounded-2xl border border-l-4 p-4 shadow-sm transition ${g} ${h?"border-slate-800 bg-slate-900":"border-slate-200 bg-white"}`,children:[B.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[B.jsxs("div",{children:[B.jsxs("div",{className:"flex items-center gap-2",children:[e!==void 0&&B.jsxs("span",{className:"rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white dark:bg-slate-700",children:["#",e]}),B.jsx("h3",{className:`text-lg font-extrabold ${h?"text-white":"text-slate-900"}`,children:o.ticker}),B.jsx("span",{className:`text-sm ${h?"text-slate-400":"text-slate-500"}`,children:o.company})]}),B.jsxs("div",{className:"mt-1 flex flex-wrap items-center gap-1.5 text-[11px]",children:[B.jsx("span",{className:`rounded-full px-2 py-0.5 ${h?"bg-slate-800 text-slate-300":"bg-slate-100 text-slate-600"}`,children:o.sector}),B.jsxs("span",{className:`rounded-full px-2 py-0.5 ${h?"bg-slate-800 text-slate-300":"bg-slate-100 text-slate-600"}`,children:["Status ",o.status]}),(d==null?void 0:d.quality_score)!==null&&(d==null?void 0:d.quality_score)!==void 0&&B.jsxs("span",{className:`rounded-full px-2 py-0.5 font-semibold ${h?"bg-slate-800 text-emerald-300":"bg-emerald-50 text-emerald-700"}`,children:["คะแนนคุณภาพ ",d.quality_score,"/100"]})]})]}),B.jsxs("div",{className:"flex items-center gap-1.5",children:[B.jsx("span",{className:`rounded-full border px-2.5 py-1 text-xs font-bold ${v}`,children:(d==null?void 0:d.traffic_light_label_th)??"🔴 รอตรวจงบ"}),B.jsx("button",{type:"button",onClick:()=>l(o.ticker),title:"ปักหมุด Watchlist ส่วนตัว",className:`rounded-full border p-1.5 transition ${i?"border-amber-400 bg-amber-400/20 text-amber-500":h?"border-slate-700 text-slate-400 hover:text-amber-400":"border-slate-200 text-slate-400 hover:text-amber-500"}`,children:B.jsx(Gx,{className:"h-4 w-4",fill:i?"currentColor":"none"})}),B.jsx("button",{type:"button",onClick:()=>f(o.ticker),title:"เพิ่มเข้าหน้าเทียบหุ้น",className:`rounded-full border p-1.5 transition ${r?"border-sky-500 bg-sky-500/20 text-sky-500":h?"border-slate-700 text-slate-400 hover:text-sky-400":"border-slate-200 text-slate-400 hover:text-sky-600"}`,children:B.jsx(Hx,{className:"h-4 w-4"})}),B.jsx("button",{type:"button",onClick:M,title:"แชร์สรุปเข้า LINE / Notes",className:`rounded-full border p-1.5 transition ${h?"border-slate-700 text-slate-400 hover:text-white":"border-slate-200 text-slate-400 hover:text-slate-700"}`,children:B.jsx(FE,{className:"h-4 w-4"})})]})]}),B.jsxs("div",{className:`mt-3 rounded-lg border px-3 py-2 text-xs ${h?"border-sky-900 bg-sky-950/40 text-sky-200":"border-sky-200 bg-sky-50 text-sky-900"}`,children:[B.jsxs("strong",{children:["สถานะประเมินมูลค่า (",B.jsx("code",{children:o.valuation_status}),"):"]})," ยังไม่พร้อมซื้อทันที — ใช้เพื่อคัดเลือกหุ้นไปศึกษาต่อเท่านั้น"]}),B.jsx("div",{className:"mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6",children:[{lbl:`ราคา (${o.price_asof??"N/A"})`,val:uo(o.price_usd),num:null},{lbl:"1 วัน",val:bi(o.one_day_return_pct),num:o.one_day_return_pct},{lbl:"5 วัน",val:bi(o.five_day_return_pct),num:o.five_day_return_pct},{lbl:"20 วัน",val:bi(o.twenty_day_return_pct),num:o.twenty_day_return_pct},{lbl:"จาก 52W High",val:bi(o.pct_from_52w_high),num:o.pct_from_52w_high},{lbl:"เทียบ SPY (5D)",val:bi(o.rel_return_5d_vs_spy_pct),num:o.rel_return_5d_vs_spy_pct}].map(b=>B.jsxs("div",{className:`rounded-xl p-2 ${h?"bg-slate-800/70":"bg-slate-50"}`,children:[B.jsx("div",{className:`text-[10px] ${h?"text-slate-400":"text-slate-500"}`,children:b.lbl}),B.jsx("div",{className:`font-mono text-xs font-bold ${b.num===null||b.num===void 0?h?"text-white":"text-slate-900":b.num>=0?"text-emerald-600 dark:text-emerald-400":"text-rose-600 dark:text-rose-400"}`,children:b.val})]},b.lbl))}),B.jsxs("div",{className:"mt-2.5",children:[B.jsxs("div",{className:`mb-1 flex justify-between text-[11px] ${h?"text-slate-400":"text-slate-500"}`,children:[B.jsxs("span",{children:["ลงลึกจากจุดสูงสุด 52 สัปดาห์ (",bi(o.pct_from_52w_high),")"]}),B.jsx("span",{children:"52W High (0%)"})]}),B.jsxs("div",{className:`relative h-2 w-full rounded-full ${h?"bg-slate-800":"bg-slate-200"}`,children:[B.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500 opacity-75",style:{width:`${y}%`}}),B.jsx("div",{className:"absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-900 shadow dark:bg-emerald-400",style:{left:`${y}%`}})]})]}),B.jsx("div",{className:"mt-3",children:B.jsx(QE,{candidate:o,dark:h})}),d&&d.fake_rich_checks.length>0&&B.jsxs("div",{className:"mt-3 space-y-1.5",children:[B.jsx("div",{className:`text-xs font-bold ${h?"text-slate-200":"text-slate-800"}`,children:"🔎 เช็กลิสต์ 5 ด่าน กันหุ้นรวยปลอม"}),d.fake_rich_checks.map(b=>B.jsxs("div",{className:`flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-xs ${h?"bg-slate-800/60 text-slate-200":"bg-slate-50 text-slate-700"}`,children:[b.status==="pass"?B.jsx(xE,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500"}):b.status==="warn"?B.jsx(YE,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"}):b.status==="fail"?B.jsx(EE,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500"}):B.jsx(SE,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"}),B.jsxs("div",{children:[B.jsxs("span",{className:"font-semibold",children:[b.check_th,":"]})," ",B.jsx("span",{className:h?"text-slate-300":"text-slate-600",children:b.detail_th})]})]},b.check_th))]}),B.jsxs("div",{className:`mt-3 rounded-xl border p-3 text-xs ${h?"border-slate-700 bg-slate-800/50 text-slate-200":"border-slate-200 bg-slate-50 text-slate-700"}`,children:[B.jsx("div",{className:"font-bold",children:"🧭 คำแนะนำขั้นถัดไป"}),B.jsx("p",{className:"mt-0.5",children:(d==null?void 0:d.one_line_verdict_th)??"รอตรวจสอบงบ SEC ฉบับเต็มและประเมินมูลค่าก่อนตัดสินใจ"}),o.evidence_urls&&o.evidence_urls.length>0&&B.jsxs("a",{href:o.evidence_urls[0],target:"_blank",rel:"noopener noreferrer",className:"mt-2 inline-flex items-center gap-1 font-semibold text-sky-600 hover:underline dark:text-sky-400",children:["เปิดเอกสาร SEC Filing ล่าสุด ",B.jsx(DE,{className:"h-3 w-3"})]})]})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jp="176",co={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},JE=0,Dv=1,$E=2,kx=1,tb=2,Aa=3,_s=0,ei=1,Ra=2,ds=0,fo=1,Nv=2,Uv=3,Lv=4,eb=5,Ws=100,nb=101,ib=102,ab=103,sb=104,rb=200,ob=201,lb=202,ub=203,lp=204,up=205,cb=206,fb=207,hb=208,db=209,pb=210,mb=211,_b=212,gb=213,vb=214,cp=0,fp=1,hp=2,po=3,dp=4,pp=5,mp=6,_p=7,Xx=0,xb=1,yb=2,ps=0,Sb=1,Mb=2,Eb=3,bb=4,Tb=5,Ab=6,Rb=7,jx=300,mo=301,_o=302,gp=303,vp=304,Xc=306,xp=1e3,Ks=1001,yp=1002,Ii=1003,Cb=1004,$u=1005,ta=1006,Cd=1007,Qs=1008,ea=1009,Yx=1010,qx=1011,bl=1012,$p=1013,Js=1014,Ca=1015,Cl=1016,tm=1017,em=1018,Tl=1020,Wx=35902,Zx=1021,Kx=1022,zi=1023,Al=1026,Rl=1027,Qx=1028,nm=1029,Jx=1030,im=1031,am=1033,Dc=33776,Nc=33777,Uc=33778,Lc=33779,Sp=35840,Mp=35841,Ep=35842,bp=35843,Tp=36196,Ap=37492,Rp=37496,Cp=37808,wp=37809,Dp=37810,Np=37811,Up=37812,Lp=37813,Op=37814,Pp=37815,zp=37816,Bp=37817,Ip=37818,Fp=37819,Hp=37820,Gp=37821,Oc=36492,Vp=36494,kp=36495,$x=36283,Xp=36284,jp=36285,Yp=36286,wb=3200,Db=3201,ty=0,Nb=1,hs="",Ti="srgb",go="srgb-linear",Bc="linear",He="srgb",kr=7680,Ov=519,Ub=512,Lb=513,Ob=514,ey=515,Pb=516,zb=517,Bb=518,Ib=519,qp=35044,Pv="300 es",wa=2e3,Ic=2001;class er{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],El=Math.PI/180,Wp=180/Math.PI;function ms(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function ye(o,e,i){return Math.max(e,Math.min(i,o))}function Fb(o,e){return(o%e+e)%e}function wd(o,e,i){return(1-i)*o+i*e}function $i(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ge(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Hb={DEG2RAD:El};class se{constructor(e=0,i=0){se.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ye(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*l+e.x,this.y=f*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,r,l,f,h,d,p,g){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,p,g)}set(e,i,r,l,f,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=r,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],v=r[4],m=r[7],y=r[2],M=r[5],b=r[8],R=l[0],S=l[3],x=l[6],L=l[1],P=l[4],N=l[7],W=l[2],H=l[5],z=l[8];return f[0]=h*R+d*L+p*W,f[3]=h*S+d*P+p*H,f[6]=h*x+d*N+p*z,f[1]=g*R+v*L+m*W,f[4]=g*S+v*P+m*H,f[7]=g*x+v*N+m*z,f[2]=y*R+M*L+b*W,f[5]=y*S+M*P+b*H,f[8]=y*x+M*N+b*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-r*f*v+r*d*p+l*f*g-l*h*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=v*h-d*g,y=d*p-v*f,M=g*f-h*p,b=i*m+r*y+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return e[0]=m*R,e[1]=(l*g-v*r)*R,e[2]=(d*r-l*h)*R,e[3]=y*R,e[4]=(v*i-l*p)*R,e[5]=(l*f-d*i)*R,e[6]=M*R,e[7]=(r*p-g*i)*R,e[8]=(h*i-r*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Dd.makeScale(e,i)),this}rotate(e){return this.premultiply(Dd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Dd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dd=new de;function ny(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Fc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Gb(){const o=Fc("canvas");return o.style.display="block",o}const zv={};function Pc(o){o in zv||(zv[o]=!0,console.warn(o))}function Vb(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function kb(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xb(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Bv=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jb(){const o={enabled:!0,workingColorSpace:go,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(l.r=Da(l.r),l.g=Da(l.g),l.b=Da(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(l.r=ho(l.r),l.g=ho(l.g),l.b=ho(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===hs?Bc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[go]:{primaries:e,whitePoint:r,transfer:Bc,toXYZ:Bv,fromXYZ:Iv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:e,whitePoint:r,transfer:He,toXYZ:Bv,fromXYZ:Iv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),o}const Ue=jb();function Da(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Xr;class Yb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Xr===void 0&&(Xr=Fc("canvas")),Xr.width=e.width,Xr.height=e.height;const l=Xr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Xr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Fc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Da(f[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Da(i[r]/255)*255):i[r]=Da(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qb=0;class sm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Nd(l[h].image)):f.push(Nd(l[h]))}else f=Nd(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function Nd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Yb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wb=0;class qn extends er{constructor(e=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,r=Ks,l=Ks,f=ta,h=Qs,d=zi,p=ea,g=qn.DEFAULT_ANISOTROPY,v=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=ms(),this.name="",this.source=new sm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xp:e.x=e.x-Math.floor(e.x);break;case Ks:e.x=e.x<0?0:1;break;case yp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xp:e.y=e.y-Math.floor(e.y);break;case Ks:e.y=e.y<0?0:1;break;case yp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=jx;qn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const p=e.elements,g=p[0],v=p[4],m=p[8],y=p[1],M=p[5],b=p[9],R=p[2],S=p[6],x=p[10];if(Math.abs(v-y)<.01&&Math.abs(m-R)<.01&&Math.abs(b-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(m+R)<.1&&Math.abs(b+S)<.1&&Math.abs(g+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(g+1)/2,N=(M+1)/2,W=(x+1)/2,H=(v+y)/4,z=(m+R)/4,k=(b+S)/4;return P>N&&P>W?P<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(P),l=H/r,f=z/r):N>W?N<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(N),r=H/l,f=k/l):W<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(W),r=z/f,l=k/f),this.set(r,l,f,i),this}let L=Math.sqrt((S-b)*(S-b)+(m-R)*(m-R)+(y-v)*(y-v));return Math.abs(L)<.001&&(L=1),this.x=(S-b)/L,this.y=(m-R)/L,this.z=(y-v)/L,this.w=Math.acos((g+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this.w=ye(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this.w=ye(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zb extends er{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth?r.depth:1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:this.depth};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ta,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},r);const f=new qn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new sm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $s extends Zb{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class iy extends qn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kb extends qn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,h,d){let p=r[l+0],g=r[l+1],v=r[l+2],m=r[l+3];const y=f[h+0],M=f[h+1],b=f[h+2],R=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=y,e[i+1]=M,e[i+2]=b,e[i+3]=R;return}if(m!==R||p!==y||g!==M||v!==b){let S=1-d;const x=p*y+g*M+v*b+m*R,L=x>=0?1:-1,P=1-x*x;if(P>Number.EPSILON){const W=Math.sqrt(P),H=Math.atan2(W,x*L);S=Math.sin(S*H)/W,d=Math.sin(d*H)/W}const N=d*L;if(p=p*S+y*N,g=g*S+M*N,v=v*S+b*N,m=m*S+R*N,S===1-d){const W=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=W,g*=W,v*=W,m*=W}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,f,h){const d=r[l],p=r[l+1],g=r[l+2],v=r[l+3],m=f[h],y=f[h+1],M=f[h+2],b=f[h+3];return e[i]=d*b+v*m+p*M-g*y,e[i+1]=p*b+v*y+g*m-d*M,e[i+2]=g*b+v*M+d*y-p*m,e[i+3]=v*b-d*m-p*y-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),v=d(l/2),m=d(f/2),y=p(r/2),M=p(l/2),b=p(f/2);switch(h){case"XYZ":this._x=y*v*m+g*M*b,this._y=g*M*m-y*v*b,this._z=g*v*b+y*M*m,this._w=g*v*m-y*M*b;break;case"YXZ":this._x=y*v*m+g*M*b,this._y=g*M*m-y*v*b,this._z=g*v*b-y*M*m,this._w=g*v*m+y*M*b;break;case"ZXY":this._x=y*v*m-g*M*b,this._y=g*M*m+y*v*b,this._z=g*v*b+y*M*m,this._w=g*v*m-y*M*b;break;case"ZYX":this._x=y*v*m-g*M*b,this._y=g*M*m+y*v*b,this._z=g*v*b-y*M*m,this._w=g*v*m+y*M*b;break;case"YZX":this._x=y*v*m+g*M*b,this._y=g*M*m+y*v*b,this._z=g*v*b-y*M*m,this._w=g*v*m-y*M*b;break;case"XZY":this._x=y*v*m-g*M*b,this._y=g*M*m-y*v*b,this._z=g*v*b+y*M*m,this._w=g*v*m+y*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],m=i[10],y=r+d+m;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-g)*M,this._z=(h-l)*M}else if(r>d&&r>m){const M=2*Math.sqrt(1+r-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-r-m);this._w=(f-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-r-d);this._w=(h-l)/M,this._x=(f+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=r*v+h*d+l*g-f*p,this._y=l*v+h*p+f*d-r*g,this._z=f*v+h*g+r*p-l*d,this._w=h*v-r*d-l*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),m=Math.sin((1-i)*v)/g,y=Math.sin(i*v)/g;return this._w=h*m+this._w*y,this._x=r*m+this._x*y,this._y=l*m+this._y*y,this._z=f*m+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(e=0,i=0,r=0){tt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Fv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Fv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*r),v=2*(d*i-f*l),m=2*(f*r-h*i);return this.x=i+p*g+h*m-d*v,this.y=r+p*v+d*g-f*m,this.z=l+p*m+f*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-r*p,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ud.copy(this).projectOnVector(e),this.sub(Ud)}reflect(e){return this.sub(Ud.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ye(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ud=new tt,Fv=new tr;class wl{constructor(e=new tt(1/0,1/0,1/0),i=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Li.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Li.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Li.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Li):Li.fromBufferAttribute(f,h),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),tc.copy(r.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),ec.subVectors(this.max,pl),jr.subVectors(e.a,pl),Yr.subVectors(e.b,pl),qr.subVectors(e.c,pl),ss.subVectors(Yr,jr),rs.subVectors(qr,Yr),Gs.subVectors(jr,qr);let i=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Gs.z,Gs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Gs.z,0,-Gs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Gs.y,Gs.x,0];return!Ld(i,jr,Yr,qr,ec)||(i=[1,0,0,0,1,0,0,0,1],!Ld(i,jr,Yr,qr,ec))?!1:(nc.crossVectors(ss,rs),i=[nc.x,nc.y,nc.z],Ld(i,jr,Yr,qr,ec))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Sa=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Li=new tt,tc=new wl,jr=new tt,Yr=new tt,qr=new tt,ss=new tt,rs=new tt,Gs=new tt,pl=new tt,ec=new tt,nc=new tt,Vs=new tt;function Ld(o,e,i,r,l){for(let f=0,h=o.length-3;f<=h;f+=3){Vs.fromArray(o,f);const d=l.x*Math.abs(Vs.x)+l.y*Math.abs(Vs.y)+l.z*Math.abs(Vs.z),p=e.dot(Vs),g=i.dot(Vs),v=r.dot(Vs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const Qb=new wl,ml=new tt,Od=new tt;class jc{constructor(e=new tt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):Qb.setFromPoints(e).getCenter(r);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(ml,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(Od)),this.expandByPoint(ml.copy(e.center).sub(Od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ma=new tt,Pd=new tt,ic=new tt,os=new tt,zd=new tt,ac=new tt,Bd=new tt;class Yc{constructor(e=new tt,i=new tt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ma.copy(this.origin).addScaledVector(this.direction,i),Ma.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Pd.copy(e).add(i).multiplyScalar(.5),ic.copy(i).sub(e).normalize(),os.copy(this.origin).sub(Pd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(ic),d=os.dot(this.direction),p=-os.dot(ic),g=os.lengthSq(),v=Math.abs(1-h*h);let m,y,M,b;if(v>0)if(m=h*p-d,y=h*d-p,b=f*v,m>=0)if(y>=-b)if(y<=b){const R=1/v;m*=R,y*=R,M=m*(m+h*y+2*d)+y*(h*m+y+2*p)+g}else y=f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+g;else y=-f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+g;else y<=-b?(m=Math.max(0,-(-h*f+d)),y=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+y*(y+2*p)+g):y<=b?(m=0,y=Math.min(Math.max(-f,-p),f),M=y*(y+2*p)+g):(m=Math.max(0,-(h*f+d)),y=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+y*(y+2*p)+g);else y=h>0?-f:f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Pd).addScaledVector(ic,y),M}intersectSphere(e,i){Ma.subVectors(e.center,this.origin);const r=Ma.dot(this.direction),l=Ma.dot(Ma)-r*r,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,y=this.origin;return g>=0?(r=(e.min.x-y.x)*g,l=(e.max.x-y.x)*g):(r=(e.max.x-y.x)*g,l=(e.min.x-y.x)*g),v>=0?(f=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||f>l||((f>r||isNaN(r))&&(r=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-y.z)*m,p=(e.max.z-y.z)*m):(d=(e.max.z-y.z)*m,p=(e.min.z-y.z)*m),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Ma)!==null}intersectTriangle(e,i,r,l,f){zd.subVectors(i,e),ac.subVectors(r,e),Bd.crossVectors(zd,ac);let h=this.direction.dot(Bd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,e);const p=d*this.direction.dot(ac.crossVectors(os,ac));if(p<0)return null;const g=d*this.direction.dot(zd.cross(os));if(g<0||p+g>h)return null;const v=-d*os.dot(Bd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,i,r,l,f,h,d,p,g,v,m,y,M,b,R,S){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,p,g,v,m,y,M,b,R,S)}set(e,i,r,l,f,h,d,p,g,v,m,y,M,b,R,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=f,x[5]=h,x[9]=d,x[13]=p,x[2]=g,x[6]=v,x[10]=m,x[14]=y,x[3]=M,x[7]=b,x[11]=R,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/Wr.setFromMatrixColumn(e,0).length(),f=1/Wr.setFromMatrixColumn(e,1).length(),h=1/Wr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),g=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const y=h*v,M=h*m,b=d*v,R=d*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=M+b*g,i[5]=y-R*g,i[9]=-d*p,i[2]=R-y*g,i[6]=b+M*g,i[10]=h*p}else if(e.order==="YXZ"){const y=p*v,M=p*m,b=g*v,R=g*m;i[0]=y+R*d,i[4]=b*d-M,i[8]=h*g,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-b,i[6]=R+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*v,M=p*m,b=g*v,R=g*m;i[0]=y-R*d,i[4]=-h*m,i[8]=b+M*d,i[1]=M+b*d,i[5]=h*v,i[9]=R-y*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*v,M=h*m,b=d*v,R=d*m;i[0]=p*v,i[4]=b*g-M,i[8]=y*g+R,i[1]=p*m,i[5]=R*g+y,i[9]=M*g-b,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,M=h*g,b=d*p,R=d*g;i[0]=p*v,i[4]=R-y*m,i[8]=b*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=M*m+b,i[10]=y-R*m}else if(e.order==="XZY"){const y=h*p,M=h*g,b=d*p,R=d*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=y*m+R,i[5]=h*v,i[9]=M*m-b,i[2]=b*m-M,i[6]=d*v,i[10]=R*m+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jb,e,$b)}lookAt(e,i,r){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),ls.crossVectors(r,ci),ls.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),ls.crossVectors(r,ci)),ls.normalize(),sc.crossVectors(ci,ls),l[0]=ls.x,l[4]=sc.x,l[8]=ci.x,l[1]=ls.y,l[5]=sc.y,l[9]=ci.y,l[2]=ls.z,l[6]=sc.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],v=r[1],m=r[5],y=r[9],M=r[13],b=r[2],R=r[6],S=r[10],x=r[14],L=r[3],P=r[7],N=r[11],W=r[15],H=l[0],z=l[4],k=l[8],D=l[12],w=l[1],V=l[5],ct=l[9],ot=l[13],xt=l[2],pt=l[6],q=l[10],st=l[14],Q=l[3],Mt=l[7],Et=l[11],I=l[15];return f[0]=h*H+d*w+p*xt+g*Q,f[4]=h*z+d*V+p*pt+g*Mt,f[8]=h*k+d*ct+p*q+g*Et,f[12]=h*D+d*ot+p*st+g*I,f[1]=v*H+m*w+y*xt+M*Q,f[5]=v*z+m*V+y*pt+M*Mt,f[9]=v*k+m*ct+y*q+M*Et,f[13]=v*D+m*ot+y*st+M*I,f[2]=b*H+R*w+S*xt+x*Q,f[6]=b*z+R*V+S*pt+x*Mt,f[10]=b*k+R*ct+S*q+x*Et,f[14]=b*D+R*ot+S*st+x*I,f[3]=L*H+P*w+N*xt+W*Q,f[7]=L*z+P*V+N*pt+W*Mt,f[11]=L*k+P*ct+N*q+W*Et,f[15]=L*D+P*ot+N*st+W*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],m=e[6],y=e[10],M=e[14],b=e[3],R=e[7],S=e[11],x=e[15];return b*(+f*p*m-l*g*m-f*d*y+r*g*y+l*d*M-r*p*M)+R*(+i*p*M-i*g*y+f*h*y-l*h*M+l*g*v-f*p*v)+S*(+i*g*m-i*d*M-f*h*m+r*h*M+f*d*v-r*g*v)+x*(-l*d*v-i*p*m+i*d*y+l*h*m-r*h*y+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=e[9],y=e[10],M=e[11],b=e[12],R=e[13],S=e[14],x=e[15],L=m*S*g-R*y*g+R*p*M-d*S*M-m*p*x+d*y*x,P=b*y*g-v*S*g-b*p*M+h*S*M+v*p*x-h*y*x,N=v*R*g-b*m*g+b*d*M-h*R*M-v*d*x+h*m*x,W=b*m*p-v*R*p-b*d*y+h*R*y+v*d*S-h*m*S,H=i*L+r*P+l*N+f*W;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/H;return e[0]=L*z,e[1]=(R*y*f-m*S*f-R*l*M+r*S*M+m*l*x-r*y*x)*z,e[2]=(d*S*f-R*p*f+R*l*g-r*S*g-d*l*x+r*p*x)*z,e[3]=(m*p*f-d*y*f-m*l*g+r*y*g+d*l*M-r*p*M)*z,e[4]=P*z,e[5]=(v*S*f-b*y*f+b*l*M-i*S*M-v*l*x+i*y*x)*z,e[6]=(b*p*f-h*S*f-b*l*g+i*S*g+h*l*x-i*p*x)*z,e[7]=(h*y*f-v*p*f+v*l*g-i*y*g-h*l*M+i*p*M)*z,e[8]=N*z,e[9]=(b*m*f-v*R*f-b*r*M+i*R*M+v*r*x-i*m*x)*z,e[10]=(h*R*f-b*d*f+b*r*g-i*R*g-h*r*x+i*d*x)*z,e[11]=(v*d*f-h*m*f-v*r*g+i*m*g+h*r*M-i*d*M)*z,e[12]=W*z,e[13]=(v*R*l-b*m*l+b*r*y-i*R*y-v*r*S+i*m*S)*z,e[14]=(b*d*l-h*R*l-b*r*p+i*R*p+h*r*S-i*d*S)*z,e[15]=(h*m*l-v*d*l+v*r*p-i*m*p-h*r*y+i*d*y)*z,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,h=e.x,d=e.y,p=e.z,g=f*h,v=f*d;return this.set(g*h+r,g*d-l*p,g*p+l*d,0,g*d+l*p,v*d+r,v*p-l*h,0,g*p-l*d,v*p+l*h,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,h){return this.set(1,r,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,v=h+h,m=d+d,y=f*g,M=f*v,b=f*m,R=h*v,S=h*m,x=d*m,L=p*g,P=p*v,N=p*m,W=r.x,H=r.y,z=r.z;return l[0]=(1-(R+x))*W,l[1]=(M+N)*W,l[2]=(b-P)*W,l[3]=0,l[4]=(M-N)*H,l[5]=(1-(y+x))*H,l[6]=(S+L)*H,l[7]=0,l[8]=(b+P)*z,l[9]=(S-L)*z,l[10]=(1-(y+R))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=Wr.set(l[0],l[1],l[2]).length();const h=Wr.set(l[4],l[5],l[6]).length(),d=Wr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Oi.copy(this);const g=1/f,v=1/h,m=1/d;return Oi.elements[0]*=g,Oi.elements[1]*=g,Oi.elements[2]*=g,Oi.elements[4]*=v,Oi.elements[5]*=v,Oi.elements[6]*=v,Oi.elements[8]*=m,Oi.elements[9]*=m,Oi.elements[10]*=m,i.setFromRotationMatrix(Oi),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,l,f,h,d=wa){const p=this.elements,g=2*f/(i-e),v=2*f/(r-l),m=(i+e)/(i-e),y=(r+l)/(r-l);let M,b;if(d===wa)M=-(h+f)/(h-f),b=-2*h*f/(h-f);else if(d===Ic)M=-h/(h-f),b=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,f,h,d=wa){const p=this.elements,g=1/(i-e),v=1/(r-l),m=1/(h-f),y=(i+e)*g,M=(r+l)*v;let b,R;if(d===wa)b=(h+f)*m,R=-2*m;else if(d===Ic)b=f*m,R=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=R,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Wr=new tt,Oi=new Qe,Jb=new tt(0,0,0),$b=new tt(1,1,1),ls=new tt,sc=new tt,ci=new tt,Hv=new Qe,Gv=new tr;class na{constructor(e=0,i=0,r=0,l=na.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],g=l[5],v=l[9],m=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(y,g),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(ye(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-ye(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Hv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Gv.setFromEuler(this),this.setFromQuaternion(Gv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}na.DEFAULT_ORDER="XYZ";class rm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tT=0;const Vv=new tt,Zr=new tr,Ea=new Qe,rc=new tt,_l=new tt,eT=new tt,nT=new tr,kv=new tt(1,0,0),Xv=new tt(0,1,0),jv=new tt(0,0,1),Yv={type:"added"},iT={type:"removed"},Kr={type:"childadded",child:null},Id={type:"childremoved",child:null};class An extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tT++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new tt,i=new na,r=new tr,l=new tt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Qe},normalMatrix:{value:new de}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(kv,e)}rotateY(e){return this.rotateOnAxis(Xv,e)}rotateZ(e){return this.rotateOnAxis(jv,e)}translateOnAxis(e,i){return Vv.copy(e).applyQuaternion(this.quaternion),this.position.add(Vv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(kv,e)}translateY(e){return this.translateOnAxis(Xv,e)}translateZ(e){return this.translateOnAxis(jv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ea.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?rc.copy(e):rc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ea.lookAt(_l,rc,this.up):Ea.lookAt(rc,_l,this.up),this.quaternion.setFromRotationMatrix(Ea),l&&(Ea.extractRotation(l.matrixWorld),Zr.setFromRotationMatrix(Ea),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yv),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(iT),Id.child=e,this.dispatchEvent(Id),Id.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ea.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ea.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ea),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yv),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,eT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,nT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?{min:d.boundingBox.min.toArray(),max:d.boundingBox.max.toArray()}:void 0,boundingSphere:d.boundingSphere?{radius:d.boundingSphere.radius,center:d.boundingSphere.center.toArray()}:void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),m=h(e.shapes),y=h(e.skeletons),M=h(e.animations),b=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=l,r;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}An.DEFAULT_UP=new tt(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new tt,ba=new tt,Fd=new tt,Ta=new tt,Qr=new tt,Jr=new tt,qv=new tt,Hd=new tt,Gd=new tt,Vd=new tt,kd=new sn,Xd=new sn,jd=new sn;class hi{constructor(e=new tt,i=new tt,r=new tt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Pi.subVectors(e,i),l.cross(Pi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Pi.subVectors(l,i),ba.subVectors(r,i),Fd.subVectors(e,i);const h=Pi.dot(Pi),d=Pi.dot(ba),p=Pi.dot(Fd),g=ba.dot(ba),v=ba.dot(Fd),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const y=1/m,M=(g*p-d*v)*y,b=(h*v-d*p)*y;return f.set(1-M-b,b,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ta)===null?!1:Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(e,i,r,l,f,h,d,p){return this.getBarycoord(e,i,r,l,Ta)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ta.x),p.addScaledVector(h,Ta.y),p.addScaledVector(d,Ta.z),p)}static getInterpolatedAttribute(e,i,r,l,f,h){return kd.setScalar(0),Xd.setScalar(0),jd.setScalar(0),kd.fromBufferAttribute(e,i),Xd.fromBufferAttribute(e,r),jd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(kd,f.x),h.addScaledVector(Xd,f.y),h.addScaledVector(jd,f.z),h}static isFrontFacing(e,i,r,l){return Pi.subVectors(r,i),ba.subVectors(e,i),Pi.cross(ba).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),Pi.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return hi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return hi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let h,d;Qr.subVectors(l,r),Jr.subVectors(f,r),Hd.subVectors(e,r);const p=Qr.dot(Hd),g=Jr.dot(Hd);if(p<=0&&g<=0)return i.copy(r);Gd.subVectors(e,l);const v=Qr.dot(Gd),m=Jr.dot(Gd);if(v>=0&&m<=v)return i.copy(l);const y=p*m-v*g;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(Qr,h);Vd.subVectors(e,f);const M=Qr.dot(Vd),b=Jr.dot(Vd);if(b>=0&&M<=b)return i.copy(f);const R=M*g-p*b;if(R<=0&&g>=0&&b<=0)return d=g/(g-b),i.copy(r).addScaledVector(Jr,d);const S=v*b-M*m;if(S<=0&&m-v>=0&&M-b>=0)return qv.subVectors(f,l),d=(m-v)/(m-v+(M-b)),i.copy(l).addScaledVector(qv,d);const x=1/(S+R+y);return h=R*x,d=y*x,i.copy(r).addScaledVector(Qr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ay={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Yd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Te{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Ue.workingColorSpace){if(e=Fb(e,1),i=ye(i,0,1),r=ye(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Yd(h,f,e+1/3),this.g=Yd(h,f,e),this.b=Yd(h,f,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=Ti){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ti){const r=ay[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return Ue.fromWorkingColorSpace(Hn.copy(this),e),Math.round(ye(Hn.r*255,0,255))*65536+Math.round(ye(Hn.g*255,0,255))*256+Math.round(ye(Hn.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Hn.copy(this),i);const r=Hn.r,l=Hn.g,f=Hn.b,h=Math.max(r,l,f),d=Math.min(r,l,f);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case r:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-r)/m+2;break;case f:p=(r-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Ti){Ue.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,r=Hn.g,l=Hn.b;return e!==Ti?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(us),this.setHSL(us.h+e,us.s+i,us.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(us),e.getHSL(oc);const r=wd(us.h,oc.h,i),l=wd(us.s,oc.s,i),f=wd(us.l,oc.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Te;Te.NAMES=ay;let aT=0;class nr extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aT++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=fo,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lp,this.blendDst=up,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ov,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(r.blending=this.blending),this.side!==_s&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==lp&&(r.blendSrc=this.blendSrc),this.blendDst!==up&&(r.blendDst=this.blendDst),this.blendEquation!==Ws&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ov&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class om extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.combine=Xx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new tt,lc=new se;let sT=0;class Fi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=qp,this.updateRanges=[],this.gpuType=Ca,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)lc.fromBufferAttribute(this,i),lc.applyMatrix3(e),this.setXY(i,lc.x,lc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=$i(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Ge(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=$i(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=$i(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=$i(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=$i(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array),l=Ge(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array),l=Ge(l,this.array),f=Ge(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qp&&(e.usage=this.usage),e}}class sy extends Fi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ry extends Fi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Wn extends Fi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let rT=0;const Ei=new Qe,qd=new An,$r=new tt,fi=new wl,gl=new wl,Tn=new tt;class di extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rT++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ny(e)?ry:sy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new de().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,r){return Ei.makeTranslation(e,i,r),this.applyMatrix4(Ei),this}scale(e,i,r){return Ei.makeScale(e,i,r),this.applyMatrix4(Ei),this}lookAt(e){return qd.lookAt(e),qd.updateMatrix(),this.applyMatrix4(qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Wn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(e){const r=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];gl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(fi.min,gl.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,gl.max),fi.expandByPoint(Tn)):(fi.expandByPoint(gl.min),fi.expandByPoint(gl.max))}fi.getCenter(r);let l=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)Tn.fromBufferAttribute(d,g),p&&($r.fromBufferAttribute(e,g),Tn.add($r)),l=Math.max(l,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let k=0;k<r.count;k++)d[k]=new tt,p[k]=new tt;const g=new tt,v=new tt,m=new tt,y=new se,M=new se,b=new se,R=new tt,S=new tt;function x(k,D,w){g.fromBufferAttribute(r,k),v.fromBufferAttribute(r,D),m.fromBufferAttribute(r,w),y.fromBufferAttribute(f,k),M.fromBufferAttribute(f,D),b.fromBufferAttribute(f,w),v.sub(g),m.sub(g),M.sub(y),b.sub(y);const V=1/(M.x*b.y-b.x*M.y);isFinite(V)&&(R.copy(v).multiplyScalar(b.y).addScaledVector(m,-M.y).multiplyScalar(V),S.copy(m).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(V),d[k].add(R),d[D].add(R),d[w].add(R),p[k].add(S),p[D].add(S),p[w].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let k=0,D=L.length;k<D;++k){const w=L[k],V=w.start,ct=w.count;for(let ot=V,xt=V+ct;ot<xt;ot+=3)x(e.getX(ot+0),e.getX(ot+1),e.getX(ot+2))}const P=new tt,N=new tt,W=new tt,H=new tt;function z(k){W.fromBufferAttribute(l,k),H.copy(W);const D=d[k];P.copy(D),P.sub(W.multiplyScalar(W.dot(D))).normalize(),N.crossVectors(H,D);const V=N.dot(p[k])<0?-1:1;h.setXYZW(k,P.x,P.y,P.z,V)}for(let k=0,D=L.length;k<D;++k){const w=L[k],V=w.start,ct=w.count;for(let ot=V,xt=V+ct;ot<xt;ot+=3)z(e.getX(ot+0)),z(e.getX(ot+1)),z(e.getX(ot+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Fi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const l=new tt,f=new tt,h=new tt,d=new tt,p=new tt,g=new tt,v=new tt,m=new tt;if(e)for(let y=0,M=e.count;y<M;y+=3){const b=e.getX(y+0),R=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,S),d.add(v),p.add(v),g.add(v),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(R,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,m=d.normalized,y=new g.constructor(p.length*v);let M=0,b=0;for(let R=0,S=p.length;R<S;R++){d.isInterleavedBufferAttribute?M=p[R]*d.data.stride+d.offset:M=p[R]*v;for(let x=0;x<v;x++)y[b++]=g[M++]}return new Fi(y,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new di,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,r);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let v=0,m=g.length;v<m;v++){const y=g[v],M=e(y,r);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,y=g.length;m<y;m++){const M=g[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],m=f[g];for(let y=0,M=m.length;y<M;y++)v.push(m[y].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wv=new Qe,ks=new Yc,uc=new jc,Zv=new tt,cc=new tt,fc=new tt,hc=new tt,Wd=new tt,dc=new tt,Kv=new tt,pc=new tt;class Bi extends An{constructor(e=new di,i=new om){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){dc.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=d[p],m=f[p];v!==0&&(Wd.fromBufferAttribute(m,e),h?dc.addScaledVector(Wd,v):dc.addScaledVector(Wd.sub(i),v))}i.add(dc)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),uc.copy(r.boundingSphere),uc.applyMatrix4(f),ks.copy(e.ray).recast(e.near),!(uc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(uc,Zv)===null||ks.origin.distanceToSquared(Zv)>(e.far-e.near)**2))&&(Wv.copy(f).invert(),ks.copy(e.ray).applyMatrix4(Wv),!(r.boundingBox!==null&&ks.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,ks)))}_computeIntersections(e,i,r){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,y=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,R=y.length;b<R;b++){const S=y[b],x=h[S.materialIndex],L=Math.max(S.start,M.start),P=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let N=L,W=P;N<W;N+=3){const H=d.getX(N),z=d.getX(N+1),k=d.getX(N+2);l=mc(this,x,e,r,g,v,m,H,z,k),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let S=b,x=R;S<x;S+=3){const L=d.getX(S),P=d.getX(S+1),N=d.getX(S+2);l=mc(this,h,e,r,g,v,m,L,P,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,R=y.length;b<R;b++){const S=y[b],x=h[S.materialIndex],L=Math.max(S.start,M.start),P=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let N=L,W=P;N<W;N+=3){const H=N,z=N+1,k=N+2;l=mc(this,x,e,r,g,v,m,H,z,k),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),R=Math.min(p.count,M.start+M.count);for(let S=b,x=R;S<x;S+=3){const L=S,P=S+1,N=S+2;l=mc(this,h,e,r,g,v,m,L,P,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function oT(o,e,i,r,l,f,h,d){let p;if(e.side===ei?p=r.intersectTriangle(h,f,l,!0,d):p=r.intersectTriangle(l,f,h,e.side===_s,d),p===null)return null;pc.copy(d),pc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(pc);return g<i.near||g>i.far?null:{distance:g,point:pc.clone(),object:o}}function mc(o,e,i,r,l,f,h,d,p,g){o.getVertexPosition(d,cc),o.getVertexPosition(p,fc),o.getVertexPosition(g,hc);const v=oT(o,e,i,r,cc,fc,hc,Kv);if(v){const m=new tt;hi.getBarycoord(Kv,cc,fc,hc,m),l&&(v.uv=hi.getInterpolatedAttribute(l,d,p,g,m,new se)),f&&(v.uv1=hi.getInterpolatedAttribute(f,d,p,g,m,new se)),h&&(v.normal=hi.getInterpolatedAttribute(h,d,p,g,m,new tt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:g,normal:new tt,materialIndex:0};hi.getNormal(cc,fc,hc,y.normal),v.face=y,v.barycoord=m}return v}class xo extends di{constructor(e=1,i=1,r=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],v=[],m=[];let y=0,M=0;b("z","y","x",-1,-1,r,i,e,h,f,0),b("z","y","x",1,-1,r,i,-e,h,f,1),b("x","z","y",1,1,e,r,i,l,h,2),b("x","z","y",1,-1,e,r,-i,l,h,3),b("x","y","z",1,-1,e,i,r,l,f,4),b("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(p),this.setAttribute("position",new Wn(g,3)),this.setAttribute("normal",new Wn(v,3)),this.setAttribute("uv",new Wn(m,2));function b(R,S,x,L,P,N,W,H,z,k,D){const w=N/z,V=W/k,ct=N/2,ot=W/2,xt=H/2,pt=z+1,q=k+1;let st=0,Q=0;const Mt=new tt;for(let Et=0;Et<q;Et++){const I=Et*V-ot;for(let ut=0;ut<pt;ut++){const yt=ut*w-ct;Mt[R]=yt*L,Mt[S]=I*P,Mt[x]=xt,g.push(Mt.x,Mt.y,Mt.z),Mt[R]=0,Mt[S]=0,Mt[x]=H>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),m.push(ut/z),m.push(1-Et/k),st+=1}}for(let Et=0;Et<k;Et++)for(let I=0;I<z;I++){const ut=y+I+pt*Et,yt=y+I+pt*(Et+1),A=y+(I+1)+pt*(Et+1),j=y+(I+1)+pt*Et;p.push(ut,yt,j),p.push(yt,A,j),Q+=6}d.addGroup(M,Q,D),M+=Q,y+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const r=vo(o[i]);for(const l in r)e[l]=r[l]}return e}function lT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function oy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const uT={clone:vo,merge:Yn};var cT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gs extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cT,this.fragmentShader=fT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=lT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class ly extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=wa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new tt,Qv=new se,Jv=new se;class Ai extends ly{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Wp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wp*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,i){return this.getViewBounds(e,Qv,Jv),i.subVectors(Jv,Qv)}setViewOffset(e,i,r,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(El*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*r/g,l*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class hT extends An{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ai(to,eo,e,i);l.layers=this.layers,this.add(l);const f=new Ai(to,eo,e,i);f.layers=this.layers,this.add(f);const h=new Ai(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new Ai(to,eo,e,i);d.layers=this.layers,this.add(d);const p=new Ai(to,eo,e,i);p.layers=this.layers,this.add(p);const g=new Ai(to,eo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===wa)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ic)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,v]=this.children,m=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,y,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class uy extends qn{constructor(e=[],i=mo,r,l,f,h,d,p,g,v){super(e,i,r,l,f,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dT extends $s{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new uy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ta}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new xo(5,5,5),f=new gs({name:"CubemapFromEquirect",uniforms:vo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ei,blending:ds});f.uniforms.tEquirect.value=i;const h=new Bi(l,f),d=i.minFilter;return i.minFilter===Qs&&(i.minFilter=ta),new hT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(f)}}class _c extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pT={type:"move"};class Zd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _c,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _c,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _c,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,r),x=this._getHandJoint(g,R);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],y=v.position.distanceTo(m.position),M=.02,b=.005;g.inputState.pinching&&y>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&y<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(pT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new _c;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class mT extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new na,this.environmentIntensity=1,this.environmentRotation=new na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class _T{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=qp,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,r){e*=this.stride,r*=i.stride;for(let l=0,f=this.stride;l<f;l++)this.array[e+l]=i.array[r+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jn=new tt;class Hc{constructor(e,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)jn.fromBufferAttribute(this,i),jn.applyMatrix4(e),this.setXYZ(i,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)jn.fromBufferAttribute(this,i),jn.applyNormalMatrix(e),this.setXYZ(i,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)jn.fromBufferAttribute(this,i),jn.transformDirection(e),this.setXYZ(i,jn.x,jn.y,jn.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=$i(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Ge(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=$i(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=$i(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=$i(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=$i(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array),l=Ge(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),r=Ge(r,this.array),l=Ge(l,this.array),f=Ge(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return new Fi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Hc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cy extends nr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let no;const vl=new tt,io=new tt,ao=new tt,so=new se,xl=new se,fy=new Qe,gc=new tt,yl=new tt,vc=new tt,$v=new se,Kd=new se,tx=new se;class gT extends An{constructor(e=new cy){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new di;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new _T(i,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Hc(r,3,0,!1)),no.setAttribute("uv",new Hc(r,2,3,!1))}this.geometry=no,this.material=e,this.center=new se(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),fy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-ao.z);const r=this.material.rotation;let l,f;r!==0&&(f=Math.cos(r),l=Math.sin(r));const h=this.center;xc(gc.set(-.5,-.5,0),ao,h,io,l,f),xc(yl.set(.5,-.5,0),ao,h,io,l,f),xc(vc.set(.5,.5,0),ao,h,io,l,f),$v.set(0,0),Kd.set(1,0),tx.set(1,1);let d=e.ray.intersectTriangle(gc,yl,vc,!1,vl);if(d===null&&(xc(yl.set(-.5,.5,0),ao,h,io,l,f),Kd.set(0,1),d=e.ray.intersectTriangle(gc,vc,yl,!1,vl),d===null))return;const p=e.ray.origin.distanceTo(vl);p<e.near||p>e.far||i.push({distance:p,point:vl.clone(),uv:hi.getInterpolation(vl,gc,yl,vc,$v,Kd,tx,new se),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function xc(o,e,i,r,l,f){so.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(xl.x=f*so.x-l*so.y,xl.y=l*so.x+f*so.y):xl.copy(so),o.copy(e),o.x+=xl.x,o.y+=xl.y,o.applyMatrix4(fy)}const Qd=new tt,vT=new tt,xT=new de;class fs{constructor(e=new tt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Qd.subVectors(r,i).cross(vT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Qd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||xT.getNormalMatrix(e),l=this.coplanarPoint(Qd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xs=new jc,yc=new tt;class lm{constructor(e=new fs,i=new fs,r=new fs,l=new fs,f=new fs,h=new fs){this.planes=[e,i,r,l,f,h]}set(e,i,r,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=wa){const r=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],g=l[4],v=l[5],m=l[6],y=l[7],M=l[8],b=l[9],R=l[10],S=l[11],x=l[12],L=l[13],P=l[14],N=l[15];if(r[0].setComponents(p-f,y-g,S-M,N-x).normalize(),r[1].setComponents(p+f,y+g,S+M,N+x).normalize(),r[2].setComponents(p+h,y+v,S+b,N+L).normalize(),r[3].setComponents(p-h,y-v,S-b,N-L).normalize(),r[4].setComponents(p-d,y-m,S-R,N-P).normalize(),i===wa)r[5].setComponents(p+d,y+m,S+R,N+P).normalize();else if(i===Ic)r[5].setComponents(d,m,R,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(yc.x=l.normal.x>0?e.max.x:e.min.x,yc.y=l.normal.y>0?e.max.y:e.min.y,yc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gc extends nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vc=new tt,kc=new tt,ex=new Qe,Sl=new Yc,Sc=new jc,Jd=new tt,nx=new tt;class hy extends An{constructor(e=new di,i=new Gc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,f=i.count;l<f;l++)Vc.fromBufferAttribute(i,l-1),kc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Vc.distanceTo(kc);e.setAttribute("lineDistance",new Wn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Sc.copy(r.boundingSphere),Sc.applyMatrix4(l),Sc.radius+=f,e.ray.intersectsSphere(Sc)===!1)return;ex.copy(l).invert(),Sl.copy(e.ray).applyMatrix4(ex);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,v=r.index,y=r.attributes.position;if(v!==null){const M=Math.max(0,h.start),b=Math.min(v.count,h.start+h.count);for(let R=M,S=b-1;R<S;R+=g){const x=v.getX(R),L=v.getX(R+1),P=Mc(this,e,Sl,p,x,L,R);P&&i.push(P)}if(this.isLineLoop){const R=v.getX(b-1),S=v.getX(M),x=Mc(this,e,Sl,p,R,S,b-1);x&&i.push(x)}}else{const M=Math.max(0,h.start),b=Math.min(y.count,h.start+h.count);for(let R=M,S=b-1;R<S;R+=g){const x=Mc(this,e,Sl,p,R,R+1,R);x&&i.push(x)}if(this.isLineLoop){const R=Mc(this,e,Sl,p,b-1,M,b-1);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Mc(o,e,i,r,l,f,h){const d=o.geometry.attributes.position;if(Vc.fromBufferAttribute(d,l),kc.fromBufferAttribute(d,f),i.distanceSqToSegment(Vc,kc,Jd,nx)>r)return;Jd.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(Jd);if(!(g<e.near||g>e.far))return{distance:g,point:nx.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const ix=new tt,ax=new tt;class dy extends hy{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,f=i.count;l<f;l+=2)ix.fromBufferAttribute(i,l),ax.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+ix.distanceTo(ax);e.setAttribute("lineDistance",new Wn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yT extends qn{constructor(e,i,r,l,f,h,d,p,g){super(e,i,r,l,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class py extends qn{constructor(e,i,r=Js,l,f,h,d=Ii,p=Ii,g,v=Al){if(v!==Al&&v!==Rl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,f,h,d,p,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Ec=new tt,bc=new tt,$d=new tt,Tc=new hi;class ST extends di{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),f=Math.cos(El*i),h=e.getIndex(),d=e.getAttribute("position"),p=h?h.count:d.count,g=[0,0,0],v=["a","b","c"],m=new Array(3),y={},M=[];for(let b=0;b<p;b+=3){h?(g[0]=h.getX(b),g[1]=h.getX(b+1),g[2]=h.getX(b+2)):(g[0]=b,g[1]=b+1,g[2]=b+2);const{a:R,b:S,c:x}=Tc;if(R.fromBufferAttribute(d,g[0]),S.fromBufferAttribute(d,g[1]),x.fromBufferAttribute(d,g[2]),Tc.getNormal($d),m[0]=`${Math.round(R.x*l)},${Math.round(R.y*l)},${Math.round(R.z*l)}`,m[1]=`${Math.round(S.x*l)},${Math.round(S.y*l)},${Math.round(S.z*l)}`,m[2]=`${Math.round(x.x*l)},${Math.round(x.y*l)},${Math.round(x.z*l)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let L=0;L<3;L++){const P=(L+1)%3,N=m[L],W=m[P],H=Tc[v[L]],z=Tc[v[P]],k=`${N}_${W}`,D=`${W}_${N}`;D in y&&y[D]?($d.dot(y[D].normal)<=f&&(M.push(H.x,H.y,H.z),M.push(z.x,z.y,z.z)),y[D]=null):k in y||(y[k]={index0:g[L],index1:g[P],normal:$d.clone()})}}for(const b in y)if(y[b]){const{index0:R,index1:S}=y[b];Ec.fromBufferAttribute(d,R),bc.fromBufferAttribute(d,S),M.push(Ec.x,Ec.y,Ec.z),M.push(bc.x,bc.y,bc.z)}this.setAttribute("position",new Wn(M,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class qc extends di{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(r),p=Math.floor(l),g=d+1,v=p+1,m=e/d,y=i/p,M=[],b=[],R=[],S=[];for(let x=0;x<v;x++){const L=x*y-h;for(let P=0;P<g;P++){const N=P*m-f;b.push(N,-L,0),R.push(0,0,1),S.push(P/d),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let L=0;L<d;L++){const P=L+g*x,N=L+g*(x+1),W=L+1+g*(x+1),H=L+1+g*x;M.push(P,N,H),M.push(N,W,H)}this.setIndex(M),this.setAttribute("position",new Wn(b,3)),this.setAttribute("normal",new Wn(R,3)),this.setAttribute("uv",new Wn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qc(e.width,e.height,e.widthSegments,e.heightSegments)}}class um extends di{constructor(e=1,i=32,r=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let g=0;const v=[],m=new tt,y=new tt,M=[],b=[],R=[],S=[];for(let x=0;x<=r;x++){const L=[],P=x/r;let N=0;x===0&&h===0?N=.5/i:x===r&&p===Math.PI&&(N=-.5/i);for(let W=0;W<=i;W++){const H=W/i;m.x=-e*Math.cos(l+H*f)*Math.sin(h+P*d),m.y=e*Math.cos(h+P*d),m.z=e*Math.sin(l+H*f)*Math.sin(h+P*d),b.push(m.x,m.y,m.z),y.copy(m).normalize(),R.push(y.x,y.y,y.z),S.push(H+N,1-P),L.push(g++)}v.push(L)}for(let x=0;x<r;x++)for(let L=0;L<i;L++){const P=v[x][L+1],N=v[x][L],W=v[x+1][L],H=v[x+1][L+1];(x!==0||h>0)&&M.push(P,N,H),(x!==r-1||p<Math.PI)&&M.push(N,W,H)}this.setIndex(M),this.setAttribute("position",new Wn(b,3)),this.setAttribute("normal",new Wn(R,3)),this.setAttribute("uv",new Wn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class MT extends nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ty,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ET extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bT extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class my extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const tp=new Qe,sx=new tt,rx=new tt;class TT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=ea,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lm,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;sx.setFromMatrixPosition(e.matrixWorld),i.position.copy(sx),rx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(rx),i.updateMatrixWorld(),tp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tp),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(tp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class _y extends ly{constructor(e=-1,i=1,r=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class AT extends TT{constructor(){super(new _y(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class RT extends my{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new AT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class CT extends my{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class wT extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ox=new Qe;class DT{constructor(e,i,r=0,l=1/0){this.ray=new Yc(e,i),this.near=r,this.far=l,this.camera=null,this.layers=new rm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ox.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ox),this}intersectObject(e,i=!0,r=[]){return Zp(e,this,r,i),r.sort(lx),r}intersectObjects(e,i=!0,r=[]){for(let l=0,f=e.length;l<f;l++)Zp(e[l],this,r,i);return r.sort(lx),r}}function lx(o,e){return o.distance-e.distance}function Zp(o,e,i,r){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&r===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Zp(f[h],e,i,!0)}}class ux{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(ye(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NT extends dy{constructor(e=10,i=10,r=4473924,l=8947848){r=new Te(r),l=new Te(l);const f=i/2,h=e/i,d=e/2,p=[],g=[];for(let y=0,M=0,b=-d;y<=i;y++,b+=h){p.push(-d,0,b,d,0,b),p.push(b,0,-d,b,0,d);const R=y===f?r:l;R.toArray(g,M),M+=3,R.toArray(g,M),M+=3,R.toArray(g,M),M+=3,R.toArray(g,M),M+=3}const v=new di;v.setAttribute("position",new Wn(p,3)),v.setAttribute("color",new Wn(g,3));const m=new Gc({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class UT extends er{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function cx(o,e,i,r){const l=LT(r);switch(i){case Zx:return o*e;case Qx:return o*e/l.components*l.byteLength;case nm:return o*e/l.components*l.byteLength;case Jx:return o*e*2/l.components*l.byteLength;case im:return o*e*2/l.components*l.byteLength;case Kx:return o*e*3/l.components*l.byteLength;case zi:return o*e*4/l.components*l.byteLength;case am:return o*e*4/l.components*l.byteLength;case Dc:case Nc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mp:case bp:return Math.max(o,16)*Math.max(e,8)/4;case Sp:case Ep:return Math.max(o,8)*Math.max(e,8)/2;case Tp:case Ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Rp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Cp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case wp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Dp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Up:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Lp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Op:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Pp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Bp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Ip:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Fp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Hp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Gp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Oc:case Vp:case kp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case $x:case Xp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case jp:case Yp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function LT(o){switch(o){case ea:case Yx:return{byteLength:1,components:1};case bl:case qx:case Cl:return{byteLength:2,components:1};case tm:case em:return{byteLength:2,components:4};case Js:case $p:case Ca:return{byteLength:4,components:1};case Wx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gy(){let o=null,e=!1,i=null,r=null;function l(f,h){i(f,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function OT(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,m=g.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:y,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,p,g){const v=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,b)=>M.start-b.start);let y=0;for(let M=1;M<m.length;M++){const b=m[y],R=m[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++y,m[y]=R)}m.length=y+1;for(let M=0,b=m.length;M<b;M++){const R=m[M];o.bufferSubData(g,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:l,remove:f,update:h}}var PT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zT=`#ifdef USE_ALPHAHASH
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
#endif`,BT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,IT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GT=`#ifdef USE_AOMAP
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
#endif`,VT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kT=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,XT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WT=`#ifdef USE_IRIDESCENCE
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
#endif`,ZT=`#ifdef USE_BUMPMAP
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
#endif`,KT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,a1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,s1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,r1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,v1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,E1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,R1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,C1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,L1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,O1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X1=`#if defined( USE_POINTS_UV )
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
#endif`,j1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`#ifdef USE_MORPHTARGETS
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
#endif`,Q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iA=`#ifdef USE_NORMALMAP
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
#endif`,aA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_A=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,vA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,xA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,yA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SA=`#ifdef USE_SKINNING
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
#endif`,MA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EA=`#ifdef USE_SKINNING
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
#endif`,bA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CA=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wA=`#ifdef USE_TRANSMISSION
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
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const OA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PA=`uniform sampler2D t2D;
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
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`#include <common>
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
}`,GA=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,VA=`#define DISTANCE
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
}`,kA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,XA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YA=`uniform float scale;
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
}`,qA=`uniform vec3 diffuse;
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
}`,WA=`#include <common>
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
}`,ZA=`uniform vec3 diffuse;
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
}`,KA=`#define LAMBERT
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
}`,QA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,JA=`#define MATCAP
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
}`,$A=`#define MATCAP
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
}`,tR=`#define NORMAL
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
}`,eR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nR=`#define PHONG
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
}`,iR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,aR=`#define STANDARD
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
}`,sR=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,rR=`#define TOON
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
}`,oR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lR=`uniform float size;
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
}`,uR=`uniform vec3 diffuse;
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
}`,cR=`#include <common>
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
}`,fR=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hR=`uniform float rotation;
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
}`,dR=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:PT,alphahash_pars_fragment:zT,alphamap_fragment:BT,alphamap_pars_fragment:IT,alphatest_fragment:FT,alphatest_pars_fragment:HT,aomap_fragment:GT,aomap_pars_fragment:VT,batching_pars_vertex:kT,batching_vertex:XT,begin_vertex:jT,beginnormal_vertex:YT,bsdfs:qT,iridescence_fragment:WT,bumpmap_pars_fragment:ZT,clipping_planes_fragment:KT,clipping_planes_pars_fragment:QT,clipping_planes_pars_vertex:JT,clipping_planes_vertex:$T,color_fragment:t1,color_pars_fragment:e1,color_pars_vertex:n1,color_vertex:i1,common:a1,cube_uv_reflection_fragment:s1,defaultnormal_vertex:r1,displacementmap_pars_vertex:o1,displacementmap_vertex:l1,emissivemap_fragment:u1,emissivemap_pars_fragment:c1,colorspace_fragment:f1,colorspace_pars_fragment:h1,envmap_fragment:d1,envmap_common_pars_fragment:p1,envmap_pars_fragment:m1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:R1,envmap_vertex:g1,fog_vertex:v1,fog_pars_vertex:x1,fog_fragment:y1,fog_pars_fragment:S1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:E1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:T1,lights_pars_begin:A1,lights_toon_fragment:C1,lights_toon_pars_fragment:w1,lights_phong_fragment:D1,lights_phong_pars_fragment:N1,lights_physical_fragment:U1,lights_physical_pars_fragment:L1,lights_fragment_begin:O1,lights_fragment_maps:P1,lights_fragment_end:z1,logdepthbuf_fragment:B1,logdepthbuf_pars_fragment:I1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:H1,map_fragment:G1,map_pars_fragment:V1,map_particle_fragment:k1,map_particle_pars_fragment:X1,metalnessmap_fragment:j1,metalnessmap_pars_fragment:Y1,morphinstance_vertex:q1,morphcolor_vertex:W1,morphnormal_vertex:Z1,morphtarget_pars_vertex:K1,morphtarget_vertex:Q1,normal_fragment_begin:J1,normal_fragment_maps:$1,normal_pars_fragment:tA,normal_pars_vertex:eA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:aA,clearcoat_normal_fragment_maps:sA,clearcoat_pars_fragment:rA,iridescence_pars_fragment:oA,opaque_fragment:lA,packing:uA,premultiplied_alpha_fragment:cA,project_vertex:fA,dithering_fragment:hA,dithering_pars_fragment:dA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:_A,shadowmap_pars_vertex:gA,shadowmap_vertex:vA,shadowmask_pars_fragment:xA,skinbase_vertex:yA,skinning_pars_vertex:SA,skinning_vertex:MA,skinnormal_vertex:EA,specularmap_fragment:bA,specularmap_pars_fragment:TA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:CA,transmission_pars_fragment:wA,uv_pars_fragment:DA,uv_pars_vertex:NA,uv_vertex:UA,worldpos_vertex:LA,background_vert:OA,background_frag:PA,backgroundCube_vert:zA,backgroundCube_frag:BA,cube_vert:IA,cube_frag:FA,depth_vert:HA,depth_frag:GA,distanceRGBA_vert:VA,distanceRGBA_frag:kA,equirect_vert:XA,equirect_frag:jA,linedashed_vert:YA,linedashed_frag:qA,meshbasic_vert:WA,meshbasic_frag:ZA,meshlambert_vert:KA,meshlambert_frag:QA,meshmatcap_vert:JA,meshmatcap_frag:$A,meshnormal_vert:tR,meshnormal_frag:eR,meshphong_vert:nR,meshphong_frag:iR,meshphysical_vert:aR,meshphysical_frag:sR,meshtoon_vert:rR,meshtoon_frag:oR,points_vert:lR,points_frag:uR,shadow_vert:cR,shadow_frag:fR,sprite_vert:hR,sprite_frag:dR},zt={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ji={basic:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Te(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Yn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Yn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Te(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Yn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Yn([zt.points,zt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Yn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Yn([zt.common,zt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Yn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Yn([zt.sprite,zt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Yn([zt.common,zt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Yn([zt.lights,zt.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ji.physical={uniforms:Yn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Ac={r:0,b:0,g:0},js=new na,pR=new Qe;function mR(o,e,i,r,l,f,h){const d=new Te(0);let p=f===!0?0:1,g,v,m=null,y=0,M=null;function b(P){let N=P.isScene===!0?P.background:null;return N&&N.isTexture&&(N=(P.backgroundBlurriness>0?i:e).get(N)),N}function R(P){let N=!1;const W=b(P);W===null?x(d,p):W&&W.isColor&&(x(W,1),N=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?r.buffers.color.setClear(0,0,0,1,h):H==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(P,N){const W=b(N);W&&(W.isCubeTexture||W.mapping===Xc)?(v===void 0&&(v=new Bi(new xo(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:vo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),js.copy(N.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,W.isCubeTexture&&W.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),v.material.uniforms.envMap.value=W,v.material.uniforms.flipEnvMap.value=W.isCubeTexture&&W.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(pR.makeRotationFromEuler(js)),v.material.toneMapped=Ue.getTransfer(W.colorSpace)!==He,(m!==W||y!==W.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=W,y=W.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):W&&W.isTexture&&(g===void 0&&(g=new Bi(new qc(2,2),new gs({name:"BackgroundMaterial",uniforms:vo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=W,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(W.colorSpace)!==He,W.matrixAutoUpdate===!0&&W.updateMatrix(),g.material.uniforms.uvTransform.value.copy(W.matrix),(m!==W||y!==W.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=W,y=W.version,M=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function x(P,N){P.getRGB(Ac,oy(o)),r.buffers.color.setClear(Ac.r,Ac.g,Ac.b,N,h)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,N=1){d.set(P),p=N,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,x(d,p)},render:R,addToRenderList:S,dispose:L}}function _R(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let f=l,h=!1;function d(w,V,ct,ot,xt){let pt=!1;const q=m(ot,ct,V);f!==q&&(f=q,g(f.object)),pt=M(w,ot,ct,xt),pt&&b(w,ot,ct,xt),xt!==null&&e.update(xt,o.ELEMENT_ARRAY_BUFFER),(pt||h)&&(h=!1,N(w,V,ct,ot),xt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(xt).buffer))}function p(){return o.createVertexArray()}function g(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function m(w,V,ct){const ot=ct.wireframe===!0;let xt=r[w.id];xt===void 0&&(xt={},r[w.id]=xt);let pt=xt[V.id];pt===void 0&&(pt={},xt[V.id]=pt);let q=pt[ot];return q===void 0&&(q=y(p()),pt[ot]=q),q}function y(w){const V=[],ct=[],ot=[];for(let xt=0;xt<i;xt++)V[xt]=0,ct[xt]=0,ot[xt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:ct,attributeDivisors:ot,object:w,attributes:{},index:null}}function M(w,V,ct,ot){const xt=f.attributes,pt=V.attributes;let q=0;const st=ct.getAttributes();for(const Q in st)if(st[Q].location>=0){const Et=xt[Q];let I=pt[Q];if(I===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(I=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(I=w.instanceColor)),Et===void 0||Et.attribute!==I||I&&Et.data!==I.data)return!0;q++}return f.attributesNum!==q||f.index!==ot}function b(w,V,ct,ot){const xt={},pt=V.attributes;let q=0;const st=ct.getAttributes();for(const Q in st)if(st[Q].location>=0){let Et=pt[Q];Et===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Et=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Et=w.instanceColor));const I={};I.attribute=Et,Et&&Et.data&&(I.data=Et.data),xt[Q]=I,q++}f.attributes=xt,f.attributesNum=q,f.index=ot}function R(){const w=f.newAttributes;for(let V=0,ct=w.length;V<ct;V++)w[V]=0}function S(w){x(w,0)}function x(w,V){const ct=f.newAttributes,ot=f.enabledAttributes,xt=f.attributeDivisors;ct[w]=1,ot[w]===0&&(o.enableVertexAttribArray(w),ot[w]=1),xt[w]!==V&&(o.vertexAttribDivisor(w,V),xt[w]=V)}function L(){const w=f.newAttributes,V=f.enabledAttributes;for(let ct=0,ot=V.length;ct<ot;ct++)V[ct]!==w[ct]&&(o.disableVertexAttribArray(ct),V[ct]=0)}function P(w,V,ct,ot,xt,pt,q){q===!0?o.vertexAttribIPointer(w,V,ct,xt,pt):o.vertexAttribPointer(w,V,ct,ot,xt,pt)}function N(w,V,ct,ot){R();const xt=ot.attributes,pt=ct.getAttributes(),q=V.defaultAttributeValues;for(const st in pt){const Q=pt[st];if(Q.location>=0){let Mt=xt[st];if(Mt===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor)),Mt!==void 0){const Et=Mt.normalized,I=Mt.itemSize,ut=e.get(Mt);if(ut===void 0)continue;const yt=ut.buffer,A=ut.type,j=ut.bytesPerElement,dt=A===o.INT||A===o.UNSIGNED_INT||Mt.gpuType===$p;if(Mt.isInterleavedBufferAttribute){const ft=Mt.data,Rt=ft.stride,Gt=Mt.offset;if(ft.isInstancedInterleavedBuffer){for(let wt=0;wt<Q.locationSize;wt++)x(Q.location+wt,ft.meshPerAttribute);w.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let wt=0;wt<Q.locationSize;wt++)S(Q.location+wt);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let wt=0;wt<Q.locationSize;wt++)P(Q.location+wt,I/Q.locationSize,A,Et,Rt*j,(Gt+I/Q.locationSize*wt)*j,dt)}else{if(Mt.isInstancedBufferAttribute){for(let ft=0;ft<Q.locationSize;ft++)x(Q.location+ft,Mt.meshPerAttribute);w.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let ft=0;ft<Q.locationSize;ft++)S(Q.location+ft);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let ft=0;ft<Q.locationSize;ft++)P(Q.location+ft,I/Q.locationSize,A,Et,I*j,I/Q.locationSize*ft*j,dt)}}else if(q!==void 0){const Et=q[st];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(Q.location,Et);break;case 3:o.vertexAttrib3fv(Q.location,Et);break;case 4:o.vertexAttrib4fv(Q.location,Et);break;default:o.vertexAttrib1fv(Q.location,Et)}}}}L()}function W(){k();for(const w in r){const V=r[w];for(const ct in V){const ot=V[ct];for(const xt in ot)v(ot[xt].object),delete ot[xt];delete V[ct]}delete r[w]}}function H(w){if(r[w.id]===void 0)return;const V=r[w.id];for(const ct in V){const ot=V[ct];for(const xt in ot)v(ot[xt].object),delete ot[xt];delete V[ct]}delete r[w.id]}function z(w){for(const V in r){const ct=r[V];if(ct[w.id]===void 0)continue;const ot=ct[w.id];for(const xt in ot)v(ot[xt].object),delete ot[xt];delete ct[w.id]}}function k(){D(),h=!0,f!==l&&(f=l,g(f.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:k,resetDefaultState:D,dispose:W,releaseStatesOfGeometry:H,releaseStatesOfProgram:z,initAttributes:R,enableAttribute:S,disableUnusedAttributes:L}}function gR(o,e,i){let r;function l(g){r=g}function f(g,v){o.drawArrays(r,g,v),i.update(v,r,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(r,g,v,m),i.update(v,r,m))}function d(g,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,m);let M=0;for(let b=0;b<m;b++)M+=v[b];i.update(M,r,1)}function p(g,v,m,y){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)h(g[b],v[b],y[b]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,v,0,y,0,m);let b=0;for(let R=0;R<m;R++)b+=v[R]*y[R];i.update(b,r,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function vR(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==zi&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const k=z===Cl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==ea&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ca&&!k)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),W=b>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:N,vertexTextures:W,maxSamples:H}}function xR(o){const e=this;let i=null,r=0,l=!1,f=!1;const h=new fs,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,y){const M=m.length!==0||y||r!==0||l;return l=y,r=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,y){i=v(m,y,0)},this.setState=function(m,y,M){const b=m.clippingPlanes,R=m.clipIntersection,S=m.clipShadows,x=o.get(m);if(!l||b===null||b.length===0||f&&!S)f?v(null):g();else{const L=f?0:r,P=L*4;let N=x.clippingState||null;p.value=N,N=v(b,y,P,M);for(let W=0;W!==P;++W)N[W]=i[W];x.clippingState=N,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,y,M,b){const R=m!==null?m.length:0;let S=null;if(R!==0){if(S=p.value,b!==!0||S===null){const x=M+R*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<x)&&(S=new Float32Array(x));for(let P=0,N=M;P!==R;++P,N+=4)h.copy(m[P]).applyMatrix4(L,d),h.normal.toArray(S,N),S[N+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}function yR(o){let e=new WeakMap;function i(h,d){return d===gp?h.mapping=mo:d===vp&&(h.mapping=_o),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===gp||d===vp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new dT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const lo=4,fx=[.125,.215,.35,.446,.526,.582],Zs=20,ep=new _y,hx=new Te;let np=null,ip=0,ap=0,sp=!1;const qs=(1+Math.sqrt(5))/2,ro=1/qs,dx=[new tt(-qs,ro,0),new tt(qs,ro,0),new tt(-ro,0,qs),new tt(ro,0,qs),new tt(0,qs,-ro),new tt(0,qs,ro),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],SR=new tt;class px{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,f={}){const{size:h=256,position:d=SR}=f;np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_x(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(np,ip,ap),this._renderer.xr.enabled=sp,e.scissorTest=!1,Rc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===mo||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),np=this._renderer.getRenderTarget(),ip=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ta,minFilter:ta,generateMipmaps:!1,type:Cl,format:zi,colorSpace:go,depthBuffer:!1},l=mx(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mx(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=MR(f)),this._blurMaterial=ER(f,e,i)}return l}_compileMaterial(e){const i=new Bi(this._lodPlanes[0],e);this._renderer.compile(i,ep)}_sceneToCubeUV(e,i,r,l,f){const p=new Ai(90,1,i,r),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,M=m.toneMapping;m.getClearColor(hx),m.toneMapping=ps,m.autoClear=!1;const b=new om({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),R=new Bi(new xo,b);let S=!1;const x=e.background;x?x.isColor&&(b.color.copy(x),e.background=null,S=!0):(b.color.copy(hx),S=!0);for(let L=0;L<6;L++){const P=L%3;P===0?(p.up.set(0,g[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[L],f.y,f.z)):P===1?(p.up.set(0,0,g[L]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[L],f.z)):(p.up.set(0,g[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[L]));const N=this._cubeSize;Rc(l,P*N,L>2?N:0,N,N),m.setRenderTarget(l),S&&m.render(R,p),m.render(e,p)}R.geometry.dispose(),R.material.dispose(),m.toneMapping=M,m.autoClear=y,e.background=x}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===mo||e.mapping===_o;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=gx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_x());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new Bi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;Rc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,ep)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=dx[(l-f-1)%dx.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",f),this._halfBlur(h,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Bi(this._lodPlanes[l],g),y=g.uniforms,M=this._sizeLods[r]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Zs-1),R=f/b,S=isFinite(f)?1+Math.floor(v*R):Zs;S>Zs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Zs}`);const x=[];let L=0;for(let z=0;z<Zs;++z){const k=z/R,D=Math.exp(-k*k/2);x.push(D),z===0?L+=D:z<S&&(L+=2*D)}for(let z=0;z<x.length;z++)x[z]=x[z]/L;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:P}=this;y.dTheta.value=b,y.mipInt.value=P-r;const N=this._sizeLods[l],W=3*N*(l>P-lo?l-P+lo:0),H=4*(this._cubeSize-N);Rc(i,W,H,3*N,2*N),p.setRenderTarget(i),p.render(m,ep)}}function MR(o){const e=[],i=[],r=[];let l=o;const f=o-lo+1+fx.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-lo?p=fx[h-o+lo-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),v=-g,m=1+g,y=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,b=6,R=3,S=2,x=1,L=new Float32Array(R*b*M),P=new Float32Array(S*b*M),N=new Float32Array(x*b*M);for(let H=0;H<M;H++){const z=H%3*2/3-1,k=H>2?0:-1,D=[z,k,0,z+2/3,k,0,z+2/3,k+1,0,z,k,0,z+2/3,k+1,0,z,k+1,0];L.set(D,R*b*H),P.set(y,S*b*H);const w=[H,H,H,H,H,H];N.set(w,x*b*H)}const W=new di;W.setAttribute("position",new Fi(L,R)),W.setAttribute("uv",new Fi(P,S)),W.setAttribute("faceIndex",new Fi(N,x)),e.push(W),l>lo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function mx(o,e,i){const r=new $s(o,e,i);return r.texture.mapping=Xc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Rc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function ER(o,e,i){const r=new Float32Array(Zs),l=new tt(0,1,0);return new gs({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function _x(){return new gs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function gx(){return new gs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function cm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bR(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===gp||p===vp,v=p===mo||p===_o;if(g||v){let m=e.get(d);const y=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new px(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new px(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function TR(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Pc("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function AR(o,e,i,r){const l={},f=new WeakMap;function h(m){const y=m.target;y.index!==null&&e.remove(y.index);for(const b in y.attributes)e.remove(y.attributes[b]);y.removeEventListener("dispose",h),delete l[y.id];const M=f.get(y);M&&(e.remove(M),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(m,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(m){const y=m.attributes;for(const M in y)e.update(y[M],o.ARRAY_BUFFER)}function g(m){const y=[],M=m.index,b=m.attributes.position;let R=0;if(M!==null){const L=M.array;R=M.version;for(let P=0,N=L.length;P<N;P+=3){const W=L[P+0],H=L[P+1],z=L[P+2];y.push(W,H,H,z,z,W)}}else if(b!==void 0){const L=b.array;R=b.version;for(let P=0,N=L.length/3-1;P<N;P+=3){const W=P+0,H=P+1,z=P+2;y.push(W,H,H,z,z,W)}}else return;const S=new(ny(y)?ry:sy)(y,1);S.version=R;const x=f.get(m);x&&e.remove(x),f.set(m,S)}function v(m){const y=f.get(m);if(y){const M=m.index;M!==null&&y.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function RR(o,e,i){let r;function l(y){r=y}let f,h;function d(y){f=y.type,h=y.bytesPerElement}function p(y,M){o.drawElements(r,M,f,y*h),i.update(M,r,1)}function g(y,M,b){b!==0&&(o.drawElementsInstanced(r,M,f,y*h,b),i.update(M,r,b))}function v(y,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,y,0,b);let S=0;for(let x=0;x<b;x++)S+=M[x];i.update(S,r,1)}function m(y,M,b,R){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)g(y[x]/h,M[x],R[x]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,f,y,0,R,0,b);let x=0;for(let L=0;L<b;L++)x+=M[L]*R[L];i.update(x,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function CR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function wR(o,e,i){const r=new WeakMap,l=new sn;function f(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==m){let w=function(){k.dispose(),r.delete(d),d.removeEventListener("dispose",w)};var M=w;y!==void 0&&y.texture.dispose();const b=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let N=0;b===!0&&(N=1),R===!0&&(N=2),S===!0&&(N=3);let W=d.attributes.position.count*N,H=1;W>e.maxTextureSize&&(H=Math.ceil(W/e.maxTextureSize),W=e.maxTextureSize);const z=new Float32Array(W*H*4*m),k=new iy(z,W,H,m);k.type=Ca,k.needsUpdate=!0;const D=N*4;for(let V=0;V<m;V++){const ct=x[V],ot=L[V],xt=P[V],pt=W*H*4*V;for(let q=0;q<ct.count;q++){const st=q*D;b===!0&&(l.fromBufferAttribute(ct,q),z[pt+st+0]=l.x,z[pt+st+1]=l.y,z[pt+st+2]=l.z,z[pt+st+3]=0),R===!0&&(l.fromBufferAttribute(ot,q),z[pt+st+4]=l.x,z[pt+st+5]=l.y,z[pt+st+6]=l.z,z[pt+st+7]=0),S===!0&&(l.fromBufferAttribute(xt,q),z[pt+st+8]=l.x,z[pt+st+9]=l.y,z[pt+st+10]=l.z,z[pt+st+11]=xt.itemSize===4?l.w:1)}}y={count:m,texture:k,size:new se(W,H)},r.set(d,y),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let S=0;S<g.length;S++)b+=g[S];const R=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function DR(o,e,i,r){let l=new WeakMap;function f(p){const g=r.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==g&&(y.update(),l.set(y,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const vy=new qn,vx=new py(1,1),xy=new iy,yy=new Kb,Sy=new uy,xx=[],yx=[],Sx=new Float32Array(16),Mx=new Float32Array(9),Ex=new Float32Array(4);function yo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=xx[l];if(f===void 0&&(f=new Float32Array(l),xx[l]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function gn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Wc(o,e){let i=yx[e];i===void 0&&(i=new Int32Array(e),yx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function NR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function UR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function OR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function PR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,r))return;Ex.set(r),o.uniformMatrix2fv(this.addr,!1,Ex),vn(i,r)}}function zR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,r))return;Mx.set(r),o.uniformMatrix3fv(this.addr,!1,Mx),vn(i,r)}}function BR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(gn(i,r))return;Sx.set(r),o.uniformMatrix4fv(this.addr,!1,Sx),vn(i,r)}}function IR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function FR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function HR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function GR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function VR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function kR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function XR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function jR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function YR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(vx.compareFunction=ey,f=vx):f=vy,i.setTexture2D(e||f,l)}function qR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||yy,l)}function WR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Sy,l)}function ZR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||xy,l)}function KR(o){switch(o){case 5126:return NR;case 35664:return UR;case 35665:return LR;case 35666:return OR;case 35674:return PR;case 35675:return zR;case 35676:return BR;case 5124:case 35670:return IR;case 35667:case 35671:return FR;case 35668:case 35672:return HR;case 35669:case 35673:return GR;case 5125:return VR;case 36294:return kR;case 36295:return XR;case 36296:return jR;case 35678:case 36198:case 36298:case 36306:case 35682:return YR;case 35679:case 36299:case 36307:return qR;case 35680:case 36300:case 36308:case 36293:return WR;case 36289:case 36303:case 36311:case 36292:return ZR}}function QR(o,e){o.uniform1fv(this.addr,e)}function JR(o,e){const i=yo(e,this.size,2);o.uniform2fv(this.addr,i)}function $R(o,e){const i=yo(e,this.size,3);o.uniform3fv(this.addr,i)}function t2(o,e){const i=yo(e,this.size,4);o.uniform4fv(this.addr,i)}function e2(o,e){const i=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function n2(o,e){const i=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function i2(o,e){const i=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function a2(o,e){o.uniform1iv(this.addr,e)}function s2(o,e){o.uniform2iv(this.addr,e)}function r2(o,e){o.uniform3iv(this.addr,e)}function o2(o,e){o.uniform4iv(this.addr,e)}function l2(o,e){o.uniform1uiv(this.addr,e)}function u2(o,e){o.uniform2uiv(this.addr,e)}function c2(o,e){o.uniform3uiv(this.addr,e)}function f2(o,e){o.uniform4uiv(this.addr,e)}function h2(o,e,i){const r=this.cache,l=e.length,f=Wc(i,l);gn(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||vy,f[h])}function d2(o,e,i){const r=this.cache,l=e.length,f=Wc(i,l);gn(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||yy,f[h])}function p2(o,e,i){const r=this.cache,l=e.length,f=Wc(i,l);gn(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Sy,f[h])}function m2(o,e,i){const r=this.cache,l=e.length,f=Wc(i,l);gn(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||xy,f[h])}function _2(o){switch(o){case 5126:return QR;case 35664:return JR;case 35665:return $R;case 35666:return t2;case 35674:return e2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return a2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return o2;case 5125:return l2;case 36294:return u2;case 36295:return c2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}class g2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=KR(i.type)}}class v2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=_2(i.type)}}class x2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],r)}}}const rp=/(\w+)(\])?(\[|\.)?/g;function bx(o,e){o.seq.push(e),o.map[e.id]=e}function y2(o,e,i){const r=o.name,l=r.length;for(rp.lastIndex=0;;){const f=rp.exec(r),h=rp.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){bx(i,g===void 0?new g2(d,o,e):new v2(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new x2(d),bx(i,m)),i=m}}}class zc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);y2(f,h,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function Tx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const S2=37297;let M2=0;function E2(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Ax=new de;function b2(o){Ue._getMatrix(Ax,Ue.workingColorSpace,o);const e=`mat3( ${Ax.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Bc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Rx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+E2(o.getShaderSource(e),h)}else return l}function T2(o,e){const i=b2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function A2(o,e){let i;switch(e){case Sb:i="Linear";break;case Mb:i="Reinhard";break;case Eb:i="Cineon";break;case bb:i="ACESFilmic";break;case Ab:i="AgX";break;case Rb:i="Neutral";break;case Tb:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Cc=new tt;function R2(){Ue.getLuminanceCoefficients(Cc);const o=Cc.x.toFixed(4),e=Cc.y.toFixed(4),i=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function w2(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function D2(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Ml(o){return o!==""}function Cx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kp(o){return o.replace(N2,L2)}const U2=new Map;function L2(o,e){let i=pe[e];if(i===void 0){const r=U2.get(e);if(r!==void 0)i=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Kp(i)}const O2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dx(o){return o.replace(O2,P2)}function P2(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Nx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function z2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===kx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===tb?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Aa&&(e="SHADOWMAP_TYPE_VSM"),e}function B2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case mo:case _o:e="ENVMAP_TYPE_CUBE";break;case Xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function F2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Xx:e="ENVMAP_BLENDING_MULTIPLY";break;case xb:e="ENVMAP_BLENDING_MIX";break;case yb:e="ENVMAP_BLENDING_ADD";break}return e}function H2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function G2(o,e,i,r){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=z2(i),g=B2(i),v=I2(i),m=F2(i),y=H2(i),M=C2(i),b=w2(f),R=l.createProgram();let S,x,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Ml).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Ml).join(`
`),x.length>0&&(x+=`
`)):(S=[Nx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),x=[Nx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ps?"#define TONE_MAPPING":"",i.toneMapping!==ps?pe.tonemapping_pars_fragment:"",i.toneMapping!==ps?A2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,T2("linearToOutputTexel",i.outputColorSpace),R2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ml).join(`
`)),h=Kp(h),h=Cx(h,i),h=wx(h,i),d=Kp(d),d=Cx(d,i),d=wx(d,i),h=Dx(h),d=Dx(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===Pv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Pv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const P=L+S+h,N=L+x+d,W=Tx(l,l.VERTEX_SHADER,P),H=Tx(l,l.FRAGMENT_SHADER,N);l.attachShader(R,W),l.attachShader(R,H),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function z(V){if(o.debug.checkShaderErrors){const ct=l.getProgramInfoLog(R).trim(),ot=l.getShaderInfoLog(W).trim(),xt=l.getShaderInfoLog(H).trim();let pt=!0,q=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(pt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,W,H);else{const st=Rx(l,W,"vertex"),Q=Rx(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ct+`
`+st+`
`+Q)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(ot===""||xt==="")&&(q=!1);q&&(V.diagnostics={runnable:pt,programLog:ct,vertexShader:{log:ot,prefix:S},fragmentShader:{log:xt,prefix:x}})}l.deleteShader(W),l.deleteShader(H),k=new zc(l,R),D=D2(l,R)}let k;this.getUniforms=function(){return k===void 0&&z(this),k};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(R,S2)),w},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=M2++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=W,this.fragmentShader=H,this}let V2=0;class k2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new X2(e),i.set(e,r)),r}}class X2{constructor(e){this.id=V2++,this.code=e,this.usedTimes=0}}function j2(o,e,i,r,l,f,h){const d=new rm,p=new k2,g=new Set,v=[],m=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return g.add(D),D===0?"uv":`uv${D}`}function S(D,w,V,ct,ot){const xt=ct.fog,pt=ot.geometry,q=D.isMeshStandardMaterial?ct.environment:null,st=(D.isMeshStandardMaterial?i:e).get(D.envMap||q),Q=st&&st.mapping===Xc?st.image.height:null,Mt=b[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const Et=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,I=Et!==void 0?Et.length:0;let ut=0;pt.morphAttributes.position!==void 0&&(ut=1),pt.morphAttributes.normal!==void 0&&(ut=2),pt.morphAttributes.color!==void 0&&(ut=3);let yt,A,j,dt;if(Mt){const Ae=Ji[Mt];yt=Ae.vertexShader,A=Ae.fragmentShader}else yt=D.vertexShader,A=D.fragmentShader,p.update(D),j=p.getVertexShaderID(D),dt=p.getFragmentShaderID(D);const ft=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),Gt=ot.isInstancedMesh===!0,wt=ot.isBatchedMesh===!0,Ct=!!D.map,Pt=!!D.matcap,re=!!st,F=!!D.aoMap,rn=!!D.lightMap,oe=!!D.bumpMap,Qt=!!D.normalMap,Dt=!!D.displacementMap,Se=!!D.emissiveMap,qt=!!D.metalnessMap,U=!!D.roughnessMap,T=D.anisotropy>0,it=D.clearcoat>0,vt=D.dispersion>0,bt=D.iridescence>0,gt=D.sheen>0,Yt=D.transmission>0,Bt=T&&!!D.anisotropyMap,Zt=it&&!!D.clearcoatMap,te=it&&!!D.clearcoatNormalMap,Tt=it&&!!D.clearcoatRoughnessMap,Xt=bt&&!!D.iridescenceMap,ee=bt&&!!D.iridescenceThicknessMap,ie=gt&&!!D.sheenColorMap,kt=gt&&!!D.sheenRoughnessMap,_e=!!D.specularMap,ce=!!D.specularColorMap,Ie=!!D.specularIntensityMap,X=Yt&&!!D.transmissionMap,Ft=Yt&&!!D.thicknessMap,ht=!!D.gradientMap,St=!!D.alphaMap,It=D.alphaTest>0,Ht=!!D.alphaHash,ue=!!D.extensions;let Je=ps;D.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Je=o.toneMapping);const xn={shaderID:Mt,shaderType:D.type,shaderName:D.name,vertexShader:yt,fragmentShader:A,defines:D.defines,customVertexShaderID:j,customFragmentShaderID:dt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:wt,batchingColor:wt&&ot._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&ot.instanceColor!==null,instancingMorph:Gt&&ot.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:go,alphaToCoverage:!!D.alphaToCoverage,map:Ct,matcap:Pt,envMap:re,envMapMode:re&&st.mapping,envMapCubeUVHeight:Q,aoMap:F,lightMap:rn,bumpMap:oe,normalMap:Qt,displacementMap:y&&Dt,emissiveMap:Se,normalMapObjectSpace:Qt&&D.normalMapType===Nb,normalMapTangentSpace:Qt&&D.normalMapType===ty,metalnessMap:qt,roughnessMap:U,anisotropy:T,anisotropyMap:Bt,clearcoat:it,clearcoatMap:Zt,clearcoatNormalMap:te,clearcoatRoughnessMap:Tt,dispersion:vt,iridescence:bt,iridescenceMap:Xt,iridescenceThicknessMap:ee,sheen:gt,sheenColorMap:ie,sheenRoughnessMap:kt,specularMap:_e,specularColorMap:ce,specularIntensityMap:Ie,transmission:Yt,transmissionMap:X,thicknessMap:Ft,gradientMap:ht,opaque:D.transparent===!1&&D.blending===fo&&D.alphaToCoverage===!1,alphaMap:St,alphaTest:It,alphaHash:Ht,combine:D.combine,mapUv:Ct&&R(D.map.channel),aoMapUv:F&&R(D.aoMap.channel),lightMapUv:rn&&R(D.lightMap.channel),bumpMapUv:oe&&R(D.bumpMap.channel),normalMapUv:Qt&&R(D.normalMap.channel),displacementMapUv:Dt&&R(D.displacementMap.channel),emissiveMapUv:Se&&R(D.emissiveMap.channel),metalnessMapUv:qt&&R(D.metalnessMap.channel),roughnessMapUv:U&&R(D.roughnessMap.channel),anisotropyMapUv:Bt&&R(D.anisotropyMap.channel),clearcoatMapUv:Zt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:te&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:kt&&R(D.sheenRoughnessMap.channel),specularMapUv:_e&&R(D.specularMap.channel),specularColorMapUv:ce&&R(D.specularColorMap.channel),specularIntensityMapUv:Ie&&R(D.specularIntensityMap.channel),transmissionMapUv:X&&R(D.transmissionMap.channel),thicknessMapUv:Ft&&R(D.thicknessMap.channel),alphaMapUv:St&&R(D.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(Qt||T),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!pt.attributes.uv&&(Ct||St),fog:!!xt,useFog:D.fog===!0,fogExp2:!!xt&&xt.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Rt,skinning:ot.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:ut,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:Je,decodeVideoTexture:Ct&&D.map.isVideoTexture===!0&&Ue.getTransfer(D.map.colorSpace)===He,decodeVideoTextureEmissive:Se&&D.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(D.emissiveMap.colorSpace)===He,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ra,flipSided:D.side===ei,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:ue&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&D.extensions.multiDraw===!0||wt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return xn.vertexUv1s=g.has(1),xn.vertexUv2s=g.has(2),xn.vertexUv3s=g.has(3),g.clear(),xn}function x(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const V in D.defines)w.push(V),w.push(D.defines[V]);return D.isRawShaderMaterial===!1&&(L(w,D),P(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function L(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function P(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function N(D){const w=b[D.type];let V;if(w){const ct=Ji[w];V=uT.clone(ct.uniforms)}else V=D.uniforms;return V}function W(D,w){let V;for(let ct=0,ot=v.length;ct<ot;ct++){const xt=v[ct];if(xt.cacheKey===w){V=xt,++V.usedTimes;break}}return V===void 0&&(V=new G2(o,w,D,f),v.push(V)),V}function H(D){if(--D.usedTimes===0){const w=v.indexOf(D);v[w]=v[v.length-1],v.pop(),D.destroy()}}function z(D){p.remove(D)}function k(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:N,acquireProgram:W,releaseProgram:H,releaseShaderCache:z,programs:v,dispose:k}}function Y2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function q2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Ux(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Lx(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function h(m,y,M,b,R,S){let x=o[e];return x===void 0?(x={id:m.id,object:m,geometry:y,material:M,groupOrder:b,renderOrder:m.renderOrder,z:R,group:S},o[e]=x):(x.id=m.id,x.object=m,x.geometry=y,x.material=M,x.groupOrder=b,x.renderOrder=m.renderOrder,x.z=R,x.group=S),e++,x}function d(m,y,M,b,R,S){const x=h(m,y,M,b,R,S);M.transmission>0?r.push(x):M.transparent===!0?l.push(x):i.push(x)}function p(m,y,M,b,R,S){const x=h(m,y,M,b,R,S);M.transmission>0?r.unshift(x):M.transparent===!0?l.unshift(x):i.unshift(x)}function g(m,y){i.length>1&&i.sort(m||q2),r.length>1&&r.sort(y||Ux),l.length>1&&l.sort(y||Ux)}function v(){for(let m=e,y=o.length;m<y;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:d,unshift:p,finish:v,sort:g}}function W2(){let o=new WeakMap;function e(r,l){const f=o.get(r);let h;return f===void 0?(h=new Lx,o.set(r,[h])):l>=f.length?(h=new Lx,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function Z2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new tt,color:new Te};break;case"SpotLight":i={position:new tt,direction:new tt,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new tt,color:new Te,distance:0,decay:0};break;case"HemisphereLight":i={direction:new tt,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":i={color:new Te,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return o[e.id]=i,i}}}function K2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let Q2=0;function J2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function $2(o){const e=new Z2,i=K2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new tt);const l=new tt,f=new Qe,h=new Qe;function d(g){let v=0,m=0,y=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let M=0,b=0,R=0,S=0,x=0,L=0,P=0,N=0,W=0,H=0,z=0;g.sort(J2);for(let D=0,w=g.length;D<w;D++){const V=g[D],ct=V.color,ot=V.intensity,xt=V.distance,pt=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)v+=ct.r*ot,m+=ct.g*ot,y+=ct.b*ot;else if(V.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(V.sh.coefficients[q],ot);z++}else if(V.isDirectionalLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const st=V.shadow,Q=i.get(V);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,r.directionalShadow[M]=Q,r.directionalShadowMap[M]=pt,r.directionalShadowMatrix[M]=V.shadow.matrix,L++}r.directional[M]=q,M++}else if(V.isSpotLight){const q=e.get(V);q.position.setFromMatrixPosition(V.matrixWorld),q.color.copy(ct).multiplyScalar(ot),q.distance=xt,q.coneCos=Math.cos(V.angle),q.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),q.decay=V.decay,r.spot[R]=q;const st=V.shadow;if(V.map&&(r.spotLightMap[W]=V.map,W++,st.updateMatrices(V),V.castShadow&&H++),r.spotLightMatrix[R]=st.matrix,V.castShadow){const Q=i.get(V);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,r.spotShadow[R]=Q,r.spotShadowMap[R]=pt,N++}R++}else if(V.isRectAreaLight){const q=e.get(V);q.color.copy(ct).multiplyScalar(ot),q.halfWidth.set(V.width*.5,0,0),q.halfHeight.set(0,V.height*.5,0),r.rectArea[S]=q,S++}else if(V.isPointLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),q.distance=V.distance,q.decay=V.decay,V.castShadow){const st=V.shadow,Q=i.get(V);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,Q.shadowCameraNear=st.camera.near,Q.shadowCameraFar=st.camera.far,r.pointShadow[b]=Q,r.pointShadowMap[b]=pt,r.pointShadowMatrix[b]=V.shadow.matrix,P++}r.point[b]=q,b++}else if(V.isHemisphereLight){const q=e.get(V);q.skyColor.copy(V.color).multiplyScalar(ot),q.groundColor.copy(V.groundColor).multiplyScalar(ot),r.hemi[x]=q,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=zt.LTC_FLOAT_1,r.rectAreaLTC2=zt.LTC_FLOAT_2):(r.rectAreaLTC1=zt.LTC_HALF_1,r.rectAreaLTC2=zt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=y;const k=r.hash;(k.directionalLength!==M||k.pointLength!==b||k.spotLength!==R||k.rectAreaLength!==S||k.hemiLength!==x||k.numDirectionalShadows!==L||k.numPointShadows!==P||k.numSpotShadows!==N||k.numSpotMaps!==W||k.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=R,r.rectArea.length=S,r.point.length=b,r.hemi.length=x,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=N+W-H,r.spotLightMap.length=W,r.numSpotLightShadowsWithMaps=H,r.numLightProbes=z,k.directionalLength=M,k.pointLength=b,k.spotLength=R,k.rectAreaLength=S,k.hemiLength=x,k.numDirectionalShadows=L,k.numPointShadows=P,k.numSpotShadows=N,k.numSpotMaps=W,k.numLightProbes=z,r.version=Q2++)}function p(g,v){let m=0,y=0,M=0,b=0,R=0;const S=v.matrixWorldInverse;for(let x=0,L=g.length;x<L;x++){const P=g[x];if(P.isDirectionalLight){const N=r.directional[m];N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),m++}else if(P.isSpotLight){const N=r.spot[M];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),M++}else if(P.isRectAreaLight){const N=r.rectArea[b];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),h.identity(),f.copy(P.matrixWorld),f.premultiply(S),h.extractRotation(f),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(h),N.halfHeight.applyMatrix4(h),b++}else if(P.isPointLight){const N=r.point[y];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),y++}else if(P.isHemisphereLight){const N=r.hemi[R];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(S),R++}}}return{setup:d,setupView:p,state:r}}function Ox(o){const e=new $2(o),i=[],r=[];function l(v){g.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function tC(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Ox(o),e.set(l,[d])):f>=h.length?(d=new Ox(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const eC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function iC(o,e,i){let r=new lm;const l=new se,f=new se,h=new sn,d=new ET({depthPacking:Db}),p=new bT,g={},v=i.maxTextureSize,m={[_s]:ei,[ei]:_s,[Ra]:Ra},y=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:eC,fragmentShader:nC}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const b=new di;b.setAttribute("position",new Fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Bi(b,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kx;let x=this.type;this.render=function(H,z,k){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||H.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),ct=o.state;ct.setBlending(ds),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const ot=x!==Aa&&this.type===Aa,xt=x===Aa&&this.type!==Aa;for(let pt=0,q=H.length;pt<q;pt++){const st=H[pt],Q=st.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const Mt=Q.getFrameExtents();if(l.multiply(Mt),f.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/Mt.x),l.x=f.x*Mt.x,Q.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/Mt.y),l.y=f.y*Mt.y,Q.mapSize.y=f.y)),Q.map===null||ot===!0||xt===!0){const I=this.type!==Aa?{minFilter:Ii,magFilter:Ii}:{};Q.map!==null&&Q.map.dispose(),Q.map=new $s(l.x,l.y,I),Q.map.texture.name=st.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const Et=Q.getViewportCount();for(let I=0;I<Et;I++){const ut=Q.getViewport(I);h.set(f.x*ut.x,f.y*ut.y,f.x*ut.z,f.y*ut.w),ct.viewport(h),Q.updateMatrices(st,I),r=Q.getFrustum(),N(z,k,Q.camera,st,this.type)}Q.isPointLightShadow!==!0&&this.type===Aa&&L(Q,k),Q.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(D,w,V)};function L(H,z){const k=e.update(R);y.defines.VSM_SAMPLES!==H.blurSamples&&(y.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new $s(l.x,l.y)),y.uniforms.shadow_pass.value=H.map.texture,y.uniforms.resolution.value=H.mapSize,y.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(z,null,k,y,R,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(z,null,k,M,R,null)}function P(H,z,k,D){let w=null;const V=k.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(V!==void 0)w=V;else if(w=k.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const ct=w.uuid,ot=z.uuid;let xt=g[ct];xt===void 0&&(xt={},g[ct]=xt);let pt=xt[ot];pt===void 0&&(pt=w.clone(),xt[ot]=pt,z.addEventListener("dispose",W)),w=pt}if(w.visible=z.visible,w.wireframe=z.wireframe,D===Aa?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:m[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ct=o.properties.get(w);ct.light=k}return w}function N(H,z,k,D,w){if(H.visible===!1)return;if(H.layers.test(z.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&w===Aa)&&(!H.frustumCulled||r.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,H.matrixWorld);const ot=e.update(H),xt=H.material;if(Array.isArray(xt)){const pt=ot.groups;for(let q=0,st=pt.length;q<st;q++){const Q=pt[q],Mt=xt[Q.materialIndex];if(Mt&&Mt.visible){const Et=P(H,Mt,D,w);H.onBeforeShadow(o,H,z,k,ot,Et,Q),o.renderBufferDirect(k,null,ot,Et,H,Q),H.onAfterShadow(o,H,z,k,ot,Et,Q)}}}else if(xt.visible){const pt=P(H,xt,D,w);H.onBeforeShadow(o,H,z,k,ot,pt,null),o.renderBufferDirect(k,null,ot,pt,H,null),H.onAfterShadow(o,H,z,k,ot,pt,null)}}const ct=H.children;for(let ot=0,xt=ct.length;ot<xt;ot++)N(ct[ot],z,k,D,w)}function W(H){H.target.removeEventListener("dispose",W);for(const k in g){const D=g[k],w=H.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const aC={[cp]:fp,[hp]:mp,[dp]:_p,[po]:pp,[fp]:cp,[mp]:hp,[_p]:dp,[pp]:po};function sC(o,e){function i(){let X=!1;const Ft=new sn;let ht=null;const St=new sn(0,0,0,0);return{setMask:function(It){ht!==It&&!X&&(o.colorMask(It,It,It,It),ht=It)},setLocked:function(It){X=It},setClear:function(It,Ht,ue,Je,xn){xn===!0&&(It*=Je,Ht*=Je,ue*=Je),Ft.set(It,Ht,ue,Je),St.equals(Ft)===!1&&(o.clearColor(It,Ht,ue,Je),St.copy(Ft))},reset:function(){X=!1,ht=null,St.set(-1,0,0,0)}}}function r(){let X=!1,Ft=!1,ht=null,St=null,It=null;return{setReversed:function(Ht){if(Ft!==Ht){const ue=e.get("EXT_clip_control");Ht?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),Ft=Ht;const Je=It;It=null,this.setClear(Je)}},getReversed:function(){return Ft},setTest:function(Ht){Ht?ft(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Ht){ht!==Ht&&!X&&(o.depthMask(Ht),ht=Ht)},setFunc:function(Ht){if(Ft&&(Ht=aC[Ht]),St!==Ht){switch(Ht){case cp:o.depthFunc(o.NEVER);break;case fp:o.depthFunc(o.ALWAYS);break;case hp:o.depthFunc(o.LESS);break;case po:o.depthFunc(o.LEQUAL);break;case dp:o.depthFunc(o.EQUAL);break;case pp:o.depthFunc(o.GEQUAL);break;case mp:o.depthFunc(o.GREATER);break;case _p:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}St=Ht}},setLocked:function(Ht){X=Ht},setClear:function(Ht){It!==Ht&&(Ft&&(Ht=1-Ht),o.clearDepth(Ht),It=Ht)},reset:function(){X=!1,ht=null,St=null,It=null,Ft=!1}}}function l(){let X=!1,Ft=null,ht=null,St=null,It=null,Ht=null,ue=null,Je=null,xn=null;return{setTest:function(Ae){X||(Ae?ft(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(Ae){Ft!==Ae&&!X&&(o.stencilMask(Ae),Ft=Ae)},setFunc:function(Ae,Ze,yn){(ht!==Ae||St!==Ze||It!==yn)&&(o.stencilFunc(Ae,Ze,yn),ht=Ae,St=Ze,It=yn)},setOp:function(Ae,Ze,yn){(Ht!==Ae||ue!==Ze||Je!==yn)&&(o.stencilOp(Ae,Ze,yn),Ht=Ae,ue=Ze,Je=yn)},setLocked:function(Ae){X=Ae},setClear:function(Ae){xn!==Ae&&(o.clearStencil(Ae),xn=Ae)},reset:function(){X=!1,Ft=null,ht=null,St=null,It=null,Ht=null,ue=null,Je=null,xn=null}}}const f=new i,h=new r,d=new l,p=new WeakMap,g=new WeakMap;let v={},m={},y=new WeakMap,M=[],b=null,R=!1,S=null,x=null,L=null,P=null,N=null,W=null,H=null,z=new Te(0,0,0),k=0,D=!1,w=null,V=null,ct=null,ot=null,xt=null;const pt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,st=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=st>=1):Q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=st>=2);let Mt=null,Et={};const I=o.getParameter(o.SCISSOR_BOX),ut=o.getParameter(o.VIEWPORT),yt=new sn().fromArray(I),A=new sn().fromArray(ut);function j(X,Ft,ht,St){const It=new Uint8Array(4),Ht=o.createTexture();o.bindTexture(X,Ht),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ue=0;ue<ht;ue++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Ft,0,o.RGBA,1,1,St,0,o.RGBA,o.UNSIGNED_BYTE,It):o.texImage2D(Ft+ue,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,It);return Ht}const dt={};dt[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),dt[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),dt[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ft(o.DEPTH_TEST),h.setFunc(po),oe(!1),Qt(Dv),ft(o.CULL_FACE),F(ds);function ft(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function Rt(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function Gt(X,Ft){return m[X]!==Ft?(o.bindFramebuffer(X,Ft),m[X]=Ft,X===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ft),X===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ft),!0):!1}function wt(X,Ft){let ht=M,St=!1;if(X){ht=y.get(Ft),ht===void 0&&(ht=[],y.set(Ft,ht));const It=X.textures;if(ht.length!==It.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Ht=0,ue=It.length;Ht<ue;Ht++)ht[Ht]=o.COLOR_ATTACHMENT0+Ht;ht.length=It.length,St=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,St=!0);St&&o.drawBuffers(ht)}function Ct(X){return b!==X?(o.useProgram(X),b=X,!0):!1}const Pt={[Ws]:o.FUNC_ADD,[nb]:o.FUNC_SUBTRACT,[ib]:o.FUNC_REVERSE_SUBTRACT};Pt[ab]=o.MIN,Pt[sb]=o.MAX;const re={[rb]:o.ZERO,[ob]:o.ONE,[lb]:o.SRC_COLOR,[lp]:o.SRC_ALPHA,[pb]:o.SRC_ALPHA_SATURATE,[hb]:o.DST_COLOR,[cb]:o.DST_ALPHA,[ub]:o.ONE_MINUS_SRC_COLOR,[up]:o.ONE_MINUS_SRC_ALPHA,[db]:o.ONE_MINUS_DST_COLOR,[fb]:o.ONE_MINUS_DST_ALPHA,[mb]:o.CONSTANT_COLOR,[_b]:o.ONE_MINUS_CONSTANT_COLOR,[gb]:o.CONSTANT_ALPHA,[vb]:o.ONE_MINUS_CONSTANT_ALPHA};function F(X,Ft,ht,St,It,Ht,ue,Je,xn,Ae){if(X===ds){R===!0&&(Rt(o.BLEND),R=!1);return}if(R===!1&&(ft(o.BLEND),R=!0),X!==eb){if(X!==S||Ae!==D){if((x!==Ws||N!==Ws)&&(o.blendEquation(o.FUNC_ADD),x=Ws,N=Ws),Ae)switch(X){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Nv:o.blendFunc(o.ONE,o.ONE);break;case Uv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Lv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Nv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Uv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Lv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}L=null,P=null,W=null,H=null,z.set(0,0,0),k=0,S=X,D=Ae}return}It=It||Ft,Ht=Ht||ht,ue=ue||St,(Ft!==x||It!==N)&&(o.blendEquationSeparate(Pt[Ft],Pt[It]),x=Ft,N=It),(ht!==L||St!==P||Ht!==W||ue!==H)&&(o.blendFuncSeparate(re[ht],re[St],re[Ht],re[ue]),L=ht,P=St,W=Ht,H=ue),(Je.equals(z)===!1||xn!==k)&&(o.blendColor(Je.r,Je.g,Je.b,xn),z.copy(Je),k=xn),S=X,D=!1}function rn(X,Ft){X.side===Ra?Rt(o.CULL_FACE):ft(o.CULL_FACE);let ht=X.side===ei;Ft&&(ht=!ht),oe(ht),X.blending===fo&&X.transparent===!1?F(ds):F(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),f.setMask(X.colorWrite);const St=X.stencilWrite;d.setTest(St),St&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Se(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(X){w!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),w=X)}function Qt(X){X!==JE?(ft(o.CULL_FACE),X!==V&&(X===Dv?o.cullFace(o.BACK):X===$E?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),V=X}function Dt(X){X!==ct&&(q&&o.lineWidth(X),ct=X)}function Se(X,Ft,ht){X?(ft(o.POLYGON_OFFSET_FILL),(ot!==Ft||xt!==ht)&&(o.polygonOffset(Ft,ht),ot=Ft,xt=ht)):Rt(o.POLYGON_OFFSET_FILL)}function qt(X){X?ft(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function U(X){X===void 0&&(X=o.TEXTURE0+pt-1),Mt!==X&&(o.activeTexture(X),Mt=X)}function T(X,Ft,ht){ht===void 0&&(Mt===null?ht=o.TEXTURE0+pt-1:ht=Mt);let St=Et[ht];St===void 0&&(St={type:void 0,texture:void 0},Et[ht]=St),(St.type!==X||St.texture!==Ft)&&(Mt!==ht&&(o.activeTexture(ht),Mt=ht),o.bindTexture(X,Ft||dt[X]),St.type=X,St.texture=Ft)}function it(){const X=Et[Mt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function vt(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(X){yt.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),yt.copy(X))}function kt(X){A.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),A.copy(X))}function _e(X,Ft){let ht=g.get(Ft);ht===void 0&&(ht=new WeakMap,g.set(Ft,ht));let St=ht.get(X);St===void 0&&(St=o.getUniformBlockIndex(Ft,X.name),ht.set(X,St))}function ce(X,Ft){const St=g.get(Ft).get(X);p.get(Ft)!==St&&(o.uniformBlockBinding(Ft,St,X.__bindingPointIndex),p.set(Ft,St))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Et={},m={},y=new WeakMap,M=[],b=null,R=!1,S=null,x=null,L=null,P=null,N=null,W=null,H=null,z=new Te(0,0,0),k=0,D=!1,w=null,V=null,ct=null,ot=null,xt=null,yt.set(0,0,o.canvas.width,o.canvas.height),A.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ft,disable:Rt,bindFramebuffer:Gt,drawBuffers:wt,useProgram:Ct,setBlending:F,setMaterial:rn,setFlipSided:oe,setCullFace:Qt,setLineWidth:Dt,setPolygonOffset:Se,setScissorTest:qt,activeTexture:U,bindTexture:T,unbindTexture:it,compressedTexImage2D:vt,compressedTexImage3D:bt,texImage2D:Xt,texImage3D:ee,updateUBOMapping:_e,uniformBlockBinding:ce,texStorage2D:te,texStorage3D:Tt,texSubImage2D:gt,texSubImage3D:Yt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Zt,scissor:ie,viewport:kt,reset:Ie}}function rC(o,e,i,r,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new se,v=new WeakMap;let m;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(U,T){return M?new OffscreenCanvas(U,T):Fc("canvas")}function R(U,T,it){let vt=1;const bt=qt(U);if((bt.width>it||bt.height>it)&&(vt=it/Math.max(bt.width,bt.height)),vt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const gt=Math.floor(vt*bt.width),Yt=Math.floor(vt*bt.height);m===void 0&&(m=b(gt,Yt));const Bt=T?b(gt,Yt):m;return Bt.width=gt,Bt.height=Yt,Bt.getContext("2d").drawImage(U,0,0,gt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+gt+"x"+Yt+")."),Bt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),U;return U}function S(U){return U.generateMipmaps}function x(U){o.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(U,T,it,vt,bt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let gt=T;if(T===o.RED&&(it===o.FLOAT&&(gt=o.R32F),it===o.HALF_FLOAT&&(gt=o.R16F),it===o.UNSIGNED_BYTE&&(gt=o.R8)),T===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.R8UI),it===o.UNSIGNED_SHORT&&(gt=o.R16UI),it===o.UNSIGNED_INT&&(gt=o.R32UI),it===o.BYTE&&(gt=o.R8I),it===o.SHORT&&(gt=o.R16I),it===o.INT&&(gt=o.R32I)),T===o.RG&&(it===o.FLOAT&&(gt=o.RG32F),it===o.HALF_FLOAT&&(gt=o.RG16F),it===o.UNSIGNED_BYTE&&(gt=o.RG8)),T===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RG8UI),it===o.UNSIGNED_SHORT&&(gt=o.RG16UI),it===o.UNSIGNED_INT&&(gt=o.RG32UI),it===o.BYTE&&(gt=o.RG8I),it===o.SHORT&&(gt=o.RG16I),it===o.INT&&(gt=o.RG32I)),T===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),it===o.UNSIGNED_INT&&(gt=o.RGB32UI),it===o.BYTE&&(gt=o.RGB8I),it===o.SHORT&&(gt=o.RGB16I),it===o.INT&&(gt=o.RGB32I)),T===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),it===o.UNSIGNED_INT&&(gt=o.RGBA32UI),it===o.BYTE&&(gt=o.RGBA8I),it===o.SHORT&&(gt=o.RGBA16I),it===o.INT&&(gt=o.RGBA32I)),T===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),T===o.RGBA){const Yt=bt?Bc:Ue.getTransfer(vt);it===o.FLOAT&&(gt=o.RGBA32F),it===o.HALF_FLOAT&&(gt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(gt=Yt===He?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function N(U,T){let it;return U?T===null||T===Js||T===Tl?it=o.DEPTH24_STENCIL8:T===Ca?it=o.DEPTH32F_STENCIL8:T===bl&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Js||T===Tl?it=o.DEPTH_COMPONENT24:T===Ca?it=o.DEPTH_COMPONENT32F:T===bl&&(it=o.DEPTH_COMPONENT16),it}function W(U,T){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ii&&U.minFilter!==ta?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function H(U){const T=U.target;T.removeEventListener("dispose",H),k(T),T.isVideoTexture&&v.delete(T)}function z(U){const T=U.target;T.removeEventListener("dispose",z),w(T)}function k(U){const T=r.get(U);if(T.__webglInit===void 0)return;const it=U.source,vt=y.get(it);if(vt){const bt=vt[T.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&D(U),Object.keys(vt).length===0&&y.delete(it)}r.remove(U)}function D(U){const T=r.get(U);o.deleteTexture(T.__webglTexture);const it=U.source,vt=y.get(it);delete vt[T.__cacheKey],h.memory.textures--}function w(U){const T=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(T.__webglFramebuffer[vt]))for(let bt=0;bt<T.__webglFramebuffer[vt].length;bt++)o.deleteFramebuffer(T.__webglFramebuffer[vt][bt]);else o.deleteFramebuffer(T.__webglFramebuffer[vt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[vt])}else{if(Array.isArray(T.__webglFramebuffer))for(let vt=0;vt<T.__webglFramebuffer.length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[vt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let vt=0;vt<T.__webglColorRenderbuffer.length;vt++)T.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[vt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const it=U.textures;for(let vt=0,bt=it.length;vt<bt;vt++){const gt=r.get(it[vt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),r.remove(it[vt])}r.remove(U)}let V=0;function ct(){V=0}function ot(){const U=V;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),V+=1,U}function xt(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function pt(U,T){const it=r.get(U);if(U.isVideoTexture&&Dt(U),U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){const vt=U.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(it,U,T);return}}i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+T)}function q(U,T){const it=r.get(U);if(U.version>0&&it.__version!==U.version){A(it,U,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+T)}function st(U,T){const it=r.get(U);if(U.version>0&&it.__version!==U.version){A(it,U,T);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+T)}function Q(U,T){const it=r.get(U);if(U.version>0&&it.__version!==U.version){j(it,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+T)}const Mt={[xp]:o.REPEAT,[Ks]:o.CLAMP_TO_EDGE,[yp]:o.MIRRORED_REPEAT},Et={[Ii]:o.NEAREST,[Cb]:o.NEAREST_MIPMAP_NEAREST,[$u]:o.NEAREST_MIPMAP_LINEAR,[ta]:o.LINEAR,[Cd]:o.LINEAR_MIPMAP_NEAREST,[Qs]:o.LINEAR_MIPMAP_LINEAR},I={[Ub]:o.NEVER,[Ib]:o.ALWAYS,[Lb]:o.LESS,[ey]:o.LEQUAL,[Ob]:o.EQUAL,[Bb]:o.GEQUAL,[Pb]:o.GREATER,[zb]:o.NOTEQUAL};function ut(U,T){if(T.type===Ca&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ta||T.magFilter===Cd||T.magFilter===$u||T.magFilter===Qs||T.minFilter===ta||T.minFilter===Cd||T.minFilter===$u||T.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,Mt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,Mt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,Mt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Et[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Et[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,I[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ii||T.minFilter!==$u&&T.minFilter!==Qs||T.type===Ca&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function yt(U,T){let it=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",H));const vt=T.source;let bt=y.get(vt);bt===void 0&&(bt={},y.set(vt,bt));const gt=xt(T);if(gt!==U.__cacheKey){bt[gt]===void 0&&(bt[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),bt[gt].usedTimes++;const Yt=bt[U.__cacheKey];Yt!==void 0&&(bt[U.__cacheKey].usedTimes--,Yt.usedTimes===0&&D(T)),U.__cacheKey=gt,U.__webglTexture=bt[gt].texture}return it}function A(U,T,it){let vt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(vt=o.TEXTURE_3D);const bt=yt(U,T),gt=T.source;i.bindTexture(vt,U.__webglTexture,o.TEXTURE0+it);const Yt=r.get(gt);if(gt.version!==Yt.__version||bt===!0){i.activeTexture(o.TEXTURE0+it);const Bt=Ue.getPrimaries(Ue.workingColorSpace),Zt=T.colorSpace===hs?null:Ue.getPrimaries(T.colorSpace),te=T.colorSpace===hs||Bt===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Tt=R(T.image,!1,l.maxTextureSize);Tt=Se(T,Tt);const Xt=f.convert(T.format,T.colorSpace),ee=f.convert(T.type);let ie=P(T.internalFormat,Xt,ee,T.colorSpace,T.isVideoTexture);ut(vt,T);let kt;const _e=T.mipmaps,ce=T.isVideoTexture!==!0,Ie=Yt.__version===void 0||bt===!0,X=gt.dataReady,Ft=W(T,Tt);if(T.isDepthTexture)ie=N(T.format===Rl,T.type),Ie&&(ce?i.texStorage2D(o.TEXTURE_2D,1,ie,Tt.width,Tt.height):i.texImage2D(o.TEXTURE_2D,0,ie,Tt.width,Tt.height,0,Xt,ee,null));else if(T.isDataTexture)if(_e.length>0){ce&&Ie&&i.texStorage2D(o.TEXTURE_2D,Ft,ie,_e[0].width,_e[0].height);for(let ht=0,St=_e.length;ht<St;ht++)kt=_e[ht],ce?X&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,kt.width,kt.height,Xt,ee,kt.data):i.texImage2D(o.TEXTURE_2D,ht,ie,kt.width,kt.height,0,Xt,ee,kt.data);T.generateMipmaps=!1}else ce?(Ie&&i.texStorage2D(o.TEXTURE_2D,Ft,ie,Tt.width,Tt.height),X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Tt.width,Tt.height,Xt,ee,Tt.data)):i.texImage2D(o.TEXTURE_2D,0,ie,Tt.width,Tt.height,0,Xt,ee,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ce&&Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ft,ie,_e[0].width,_e[0].height,Tt.depth);for(let ht=0,St=_e.length;ht<St;ht++)if(kt=_e[ht],T.format!==zi)if(Xt!==null)if(ce){if(X)if(T.layerUpdates.size>0){const It=cx(kt.width,kt.height,T.format,T.type);for(const Ht of T.layerUpdates){const ue=kt.data.subarray(Ht*It/kt.data.BYTES_PER_ELEMENT,(Ht+1)*It/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,Ht,kt.width,kt.height,1,Xt,ue)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,kt.width,kt.height,Tt.depth,Xt,kt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ht,ie,kt.width,kt.height,Tt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,kt.width,kt.height,Tt.depth,Xt,ee,kt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ht,ie,kt.width,kt.height,Tt.depth,0,Xt,ee,kt.data)}else{ce&&Ie&&i.texStorage2D(o.TEXTURE_2D,Ft,ie,_e[0].width,_e[0].height);for(let ht=0,St=_e.length;ht<St;ht++)kt=_e[ht],T.format!==zi?Xt!==null?ce?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,ht,0,0,kt.width,kt.height,Xt,kt.data):i.compressedTexImage2D(o.TEXTURE_2D,ht,ie,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?X&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,kt.width,kt.height,Xt,ee,kt.data):i.texImage2D(o.TEXTURE_2D,ht,ie,kt.width,kt.height,0,Xt,ee,kt.data)}else if(T.isDataArrayTexture)if(ce){if(Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ft,ie,Tt.width,Tt.height,Tt.depth),X)if(T.layerUpdates.size>0){const ht=cx(Tt.width,Tt.height,T.format,T.type);for(const St of T.layerUpdates){const It=Tt.data.subarray(St*ht/Tt.data.BYTES_PER_ELEMENT,(St+1)*ht/Tt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,Tt.width,Tt.height,1,Xt,ee,It)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Xt,ee,Tt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,Tt.width,Tt.height,Tt.depth,0,Xt,ee,Tt.data);else if(T.isData3DTexture)ce?(Ie&&i.texStorage3D(o.TEXTURE_3D,Ft,ie,Tt.width,Tt.height,Tt.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Xt,ee,Tt.data)):i.texImage3D(o.TEXTURE_3D,0,ie,Tt.width,Tt.height,Tt.depth,0,Xt,ee,Tt.data);else if(T.isFramebufferTexture){if(Ie)if(ce)i.texStorage2D(o.TEXTURE_2D,Ft,ie,Tt.width,Tt.height);else{let ht=Tt.width,St=Tt.height;for(let It=0;It<Ft;It++)i.texImage2D(o.TEXTURE_2D,It,ie,ht,St,0,Xt,ee,null),ht>>=1,St>>=1}}else if(_e.length>0){if(ce&&Ie){const ht=qt(_e[0]);i.texStorage2D(o.TEXTURE_2D,Ft,ie,ht.width,ht.height)}for(let ht=0,St=_e.length;ht<St;ht++)kt=_e[ht],ce?X&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Xt,ee,kt):i.texImage2D(o.TEXTURE_2D,ht,ie,Xt,ee,kt);T.generateMipmaps=!1}else if(ce){if(Ie){const ht=qt(Tt);i.texStorage2D(o.TEXTURE_2D,Ft,ie,ht.width,ht.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Xt,ee,Tt)}else i.texImage2D(o.TEXTURE_2D,0,ie,Xt,ee,Tt);S(T)&&x(vt),Yt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function j(U,T,it){if(T.image.length!==6)return;const vt=yt(U,T),bt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+it);const gt=r.get(bt);if(bt.version!==gt.__version||vt===!0){i.activeTexture(o.TEXTURE0+it);const Yt=Ue.getPrimaries(Ue.workingColorSpace),Bt=T.colorSpace===hs?null:Ue.getPrimaries(T.colorSpace),Zt=T.colorSpace===hs||Yt===Bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const te=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,Xt=[];for(let St=0;St<6;St++)!te&&!Tt?Xt[St]=R(T.image[St],!0,l.maxCubemapSize):Xt[St]=Tt?T.image[St].image:T.image[St],Xt[St]=Se(T,Xt[St]);const ee=Xt[0],ie=f.convert(T.format,T.colorSpace),kt=f.convert(T.type),_e=P(T.internalFormat,ie,kt,T.colorSpace),ce=T.isVideoTexture!==!0,Ie=gt.__version===void 0||vt===!0,X=bt.dataReady;let Ft=W(T,ee);ut(o.TEXTURE_CUBE_MAP,T);let ht;if(te){ce&&Ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ft,_e,ee.width,ee.height);for(let St=0;St<6;St++){ht=Xt[St].mipmaps;for(let It=0;It<ht.length;It++){const Ht=ht[It];T.format!==zi?ie!==null?ce?X&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,It,0,0,Ht.width,Ht.height,ie,Ht.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,It,_e,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,It,0,0,Ht.width,Ht.height,ie,kt,Ht.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,It,_e,Ht.width,Ht.height,0,ie,kt,Ht.data)}}}else{if(ht=T.mipmaps,ce&&Ie){ht.length>0&&Ft++;const St=qt(Xt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ft,_e,St.width,St.height)}for(let St=0;St<6;St++)if(Tt){ce?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Xt[St].width,Xt[St].height,ie,kt,Xt[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_e,Xt[St].width,Xt[St].height,0,ie,kt,Xt[St].data);for(let It=0;It<ht.length;It++){const ue=ht[It].image[St].image;ce?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,It+1,0,0,ue.width,ue.height,ie,kt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,It+1,_e,ue.width,ue.height,0,ie,kt,ue.data)}}else{ce?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ie,kt,Xt[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_e,ie,kt,Xt[St]);for(let It=0;It<ht.length;It++){const Ht=ht[It];ce?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,It+1,0,0,ie,kt,Ht.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,It+1,_e,ie,kt,Ht.image[St])}}}S(T)&&x(o.TEXTURE_CUBE_MAP),gt.__version=bt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function dt(U,T,it,vt,bt,gt){const Yt=f.convert(it.format,it.colorSpace),Bt=f.convert(it.type),Zt=P(it.internalFormat,Yt,Bt,it.colorSpace),te=r.get(T),Tt=r.get(it);if(Tt.__renderTarget=T,!te.__hasExternalTextures){const Xt=Math.max(1,T.width>>gt),ee=Math.max(1,T.height>>gt);bt===o.TEXTURE_3D||bt===o.TEXTURE_2D_ARRAY?i.texImage3D(bt,gt,Zt,Xt,ee,T.depth,0,Yt,Bt,null):i.texImage2D(bt,gt,Zt,Xt,ee,0,Yt,Bt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Qt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,bt,Tt.__webglTexture,0,oe(T)):(bt===o.TEXTURE_2D||bt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,bt,Tt.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(U,T,it){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const vt=T.depthTexture,bt=vt&&vt.isDepthTexture?vt.type:null,gt=N(T.stencilBuffer,bt),Yt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=oe(T);Qt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Bt,gt,T.width,T.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Bt,gt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,gt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,U)}else{const vt=T.textures;for(let bt=0;bt<vt.length;bt++){const gt=vt[bt],Yt=f.convert(gt.format,gt.colorSpace),Bt=f.convert(gt.type),Zt=P(gt.internalFormat,Yt,Bt,gt.colorSpace),te=oe(T);it&&Qt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Zt,T.width,T.height):Qt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,te,Zt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=r.get(T.depthTexture);vt.__renderTarget=T,(!vt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),pt(T.depthTexture,0);const bt=vt.__webglTexture,gt=oe(T);if(T.depthTexture.format===Al)Qt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,bt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,bt,0);else if(T.depthTexture.format===Rl)Qt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,bt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Gt(U){const T=r.get(U),it=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const vt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),vt){const bt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,vt.removeEventListener("dispose",bt)};vt.addEventListener("dispose",bt),T.__depthDisposeCallback=bt}T.__boundDepthTexture=vt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const vt=U.texture.mipmaps;vt&&vt.length>0?Rt(T.__webglFramebuffer[0],U):Rt(T.__webglFramebuffer,U)}else if(it){T.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[vt]),T.__webglDepthbuffer[vt]===void 0)T.__webglDepthbuffer[vt]=o.createRenderbuffer(),ft(T.__webglDepthbuffer[vt],U,!1);else{const bt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,gt)}}else{const vt=U.texture.mipmaps;if(vt&&vt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ft(T.__webglDepthbuffer,U,!1);else{const bt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,gt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function wt(U,T,it){const vt=r.get(U);T!==void 0&&dt(vt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Gt(U)}function Ct(U){const T=U.texture,it=r.get(U),vt=r.get(T);U.addEventListener("dispose",z);const bt=U.textures,gt=U.isWebGLCubeRenderTarget===!0,Yt=bt.length>1;if(Yt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=T.version,h.memory.textures++),gt){it.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer[Bt]=[];for(let Zt=0;Zt<T.mipmaps.length;Zt++)it.__webglFramebuffer[Bt][Zt]=o.createFramebuffer()}else it.__webglFramebuffer[Bt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer=[];for(let Bt=0;Bt<T.mipmaps.length;Bt++)it.__webglFramebuffer[Bt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Bt=0,Zt=bt.length;Bt<Zt;Bt++){const te=r.get(bt[Bt]);te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Qt(U)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Bt=0;Bt<bt.length;Bt++){const Zt=bt[Bt];it.__webglColorRenderbuffer[Bt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Bt]);const te=f.convert(Zt.format,Zt.colorSpace),Tt=f.convert(Zt.type),Xt=P(Zt.internalFormat,te,Tt,Zt.colorSpace,U.isXRRenderTarget===!0),ee=oe(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Xt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,it.__webglColorRenderbuffer[Bt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(it.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),ut(o.TEXTURE_CUBE_MAP,T);for(let Bt=0;Bt<6;Bt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)dt(it.__webglFramebuffer[Bt][Zt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Zt);else dt(it.__webglFramebuffer[Bt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);S(T)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Bt=0,Zt=bt.length;Bt<Zt;Bt++){const te=bt[Bt],Tt=r.get(te);i.bindTexture(o.TEXTURE_2D,Tt.__webglTexture),ut(o.TEXTURE_2D,te),dt(it.__webglFramebuffer,U,te,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,0),S(te)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Bt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Bt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Bt,vt.__webglTexture),ut(Bt,T),T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)dt(it.__webglFramebuffer[Zt],U,T,o.COLOR_ATTACHMENT0,Bt,Zt);else dt(it.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Bt,0);S(T)&&x(Bt),i.unbindTexture()}U.depthBuffer&&Gt(U)}function Pt(U){const T=U.textures;for(let it=0,vt=T.length;it<vt;it++){const bt=T[it];if(S(bt)){const gt=L(U),Yt=r.get(bt).__webglTexture;i.bindTexture(gt,Yt),x(gt),i.unbindTexture()}}}const re=[],F=[];function rn(U){if(U.samples>0){if(Qt(U)===!1){const T=U.textures,it=U.width,vt=U.height;let bt=o.COLOR_BUFFER_BIT;const gt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=r.get(U),Bt=T.length>1;if(Bt)for(let te=0;te<T.length;te++)i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);const Zt=U.texture.mipmaps;Zt&&Zt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let te=0;te<T.length;te++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(bt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(bt|=o.STENCIL_BUFFER_BIT)),Bt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[te]);const Tt=r.get(T[te]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Tt,0)}o.blitFramebuffer(0,0,it,vt,0,0,it,vt,bt,o.NEAREST),p===!0&&(re.length=0,F.length=0,re.push(o.COLOR_ATTACHMENT0+te),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(gt),F.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,F)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Bt)for(let te=0;te<T.length;te++){i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[te]);const Tt=r.get(T[te]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,Tt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function oe(U){return Math.min(l.maxSamples,U.samples)}function Qt(U){const T=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Dt(U){const T=h.render.frame;v.get(U)!==T&&(v.set(U,T),U.update())}function Se(U,T){const it=U.colorSpace,vt=U.format,bt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||it!==go&&it!==hs&&(Ue.getTransfer(it)===He?(vt!==zi||bt!==ea)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),T}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(g.width=U.naturalWidth||U.width,g.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(g.width=U.displayWidth,g.height=U.displayHeight):(g.width=U.width,g.height=U.height),g}this.allocateTextureUnit=ot,this.resetTextureUnits=ct,this.setTexture2D=pt,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=Q,this.rebindTextures=wt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Qt}function oC(o,e){function i(r,l=hs){let f;const h=Ue.getTransfer(l);if(r===ea)return o.UNSIGNED_BYTE;if(r===tm)return o.UNSIGNED_SHORT_4_4_4_4;if(r===em)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Wx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Yx)return o.BYTE;if(r===qx)return o.SHORT;if(r===bl)return o.UNSIGNED_SHORT;if(r===$p)return o.INT;if(r===Js)return o.UNSIGNED_INT;if(r===Ca)return o.FLOAT;if(r===Cl)return o.HALF_FLOAT;if(r===Zx)return o.ALPHA;if(r===Kx)return o.RGB;if(r===zi)return o.RGBA;if(r===Al)return o.DEPTH_COMPONENT;if(r===Rl)return o.DEPTH_STENCIL;if(r===Qx)return o.RED;if(r===nm)return o.RED_INTEGER;if(r===Jx)return o.RG;if(r===im)return o.RG_INTEGER;if(r===am)return o.RGBA_INTEGER;if(r===Dc||r===Nc||r===Uc||r===Lc)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Dc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Dc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Uc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sp||r===Mp||r===Ep||r===bp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Sp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Mp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ep)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Tp||r===Ap||r===Rp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===Tp||r===Ap)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===Rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Cp||r===wp||r===Dp||r===Np||r===Up||r===Lp||r===Op||r===Pp||r===zp||r===Bp||r===Ip||r===Fp||r===Hp||r===Gp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===Cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===wp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Dp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Np)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Up)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Op)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Pp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ip)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Fp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Hp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Gp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Oc||r===Vp||r===kp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Oc)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===kp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$x||r===Xp||r===jp||r===Yp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Oc)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Xp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Tl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const lC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uC=`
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

}`;class cC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new qn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new gs({vertexShader:lC,fragmentShader:uC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Bi(new qc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fC extends er{constructor(e,i){super();const r=this;let l=null,f=1,h=null,d="local-floor",p=1,g=null,v=null,m=null,y=null,M=null,b=null;const R=new cC,S=i.getContextAttributes();let x=null,L=null;const P=[],N=[],W=new se;let H=null;const z=new Ai;z.viewport=new sn;const k=new Ai;k.viewport=new sn;const D=[z,k],w=new wT;let V=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let j=P[A];return j===void 0&&(j=new Zd,P[A]=j),j.getTargetRaySpace()},this.getControllerGrip=function(A){let j=P[A];return j===void 0&&(j=new Zd,P[A]=j),j.getGripSpace()},this.getHand=function(A){let j=P[A];return j===void 0&&(j=new Zd,P[A]=j),j.getHandSpace()};function ot(A){const j=N.indexOf(A.inputSource);if(j===-1)return;const dt=P[j];dt!==void 0&&(dt.update(A.inputSource,A.frame,g||h),dt.dispatchEvent({type:A.type,data:A.inputSource}))}function xt(){l.removeEventListener("select",ot),l.removeEventListener("selectstart",ot),l.removeEventListener("selectend",ot),l.removeEventListener("squeeze",ot),l.removeEventListener("squeezestart",ot),l.removeEventListener("squeezeend",ot),l.removeEventListener("end",xt),l.removeEventListener("inputsourceschange",pt);for(let A=0;A<P.length;A++){const j=N[A];j!==null&&(N[A]=null,P[A].disconnect(j))}V=null,ct=null,R.reset(),e.setRenderTarget(x),M=null,y=null,m=null,l=null,L=null,yt.stop(),r.isPresenting=!1,e.setPixelRatio(H),e.setSize(W.width,W.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){f=A,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){d=A,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(A){g=A},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return m},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(A){if(l=A,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",ot),l.addEventListener("selectstart",ot),l.addEventListener("selectend",ot),l.addEventListener("squeeze",ot),l.addEventListener("squeezestart",ot),l.addEventListener("squeezeend",ot),l.addEventListener("end",xt),l.addEventListener("inputsourceschange",pt),S.xrCompatible!==!0&&await i.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(W),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,ft=null,Rt=null;S.depth&&(Rt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,dt=S.stencil?Rl:Al,ft=S.stencil?Tl:Js);const Gt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:f};m=new XRWebGLBinding(l,i),y=m.createProjectionLayer(Gt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new $s(y.textureWidth,y.textureHeight,{format:zi,type:ea,depthTexture:new py(y.textureWidth,y.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const dt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,dt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new $s(M.framebufferWidth,M.framebufferHeight,{format:zi,type:ea,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),yt.setContext(l),yt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function pt(A){for(let j=0;j<A.removed.length;j++){const dt=A.removed[j],ft=N.indexOf(dt);ft>=0&&(N[ft]=null,P[ft].disconnect(dt))}for(let j=0;j<A.added.length;j++){const dt=A.added[j];let ft=N.indexOf(dt);if(ft===-1){for(let Gt=0;Gt<P.length;Gt++)if(Gt>=N.length){N.push(dt),ft=Gt;break}else if(N[Gt]===null){N[Gt]=dt,ft=Gt;break}if(ft===-1)break}const Rt=P[ft];Rt&&Rt.connect(dt)}}const q=new tt,st=new tt;function Q(A,j,dt){q.setFromMatrixPosition(j.matrixWorld),st.setFromMatrixPosition(dt.matrixWorld);const ft=q.distanceTo(st),Rt=j.projectionMatrix.elements,Gt=dt.projectionMatrix.elements,wt=Rt[14]/(Rt[10]-1),Ct=Rt[14]/(Rt[10]+1),Pt=(Rt[9]+1)/Rt[5],re=(Rt[9]-1)/Rt[5],F=(Rt[8]-1)/Rt[0],rn=(Gt[8]+1)/Gt[0],oe=wt*F,Qt=wt*rn,Dt=ft/(-F+rn),Se=Dt*-F;if(j.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Se),A.translateZ(Dt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),Rt[10]===-1)A.projectionMatrix.copy(j.projectionMatrix),A.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const qt=wt+Dt,U=Ct+Dt,T=oe-Se,it=Qt+(ft-Se),vt=Pt*Ct/U*qt,bt=re*Ct/U*qt;A.projectionMatrix.makePerspective(T,it,vt,bt,qt,U),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function Mt(A,j){j===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(j.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(l===null)return;let j=A.near,dt=A.far;R.texture!==null&&(R.depthNear>0&&(j=R.depthNear),R.depthFar>0&&(dt=R.depthFar)),w.near=k.near=z.near=j,w.far=k.far=z.far=dt,(V!==w.near||ct!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),V=w.near,ct=w.far),z.layers.mask=A.layers.mask|2,k.layers.mask=A.layers.mask|4,w.layers.mask=z.layers.mask|k.layers.mask;const ft=A.parent,Rt=w.cameras;Mt(w,ft);for(let Gt=0;Gt<Rt.length;Gt++)Mt(Rt[Gt],ft);Rt.length===2?Q(w,z,k):w.projectionMatrix.copy(z.projectionMatrix),Et(A,w,ft)};function Et(A,j,dt){dt===null?A.matrix.copy(j.matrixWorld):(A.matrix.copy(dt.matrixWorld),A.matrix.invert(),A.matrix.multiply(j.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(j.projectionMatrix),A.projectionMatrixInverse.copy(j.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Wp*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(A){p=A,y!==null&&(y.fixedFoveation=A),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=A)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(w)};let I=null;function ut(A,j){if(v=j.getViewerPose(g||h),b=j,v!==null){const dt=v.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let ft=!1;dt.length!==w.cameras.length&&(w.cameras.length=0,ft=!0);for(let wt=0;wt<dt.length;wt++){const Ct=dt[wt];let Pt=null;if(M!==null)Pt=M.getViewport(Ct);else{const F=m.getViewSubImage(y,Ct);Pt=F.viewport,wt===0&&(e.setRenderTargetTextures(L,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(L))}let re=D[wt];re===void 0&&(re=new Ai,re.layers.enable(wt),re.viewport=new sn,D[wt]=re),re.matrix.fromArray(Ct.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ct.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),wt===0&&(w.matrix.copy(re.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ft===!0&&w.cameras.push(re)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const wt=m.getDepthInformation(dt[0]);wt&&wt.isValid&&wt.texture&&R.init(e,wt,l.renderState)}}for(let dt=0;dt<P.length;dt++){const ft=N[dt],Rt=P[dt];ft!==null&&Rt!==void 0&&Rt.update(ft,j,g||h)}I&&I(A,j),j.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:j}),b=null}const yt=new gy;yt.setAnimationLoop(ut),this.setAnimationLoop=function(A){I=A},this.dispose=function(){}}}const Ys=new na,hC=new Qe;function dC(o,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,oy(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,L,P,N){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(S,x):x.isMeshToonMaterial?(f(S,x),m(S,x)):x.isMeshPhongMaterial?(f(S,x),v(S,x)):x.isMeshStandardMaterial?(f(S,x),y(S,x),x.isMeshPhysicalMaterial&&M(S,x,N)):x.isMeshMatcapMaterial?(f(S,x),b(S,x)):x.isMeshDepthMaterial?f(S,x):x.isMeshDistanceMaterial?(f(S,x),R(S,x)):x.isMeshNormalMaterial?f(S,x):x.isLineBasicMaterial?(h(S,x),x.isLineDashedMaterial&&d(S,x)):x.isPointsMaterial?p(S,x,L,P):x.isSpriteMaterial?g(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===ei&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===ei&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const L=e.get(x),P=L.envMap,N=L.envMapRotation;P&&(S.envMap.value=P,Ys.copy(N),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),S.envMapRotation.value.setFromMatrix4(hC.makeRotationFromEuler(Ys)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function d(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,L,P){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*L,S.scale.value=P*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function m(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,L){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ei&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,x){x.matcap&&(S.matcap.value=x.matcap)}function R(S,x){const L=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function pC(o,e,i,r){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,P){const N=P.program;r.uniformBlockBinding(L,N)}function g(L,P){let N=l[L.id];N===void 0&&(b(L),N=v(L),l[L.id]=N,L.addEventListener("dispose",S));const W=P.program;r.updateUBOMapping(L,W);const H=e.render.frame;f[L.id]!==H&&(y(L),f[L.id]=H)}function v(L){const P=m();L.__bindingPointIndex=P;const N=o.createBuffer(),W=L.__size,H=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,W,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,N),N}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const P=l[L.id],N=L.uniforms,W=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let H=0,z=N.length;H<z;H++){const k=Array.isArray(N[H])?N[H]:[N[H]];for(let D=0,w=k.length;D<w;D++){const V=k[D];if(M(V,H,D,W)===!0){const ct=V.__offset,ot=Array.isArray(V.value)?V.value:[V.value];let xt=0;for(let pt=0;pt<ot.length;pt++){const q=ot[pt],st=R(q);typeof q=="number"||typeof q=="boolean"?(V.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,ct+xt,V.__data)):q.isMatrix3?(V.__data[0]=q.elements[0],V.__data[1]=q.elements[1],V.__data[2]=q.elements[2],V.__data[3]=0,V.__data[4]=q.elements[3],V.__data[5]=q.elements[4],V.__data[6]=q.elements[5],V.__data[7]=0,V.__data[8]=q.elements[6],V.__data[9]=q.elements[7],V.__data[10]=q.elements[8],V.__data[11]=0):(q.toArray(V.__data,xt),xt+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ct,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,P,N,W){const H=L.value,z=P+"_"+N;if(W[z]===void 0)return typeof H=="number"||typeof H=="boolean"?W[z]=H:W[z]=H.clone(),!0;{const k=W[z];if(typeof H=="number"||typeof H=="boolean"){if(k!==H)return W[z]=H,!0}else if(k.equals(H)===!1)return k.copy(H),!0}return!1}function b(L){const P=L.uniforms;let N=0;const W=16;for(let z=0,k=P.length;z<k;z++){const D=Array.isArray(P[z])?P[z]:[P[z]];for(let w=0,V=D.length;w<V;w++){const ct=D[w],ot=Array.isArray(ct.value)?ct.value:[ct.value];for(let xt=0,pt=ot.length;xt<pt;xt++){const q=ot[xt],st=R(q),Q=N%W,Mt=Q%st.boundary,Et=Q+Mt;N+=Mt,Et!==0&&W-Et<st.storage&&(N+=W-Et),ct.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=N,N+=st.storage}}}const H=N%W;return H>0&&(N+=W-H),L.__size=N,L.__cache={},this}function R(L){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function S(L){const P=L.target;P.removeEventListener("dispose",S);const N=h.indexOf(P.__bindingPointIndex);h.splice(N,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete f[P.id]}function x(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},f={}}return{bind:p,update:g,dispose:x}}class mC{constructor(e={}){const{canvas:i=Gb(),context:r=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),R=new Int32Array(4);let S=null,x=null;const L=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let W=!1;this._outputColorSpace=Ti;let H=0,z=0,k=null,D=-1,w=null;const V=new sn,ct=new sn;let ot=null;const xt=new Te(0);let pt=0,q=i.width,st=i.height,Q=1,Mt=null,Et=null;const I=new sn(0,0,q,st),ut=new sn(0,0,q,st);let yt=!1;const A=new lm;let j=!1,dt=!1;const ft=new Qe,Rt=new Qe,Gt=new tt,wt=new sn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function re(){return k===null?Q:1}let F=r;function rn(C,J){return i.getContext(C,J)}try{const C={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Jp}`),i.addEventListener("webglcontextlost",St,!1),i.addEventListener("webglcontextrestored",It,!1),i.addEventListener("webglcontextcreationerror",Ht,!1),F===null){const J="webgl2";if(F=rn(J,C),F===null)throw rn(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let oe,Qt,Dt,Se,qt,U,T,it,vt,bt,gt,Yt,Bt,Zt,te,Tt,Xt,ee,ie,kt,_e,ce,Ie,X;function Ft(){oe=new TR(F),oe.init(),ce=new oC(F,oe),Qt=new vR(F,oe,e,ce),Dt=new sC(F,oe),Qt.reverseDepthBuffer&&y&&Dt.buffers.depth.setReversed(!0),Se=new CR(F),qt=new Y2,U=new rC(F,oe,Dt,qt,Qt,ce,Se),T=new yR(N),it=new bR(N),vt=new OT(F),Ie=new _R(F,vt),bt=new AR(F,vt,Se,Ie),gt=new DR(F,bt,vt,Se),ie=new wR(F,Qt,U),Tt=new xR(qt),Yt=new j2(N,T,it,oe,Qt,Ie,Tt),Bt=new dC(N,qt),Zt=new W2,te=new tC(oe),ee=new mR(N,T,it,Dt,gt,M,p),Xt=new iC(N,gt,Qt),X=new pC(F,Se,Qt,Dt),kt=new gR(F,oe,Se),_e=new RR(F,oe,Se),Se.programs=Yt.programs,N.capabilities=Qt,N.extensions=oe,N.properties=qt,N.renderLists=Zt,N.shadowMap=Xt,N.state=Dt,N.info=Se}Ft();const ht=new fC(N,F);this.xr=ht,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(q,st,!1))},this.getSize=function(C){return C.set(q,st)},this.setSize=function(C,J,rt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,st=J,i.width=Math.floor(C*Q),i.height=Math.floor(J*Q),rt===!0&&(i.style.width=C+"px",i.style.height=J+"px"),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(q*Q,st*Q).floor()},this.setDrawingBufferSize=function(C,J,rt){q=C,st=J,Q=rt,i.width=Math.floor(C*rt),i.height=Math.floor(J*rt),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy(I)},this.setViewport=function(C,J,rt,lt){C.isVector4?I.set(C.x,C.y,C.z,C.w):I.set(C,J,rt,lt),Dt.viewport(V.copy(I).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,J,rt,lt){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,J,rt,lt),Dt.scissor(ct.copy(ut).multiplyScalar(Q).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(C){Dt.setScissorTest(yt=C)},this.setOpaqueSort=function(C){Mt=C},this.setTransparentSort=function(C){Et=C},this.getClearColor=function(C){return C.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,rt=!0){let lt=0;if(C){let $=!1;if(k!==null){const At=k.texture.format;$=At===am||At===im||At===nm}if($){const At=k.texture.type,Ut=At===ea||At===Js||At===bl||At===Tl||At===tm||At===em,Nt=ee.getClearColor(),Ot=ee.getClearAlpha(),$t=Nt.r,ae=Nt.g,Jt=Nt.b;Ut?(b[0]=$t,b[1]=ae,b[2]=Jt,b[3]=Ot,F.clearBufferuiv(F.COLOR,0,b)):(R[0]=$t,R[1]=ae,R[2]=Jt,R[3]=Ot,F.clearBufferiv(F.COLOR,0,R))}else lt|=F.COLOR_BUFFER_BIT}J&&(lt|=F.DEPTH_BUFFER_BIT),rt&&(lt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",St,!1),i.removeEventListener("webglcontextrestored",It,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),ee.dispose(),Zt.dispose(),te.dispose(),qt.dispose(),T.dispose(),it.dispose(),gt.dispose(),Ie.dispose(),X.dispose(),Yt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",zn),ht.removeEventListener("sessionend",Dl),ia.stop()};function St(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const C=Se.autoReset,J=Xt.enabled,rt=Xt.autoUpdate,lt=Xt.needsUpdate,$=Xt.type;Ft(),Se.autoReset=C,Xt.enabled=J,Xt.autoUpdate=rt,Xt.needsUpdate=lt,Xt.type=$}function Ht(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const J=C.target;J.removeEventListener("dispose",ue),Je(J)}function Je(C){xn(C),qt.remove(C)}function xn(C){const J=qt.get(C).programs;J!==void 0&&(J.forEach(function(rt){Yt.releaseProgram(rt)}),C.isShaderMaterial&&Yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,rt,lt,$,At){J===null&&(J=Ct);const Ut=$.isMesh&&$.matrixWorld.determinant()<0,Nt=Zc(C,J,rt,lt,$);Dt.setMaterial(lt,Ut);let Ot=rt.index,$t=1;if(lt.wireframe===!0){if(Ot=bt.getWireframeAttribute(rt),Ot===void 0)return;$t=2}const ae=rt.drawRange,Jt=rt.attributes.position;let Re=ae.start*$t,we=(ae.start+ae.count)*$t;At!==null&&(Re=Math.max(Re,At.start*$t),we=Math.min(we,(At.start+At.count)*$t)),Ot!==null?(Re=Math.max(Re,0),we=Math.min(we,Ot.count)):Jt!=null&&(Re=Math.max(Re,0),we=Math.min(we,Jt.count));const Ye=we-Re;if(Ye<0||Ye===1/0)return;Ie.setup($,lt,Nt,rt,Ot);let ke,ge=kt;if(Ot!==null&&(ke=vt.get(Ot),ge=_e,ge.setIndex(ke)),$.isMesh)lt.wireframe===!0?(Dt.setLineWidth(lt.wireframeLinewidth*re()),ge.setMode(F.LINES)):ge.setMode(F.TRIANGLES);else if($.isLine){let Wt=lt.linewidth;Wt===void 0&&(Wt=1),Dt.setLineWidth(Wt*re()),$.isLineSegments?ge.setMode(F.LINES):$.isLineLoop?ge.setMode(F.LINE_LOOP):ge.setMode(F.LINE_STRIP)}else $.isPoints?ge.setMode(F.POINTS):$.isSprite&&ge.setMode(F.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Pc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))ge.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Wt=$._multiDrawStarts,$e=$._multiDrawCounts,Me=$._multiDrawCount,Sn=Ot?vt.get(Ot).bytesPerElement:1,Ke=qt.get(lt).currentProgram.getUniforms();for(let Bn=0;Bn<Me;Bn++)Ke.setValue(F,"_gl_DrawID",Bn),ge.render(Wt[Bn]/Sn,$e[Bn])}else if($.isInstancedMesh)ge.renderInstances(Re,Ye,$.count);else if(rt.isInstancedBufferGeometry){const Wt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,$e=Math.min(rt.instanceCount,Wt);ge.renderInstances(Re,Ye,$e)}else ge.render(Re,Ye)};function Ae(C,J,rt){C.transparent===!0&&C.side===Ra&&C.forceSinglePass===!1?(C.side=ei,C.needsUpdate=!0,sa(C,J,rt),C.side=_s,C.needsUpdate=!0,sa(C,J,rt),C.side=Ra):sa(C,J,rt)}this.compile=function(C,J,rt=null){rt===null&&(rt=C),x=te.get(rt),x.init(J),P.push(x),rt.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),C!==rt&&C.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights();const lt=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const At=$.material;if(At)if(Array.isArray(At))for(let Ut=0;Ut<At.length;Ut++){const Nt=At[Ut];Ae(Nt,rt,$),lt.add(Nt)}else Ae(At,rt,$),lt.add(At)}),x=P.pop(),lt},this.compileAsync=function(C,J,rt=null){const lt=this.compile(C,J,rt);return new Promise($=>{function At(){if(lt.forEach(function(Ut){qt.get(Ut).currentProgram.isReady()&&lt.delete(Ut)}),lt.size===0){$(C);return}setTimeout(At,10)}oe.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ze=null;function yn(C){Ze&&Ze(C)}function zn(){ia.stop()}function Dl(){ia.start()}const ia=new gy;ia.setAnimationLoop(yn),typeof self<"u"&&ia.setContext(self),this.setAnimationLoop=function(C){Ze=C,ht.setAnimationLoop(C),C===null?ia.stop():ia.start()},ht.addEventListener("sessionstart",zn),ht.addEventListener("sessionend",Dl),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(J),J=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(N,C,J,k),x=te.get(C,P.length),x.init(J),P.push(x),Rt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),A.setFromProjectionMatrix(Rt),dt=this.localClippingEnabled,j=Tt.init(this.clippingPlanes,dt),S=Zt.get(C,L.length),S.init(),L.push(S),ht.enabled===!0&&ht.isPresenting===!0){const At=N.xr.getDepthSensingMesh();At!==null&&So(At,J,-1/0,N.sortObjects)}So(C,J,0,N.sortObjects),S.finish(),N.sortObjects===!0&&S.sort(Mt,Et),Pt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Pt&&ee.addToRenderList(S,C),this.info.render.frame++,j===!0&&Tt.beginShadows();const rt=x.state.shadowsArray;Xt.render(rt,C,J),j===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=S.opaque,$=S.transmissive;if(x.setupLights(),J.isArrayCamera){const At=J.cameras;if($.length>0)for(let Ut=0,Nt=At.length;Ut<Nt;Ut++){const Ot=At[Ut];xs(lt,$,C,Ot)}Pt&&ee.render(C);for(let Ut=0,Nt=At.length;Ut<Nt;Ut++){const Ot=At[Ut];vs(S,C,Ot,Ot.viewport)}}else $.length>0&&xs(lt,$,C,J),Pt&&ee.render(C),vs(S,C,J);k!==null&&z===0&&(U.updateMultisampleRenderTarget(k),U.updateRenderTargetMipmap(k)),C.isScene===!0&&C.onAfterRender(N,C,J),Ie.resetDefaultState(),D=-1,w=null,P.pop(),P.length>0?(x=P[P.length-1],j===!0&&Tt.setGlobalState(N.clippingPlanes,x.state.camera)):x=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function So(C,J,rt,lt){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||A.intersectsSprite(C)){lt&&wt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Rt);const Ut=gt.update(C),Nt=C.material;Nt.visible&&S.push(C,Ut,Nt,rt,wt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||A.intersectsObject(C))){const Ut=gt.update(C),Nt=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),wt.copy(C.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),wt.copy(Ut.boundingSphere.center)),wt.applyMatrix4(C.matrixWorld).applyMatrix4(Rt)),Array.isArray(Nt)){const Ot=Ut.groups;for(let $t=0,ae=Ot.length;$t<ae;$t++){const Jt=Ot[$t],Re=Nt[Jt.materialIndex];Re&&Re.visible&&S.push(C,Ut,Re,rt,wt.z,Jt)}}else Nt.visible&&S.push(C,Ut,Nt,rt,wt.z,null)}}const At=C.children;for(let Ut=0,Nt=At.length;Ut<Nt;Ut++)So(At[Ut],J,rt,lt)}function vs(C,J,rt,lt){const $=C.opaque,At=C.transmissive,Ut=C.transparent;x.setupLightsView(rt),j===!0&&Tt.setGlobalState(N.clippingPlanes,rt),lt&&Dt.viewport(V.copy(lt)),$.length>0&&aa($,J,rt),At.length>0&&aa(At,J,rt),Ut.length>0&&aa(Ut,J,rt),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function xs(C,J,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[lt.id]===void 0&&(x.state.transmissionRenderTarget[lt.id]=new $s(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Cl:ea,minFilter:Qs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const At=x.state.transmissionRenderTarget[lt.id],Ut=lt.viewport||V;At.setSize(Ut.z*N.transmissionResolutionScale,Ut.w*N.transmissionResolutionScale);const Nt=N.getRenderTarget();N.setRenderTarget(At),N.getClearColor(xt),pt=N.getClearAlpha(),pt<1&&N.setClearColor(16777215,.5),N.clear(),Pt&&ee.render(rt);const Ot=N.toneMapping;N.toneMapping=ps;const $t=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),x.setupLightsView(lt),j===!0&&Tt.setGlobalState(N.clippingPlanes,lt),aa(C,rt,lt),U.updateMultisampleRenderTarget(At),U.updateRenderTargetMipmap(At),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Jt=0,Re=J.length;Jt<Re;Jt++){const we=J[Jt],Ye=we.object,ke=we.geometry,ge=we.material,Wt=we.group;if(ge.side===Ra&&Ye.layers.test(lt.layers)){const $e=ge.side;ge.side=ei,ge.needsUpdate=!0,Hi(Ye,rt,lt,ke,ge,Wt),ge.side=$e,ge.needsUpdate=!0,ae=!0}}ae===!0&&(U.updateMultisampleRenderTarget(At),U.updateRenderTargetMipmap(At))}N.setRenderTarget(Nt),N.setClearColor(xt,pt),$t!==void 0&&(lt.viewport=$t),N.toneMapping=Ot}function aa(C,J,rt){const lt=J.isScene===!0?J.overrideMaterial:null;for(let $=0,At=C.length;$<At;$++){const Ut=C[$],Nt=Ut.object,Ot=Ut.geometry,$t=Ut.group;let ae=Ut.material;ae.allowOverride===!0&&lt!==null&&(ae=lt),Nt.layers.test(rt.layers)&&Hi(Nt,J,rt,Ot,ae,$t)}}function Hi(C,J,rt,lt,$,At){C.onBeforeRender(N,J,rt,lt,$,At),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(N,J,rt,lt,C,At),$.transparent===!0&&$.side===Ra&&$.forceSinglePass===!1?($.side=ei,$.needsUpdate=!0,N.renderBufferDirect(rt,J,lt,$,C,At),$.side=_s,$.needsUpdate=!0,N.renderBufferDirect(rt,J,lt,$,C,At),$.side=Ra):N.renderBufferDirect(rt,J,lt,$,C,At),C.onAfterRender(N,J,rt,lt,$,At)}function sa(C,J,rt){J.isScene!==!0&&(J=Ct);const lt=qt.get(C),$=x.state.lights,At=x.state.shadowsArray,Ut=$.state.version,Nt=Yt.getParameters(C,$.state,At,J,rt),Ot=Yt.getProgramCacheKey(Nt);let $t=lt.programs;lt.environment=C.isMeshStandardMaterial?J.environment:null,lt.fog=J.fog,lt.envMap=(C.isMeshStandardMaterial?it:T).get(C.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",ue),$t=new Map,lt.programs=$t);let ae=$t.get(Ot);if(ae!==void 0){if(lt.currentProgram===ae&&lt.lightsStateVersion===Ut)return Mo(C,Nt),ae}else Nt.uniforms=Yt.getUniforms(C),C.onBeforeCompile(Nt,N),ae=Yt.acquireProgram(Nt,Ot),$t.set(Ot,ae),lt.uniforms=Nt.uniforms;const Jt=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Jt.clippingPlanes=Tt.uniform),Mo(C,Nt),lt.needsLights=Eo(C),lt.lightsStateVersion=Ut,lt.needsLights&&(Jt.ambientLightColor.value=$.state.ambient,Jt.lightProbe.value=$.state.probe,Jt.directionalLights.value=$.state.directional,Jt.directionalLightShadows.value=$.state.directionalShadow,Jt.spotLights.value=$.state.spot,Jt.spotLightShadows.value=$.state.spotShadow,Jt.rectAreaLights.value=$.state.rectArea,Jt.ltc_1.value=$.state.rectAreaLTC1,Jt.ltc_2.value=$.state.rectAreaLTC2,Jt.pointLights.value=$.state.point,Jt.pointLightShadows.value=$.state.pointShadow,Jt.hemisphereLights.value=$.state.hemi,Jt.directionalShadowMap.value=$.state.directionalShadowMap,Jt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Jt.spotShadowMap.value=$.state.spotShadowMap,Jt.spotLightMatrix.value=$.state.spotLightMatrix,Jt.spotLightMap.value=$.state.spotLightMap,Jt.pointShadowMap.value=$.state.pointShadowMap,Jt.pointShadowMatrix.value=$.state.pointShadowMatrix),lt.currentProgram=ae,lt.uniformsList=null,ae}function Na(C){if(C.uniformsList===null){const J=C.currentProgram.getUniforms();C.uniformsList=zc.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function Mo(C,J){const rt=qt.get(C);rt.outputColorSpace=J.outputColorSpace,rt.batching=J.batching,rt.batchingColor=J.batchingColor,rt.instancing=J.instancing,rt.instancingColor=J.instancingColor,rt.instancingMorph=J.instancingMorph,rt.skinning=J.skinning,rt.morphTargets=J.morphTargets,rt.morphNormals=J.morphNormals,rt.morphColors=J.morphColors,rt.morphTargetsCount=J.morphTargetsCount,rt.numClippingPlanes=J.numClippingPlanes,rt.numIntersection=J.numClipIntersection,rt.vertexAlphas=J.vertexAlphas,rt.vertexTangents=J.vertexTangents,rt.toneMapping=J.toneMapping}function Zc(C,J,rt,lt,$){J.isScene!==!0&&(J=Ct),U.resetTextureUnits();const At=J.fog,Ut=lt.isMeshStandardMaterial?J.environment:null,Nt=k===null?N.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:go,Ot=(lt.isMeshStandardMaterial?it:T).get(lt.envMap||Ut),$t=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ae=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Jt=!!rt.morphAttributes.position,Re=!!rt.morphAttributes.normal,we=!!rt.morphAttributes.color;let Ye=ps;lt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ye=N.toneMapping);const ke=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ge=ke!==void 0?ke.length:0,Wt=qt.get(lt),$e=x.state.lights;if(j===!0&&(dt===!0||C!==w)){const Cn=C===w&&lt.id===D;Tt.setState(lt,C,Cn)}let Me=!1;lt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==$e.state.version||Wt.outputColorSpace!==Nt||$.isBatchedMesh&&Wt.batching===!1||!$.isBatchedMesh&&Wt.batching===!0||$.isBatchedMesh&&Wt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Wt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Wt.instancing===!1||!$.isInstancedMesh&&Wt.instancing===!0||$.isSkinnedMesh&&Wt.skinning===!1||!$.isSkinnedMesh&&Wt.skinning===!0||$.isInstancedMesh&&Wt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Wt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Wt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Wt.instancingMorph===!1&&$.morphTexture!==null||Wt.envMap!==Ot||lt.fog===!0&&Wt.fog!==At||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Tt.numPlanes||Wt.numIntersection!==Tt.numIntersection)||Wt.vertexAlphas!==$t||Wt.vertexTangents!==ae||Wt.morphTargets!==Jt||Wt.morphNormals!==Re||Wt.morphColors!==we||Wt.toneMapping!==Ye||Wt.morphTargetsCount!==ge)&&(Me=!0):(Me=!0,Wt.__version=lt.version);let Sn=Wt.currentProgram;Me===!0&&(Sn=sa(lt,J,$));let Ke=!1,Bn=!1,Ua=!1;const Xe=Sn.getUniforms(),ln=Wt.uniforms;if(Dt.useProgram(Sn.program)&&(Ke=!0,Bn=!0,Ua=!0),lt.id!==D&&(D=lt.id,Bn=!0),Ke||w!==C){Dt.buffers.depth.getReversed()?(ft.copy(C.projectionMatrix),kb(ft),Xb(ft),Xe.setValue(F,"projectionMatrix",ft)):Xe.setValue(F,"projectionMatrix",C.projectionMatrix),Xe.setValue(F,"viewMatrix",C.matrixWorldInverse);const wn=Xe.map.cameraPosition;wn!==void 0&&wn.setValue(F,Gt.setFromMatrixPosition(C.matrixWorld)),Qt.logarithmicDepthBuffer&&Xe.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Xe.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Bn=!0,Ua=!0)}if($.isSkinnedMesh){Xe.setOptional(F,$,"bindMatrix"),Xe.setOptional(F,$,"bindMatrixInverse");const Cn=$.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Xe.setValue(F,"boneTexture",Cn.boneTexture,U))}$.isBatchedMesh&&(Xe.setOptional(F,$,"batchingTexture"),Xe.setValue(F,"batchingTexture",$._matricesTexture,U),Xe.setOptional(F,$,"batchingIdTexture"),Xe.setValue(F,"batchingIdTexture",$._indirectTexture,U),Xe.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&Xe.setValue(F,"batchingColorTexture",$._colorsTexture,U));const pn=rt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ie.update($,rt,Sn),(Bn||Wt.receiveShadow!==$.receiveShadow)&&(Wt.receiveShadow=$.receiveShadow,Xe.setValue(F,"receiveShadow",$.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(ln.envMap.value=Ot,ln.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&J.environment!==null&&(ln.envMapIntensity.value=J.environmentIntensity),Bn&&(Xe.setValue(F,"toneMappingExposure",N.toneMappingExposure),Wt.needsLights&&Nl(ln,Ua),At&&lt.fog===!0&&Bt.refreshFogUniforms(ln,At),Bt.refreshMaterialUniforms(ln,lt,Q,st,x.state.transmissionRenderTarget[C.id]),zc.upload(F,Na(Wt),ln,U)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(zc.upload(F,Na(Wt),ln,U),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Xe.setValue(F,"center",$.center),Xe.setValue(F,"modelViewMatrix",$.modelViewMatrix),Xe.setValue(F,"normalMatrix",$.normalMatrix),Xe.setValue(F,"modelMatrix",$.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Cn=lt.uniformsGroups;for(let wn=0,ir=Cn.length;wn<ir;wn++){const ra=Cn[wn];X.update(ra,Sn),X.bind(ra,Sn)}}return Sn}function Nl(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function Eo(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(C,J,rt){const lt=qt.get(C);lt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),qt.get(C.texture).__webglTexture=J,qt.get(C.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:rt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){const rt=qt.get(C);rt.__webglFramebuffer=J,rt.__useDefaultFramebuffer=J===void 0};const ys=F.createFramebuffer();this.setRenderTarget=function(C,J=0,rt=0){k=C,H=J,z=rt;let lt=!0,$=null,At=!1,Ut=!1;if(C){const Ot=qt.get(C);if(Ot.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(F.FRAMEBUFFER,null),lt=!1;else if(Ot.__webglFramebuffer===void 0)U.setupRenderTarget(C);else if(Ot.__hasExternalTextures)U.rebindTextures(C,qt.get(C.texture).__webglTexture,qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Jt=C.depthTexture;if(Ot.__boundDepthTexture!==Jt){if(Jt!==null&&qt.has(Jt)&&(C.width!==Jt.image.width||C.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(C)}}const $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Ut=!0);const ae=qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[J])?$=ae[J][rt]:$=ae[J],At=!0):C.samples>0&&U.useMultisampledRTT(C)===!1?$=qt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?$=ae[rt]:$=ae,V.copy(C.viewport),ct.copy(C.scissor),ot=C.scissorTest}else V.copy(I).multiplyScalar(Q).floor(),ct.copy(ut).multiplyScalar(Q).floor(),ot=yt;if(rt!==0&&($=ys),Dt.bindFramebuffer(F.FRAMEBUFFER,$)&&lt&&Dt.drawBuffers(C,$),Dt.viewport(V),Dt.scissor(ct),Dt.setScissorTest(ot),At){const Ot=qt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ot.__webglTexture,rt)}else if(Ut){const Ot=qt.get(C.texture),$t=J;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.__webglTexture,rt,$t)}else if(C!==null&&rt!==0){const Ot=qt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,rt)}D=-1},this.readRenderTargetPixels=function(C,J,rt,lt,$,At,Ut){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){Dt.bindFramebuffer(F.FRAMEBUFFER,Nt);try{const Ot=C.texture,$t=Ot.format,ae=Ot.type;if(!Qt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-lt&&rt>=0&&rt<=C.height-$&&F.readPixels(J,rt,lt,$,ce.convert($t),ce.convert(ae),At)}finally{const Ot=k!==null?qt.get(k).__webglFramebuffer:null;Dt.bindFramebuffer(F.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,J,rt,lt,$,At,Ut){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt)if(J>=0&&J<=C.width-lt&&rt>=0&&rt<=C.height-$){Dt.bindFramebuffer(F.FRAMEBUFFER,Nt);const Ot=C.texture,$t=Ot.format,ae=Ot.type;if(!Qt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.bufferData(F.PIXEL_PACK_BUFFER,At.byteLength,F.STREAM_READ),F.readPixels(J,rt,lt,$,ce.convert($t),ce.convert(ae),0);const Re=k!==null?qt.get(k).__webglFramebuffer:null;Dt.bindFramebuffer(F.FRAMEBUFFER,Re);const we=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Vb(F,we,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,At),F.deleteBuffer(Jt),F.deleteSync(we),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,rt=0){const lt=Math.pow(2,-rt),$=Math.floor(C.image.width*lt),At=Math.floor(C.image.height*lt),Ut=J!==null?J.x:0,Nt=J!==null?J.y:0;U.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,rt,0,0,Ut,Nt,$,At),Dt.unbindTexture()};const Kc=F.createFramebuffer(),Ul=F.createFramebuffer();this.copyTextureToTexture=function(C,J,rt=null,lt=null,$=0,At=null){At===null&&($!==0?(Pc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=$,$=0):At=0);let Ut,Nt,Ot,$t,ae,Jt,Re,we,Ye;const ke=C.isCompressedTexture?C.mipmaps[At]:C.image;if(rt!==null)Ut=rt.max.x-rt.min.x,Nt=rt.max.y-rt.min.y,Ot=rt.isBox3?rt.max.z-rt.min.z:1,$t=rt.min.x,ae=rt.min.y,Jt=rt.isBox3?rt.min.z:0;else{const pn=Math.pow(2,-$);Ut=Math.floor(ke.width*pn),Nt=Math.floor(ke.height*pn),C.isDataArrayTexture?Ot=ke.depth:C.isData3DTexture?Ot=Math.floor(ke.depth*pn):Ot=1,$t=0,ae=0,Jt=0}lt!==null?(Re=lt.x,we=lt.y,Ye=lt.z):(Re=0,we=0,Ye=0);const ge=ce.convert(J.format),Wt=ce.convert(J.type);let $e;J.isData3DTexture?(U.setTexture3D(J,0),$e=F.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(U.setTexture2DArray(J,0),$e=F.TEXTURE_2D_ARRAY):(U.setTexture2D(J,0),$e=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,J.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,J.unpackAlignment);const Me=F.getParameter(F.UNPACK_ROW_LENGTH),Sn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ke=F.getParameter(F.UNPACK_SKIP_PIXELS),Bn=F.getParameter(F.UNPACK_SKIP_ROWS),Ua=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$t),F.pixelStorei(F.UNPACK_SKIP_ROWS,ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Jt);const Xe=C.isDataArrayTexture||C.isData3DTexture,ln=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){const pn=qt.get(C),Cn=qt.get(J),wn=qt.get(pn.__renderTarget),ir=qt.get(Cn.__renderTarget);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,wn.__webglFramebuffer),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let ra=0;ra<Ot;ra++)Xe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(C).__webglTexture,$,Jt+ra),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.get(J).__webglTexture,At,Ye+ra)),F.blitFramebuffer($t,ae,Ut,Nt,Re,we,Ut,Nt,F.DEPTH_BUFFER_BIT,F.NEAREST);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||qt.has(C)){const pn=qt.get(C),Cn=qt.get(J);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,Kc),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ul);for(let wn=0;wn<Ot;wn++)Xe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,$,Jt+wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,$),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Cn.__webglTexture,At,Ye+wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Cn.__webglTexture,At),$!==0?F.blitFramebuffer($t,ae,Ut,Nt,Re,we,Ut,Nt,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D($e,At,Re,we,Ye+wn,$t,ae,Ut,Nt):F.copyTexSubImage2D($e,At,Re,we,$t,ae,Ut,Nt);Dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?C.isDataTexture||C.isData3DTexture?F.texSubImage3D($e,At,Re,we,Ye,Ut,Nt,Ot,ge,Wt,ke.data):J.isCompressedArrayTexture?F.compressedTexSubImage3D($e,At,Re,we,Ye,Ut,Nt,Ot,ge,ke.data):F.texSubImage3D($e,At,Re,we,Ye,Ut,Nt,Ot,ge,Wt,ke):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,At,Re,we,Ut,Nt,ge,Wt,ke.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,At,Re,we,ke.width,ke.height,ge,ke.data):F.texSubImage2D(F.TEXTURE_2D,At,Re,we,Ut,Nt,ge,Wt,ke);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Sn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ke),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ua),At===0&&J.generateMipmaps&&F.generateMipmap($e),Dt.unbindTexture()},this.copyTextureToTexture3D=function(C,J,rt=null,lt=null,$=0){return Pc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,J,rt,lt,$)},this.initRenderTarget=function(C){qt.get(C).__webglFramebuffer===void 0&&U.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?U.setTextureCube(C,0):C.isData3DTexture?U.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?U.setTexture2DArray(C,0):U.setTexture2D(C,0),Dt.unbindTexture()},this.resetState=function(){H=0,z=0,k=null,Dt.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const Px={type:"change"},fm={type:"start"},My={type:"end"},wc=new Yc,zx=new fs,_C=Math.cos(70*Hb.DEG2RAD),_n=new tt,ti=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},op=1e-6;class gC extends UT{constructor(e,i=null){super(e,i),this.state=Ve.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:co.ROTATE,MIDDLE:co.DOLLY,RIGHT:co.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new tr,this._lastTargetPosition=new tt,this._quat=new tr().setFromUnitVectors(e.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ux,this._sphericalDelta=new ux,this._scale=1,this._panOffset=new tt,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new tt,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xC.bind(this),this._onPointerDown=vC.bind(this),this._onPointerUp=yC.bind(this),this._onContextMenu=RC.bind(this),this._onMouseWheel=EC.bind(this),this._onKeyDown=bC.bind(this),this._onTouchStart=TC.bind(this),this._onTouchMove=AC.bind(this),this._onMouseDown=SC.bind(this),this._onMouseMove=MC.bind(this),this._interceptControlDown=CC.bind(this),this._interceptControlUp=wC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Px),this.update(),this.state=Ve.NONE}update(e=null){const i=this.object.position;_n.copy(i).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=ti:r>Math.PI&&(r-=ti),l<-Math.PI?l+=ti:l>Math.PI&&(l-=ti),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),i.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=_n.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new tt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new tt(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(wc.origin.copy(this.object.position),wc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wc.direction))<_C?this.object.lookAt(this.target):(zx.setFromNormalAndCoplanarPoint(this.object.up,this.target),wc.intersectPlane(zx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>op||8*(1-this._lastQuaternion.dot(this.object.quaternion))>op||this._lastTargetPosition.distanceToSquared(this.target)>op?(this.dispatchEvent(Px),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){_n.setFromMatrixColumn(i,0),_n.multiplyScalar(-e),this._panOffset.add(_n)}_panUp(e,i){this.screenSpacePanning===!0?_n.setFromMatrixColumn(i,1):(_n.setFromMatrixColumn(i,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(e),this._panOffset.add(_n)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;_n.copy(l).sub(this.target);let f=_n.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new se,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function vC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function xC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function yC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(My),this.state=Ve.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function SC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case co.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ve.DOLLY;break;case co.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ve.ROTATE}break;case co.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(fm)}function MC(o){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function EC(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(o.preventDefault(),this.dispatchEvent(fm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(My))}function bC(o){this.enabled!==!1&&this._handleKeyDown(o)}function TC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ve.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ve.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(fm)}function AC(o){switch(this._trackPointer(o),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ve.NONE}}function RC(o){this.enabled!==!1&&o.preventDefault()}function CC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function DC(o,e){const i=document.createElement("canvas");i.width=256,i.height=96;const r=i.getContext("2d");r.fillStyle="rgba(15, 23, 42, 0.86)",r.beginPath(),r.roundRect(18,18,220,60,28),r.fill(),r.strokeStyle=e,r.lineWidth=4,r.stroke(),r.fillStyle="#f8fafc",r.font='700 34px "Segoe UI", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(o,128,49);const l=new yT(i),f=new cy({map:l,transparent:!0,depthTest:!1}),h=new gT(f);return h.scale.set(1.5,.56,1),h}const NC=({candidates:o,onSelectStock:e,dark:i})=>{var v,m;const r=De.useRef(null),l=De.useRef(null),f=De.useRef(null),[h,d]=De.useState(null),p=o.filter(y=>y.price_usd!==null);De.useEffect(()=>{const y=r.current;if(!y)return;const M=y.clientWidth||360,b=y.clientHeight||420,R=new mT;R.background=new Te(i?725536:988970);const S=new Ai(45,M/b,.1,100);S.position.set(9.5,7.5,11.5),l.current=S;const x=new mC({antialias:!0,powerPreference:"high-performance"});x.setSize(M,b),x.setPixelRatio(Math.min(window.devicePixelRatio,2)),y.innerHTML="",y.appendChild(x.domElement);const L=new gC(S,x.domElement);L.enableDamping=!0,L.dampingFactor=.07,L.minDistance=5,L.maxDistance=24,L.target.set(0,2.5,0),f.current=L,R.add(new CT(16777215,.75));const P=new RT(16777215,.9);P.position.set(8,14,10),R.add(P);const N=new NT(12,12,3359061,1976635);R.add(N);const W=new xo(5,3.6,5),H=new om({color:1096065,transparent:!0,opacity:.09,depthWrite:!1}),z=new Bi(W,H);z.position.set(3,4.2,2.2),R.add(z);const k=new dy(new ST(W),new Gc({color:1096065,transparent:!0,opacity:.35}));k.position.copy(z.position),R.add(k);const D=[],w=new Map;p.forEach((I,ut)=>{var Qt;const yt=I.quality_assessment,A=(yt==null?void 0:yt.traffic_light)??"RED",j=A==="GREEN"?"#10b981":A==="YELLOW"?"#f59e0b":"#ef4444",dt=A==="GREEN"?1096065:A==="YELLOW"?16096779:15680580,ft=Math.min(60,Math.max(0,Math.abs(I.pct_from_52w_high??0))),Rt=-4.5+ft/60*9.5,Gt=(yt==null?void 0:yt.quality_score)??8,wt=.5+Math.min(100,Math.max(0,Gt))/100*5.3,Ct=(Qt=yt==null?void 0:yt.metrics)==null?void 0:Qt.net_debt_to_cfo_annualized;let Pt=0;Ct==null?Pt=-2.2+(ut%5-2)*.45:Pt=4-(Math.max(-1,Math.min(6,Ct))+1)/7*8;const re=A==="GREEN"?.42:I.status==="B"?.38:.28,F=new Bi(new um(re,24,24),new MT({color:dt,emissive:dt,emissiveIntensity:A==="GREEN"?.35:.18,roughness:.25,metalness:.15}));F.position.set(Rt,wt,Pt),R.add(F),D.push(F),w.set(F,I);const rn=new di().setFromPoints([new tt(Rt,0,Pt),new tt(Rt,wt,Pt)]),oe=new Gc({color:dt,transparent:!0,opacity:.35});if(R.add(new hy(rn,oe)),A==="GREEN"||A==="YELLOW"||I.status==="B"||ft>=25){const Dt=DC(I.ticker,j);Dt.position.set(Rt,wt+re+.48,Pt),R.add(Dt)}});const V=new DT,ct=new se,ot=(I,ut)=>{const yt=x.domElement.getBoundingClientRect();ct.x=(I-yt.left)/yt.width*2-1,ct.y=-((ut-yt.top)/yt.height)*2+1,V.setFromCamera(ct,S);const A=V.intersectObjects(D,!1);return A.length>0?w.get(A[0].object)??null:null};let xt={x:0,y:0};const pt=I=>{xt={x:I.clientX,y:I.clientY}},q=I=>{if(Math.hypot(I.clientX-xt.x,I.clientY-xt.y)<8){const yt=ot(I.clientX,I.clientY);yt&&(d(yt),e(yt))}},st=I=>{const ut=ot(I.clientX,I.clientY);x.domElement.style.cursor=ut?"pointer":"grab",ut&&d(ut)};x.domElement.addEventListener("pointerdown",pt),x.domElement.addEventListener("pointerup",q),x.domElement.addEventListener("pointermove",st);const Q=()=>{if(!y)return;const I=y.clientWidth||360,ut=y.clientHeight||420;S.aspect=I/ut,S.updateProjectionMatrix(),x.setSize(I,ut)};window.addEventListener("resize",Q);let Mt=0;const Et=()=>{Mt=requestAnimationFrame(Et),L.update(),x.render(R,S)};return Et(),()=>{cancelAnimationFrame(Mt),window.removeEventListener("resize",Q),x.domElement.removeEventListener("pointerdown",pt),x.domElement.removeEventListener("pointerup",q),x.domElement.removeEventListener("pointermove",st),L.dispose(),x.dispose()}},[o,i,e]);const g=(y,M)=>{!l.current||!f.current||(l.current.position.set(...y),f.current.target.set(...M),f.current.update())};return B.jsxs("div",{className:"space-y-3",children:[B.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[B.jsxs("div",{children:[B.jsx("h2",{className:`text-base font-bold ${i?"text-white":"text-slate-900"}`,children:"🌌 3D Quality–Drawdown Radar (Three.js)"}),B.jsx("p",{className:`text-xs ${i?"text-slate-400":"text-slate-500"}`,children:'ลากเพื่อหมุน 360° · แตะที่ลูกบอลหุ้นเพื่อเปิดดูงบและเช็กลิสต์ · กล่องสีเขียว = โซน "ของดีราคาลงลึก"'})]}),B.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[B.jsx("button",{type:"button",onClick:()=>g([9.5,7.5,11.5],[0,2.5,0]),className:"rounded-full border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",children:"มุมมองรวม"}),B.jsx("button",{type:"button",onClick:()=>g([6.5,6.2,7.5],[2.8,4,2]),className:"rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300",children:"🎯 โซนของดีลงลึก"}),B.jsx("button",{type:"button",onClick:()=>g([0,15,.1],[0,0,0]),className:"rounded-full border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",children:"มุมมองด้านบน"})]})]}),B.jsxs("div",{className:"relative overflow-hidden rounded-2xl border border-slate-700 shadow-lg",children:[B.jsx("div",{ref:r,className:"h-[400px] w-full touch-none sm:h-[460px]"}),B.jsxs("div",{className:"pointer-events-none absolute left-3 top-3 rounded-xl bg-slate-900/80 px-3 py-2 text-[11px] text-slate-200 backdrop-blur",children:[B.jsx("div",{children:"➡ แกน X: ราคาลงลึกจาก 52W High"}),B.jsx("div",{children:"⬆ แกน Y: คะแนนคุณภาพเงินสด (0–100)"}),B.jsx("div",{children:"⬇ แกน Z (ด้านหน้า): หนี้ต่ำ / มีเงินสดสุทธิ"})]}),h&&B.jsxs("div",{className:"absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl bg-slate-900/90 px-3.5 py-2.5 text-xs text-white backdrop-blur sm:left-auto sm:min-w-[260px]",children:[B.jsxs("div",{children:[B.jsxs("div",{className:"font-bold",children:[h.ticker," · ",uo(h.price_usd)," (",bi(h.pct_from_52w_high)," 52W)"]}),B.jsxs("div",{className:"text-[11px] text-slate-300",children:[((v=h.quality_assessment)==null?void 0:v.traffic_light_label_th)??"รอประเมิน"," · คะแนน"," ",((m=h.quality_assessment)==null?void 0:m.quality_score)??"N/A"]})]}),B.jsx("button",{type:"button",onClick:()=>e(h),className:"shrink-0 rounded-lg bg-emerald-500 px-2.5 py-1.5 text-xs font-bold text-slate-950",children:"ดูไส้ใน"})]})]})]})},Bx="stockme_private_notes_v1",Ix="stockme_dark_mode_v1";function UC(){var Et;const[o,e]=De.useState(null),[i,r]=De.useState([]),[l,f]=De.useState(!0),[h,d]=De.useState(null),[p,g]=De.useState("brief"),[v,m]=De.useState(()=>{var I;try{const ut=localStorage.getItem(Ix);return ut!==null?ut==="1":((I=window.matchMedia)==null?void 0:I.call(window,"(prefers-color-scheme: dark)").matches)??!1}catch{return!1}}),[y,M]=De.useState("ALL"),[b,R]=De.useState(""),[S,x]=De.useState(null),[L,P]=De.useState([]),[N,W]=De.useState(null),[H,z]=De.useState(()=>{try{const I=localStorage.getItem(Bx);return I?JSON.parse(I):{}}catch{return{}}});De.useEffect(()=>{document.documentElement.classList.toggle("dark",v);try{localStorage.setItem(Ix,v?"1":"0")}catch{}},[v]),De.useEffect(()=>{try{localStorage.setItem(Bx,JSON.stringify(H))}catch{}},[H]),De.useEffect(()=>{const I=ut=>{ut.preventDefault(),W(ut)};return window.addEventListener("beforeinstallprompt",I),()=>window.removeEventListener("beforeinstallprompt",I)},[]),De.useEffect(()=>{let I=!0;return(async()=>{try{f(!0);const yt=Date.now(),[A,j]=await Promise.all([fetch(`./data/latest_manifest.json?t=${yt}`),fetch(`./data/latest_candidates.json?t=${yt}`)]);if(!A.ok||!j.ok)throw new Error("ไม่สามารถโหลดไฟล์ข้อมูลล่าสุดจาก ./data/ ได้");const dt=await A.json(),ft=await j.json();if(!I)return;e(dt);const Rt=ft.candidates??[];r(Rt),P(Gt=>Gt.length>0?Gt:Rt.slice(0,3).map(wt=>wt.ticker)),d(null)}catch(yt){I&&d(yt instanceof Error?yt.message:"เกิดข้อผิดพลาดในการโหลดข้อมูล")}finally{I&&f(!1)}})(),()=>{I=!1}},[]);const k=De.useMemo(()=>i.filter(I=>I.status==="B"),[i]),D=De.useMemo(()=>(k.length>0?k:i).slice(0,3),[i,k]),w=De.useMemo(()=>{var A;let I=0,ut=0,yt=0;for(const j of i){const dt=((A=j.quality_assessment)==null?void 0:A.traffic_light)??"RED";dt==="GREEN"?I++:dt==="YELLOW"?ut++:yt++}return{green:I,yellow:ut,red:yt}},[i]),V=De.useMemo(()=>{const I=b.trim().toLowerCase();return i.filter(ut=>{var A;const yt=((A=ut.quality_assessment)==null?void 0:A.traffic_light)??"RED";return y!=="ALL"&&yt!==y?!1:I?ut.ticker.toLowerCase().includes(I)||ut.company.toLowerCase().includes(I)||ut.sector.toLowerCase().includes(I):!0})},[i,y,b]),ct=De.useMemo(()=>L.map(I=>i.find(ut=>ut.ticker===I)).filter(I=>!!I),[L,i]),ot=I=>{z(ut=>{const yt=ut[I]??{starred:!1,note:"",targetBuyPrice:""};return{...ut,[I]:{...yt,starred:!yt.starred}}})},xt=(I,ut)=>{z(yt=>{const A=yt[I]??{starred:!0,note:"",targetBuyPrice:""};return{...yt,[I]:{...A,...ut}}})},pt=I=>{P(ut=>ut.includes(I)?ut.filter(yt=>yt!==I):ut.length>=3?[...ut.slice(1),I]:[...ut,I])},q=()=>{const I=new Blob([JSON.stringify(H,null,2)],{type:"application/json"}),ut=URL.createObjectURL(I),yt=document.createElement("a");yt.href=ut,yt.download=`stock-me-watchlist-${new Date().toISOString().slice(0,10)}.json`,yt.click(),URL.revokeObjectURL(ut)},st=I=>{var A;const ut=(A=I.target.files)==null?void 0:A[0];if(!ut)return;const yt=new FileReader;yt.onload=()=>{try{const j=JSON.parse(String(yt.result));z(j),alert("นำเข้า Watchlist และโน้ตส่วนตัวเรียบร้อยแล้วครับ")}catch{alert("ไฟล์ JSON ไม่ถูกต้องครับ")}},yt.readAsText(ut)},Q=De.useMemo(()=>Object.entries(H).filter(([,ut])=>ut.starred||ut.note.trim().length>0).map(([ut])=>ut).map(ut=>({ticker:ut,candidate:i.find(yt=>yt.ticker===ut)??null,meta:H[ut]})),[H,i]),Mt=[{key:"brief",label:"สรุป 30 วิ",icon:B.jsx(TE,{className:"h-4 w-4"})},{key:"radar3d",label:"3D Radar",icon:B.jsx(RE,{className:"h-4 w-4"})},{key:"screener",label:"คัดกรอง",icon:B.jsx(UE,{className:"h-4 w-4"})},{key:"compare",label:"เทียบหุ้น",icon:B.jsx(Hx,{className:"h-4 w-4"})},{key:"watchlist",label:"Watchlist",icon:B.jsx(Gx,{className:"h-4 w-4"})}];return B.jsxs("div",{className:`min-h-screen pb-24 transition-colors sm:pb-10 ${v?"bg-slate-950 text-slate-100":"bg-slate-50 text-slate-900"}`,children:[B.jsxs("header",{className:"sticky top-0 z-30 border-b border-slate-800/80 bg-slate-900/95 text-white backdrop-blur",children:[B.jsxs("div",{className:"mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3",children:[B.jsxs("div",{children:[B.jsxs("div",{className:"flex items-center gap-2",children:[B.jsx("span",{className:"inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400",children:B.jsx(GE,{className:"h-4 w-4"})}),B.jsx("h1",{className:"text-base font-extrabold tracking-tight sm:text-lg",children:"Stock Me"}),B.jsx("span",{className:"hidden rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300 sm:inline",children:"ที่ปรึกษาการเงินประจำวัน"})]}),o&&B.jsxs("div",{className:"mt-0.5 text-[11px] text-slate-400",children:["ข้อมูลตลาด ",o.market_asof_date??"N/A"," · ครบ ",o.coverage.price_checked,"/",o.universe.constituent_lines," (",o.coverage.percent_coverage,"%) · Run ",o.run_id]})]}),B.jsxs("div",{className:"flex items-center gap-2",children:[N&&B.jsxs("button",{type:"button",onClick:async()=>{await N.prompt(),await N.userChoice,W(null)},className:"inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400",children:[B.jsx(Cv,{className:"h-3.5 w-3.5"})," ติดตั้งแอป"]}),B.jsx("button",{type:"button",onClick:()=>m(I=>!I),title:"สลับโหมดมืด/สว่าง",className:"rounded-full border border-slate-700 bg-slate-800 p-2 text-slate-200 hover:bg-slate-700",children:v?B.jsx(XE,{className:"h-4 w-4 text-amber-300"}):B.jsx(OE,{className:"h-4 w-4"})})]})]}),B.jsx("div",{className:"mx-auto hidden max-w-5xl gap-1 px-4 pb-2 sm:flex",children:Mt.map(I=>B.jsxs("button",{type:"button",onClick:()=>g(I.key),className:`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${p===I.key?"bg-emerald-500 text-slate-950":"text-slate-300 hover:bg-slate-800 hover:text-white"}`,children:[I.icon,I.label]},I.key))})]}),B.jsxs("main",{className:"mx-auto max-w-5xl px-4 py-5",children:[l&&B.jsx("div",{className:"rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900",children:"กำลังโหลดข้อมูลตลาดและงบ SEC ล่าสุด..."}),h&&B.jsxs("div",{className:"rounded-2xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200",children:["⚠️ ",h]}),!l&&!h&&o&&B.jsxs(B.Fragment,{children:[p==="brief"&&B.jsxs("div",{className:"space-y-5",children:[B.jsxs("section",{className:`rounded-2xl border p-4 shadow-sm ${v?"border-slate-800 bg-slate-900":"border-slate-200 bg-white"}`,children:[B.jsx("div",{className:"text-xs font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400",children:"สรุป 30 วินาที — คำแนะนำวันนี้"}),B.jsx("h2",{className:"mt-1 text-lg font-extrabold",children:o.coverage.valuation_ready===0?"🟡 พักเงินสดไว้ก่อน — วันนี้ยังไม่มีหุ้นพร้อมซื้อทันที":`🟢 มีหุ้นผ่านเกณฑ์พร้อมประเมินซื้อ ${o.coverage.valuation_ready} ตัว`}),B.jsxs("p",{className:`mt-1 text-xs ${v?"text-slate-400":"text-slate-600"}`,children:["ทุกตัวในคิวยังอยู่ที่สถานะ ",B.jsx("code",{children:"valuation_status = not_ready"})," (ระบบไม่เดา Fair Value ให้เอง) — ใช้คัดเลือกเฉพาะ"," ",B.jsx("strong",{children:"Top 3 ที่ผ่านด่านกันหุ้นรวยปลอม"})," ไปศึกษาต่อเพื่อประหยัดเวลาครับ"]}),B.jsxs("div",{className:"mt-3 grid grid-cols-3 gap-2",children:[B.jsxs("div",{className:`rounded-xl p-3 ${v?"bg-slate-800/70":"bg-slate-50"}`,children:[B.jsx("div",{className:"text-[11px] text-slate-500",children:"🟢 ของดีจริง"}),B.jsx("div",{className:"text-xl font-extrabold text-emerald-500",children:w.green})]}),B.jsxs("div",{className:`rounded-xl p-3 ${v?"bg-slate-800/70":"bg-slate-50"}`,children:[B.jsx("div",{className:"text-[11px] text-slate-500",children:"🟡 ต้องเช็กเพิ่ม"}),B.jsx("div",{className:"text-xl font-extrabold text-amber-500",children:w.yellow})]}),B.jsxs("div",{className:`rounded-xl p-3 ${v?"bg-slate-800/70":"bg-slate-50"}`,children:[B.jsx("div",{className:"text-[11px] text-slate-500",children:"🔴 ระวังกับดัก/ไม่ครบ"}),B.jsx("div",{className:"text-xl font-extrabold text-rose-500",children:w.red})]})]})]}),B.jsxs("section",{className:"space-y-3",children:[B.jsxs("div",{className:"flex items-center justify-between",children:[B.jsxs("h2",{className:"text-base font-extrabold",children:["⭐ Top ",D.length," หุ้นที่คุ้มค่าเวลาอ่านที่สุดวันนี้"]}),B.jsx("button",{type:"button",onClick:()=>g("radar3d"),className:"text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400",children:"เปิดดูใน 3D Radar →"})]}),B.jsx("div",{className:"space-y-4",children:D.map((I,ut)=>{var yt;return B.jsx(wv,{candidate:I,rank:ut+1,starred:!!((yt=H[I.ticker])!=null&&yt.starred),compared:L.includes(I.ticker),onToggleStar:ot,onToggleCompare:pt,dark:v},I.ticker)})})]})]}),p==="radar3d"&&B.jsx(NC,{candidates:i,onSelectStock:I=>x(I),dark:v}),p==="screener"&&B.jsxs("div",{className:"space-y-4",children:[B.jsxs("div",{className:`flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3 ${v?"border-slate-800 bg-slate-900":"border-slate-200 bg-white"}`,children:[B.jsx("div",{className:"flex flex-wrap gap-1.5",children:[["ALL",`ทั้งหมด (${i.length})`],["GREEN",`🟢 เขียว (${w.green})`],["YELLOW",`🟡 เหลือง (${w.yellow})`],["RED",`🔴 แดง (${w.red})`]].map(([I,ut])=>B.jsx("button",{type:"button",onClick:()=>M(I),className:`rounded-full px-3 py-1 text-xs font-bold transition ${y===I?"bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950":v?"bg-slate-800 text-slate-300":"bg-slate-100 text-slate-700"}`,children:ut},I))}),B.jsxs("div",{className:"relative w-full sm:w-64",children:[B.jsx(BE,{className:"pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"}),B.jsx("input",{type:"search",value:b,onChange:I=>R(I.target.value),placeholder:"ค้นหาหุ้น เช่น VRT, NFLX...",className:`w-full rounded-full border py-1.5 pl-8 pr-3 text-xs outline-none ${v?"border-slate-700 bg-slate-800 text-white placeholder:text-slate-400":"border-slate-200 bg-slate-50 text-slate-900"}`})]})]}),B.jsx("div",{className:`overflow-hidden rounded-2xl border ${v?"border-slate-800 bg-slate-900":"border-slate-200 bg-white"}`,children:B.jsx("div",{className:"overflow-x-auto",children:B.jsxs("table",{className:"w-full text-left text-xs",children:[B.jsx("thead",{className:v?"bg-slate-800/80 text-slate-300":"bg-slate-50 text-slate-600",children:B.jsxs("tr",{children:[B.jsx("th",{className:"px-3 py-2.5",children:"หุ้น"}),B.jsx("th",{className:"px-3 py-2.5",children:"ไฟจราจร"}),B.jsx("th",{className:"px-3 py-2.5 text-right",children:"ราคา"}),B.jsx("th",{className:"px-3 py-2.5 text-right",children:"5 วัน"}),B.jsx("th",{className:"px-3 py-2.5 text-right",children:"จาก 52W"}),B.jsx("th",{className:"px-3 py-2.5 text-right",children:"คะแนน"}),B.jsx("th",{className:"px-3 py-2.5",children:"ข้อสรุป"})]})}),B.jsx("tbody",{className:`divide-y ${v?"divide-slate-800":"divide-slate-100"}`,children:V.map(I=>{var A,j,dt;const ut=((A=I.quality_assessment)==null?void 0:A.traffic_light)??"RED",yt=ut==="GREEN"?"🟢":ut==="YELLOW"?"🟡":"🔴";return B.jsxs("tr",{onClick:()=>x(I),className:`cursor-pointer transition ${v?"hover:bg-slate-800/70":"hover:bg-slate-50"}`,children:[B.jsxs("td",{className:"px-3 py-2.5",children:[B.jsx("div",{className:"font-bold",children:I.ticker}),B.jsx("div",{className:"text-[11px] text-slate-500",children:I.sector})]}),B.jsxs("td",{className:"px-3 py-2.5 whitespace-nowrap",children:[yt," ",ut]}),B.jsx("td",{className:"px-3 py-2.5 text-right font-mono",children:uo(I.price_usd)}),B.jsx("td",{className:`px-3 py-2.5 text-right font-mono ${(I.five_day_return_pct??0)>=0?"text-emerald-500":"text-rose-500"}`,children:bi(I.five_day_return_pct)}),B.jsx("td",{className:"px-3 py-2.5 text-right font-mono text-rose-500",children:bi(I.pct_from_52w_high)}),B.jsx("td",{className:"px-3 py-2.5 text-right font-mono font-bold",children:((j=I.quality_assessment)==null?void 0:j.quality_score)??"—"}),B.jsx("td",{className:"max-w-[240px] truncate px-3 py-2.5 text-slate-500 dark:text-slate-400",children:((dt=I.quality_assessment)==null?void 0:dt.one_line_verdict_th)??"รอตรวจงบ"})]},I.ticker)})})]})})})]}),p==="compare"&&B.jsxs("div",{className:"space-y-4",children:[B.jsxs("div",{className:`rounded-2xl border p-3.5 ${v?"border-slate-800 bg-slate-900":"border-slate-200 bg-white"}`,children:[B.jsx("div",{className:"text-xs font-bold",children:"เลือกหุ้นเปรียบเทียบสูงสุด 3 ตัว (แตะเพื่อสลับ):"}),B.jsx("div",{className:"mt-2 flex flex-wrap gap-1.5",children:i.slice(0,12).map(I=>{const ut=L.includes(I.ticker);return B.jsx("button",{type:"button",onClick:()=>pt(I.ticker),className:`rounded-full px-2.5 py-1 text-xs font-bold transition ${ut?"bg-emerald-500 text-slate-950":v?"bg-slate-800 text-slate-300":"bg-slate-100 text-slate-700"}`,children:I.ticker},I.ticker)})})]}),ct.length===0?B.jsx("div",{className:"rounded-2xl border p-6 text-center text-sm text-slate-500",children:"เลือกหุ้นอย่างน้อย 1 ตัวด้านบนเพื่อเปรียบเทียบครับ"}):B.jsx("div",{className:`overflow-x-auto rounded-2xl border ${v?"border-slate-800 bg-slate-900":"border-slate-200 bg-white"}`,children:B.jsxs("table",{className:"w-full text-left text-xs",children:[B.jsx("thead",{className:v?"bg-slate-800/80":"bg-slate-50",children:B.jsxs("tr",{children:[B.jsx("th",{className:"px-3 py-3",children:"ตัวชี้วัด (ของดีจริง vs หุ้นรวยปลอม)"}),ct.map(I=>B.jsxs("th",{className:"px-3 py-3 text-right",children:[B.jsx("div",{className:"text-sm font-extrabold",children:I.ticker}),B.jsx("div",{className:"text-[11px] font-normal text-slate-500",children:I.sector})]},I.ticker))]})}),B.jsx("tbody",{className:`divide-y ${v?"divide-slate-800":"divide-slate-100"}`,children:[{label:"ไฟจราจร",fn:I=>{var ut;return((ut=I.quality_assessment)==null?void 0:ut.traffic_light_label_th)??"N/A"}},{label:"คะแนนคุณภาพ (0–100)",fn:I=>{var ut,yt;return((ut=I.quality_assessment)==null?void 0:ut.quality_score)!==null&&((yt=I.quality_assessment)==null?void 0:yt.quality_score)!==void 0?`${I.quality_assessment.quality_score}/100`:"N/A"}},{label:"ราคาล่าสุด",fn:I=>uo(I.price_usd)},{label:"ลงจาก 52W High",fn:I=>bi(I.pct_from_52w_high)},{label:"Operating Margin",fn:I=>{var ut,yt;return((ut=I.quality_assessment)==null?void 0:ut.metrics.operating_margin_pct)!==null&&((yt=I.quality_assessment)==null?void 0:yt.metrics.operating_margin_pct)!==void 0?`${I.quality_assessment.metrics.operating_margin_pct.toFixed(1)}%`:"N/A"}},{label:"Cash Conversion (CFO/NI)",fn:I=>{var ut,yt;return((ut=I.quality_assessment)==null?void 0:ut.metrics.cash_conversion_ratio)!==null&&((yt=I.quality_assessment)==null?void 0:yt.metrics.cash_conversion_ratio)!==void 0?`${I.quality_assessment.metrics.cash_conversion_ratio.toFixed(2)}x`:"N/A"}},{label:"True FCF (หลังหัก SBC)",fn:I=>{var ut,yt;return Vx(((yt=(ut=I.sec_fundamentals_snapshot)==null?void 0:ut.fcf_after_sbc)==null?void 0:yt.value)??null)}},{label:"SBC % ของ FCF",fn:I=>{var ut,yt;return((ut=I.quality_assessment)==null?void 0:ut.metrics.sbc_pct_of_fcf)!==null&&((yt=I.quality_assessment)==null?void 0:yt.metrics.sbc_pct_of_fcf)!==void 0?`${I.quality_assessment.metrics.sbc_pct_of_fcf.toFixed(1)}%`:"N/A"}},{label:"Net Debt / CFO ต่อปี",fn:I=>{var ut,yt;return((ut=I.quality_assessment)==null?void 0:ut.metrics.net_debt_to_cfo_annualized)!==null&&((yt=I.quality_assessment)==null?void 0:yt.metrics.net_debt_to_cfo_annualized)!==void 0?`${I.quality_assessment.metrics.net_debt_to_cfo_annualized.toFixed(2)}x`:"N/A"}},{label:"สถานะ Valuation",fn:I=>I.valuation_status}].map(I=>B.jsxs("tr",{children:[B.jsx("td",{className:"px-3 py-2.5 font-semibold",children:I.label}),ct.map(ut=>B.jsx("td",{className:"px-3 py-2.5 text-right font-mono",children:I.fn(ut)},ut.ticker))]},I.label))})]})})]}),p==="watchlist"&&B.jsxs("div",{className:"space-y-4",children:[B.jsxs("div",{className:`flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-4 ${v?"border-slate-800 bg-slate-900":"border-slate-200 bg-white"}`,children:[B.jsxs("div",{children:[B.jsx("h2",{className:"text-base font-extrabold",children:"⭐ Watchlist & โน้ตส่วนตัว (เก็บในเครื่องคุณ 100%)"}),B.jsxs("p",{className:`text-xs ${v?"text-slate-400":"text-slate-500"}`,children:["ข้อมูลทั้งหมดบันทึกใน ",B.jsx("code",{children:"localStorage"})," บนเบราว์เซอร์ของคุณเท่านั้น ไม่ถูกส่งขึ้น GitHub สาธารณะ"]})]}),B.jsxs("div",{className:"flex gap-2",children:[B.jsxs("button",{type:"button",onClick:q,className:"inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800",children:[B.jsx(Cv,{className:"h-3.5 w-3.5"})," สำรอง JSON"]}),B.jsxs("label",{className:"inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800",children:[B.jsx(WE,{className:"h-3.5 w-3.5"})," นำเข้า",B.jsx("input",{type:"file",accept:"application/json",onChange:st,className:"hidden"})]})]})]}),Q.length===0?B.jsxs("div",{className:`rounded-2xl border p-8 text-center text-sm ${v?"border-slate-800 bg-slate-900 text-slate-400":"border-slate-200 bg-white text-slate-500"}`,children:["ยังไม่มีหุ้นใน Watchlist — กดรูปดาว ⭐ บนการ์ดหุ้นในหน้า ",B.jsx("strong",{children:"สรุป 30 วิ"})," เพื่อปักหมุดและจดโน้ตได้เลยครับ"]}):B.jsx("div",{className:"space-y-3",children:Q.map(({ticker:I,candidate:ut,meta:yt})=>{var A;return B.jsxs("div",{className:`rounded-2xl border p-4 ${v?"border-slate-800 bg-slate-900":"border-slate-200 bg-white"}`,children:[B.jsxs("div",{className:"flex items-center justify-between gap-2",children:[B.jsxs("div",{children:[B.jsx("span",{className:"text-base font-extrabold",children:I})," ",ut&&B.jsxs("span",{className:"text-xs text-slate-500",children:[uo(ut.price_usd)," (",bi(ut.pct_from_52w_high)," 52W) ·"," ",(A=ut.quality_assessment)==null?void 0:A.traffic_light_label_th]})]}),B.jsx("button",{type:"button",onClick:()=>ot(I),className:"text-xs font-semibold text-rose-500 hover:underline",children:"เอาดาวออก"})]}),B.jsxs("div",{className:"mt-3 grid gap-2 sm:grid-cols-3",children:[B.jsxs("div",{className:"sm:col-span-1",children:[B.jsx("label",{className:"block text-[11px] font-semibold text-slate-500",children:"ราคาที่อยากรอศึกษา/ซื้อ (สมมติฐานส่วนตัว)"}),B.jsx("input",{type:"text",value:yt.targetBuyPrice??"",onChange:j=>xt(I,{targetBuyPrice:j.target.value}),placeholder:"เช่น $160 (รอทำ DCF)",className:`mt-1 w-full rounded-lg border px-2.5 py-1.5 text-xs outline-none ${v?"border-slate-700 bg-slate-800 text-white":"border-slate-200 bg-slate-50"}`})]}),B.jsxs("div",{className:"sm:col-span-2",children:[B.jsx("label",{className:"block text-[11px] font-semibold text-slate-500",children:"โน้ตส่วนตัว (เหตุผลที่สนใจ / เงื่อนไขล้มสมมติฐาน)"}),B.jsx("input",{type:"text",value:yt.note,onChange:j=>xt(I,{note:j.target.value}),placeholder:"เช่น รอเช็ก Book-to-Bill งบ Q4 ก่อน...",className:`mt-1 w-full rounded-lg border px-2.5 py-1.5 text-xs outline-none ${v?"border-slate-700 bg-slate-800 text-white":"border-slate-200 bg-slate-50"}`})]})]})]},I)})})]}),B.jsxs("footer",{className:`mt-8 rounded-2xl border p-4 text-xs ${v?"border-slate-800 bg-slate-900/60 text-slate-400":"border-slate-200 bg-white text-slate-500"}`,children:[B.jsx("div",{className:"font-bold text-slate-700 dark:text-slate-300",children:"หลักธรรมาภิบาล (Stock Me Governance)"}),B.jsxs("ul",{className:"mt-1 list-disc space-y-0.5 pl-4",children:[B.jsxs("li",{children:["ไม่ใช่คำแนะนำให้ซื้อทันที: ทุกตัวที่ ",B.jsx("code",{children:"valuation_status = not_ready"})," ใช้เพื่อคัดเลือกหุ้นไปศึกษาต่อเท่านั้น"]}),B.jsx("li",{children:"ระบบไม่เดา Fair Value เอง และเปิดเผยข้อมูล SEC ที่ขาดหายหรือเก่าเกินเกณฑ์อย่างตรงไปตรงมา"})]})]})]})]}),S&&B.jsx("div",{className:"fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-2 backdrop-blur-sm sm:items-center sm:p-4",onClick:()=>x(null),children:B.jsxs("div",{className:"max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl",onClick:I=>I.stopPropagation(),children:[B.jsx("div",{className:"sticky top-0 z-10 flex justify-end bg-transparent p-2",children:B.jsx("button",{type:"button",onClick:()=>x(null),className:"rounded-full bg-slate-900/90 p-2 text-white shadow-lg hover:bg-slate-800",children:B.jsx(KE,{className:"h-4 w-4"})})}),B.jsx("div",{className:"-mt-10",children:B.jsx(wv,{candidate:S,starred:!!((Et=H[S.ticker])!=null&&Et.starred),compared:L.includes(S.ticker),onToggleStar:ot,onToggleCompare:pt,dark:v})})]})}),B.jsx("nav",{className:`fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t sm:hidden ${v?"border-slate-800 bg-slate-900/95 text-slate-400":"border-slate-200 bg-white/95 text-slate-500"} backdrop-blur`,children:Mt.map(I=>{const ut=p===I.key;return B.jsxs("button",{type:"button",onClick:()=>g(I.key),className:`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-bold ${ut?"text-emerald-500":""}`,children:[I.icon,B.jsx("span",{children:I.label})]},I.key)})})]})}"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});hE.createRoot(document.getElementById("root")).render(B.jsx(De.StrictMode,{children:B.jsx(UC,{})}));
