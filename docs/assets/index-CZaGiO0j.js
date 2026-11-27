(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function ax(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var rd={exports:{}},jl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ev;function DS(){if(Ev)return jl;Ev=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:d,ref:l!==void 0?l:null,props:c}}return jl.Fragment=t,jl.jsx=i,jl.jsxs=i,jl}var bv;function US(){return bv||(bv=1,rd.exports=DS()),rd.exports}var tt=US(),sd={exports:{}},xe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tv;function LS(){if(Tv)return xe;Tv=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),y=Symbol.iterator;function M(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,S={};function _(z,rt,yt){this.props=z,this.context=rt,this.refs=S,this.updater=yt||E}_.prototype.isReactComponent={},_.prototype.setState=function(z,rt){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,rt,"setState")},_.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function P(){}P.prototype=_.prototype;function O(z,rt,yt){this.props=z,this.context=rt,this.refs=S,this.updater=yt||E}var D=O.prototype=new P;D.constructor=O,A(D,_.prototype),D.isPureReactComponent=!0;var k=Array.isArray;function L(){}var U={H:null,A:null,T:null,S:null},G=Object.prototype.hasOwnProperty;function C(z,rt,yt){var Q=yt.ref;return{$$typeof:s,type:z,key:rt,ref:Q!==void 0?Q:null,props:yt}}function w(z,rt){return C(z.type,rt,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function B(z){var rt={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(yt){return rt[yt]})}var K=/\/+/g;function ft(z,rt){return typeof z=="object"&&z!==null&&z.key!=null?B(""+z.key):rt.toString(36)}function gt(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(L,L):(z.status="pending",z.then(function(rt){z.status==="pending"&&(z.status="fulfilled",z.value=rt)},function(rt){z.status==="pending"&&(z.status="rejected",z.reason=rt)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function I(z,rt,yt,Q,ht){var Et=typeof z;(Et==="undefined"||Et==="boolean")&&(z=null);var pt=!1;if(z===null)pt=!0;else switch(Et){case"bigint":case"string":case"number":pt=!0;break;case"object":switch(z.$$typeof){case s:case t:pt=!0;break;case g:return pt=z._init,I(pt(z._payload),rt,yt,Q,ht)}}if(pt)return ht=ht(z),pt=Q===""?"."+ft(z,0):Q,k(ht)?(yt="",pt!=null&&(yt=pt.replace(K,"$&/")+"/"),I(ht,rt,yt,"",function(ue){return ue})):ht!=null&&(H(ht)&&(ht=w(ht,yt+(ht.key==null||z&&z.key===ht.key?"":(""+ht.key).replace(K,"$&/")+"/")+pt)),rt.push(ht)),1;pt=0;var Pt=Q===""?".":Q+":";if(k(z))for(var Gt=0;Gt<z.length;Gt++)Q=z[Gt],Et=Pt+ft(Q,Gt),pt+=I(Q,rt,yt,Et,ht);else if(Gt=M(z),typeof Gt=="function")for(z=Gt.call(z),Gt=0;!(Q=z.next()).done;)Q=Q.value,Et=Pt+ft(Q,Gt++),pt+=I(Q,rt,yt,Et,ht);else if(Et==="object"){if(typeof z.then=="function")return I(gt(z),rt,yt,Q,ht);throw rt=String(z),Error("Objects are not valid as a React child (found: "+(rt==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":rt)+"). If you meant to render a collection of children, use an array instead.")}return pt}function Y(z,rt,yt){if(z==null)return z;var Q=[],ht=0;return I(z,Q,"","",function(Et){return rt.call(yt,Et,ht++)}),Q}function $(z){if(z._status===-1){var rt=z._result;rt=rt(),rt.then(function(yt){(z._status===0||z._status===-1)&&(z._status=1,z._result=yt)},function(yt){(z._status===0||z._status===-1)&&(z._status=2,z._result=yt)}),z._status===-1&&(z._status=0,z._result=rt)}if(z._status===1)return z._result.default;throw z._result}var St=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var rt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(rt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},Tt={map:Y,forEach:function(z,rt,yt){Y(z,function(){rt.apply(this,arguments)},yt)},count:function(z){var rt=0;return Y(z,function(){rt++}),rt},toArray:function(z){return Y(z,function(rt){return rt})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return xe.Activity=v,xe.Children=Tt,xe.Component=_,xe.Fragment=i,xe.Profiler=l,xe.PureComponent=O,xe.StrictMode=r,xe.Suspense=p,xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=U,xe.__COMPILER_RUNTIME={__proto__:null,c:function(z){return U.H.useMemoCache(z)}},xe.cache=function(z){return function(){return z.apply(null,arguments)}},xe.cacheSignal=function(){return null},xe.cloneElement=function(z,rt,yt){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Q=A({},z.props),ht=z.key;if(rt!=null)for(Et in rt.key!==void 0&&(ht=""+rt.key),rt)!G.call(rt,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&rt.ref===void 0||(Q[Et]=rt[Et]);var Et=arguments.length-2;if(Et===1)Q.children=yt;else if(1<Et){for(var pt=Array(Et),Pt=0;Pt<Et;Pt++)pt[Pt]=arguments[Pt+2];Q.children=pt}return C(z.type,ht,Q)},xe.createContext=function(z){return z={$$typeof:d,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},xe.createElement=function(z,rt,yt){var Q,ht={},Et=null;if(rt!=null)for(Q in rt.key!==void 0&&(Et=""+rt.key),rt)G.call(rt,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(ht[Q]=rt[Q]);var pt=arguments.length-2;if(pt===1)ht.children=yt;else if(1<pt){for(var Pt=Array(pt),Gt=0;Gt<pt;Gt++)Pt[Gt]=arguments[Gt+2];ht.children=Pt}if(z&&z.defaultProps)for(Q in pt=z.defaultProps,pt)ht[Q]===void 0&&(ht[Q]=pt[Q]);return C(z,Et,ht)},xe.createRef=function(){return{current:null}},xe.forwardRef=function(z){return{$$typeof:h,render:z}},xe.isValidElement=H,xe.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:$}},xe.memo=function(z,rt){return{$$typeof:m,type:z,compare:rt===void 0?null:rt}},xe.startTransition=function(z){var rt=U.T,yt={};U.T=yt;try{var Q=z(),ht=U.S;ht!==null&&ht(yt,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(L,St)}catch(Et){St(Et)}finally{rt!==null&&yt.types!==null&&(rt.types=yt.types),U.T=rt}},xe.unstable_useCacheRefresh=function(){return U.H.useCacheRefresh()},xe.use=function(z){return U.H.use(z)},xe.useActionState=function(z,rt,yt){return U.H.useActionState(z,rt,yt)},xe.useCallback=function(z,rt){return U.H.useCallback(z,rt)},xe.useContext=function(z){return U.H.useContext(z)},xe.useDebugValue=function(){},xe.useDeferredValue=function(z,rt){return U.H.useDeferredValue(z,rt)},xe.useEffect=function(z,rt){return U.H.useEffect(z,rt)},xe.useEffectEvent=function(z){return U.H.useEffectEvent(z)},xe.useId=function(){return U.H.useId()},xe.useImperativeHandle=function(z,rt,yt){return U.H.useImperativeHandle(z,rt,yt)},xe.useInsertionEffect=function(z,rt){return U.H.useInsertionEffect(z,rt)},xe.useLayoutEffect=function(z,rt){return U.H.useLayoutEffect(z,rt)},xe.useMemo=function(z,rt){return U.H.useMemo(z,rt)},xe.useOptimistic=function(z,rt){return U.H.useOptimistic(z,rt)},xe.useReducer=function(z,rt,yt){return U.H.useReducer(z,rt,yt)},xe.useRef=function(z){return U.H.useRef(z)},xe.useState=function(z){return U.H.useState(z)},xe.useSyncExternalStore=function(z,rt,yt){return U.H.useSyncExternalStore(z,rt,yt)},xe.useTransition=function(){return U.H.useTransition()},xe.version="19.2.4",xe}var Av;function Ip(){return Av||(Av=1,sd.exports=LS()),sd.exports}var Ye=Ip();const rx=ax(Ye);var od={exports:{}},Zl={},ld={exports:{}},cd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wv;function NS(){return wv||(wv=1,(function(s){function t(I,Y){var $=I.length;I.push(Y);t:for(;0<$;){var St=$-1>>>1,Tt=I[St];if(0<l(Tt,Y))I[St]=Y,I[$]=Tt,$=St;else break t}}function i(I){return I.length===0?null:I[0]}function r(I){if(I.length===0)return null;var Y=I[0],$=I.pop();if($!==Y){I[0]=$;t:for(var St=0,Tt=I.length,z=Tt>>>1;St<z;){var rt=2*(St+1)-1,yt=I[rt],Q=rt+1,ht=I[Q];if(0>l(yt,$))Q<Tt&&0>l(ht,yt)?(I[St]=ht,I[Q]=$,St=Q):(I[St]=yt,I[rt]=$,St=rt);else if(Q<Tt&&0>l(ht,$))I[St]=ht,I[Q]=$,St=Q;else break t}}return Y}function l(I,Y){var $=I.sortIndex-Y.sortIndex;return $!==0?$:I.id-Y.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();s.unstable_now=function(){return d.now()-h}}var p=[],m=[],g=1,v=null,y=3,M=!1,E=!1,A=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(I){for(var Y=i(m);Y!==null;){if(Y.callback===null)r(m);else if(Y.startTime<=I)r(m),Y.sortIndex=Y.expirationTime,t(p,Y);else break;Y=i(m)}}function k(I){if(A=!1,D(I),!E)if(i(p)!==null)E=!0,L||(L=!0,B());else{var Y=i(m);Y!==null&&gt(k,Y.startTime-I)}}var L=!1,U=-1,G=5,C=-1;function w(){return S?!0:!(s.unstable_now()-C<G)}function H(){if(S=!1,L){var I=s.unstable_now();C=I;var Y=!0;try{t:{E=!1,A&&(A=!1,P(U),U=-1),M=!0;var $=y;try{e:{for(D(I),v=i(p);v!==null&&!(v.expirationTime>I&&w());){var St=v.callback;if(typeof St=="function"){v.callback=null,y=v.priorityLevel;var Tt=St(v.expirationTime<=I);if(I=s.unstable_now(),typeof Tt=="function"){v.callback=Tt,D(I),Y=!0;break e}v===i(p)&&r(p),D(I)}else r(p);v=i(p)}if(v!==null)Y=!0;else{var z=i(m);z!==null&&gt(k,z.startTime-I),Y=!1}}break t}finally{v=null,y=$,M=!1}Y=void 0}}finally{Y?B():L=!1}}}var B;if(typeof O=="function")B=function(){O(H)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,ft=K.port2;K.port1.onmessage=H,B=function(){ft.postMessage(null)}}else B=function(){_(H,0)};function gt(I,Y){U=_(function(){I(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(I){I.callback=null},s.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<I?Math.floor(1e3/I):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_next=function(I){switch(y){case 1:case 2:case 3:var Y=3;break;default:Y=y}var $=y;y=Y;try{return I()}finally{y=$}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(I,Y){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var $=y;y=I;try{return Y()}finally{y=$}},s.unstable_scheduleCallback=function(I,Y,$){var St=s.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?St+$:St):$=St,I){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=$+Tt,I={id:g++,callback:Y,priorityLevel:I,startTime:$,expirationTime:Tt,sortIndex:-1},$>St?(I.sortIndex=$,t(m,I),i(p)===null&&I===i(m)&&(A?(P(U),U=-1):A=!0,gt(k,$-St))):(I.sortIndex=Tt,t(p,I),E||M||(E=!0,L||(L=!0,B()))),I},s.unstable_shouldYield=w,s.unstable_wrapCallback=function(I){var Y=y;return function(){var $=y;y=Y;try{return I.apply(this,arguments)}finally{y=$}}}})(cd)),cd}var Rv;function OS(){return Rv||(Rv=1,ld.exports=NS()),ld.exports}var ud={exports:{}},vi={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cv;function zS(){if(Cv)return vi;Cv=1;var s=Ip();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:p,containerInfo:m,implementation:g}}var d=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return vi.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,vi.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},vi.flushSync=function(p){var m=d.T,g=r.p;try{if(d.T=null,r.p=2,p)return p()}finally{d.T=m,r.p=g,r.d.f()}},vi.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(p,m))},vi.prefetchDNS=function(p){typeof p=="string"&&r.d.D(p)},vi.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin),y=typeof m.integrity=="string"?m.integrity:void 0,M=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?r.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:y,fetchPriority:M}):g==="script"&&r.d.X(p,{crossOrigin:v,integrity:y,fetchPriority:M,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},vi.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);r.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(p)},vi.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin);r.d.L(p,g,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},vi.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);r.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(p)},vi.requestFormReset=function(p){r.d.r(p)},vi.unstable_batchedUpdates=function(p,m){return p(m)},vi.useFormState=function(p,m,g){return d.H.useFormState(p,m,g)},vi.useFormStatus=function(){return d.H.useHostTransitionStatus()},vi.version="19.2.4",vi}var Dv;function PS(){if(Dv)return ud.exports;Dv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),ud.exports=zS(),ud.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function IS(){if(Uv)return Zl;Uv=1;var s=OS(),t=Ip(),i=PS();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(r(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===o)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=f;else{for(var x=!1,b=u.child;b;){if(b===a){x=!0,a=u,o=f;break}if(b===o){x=!0,o=u,a=f;break}b=b.sibling}if(!x){for(b=f.child;b;){if(b===a){x=!0,a=f,o=u;break}if(b===o){x=!0,o=f,a=u;break}b=b.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var v=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),P=Symbol.for("react.consumer"),O=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),U=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function B(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var K=Symbol.for("react.client.reference");function ft(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===K?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case A:return"Fragment";case _:return"Profiler";case S:return"StrictMode";case k:return"Suspense";case L:return"SuspenseList";case C:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case O:return e.displayName||"Context";case P:return(e._context.displayName||"Context")+".Consumer";case D:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case U:return n=e.displayName||null,n!==null?n:ft(e.type)||"Memo";case G:n=e._payload,e=e._init;try{return ft(e(n))}catch{}}return null}var gt=Array.isArray,I=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$={pending:!1,data:null,method:null,action:null},St=[],Tt=-1;function z(e){return{current:e}}function rt(e){0>Tt||(e.current=St[Tt],St[Tt]=null,Tt--)}function yt(e,n){Tt++,St[Tt]=e.current,e.current=n}var Q=z(null),ht=z(null),Et=z(null),pt=z(null);function Pt(e,n){switch(yt(Et,n),yt(ht,e),yt(Q,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?qg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=qg(n),e=Yg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rt(Q),yt(Q,e)}function Gt(){rt(Q),rt(ht),rt(Et)}function ue(e){e.memoizedState!==null&&yt(pt,e);var n=Q.current,a=Yg(n,e.type);n!==a&&(yt(ht,e),yt(Q,a))}function Ke(e){ht.current===e&&(rt(Q),rt(ht)),pt.current===e&&(rt(pt),Wl._currentValue=$)}var fe,tn;function Z(e){if(fe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",tn=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+e+tn}var Kn=!1;function Ee(e,n){if(!e||Kn)return"";Kn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(ct){var ot=ct}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(ct){ot=ct}e.call(_t.prototype)}}else{try{throw Error()}catch(ct){ot=ct}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(ct){if(ct&&ot&&typeof ct.stack=="string")return[ct.stack,ot.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],b=f[1];if(x&&b){var F=x.split(`
`),it=b.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<it.length&&!it[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===it.length)for(o=F.length-1,u=it.length-1;1<=o&&0<=u&&F[o]!==it[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==it[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==it[u]){var dt=`
`+F[o].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=o&&0<=u);break}}}finally{Kn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Z(a):""}function Ce(e,n){switch(e.tag){case 26:case 27:case 5:return Z(e.type);case 16:return Z("Lazy");case 13:return e.child!==n&&n!==null?Z("Suspense Fallback"):Z("Suspense");case 19:return Z("SuspenseList");case 0:case 15:return Ee(e.type,!1);case 11:return Ee(e.type.render,!1);case 1:return Ee(e.type,!0);case 31:return Z("Activity");default:return""}}function te(e){try{var n="",a=null;do n+=Ce(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var je=Object.prototype.hasOwnProperty,Jt=s.unstable_scheduleCallback,N=s.unstable_cancelCallback,T=s.unstable_shouldYield,at=s.unstable_requestPaint,mt=s.unstable_now,Mt=s.unstable_getCurrentPriorityLevel,et=s.unstable_ImmediatePriority,Zt=s.unstable_UserBlockingPriority,Ct=s.unstable_NormalPriority,Ft=s.unstable_LowPriority,ye=s.unstable_IdlePriority,bt=s.log,It=s.unstable_setDisableYieldValue,$t=null,Yt=null;function Nt(e){if(typeof bt=="function"&&It(e),Yt&&typeof Yt.setStrictMode=="function")try{Yt.setStrictMode($t,e)}catch{}}var ae=Math.clz32?Math.clz32:X,he=Math.log,en=Math.LN2;function X(e){return e>>>=0,e===0?32:31-(he(e)/en|0)|0}var Dt=256,ut=262144,xt=4194304;function Ut(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lt(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var b=o&134217727;return b!==0?(o=b&~f,o!==0?u=Ut(o):(x&=b,x!==0?u=Ut(x):a||(a=b&~e,a!==0&&(u=Ut(a))))):(b=o&~f,b!==0?u=Ut(b):x!==0?u=Ut(x):a||(a=o&~e,a!==0&&(u=Ut(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function oe(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function mn(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gn(){var e=xt;return xt<<=1,(xt&62914560)===0&&(xt=4194304),e}function Ve(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function In(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Qn(e,n,a,o,u,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var b=e.entanglements,F=e.expirationTimes,it=e.hiddenUpdates;for(a=x&~a;0<a;){var dt=31-ae(a),_t=1<<dt;b[dt]=0,F[dt]=-1;var ot=it[dt];if(ot!==null)for(it[dt]=null,dt=0;dt<ot.length;dt++){var ct=ot[dt];ct!==null&&(ct.lane&=-536870913)}a&=~_t}o!==0&&Ma(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function Ma(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-ae(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Ya(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-ae(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function Jn(e,n){var a=n&-n;return a=(a&42)!==0?1:za(a),(a&(e.suspendedLanes|n))!==0?0:a}function za(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Li(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Pa(){var e=Y.p;return e!==0?e:(e=window.event,e===void 0?32:gv(e.type))}function Wi(e,n){var a=Y.p;try{return Y.p=e,n()}finally{Y.p=a}}var Ei=Math.random().toString(36).slice(2),hn="__reactFiber$"+Ei,Cn="__reactProps$"+Ei,Ni="__reactContainer$"+Ei,Oi="__reactEvents$"+Ei,rs="__reactListeners$"+Ei,Vs="__reactHandles$"+Ei,R="__reactResources$"+Ei,j="__reactMarker$"+Ei;function lt(e){delete e[hn],delete e[Cn],delete e[Oi],delete e[rs],delete e[Vs]}function st(e){var n=e[hn];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Ni]||a[hn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=tv(e);e!==null;){if(a=e[hn])return a;e=tv(e)}return n}e=a,a=e.parentNode}return null}function q(e){if(e=e[hn]||e[Ni]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function At(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function wt(e){var n=e[R];return n||(n=e[R]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Rt(e){e[j]=!0}var kt=new Set,re={};function ie(e,n){Vt(e,n),Vt(e+"Capture",n)}function Vt(e,n){for(re[e]=n,e=0;e<n.length;e++)kt.add(n[e])}var Ne=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Le={},zt={};function ke(e){return je.call(zt,e)?!0:je.call(Le,e)?!1:Ne.test(e)?zt[e]=!0:(Le[e]=!0,!1)}function le(e,n,a){if(ke(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Bt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function dn(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+o)}}function ce(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ri(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Xi(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Dn(e){if(!e._valueTracker){var n=ri(e)?"checked":"value";e._valueTracker=Xi(e,n,""+e[n])}}function Ea(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=ri(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}function Oe(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var mi=/[\n"\\]/g;function Un(e){return e.replace(mi,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function _n(e,n,a,o,u,f,x,b){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ce(n)):e.value!==""+ce(n)&&(e.value=""+ce(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?Bn(e,x,ce(n)):a!=null?Bn(e,x,ce(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+ce(b):e.removeAttribute("name")}function zi(e,n,a,o,u,f,x,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Dn(e);return}a=a!=null?""+ce(a):"",n=n!=null?""+ce(n):a,b||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=b?e.checked:!!o,e.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),Dn(e)}function Bn(e,n,a){n==="number"&&Oe(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function xn(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+ce(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function ks(e,n,a){if(n!=null&&(n=""+ce(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ce(a):""}function cl(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(gt(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ce(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Dn(e)}function ja(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var yc=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ss(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||yc.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function qi(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&ss(e,u,o)}else for(var f in n)n.hasOwnProperty(f)&&ss(e,f,n[f])}function Za(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var os=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ls(e){return lf.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function sa(){}var Ws=null;function Wt(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var de=null,Kt=null;function jt(e){var n=q(e);if(n&&(e=n.stateNode)){var a=e[Cn]||null;t:switch(e=n.stateNode,n.type){case"input":if(_n(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Un(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[Cn]||null;if(!u)throw Error(r(90));_n(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&Ea(o)}break t;case"textarea":ks(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&xn(e,!!a.multiple,n,!1)}}}var Ht=!1;function ge(e,n,a){if(Ht)return e(n,a);Ht=!0;try{var o=e(n);return o}finally{if(Ht=!1,(de!==null||Kt!==null)&&(nu(),de&&(n=de,e=Kt,Kt=de=null,jt(n),e)))for(n=0;n<e.length;n++)jt(e[n])}}function be(e,n){var a=e.stateNode;if(a===null)return null;var o=a[Cn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var pe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),We=!1;if(pe)try{var En={};Object.defineProperty(En,"passive",{get:function(){We=!0}}),window.addEventListener("test",En,En),window.removeEventListener("test",En,En)}catch{We=!1}var Xe=null,li=null,ve=null;function me(){if(ve)return ve;var e,n=li,a=n.length,o,u="value"in Xe?Xe.value:Xe.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var x=a-e;for(o=1;o<=x&&n[a-o]===u[f-o];o++);return ve=u.slice(e,1<o?1-o:void 0)}function De(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ze(){return!0}function bn(){return!1}function vn(e){function n(a,o,u,f,x){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(a=e[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?ze:bn,this.isPropagationStopped=bn,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ze)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ze)},persist:function(){},isPersistent:ze}),n}var Fn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pi=vn(Fn),Ln=v({},Fn,{view:0,detail:0}),Nn=vn(Ln),_e,$n,Tn,Ue=v({},Ln,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:us,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tn&&(Tn&&e.type==="mousemove"?(_e=e.screenX-Tn.screenX,$n=e.screenY-Tn.screenY):$n=_e=0,Tn=e),_e)},movementY:function(e){return"movementY"in e?e.movementY:$n}}),wn=vn(Ue),bi=v({},Ue,{dataTransfer:0}),Ia=vn(bi),gi=v({},Ln,{relatedTarget:0}),Yi=vn(gi),oa=v({},Fn,{animationName:0,elapsedTime:0,pseudoElement:0}),la=vn(oa),ji=v({},Fn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ti=vn(ji),Ka=v({},Fn,{data:0}),ba=vn(Ka),cs={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ul={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uf(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=ul[e])?!!n[e]:!1}function us(){return uf}var qt=v({},Ln,{key:function(e){if(e.key){var n=cs[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=De(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:us,charCode:function(e){return e.type==="keypress"?De(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?De(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),we=vn(qt),ne=v({},Ue,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yn=vn(ne),On=v({},Ln,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:us}),ca=vn(On),Ta=v({},Fn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xs=vn(Ta),jx=v({},Ue,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Zx=vn(jx),Kx=v({},Fn,{newState:0,oldState:0}),Qx=vn(Kx),Jx=[9,13,27,32],ff=pe&&"CompositionEvent"in window,fl=null;pe&&"documentMode"in document&&(fl=document.documentMode);var $x=pe&&"TextEvent"in window&&!fl,Jp=pe&&(!ff||fl&&8<fl&&11>=fl),$p=" ",tm=!1;function em(e,n){switch(e){case"keyup":return Jx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var qs=!1;function ty(e,n){switch(e){case"compositionend":return nm(n);case"keypress":return n.which!==32?null:(tm=!0,$p);case"textInput":return e=n.data,e===$p&&tm?null:e;default:return null}}function ey(e,n){if(qs)return e==="compositionend"||!ff&&em(e,n)?(e=me(),ve=li=Xe=null,qs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Jp&&n.locale!=="ko"?null:n.data;default:return null}}var ny={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function im(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ny[e.type]:n==="textarea"}function am(e,n,a,o){de?Kt?Kt.push(o):Kt=[o]:de=o,n=cu(n,"onChange"),0<n.length&&(a=new Pi("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var hl=null,dl=null;function iy(e){Hg(e,0)}function Sc(e){var n=At(e);if(Ea(n))return e}function rm(e,n){if(e==="change")return n}var sm=!1;if(pe){var hf;if(pe){var df="oninput"in document;if(!df){var om=document.createElement("div");om.setAttribute("oninput","return;"),df=typeof om.oninput=="function"}hf=df}else hf=!1;sm=hf&&(!document.documentMode||9<document.documentMode)}function lm(){hl&&(hl.detachEvent("onpropertychange",cm),dl=hl=null)}function cm(e){if(e.propertyName==="value"&&Sc(dl)){var n=[];am(n,dl,e,Wt(e)),ge(iy,n)}}function ay(e,n,a){e==="focusin"?(lm(),hl=n,dl=a,hl.attachEvent("onpropertychange",cm)):e==="focusout"&&lm()}function ry(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Sc(dl)}function sy(e,n){if(e==="click")return Sc(n)}function oy(e,n){if(e==="input"||e==="change")return Sc(n)}function ly(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Zi=typeof Object.is=="function"?Object.is:ly;function pl(e,n){if(Zi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!je.call(n,u)||!Zi(e[u],n[u]))return!1}return!0}function um(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fm(e,n){var a=um(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=um(a)}}function hm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?hm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function dm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Oe(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Oe(e.document)}return n}function pf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var cy=pe&&"documentMode"in document&&11>=document.documentMode,Ys=null,mf=null,ml=null,gf=!1;function pm(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;gf||Ys==null||Ys!==Oe(o)||(o=Ys,"selectionStart"in o&&pf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),ml&&pl(ml,o)||(ml=o,o=cu(mf,"onSelect"),0<o.length&&(n=new Pi("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Ys)))}function fs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var js={animationend:fs("Animation","AnimationEnd"),animationiteration:fs("Animation","AnimationIteration"),animationstart:fs("Animation","AnimationStart"),transitionrun:fs("Transition","TransitionRun"),transitionstart:fs("Transition","TransitionStart"),transitioncancel:fs("Transition","TransitionCancel"),transitionend:fs("Transition","TransitionEnd")},vf={},mm={};pe&&(mm=document.createElement("div").style,"AnimationEvent"in window||(delete js.animationend.animation,delete js.animationiteration.animation,delete js.animationstart.animation),"TransitionEvent"in window||delete js.transitionend.transition);function hs(e){if(vf[e])return vf[e];if(!js[e])return e;var n=js[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in mm)return vf[e]=n[a];return e}var gm=hs("animationend"),vm=hs("animationiteration"),_m=hs("animationstart"),uy=hs("transitionrun"),fy=hs("transitionstart"),hy=hs("transitioncancel"),xm=hs("transitionend"),ym=new Map,_f="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_f.push("scrollEnd");function Aa(e,n){ym.set(e,n),ie(n,[e])}var Mc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ua=[],Zs=0,xf=0;function Ec(){for(var e=Zs,n=xf=Zs=0;n<e;){var a=ua[n];ua[n++]=null;var o=ua[n];ua[n++]=null;var u=ua[n];ua[n++]=null;var f=ua[n];if(ua[n++]=null,o!==null&&u!==null){var x=o.pending;x===null?u.next=u:(u.next=x.next,x.next=u),o.pending=u}f!==0&&Sm(a,u,f)}}function bc(e,n,a,o){ua[Zs++]=e,ua[Zs++]=n,ua[Zs++]=a,ua[Zs++]=o,xf|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function yf(e,n,a,o){return bc(e,n,a,o),Tc(e)}function ds(e,n){return bc(e,null,null,n),Tc(e)}function Sm(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-ae(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function Tc(e){if(50<Il)throw Il=0,Ch=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ks={};function dy(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ki(e,n,a,o){return new dy(e,n,a,o)}function Sf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qa(e,n){var a=e.alternate;return a===null?(a=Ki(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Mm(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ac(e,n,a,o,u,f){var x=0;if(o=e,typeof e=="function")Sf(e)&&(x=1);else if(typeof e=="string")x=_S(e,a,Q.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case C:return e=Ki(31,a,n,u),e.elementType=C,e.lanes=f,e;case A:return ps(a.children,u,f,n);case S:x=8,u|=24;break;case _:return e=Ki(12,a,n,u|2),e.elementType=_,e.lanes=f,e;case k:return e=Ki(13,a,n,u),e.elementType=k,e.lanes=f,e;case L:return e=Ki(19,a,n,u),e.elementType=L,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case O:x=10;break t;case P:x=9;break t;case D:x=11;break t;case U:x=14;break t;case G:x=16,o=null;break t}x=29,a=Error(r(130,e===null?"null":typeof e,"")),o=null}return n=Ki(x,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function ps(e,n,a,o){return e=Ki(7,e,o,n),e.lanes=a,e}function Mf(e,n,a){return e=Ki(6,e,null,n),e.lanes=a,e}function Em(e){var n=Ki(18,null,null,0);return n.stateNode=e,n}function Ef(e,n,a){return n=Ki(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var bm=new WeakMap;function fa(e,n){if(typeof e=="object"&&e!==null){var a=bm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:te(n)},bm.set(e,n),n)}return{value:e,source:n,stack:te(n)}}var Qs=[],Js=0,wc=null,gl=0,ha=[],da=0,Dr=null,Ba=1,Fa="";function Ja(e,n){Qs[Js++]=gl,Qs[Js++]=wc,wc=e,gl=n}function Tm(e,n,a){ha[da++]=Ba,ha[da++]=Fa,ha[da++]=Dr,Dr=e;var o=Ba;e=Fa;var u=32-ae(o)-1;o&=~(1<<u),a+=1;var f=32-ae(n)+u;if(30<f){var x=u-u%5;f=(o&(1<<x)-1).toString(32),o>>=x,u-=x,Ba=1<<32-ae(n)+u|a<<u|o,Fa=f+e}else Ba=1<<f|a<<u|o,Fa=e}function bf(e){e.return!==null&&(Ja(e,1),Tm(e,1,0))}function Tf(e){for(;e===wc;)wc=Qs[--Js],Qs[Js]=null,gl=Qs[--Js],Qs[Js]=null;for(;e===Dr;)Dr=ha[--da],ha[da]=null,Fa=ha[--da],ha[da]=null,Ba=ha[--da],ha[da]=null}function Am(e,n){ha[da++]=Ba,ha[da++]=Fa,ha[da++]=Dr,Ba=n.id,Fa=n.overflow,Dr=e}var ci=null,Sn=null,qe=!1,Ur=null,pa=!1,Af=Error(r(519));function Lr(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw vl(fa(n,e)),Af}function wm(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[hn]=e,n[Cn]=o,a){case"dialog":Ie("cancel",n),Ie("close",n);break;case"iframe":case"object":case"embed":Ie("load",n);break;case"video":case"audio":for(a=0;a<Fl.length;a++)Ie(Fl[a],n);break;case"source":Ie("error",n);break;case"img":case"image":case"link":Ie("error",n),Ie("load",n);break;case"details":Ie("toggle",n);break;case"input":Ie("invalid",n),zi(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Ie("invalid",n);break;case"textarea":Ie("invalid",n),cl(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Wg(n.textContent,a)?(o.popover!=null&&(Ie("beforetoggle",n),Ie("toggle",n)),o.onScroll!=null&&Ie("scroll",n),o.onScrollEnd!=null&&Ie("scrollend",n),o.onClick!=null&&(n.onclick=sa),n=!0):n=!1,n||Lr(e,!0)}function Rm(e){for(ci=e.return;ci;)switch(ci.tag){case 5:case 31:case 13:pa=!1;return;case 27:case 3:pa=!0;return;default:ci=ci.return}}function $s(e){if(e!==ci)return!1;if(!qe)return Rm(e),qe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Wh(e.type,e.memoizedProps)),a=!a),a&&Sn&&Lr(e),Rm(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Sn=$g(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Sn=$g(e)}else n===27?(n=Sn,qr(e.type)?(e=Zh,Zh=null,Sn=e):Sn=n):Sn=ci?ga(e.stateNode.nextSibling):null;return!0}function ms(){Sn=ci=null,qe=!1}function wf(){var e=Ur;return e!==null&&(Hi===null?Hi=e:Hi.push.apply(Hi,e),Ur=null),e}function vl(e){Ur===null?Ur=[e]:Ur.push(e)}var Rf=z(null),gs=null,$a=null;function Nr(e,n,a){yt(Rf,n._currentValue),n._currentValue=a}function tr(e){e._currentValue=Rf.current,rt(Rf)}function Cf(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Df(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var F=0;F<n.length;F++)if(b.context===n[F]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),Cf(f.return,a,e),o||(x=null);break t}f=b.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(r(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),Cf(x,a,e),x=null}else x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===e){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function to(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var b=u.type;Zi(u.pendingProps.value,x.value)||(e!==null?e.push(b):e=[b])}}else if(u===pt.current){if(x=u.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Wl):e=[Wl])}u=u.return}e!==null&&Df(n,e,a,o),n.flags|=262144}function Rc(e){for(e=e.firstContext;e!==null;){if(!Zi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vs(e){gs=e,$a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ui(e){return Cm(gs,e)}function Cc(e,n){return gs===null&&vs(e),Cm(e,n)}function Cm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},$a===null){if(e===null)throw Error(r(308));$a=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else $a=$a.next=n;return a}var py=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},my=s.unstable_scheduleCallback,gy=s.unstable_NormalPriority,kn={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uf(){return{controller:new py,data:new Map,refCount:0}}function _l(e){e.refCount--,e.refCount===0&&my(gy,function(){e.controller.abort()})}var xl=null,Lf=0,eo=0,no=null;function vy(e,n){if(xl===null){var a=xl=[];Lf=0,eo=zh(),no={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Lf++,n.then(Dm,Dm),n}function Dm(){if(--Lf===0&&xl!==null){no!==null&&(no.status="fulfilled");var e=xl;xl=null,eo=0,no=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function _y(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Um=I.S;I.S=function(e,n){pg=mt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&vy(e,n),Um!==null&&Um(e,n)};var _s=z(null);function Nf(){var e=_s.current;return e!==null?e:pn.pooledCache}function Dc(e,n){n===null?yt(_s,_s.current):yt(_s,n.pool)}function Lm(){var e=Nf();return e===null?null:{parent:kn._currentValue,pool:e}}var io=Error(r(460)),Of=Error(r(474)),Uc=Error(r(542)),Lc={then:function(){}};function Nm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Om(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(sa,sa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Pm(e),e;default:if(typeof n.status=="string")n.then(sa,sa);else{if(e=pn,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Pm(e),e}throw ys=n,io}}function xs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ys=a,io):a}}var ys=null;function zm(){if(ys===null)throw Error(r(459));var e=ys;return ys=null,e}function Pm(e){if(e===io||e===Uc)throw Error(r(483))}var ao=null,yl=0;function Nc(e){var n=yl;return yl+=1,ao===null&&(ao=[]),Om(ao,e,n)}function Sl(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Oc(e,n){throw n.$$typeof===y?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Im(e){function n(J,V){if(e){var nt=J.deletions;nt===null?(J.deletions=[V],J.flags|=16):nt.push(V)}}function a(J,V){if(!e)return null;for(;V!==null;)n(J,V),V=V.sibling;return null}function o(J){for(var V=new Map;J!==null;)J.key!==null?V.set(J.key,J):V.set(J.index,J),J=J.sibling;return V}function u(J,V){return J=Qa(J,V),J.index=0,J.sibling=null,J}function f(J,V,nt){return J.index=nt,e?(nt=J.alternate,nt!==null?(nt=nt.index,nt<V?(J.flags|=67108866,V):nt):(J.flags|=67108866,V)):(J.flags|=1048576,V)}function x(J){return e&&J.alternate===null&&(J.flags|=67108866),J}function b(J,V,nt,vt){return V===null||V.tag!==6?(V=Mf(nt,J.mode,vt),V.return=J,V):(V=u(V,nt),V.return=J,V)}function F(J,V,nt,vt){var ee=nt.type;return ee===A?dt(J,V,nt.props.children,vt,nt.key):V!==null&&(V.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===G&&xs(ee)===V.type)?(V=u(V,nt.props),Sl(V,nt),V.return=J,V):(V=Ac(nt.type,nt.key,nt.props,null,J.mode,vt),Sl(V,nt),V.return=J,V)}function it(J,V,nt,vt){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=Ef(nt,J.mode,vt),V.return=J,V):(V=u(V,nt.children||[]),V.return=J,V)}function dt(J,V,nt,vt,ee){return V===null||V.tag!==7?(V=ps(nt,J.mode,vt,ee),V.return=J,V):(V=u(V,nt),V.return=J,V)}function _t(J,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Mf(""+V,J.mode,nt),V.return=J,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case M:return nt=Ac(V.type,V.key,V.props,null,J.mode,nt),Sl(nt,V),nt.return=J,nt;case E:return V=Ef(V,J.mode,nt),V.return=J,V;case G:return V=xs(V),_t(J,V,nt)}if(gt(V)||B(V))return V=ps(V,J.mode,nt,null),V.return=J,V;if(typeof V.then=="function")return _t(J,Nc(V),nt);if(V.$$typeof===O)return _t(J,Cc(J,V),nt);Oc(J,V)}return null}function ot(J,V,nt,vt){var ee=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return ee!==null?null:b(J,V,""+nt,vt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case M:return nt.key===ee?F(J,V,nt,vt):null;case E:return nt.key===ee?it(J,V,nt,vt):null;case G:return nt=xs(nt),ot(J,V,nt,vt)}if(gt(nt)||B(nt))return ee!==null?null:dt(J,V,nt,vt,null);if(typeof nt.then=="function")return ot(J,V,Nc(nt),vt);if(nt.$$typeof===O)return ot(J,V,Cc(J,nt),vt);Oc(J,nt)}return null}function ct(J,V,nt,vt,ee){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return J=J.get(nt)||null,b(V,J,""+vt,ee);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case M:return J=J.get(vt.key===null?nt:vt.key)||null,F(V,J,vt,ee);case E:return J=J.get(vt.key===null?nt:vt.key)||null,it(V,J,vt,ee);case G:return vt=xs(vt),ct(J,V,nt,vt,ee)}if(gt(vt)||B(vt))return J=J.get(nt)||null,dt(V,J,vt,ee,null);if(typeof vt.then=="function")return ct(J,V,nt,Nc(vt),ee);if(vt.$$typeof===O)return ct(J,V,nt,Cc(V,vt),ee);Oc(V,vt)}return null}function Xt(J,V,nt,vt){for(var ee=null,Qe=null,Qt=V,Te=V=0,Ge=null;Qt!==null&&Te<nt.length;Te++){Qt.index>Te?(Ge=Qt,Qt=null):Ge=Qt.sibling;var Je=ot(J,Qt,nt[Te],vt);if(Je===null){Qt===null&&(Qt=Ge);break}e&&Qt&&Je.alternate===null&&n(J,Qt),V=f(Je,V,Te),Qe===null?ee=Je:Qe.sibling=Je,Qe=Je,Qt=Ge}if(Te===nt.length)return a(J,Qt),qe&&Ja(J,Te),ee;if(Qt===null){for(;Te<nt.length;Te++)Qt=_t(J,nt[Te],vt),Qt!==null&&(V=f(Qt,V,Te),Qe===null?ee=Qt:Qe.sibling=Qt,Qe=Qt);return qe&&Ja(J,Te),ee}for(Qt=o(Qt);Te<nt.length;Te++)Ge=ct(Qt,J,Te,nt[Te],vt),Ge!==null&&(e&&Ge.alternate!==null&&Qt.delete(Ge.key===null?Te:Ge.key),V=f(Ge,V,Te),Qe===null?ee=Ge:Qe.sibling=Ge,Qe=Ge);return e&&Qt.forEach(function(Qr){return n(J,Qr)}),qe&&Ja(J,Te),ee}function se(J,V,nt,vt){if(nt==null)throw Error(r(151));for(var ee=null,Qe=null,Qt=V,Te=V=0,Ge=null,Je=nt.next();Qt!==null&&!Je.done;Te++,Je=nt.next()){Qt.index>Te?(Ge=Qt,Qt=null):Ge=Qt.sibling;var Qr=ot(J,Qt,Je.value,vt);if(Qr===null){Qt===null&&(Qt=Ge);break}e&&Qt&&Qr.alternate===null&&n(J,Qt),V=f(Qr,V,Te),Qe===null?ee=Qr:Qe.sibling=Qr,Qe=Qr,Qt=Ge}if(Je.done)return a(J,Qt),qe&&Ja(J,Te),ee;if(Qt===null){for(;!Je.done;Te++,Je=nt.next())Je=_t(J,Je.value,vt),Je!==null&&(V=f(Je,V,Te),Qe===null?ee=Je:Qe.sibling=Je,Qe=Je);return qe&&Ja(J,Te),ee}for(Qt=o(Qt);!Je.done;Te++,Je=nt.next())Je=ct(Qt,J,Te,Je.value,vt),Je!==null&&(e&&Je.alternate!==null&&Qt.delete(Je.key===null?Te:Je.key),V=f(Je,V,Te),Qe===null?ee=Je:Qe.sibling=Je,Qe=Je);return e&&Qt.forEach(function(CS){return n(J,CS)}),qe&&Ja(J,Te),ee}function ln(J,V,nt,vt){if(typeof nt=="object"&&nt!==null&&nt.type===A&&nt.key===null&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case M:t:{for(var ee=nt.key;V!==null;){if(V.key===ee){if(ee=nt.type,ee===A){if(V.tag===7){a(J,V.sibling),vt=u(V,nt.props.children),vt.return=J,J=vt;break t}}else if(V.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===G&&xs(ee)===V.type){a(J,V.sibling),vt=u(V,nt.props),Sl(vt,nt),vt.return=J,J=vt;break t}a(J,V);break}else n(J,V);V=V.sibling}nt.type===A?(vt=ps(nt.props.children,J.mode,vt,nt.key),vt.return=J,J=vt):(vt=Ac(nt.type,nt.key,nt.props,null,J.mode,vt),Sl(vt,nt),vt.return=J,J=vt)}return x(J);case E:t:{for(ee=nt.key;V!==null;){if(V.key===ee)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(J,V.sibling),vt=u(V,nt.children||[]),vt.return=J,J=vt;break t}else{a(J,V);break}else n(J,V);V=V.sibling}vt=Ef(nt,J.mode,vt),vt.return=J,J=vt}return x(J);case G:return nt=xs(nt),ln(J,V,nt,vt)}if(gt(nt))return Xt(J,V,nt,vt);if(B(nt)){if(ee=B(nt),typeof ee!="function")throw Error(r(150));return nt=ee.call(nt),se(J,V,nt,vt)}if(typeof nt.then=="function")return ln(J,V,Nc(nt),vt);if(nt.$$typeof===O)return ln(J,V,Cc(J,nt),vt);Oc(J,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(J,V.sibling),vt=u(V,nt),vt.return=J,J=vt):(a(J,V),vt=Mf(nt,J.mode,vt),vt.return=J,J=vt),x(J)):a(J,V)}return function(J,V,nt,vt){try{yl=0;var ee=ln(J,V,nt,vt);return ao=null,ee}catch(Qt){if(Qt===io||Qt===Uc)throw Qt;var Qe=Ki(29,Qt,null,J.mode);return Qe.lanes=vt,Qe.return=J,Qe}finally{}}}var Ss=Im(!0),Bm=Im(!1),Or=!1;function zf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Pf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function zr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Pr(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,($e&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Tc(e),Sm(e,null,a),n}return bc(e,o,n,a),Tc(e)}function Ml(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Ya(e,a)}}function If(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Bf=!1;function El(){if(Bf){var e=no;if(e!==null)throw e}}function bl(e,n,a,o){Bf=!1;var u=e.updateQueue;Or=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var F=b,it=F.next;F.next=null,x===null?f=it:x.next=it,x=F;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,b=dt.lastBaseUpdate,b!==x&&(b===null?dt.firstBaseUpdate=it:b.next=it,dt.lastBaseUpdate=F))}if(f!==null){var _t=u.baseState;x=0,dt=it=F=null,b=f;do{var ot=b.lane&-536870913,ct=ot!==b.lane;if(ct?(He&ot)===ot:(o&ot)===ot){ot!==0&&ot===eo&&(Bf=!0),dt!==null&&(dt=dt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Xt=e,se=b;ot=n;var ln=a;switch(se.tag){case 1:if(Xt=se.payload,typeof Xt=="function"){_t=Xt.call(ln,_t,ot);break t}_t=Xt;break t;case 3:Xt.flags=Xt.flags&-65537|128;case 0:if(Xt=se.payload,ot=typeof Xt=="function"?Xt.call(ln,_t,ot):Xt,ot==null)break t;_t=v({},_t,ot);break t;case 2:Or=!0}}ot=b.callback,ot!==null&&(e.flags|=64,ct&&(e.flags|=8192),ct=u.callbacks,ct===null?u.callbacks=[ot]:ct.push(ot))}else ct={lane:ot,tag:b.tag,payload:b.payload,callback:b.callback,next:null},dt===null?(it=dt=ct,F=_t):dt=dt.next=ct,x|=ot;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;ct=b,b=ct.next,ct.next=null,u.lastBaseUpdate=ct,u.shared.pending=null}}while(!0);dt===null&&(F=_t),u.baseState=F,u.firstBaseUpdate=it,u.lastBaseUpdate=dt,f===null&&(u.shared.lanes=0),Gr|=x,e.lanes=x,e.memoizedState=_t}}function Fm(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Hm(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Fm(a[e],n)}var ro=z(null),zc=z(0);function Gm(e,n){e=cr,yt(zc,e),yt(ro,n),cr=e|n.baseLanes}function Ff(){yt(zc,cr),yt(ro,ro.current)}function Hf(){cr=zc.current,rt(ro),rt(zc)}var Qi=z(null),ma=null;function Ir(e){var n=e.alternate;yt(Hn,Hn.current&1),yt(Qi,e),ma===null&&(n===null||ro.current!==null||n.memoizedState!==null)&&(ma=e)}function Gf(e){yt(Hn,Hn.current),yt(Qi,e),ma===null&&(ma=e)}function Vm(e){e.tag===22?(yt(Hn,Hn.current),yt(Qi,e),ma===null&&(ma=e)):Br()}function Br(){yt(Hn,Hn.current),yt(Qi,Qi.current)}function Ji(e){rt(Qi),ma===e&&(ma=null),rt(Hn)}var Hn=z(0);function Pc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yh(a)||jh(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var er=0,Se=null,sn=null,Wn=null,Ic=!1,so=!1,Ms=!1,Bc=0,Tl=0,oo=null,xy=0;function zn(){throw Error(r(321))}function Vf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Zi(e[a],n[a]))return!1;return!0}function kf(e,n,a,o,u,f){return er=f,Se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=e===null||e.memoizedState===null?T0:ah,Ms=!1,f=a(o,u),Ms=!1,so&&(f=Wm(n,a,o,u)),km(e),f}function km(e){I.H=Rl;var n=sn!==null&&sn.next!==null;if(er=0,Wn=sn=Se=null,Ic=!1,Tl=0,oo=null,n)throw Error(r(300));e===null||Xn||(e=e.dependencies,e!==null&&Rc(e)&&(Xn=!0))}function Wm(e,n,a,o){Se=e;var u=0;do{if(so&&(oo=null),Tl=0,so=!1,25<=u)throw Error(r(301));if(u+=1,Wn=sn=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}I.H=A0,f=n(a,o)}while(so);return f}function yy(){var e=I.H,n=e.useState()[0];return n=typeof n.then=="function"?Al(n):n,e=e.useState()[0],(sn!==null?sn.memoizedState:null)!==e&&(Se.flags|=1024),n}function Wf(){var e=Bc!==0;return Bc=0,e}function Xf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function qf(e){if(Ic){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Ic=!1}er=0,Wn=sn=Se=null,so=!1,Tl=Bc=0,oo=null}function Ai(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wn===null?Se.memoizedState=Wn=e:Wn=Wn.next=e,Wn}function Gn(){if(sn===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=sn.next;var n=Wn===null?Se.memoizedState:Wn.next;if(n!==null)Wn=n,sn=e;else{if(e===null)throw Se.alternate===null?Error(r(467)):Error(r(310));sn=e,e={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},Wn===null?Se.memoizedState=Wn=e:Wn=Wn.next=e}return Wn}function Fc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Al(e){var n=Tl;return Tl+=1,oo===null&&(oo=[]),e=Om(oo,e,n),n=Se,(Wn===null?n.memoizedState:Wn.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?T0:ah),e}function Hc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Al(e);if(e.$$typeof===O)return ui(e)}throw Error(r(438,String(e)))}function Yf(e){var n=null,a=Se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Se.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Fc(),Se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=w;return n.index++,a}function nr(e,n){return typeof n=="function"?n(e):n}function Gc(e){var n=Gn();return jf(n,sn,e)}function jf(e,n,a){var o=e.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var b=x=null,F=null,it=n,dt=!1;do{var _t=it.lane&-536870913;if(_t!==it.lane?(He&_t)===_t:(er&_t)===_t){var ot=it.revertLane;if(ot===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null}),_t===eo&&(dt=!0);else if((er&ot)===ot){it=it.next,ot===eo&&(dt=!0);continue}else _t={lane:0,revertLane:it.revertLane,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},F===null?(b=F=_t,x=f):F=F.next=_t,Se.lanes|=ot,Gr|=ot;_t=it.action,Ms&&a(f,_t),f=it.hasEagerState?it.eagerState:a(f,_t)}else ot={lane:_t,revertLane:it.revertLane,gesture:it.gesture,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},F===null?(b=F=ot,x=f):F=F.next=ot,Se.lanes|=_t,Gr|=_t;it=it.next}while(it!==null&&it!==n);if(F===null?x=f:F.next=b,!Zi(f,e.memoizedState)&&(Xn=!0,dt&&(a=no,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=F,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Zf(e){var n=Gn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=e(f,x.action),x=x.next;while(x!==u);Zi(f,n.memoizedState)||(Xn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Xm(e,n,a){var o=Se,u=Gn(),f=qe;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!Zi((sn||u).memoizedState,a);if(x&&(u.memoizedState=a,Xn=!0),u=u.queue,Jf(jm.bind(null,o,u,e),[e]),u.getSnapshot!==n||x||Wn!==null&&Wn.memoizedState.tag&1){if(o.flags|=2048,lo(9,{destroy:void 0},Ym.bind(null,o,u,a,n),null),pn===null)throw Error(r(349));f||(er&127)!==0||qm(o,n,a)}return a}function qm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=Se.updateQueue,n===null?(n=Fc(),Se.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Ym(e,n,a,o){n.value=a,n.getSnapshot=o,Zm(n)&&Km(e)}function jm(e,n,a){return a(function(){Zm(n)&&Km(e)})}function Zm(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Zi(e,a)}catch{return!0}}function Km(e){var n=ds(e,2);n!==null&&Gi(n,e,2)}function Kf(e){var n=Ai();if(typeof e=="function"){var a=e;if(e=a(),Ms){Nt(!0);try{a()}finally{Nt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:e},n}function Qm(e,n,a,o){return e.baseState=a,jf(e,sn,typeof o=="function"?o:nr)}function Sy(e,n,a,o,u){if(Wc(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};I.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Jm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Jm(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=I.T,x={};I.T=x;try{var b=a(u,o),F=I.S;F!==null&&F(x,b),$m(e,n,b)}catch(it){Qf(e,n,it)}finally{f!==null&&x.types!==null&&(f.types=x.types),I.T=f}}else try{f=a(u,o),$m(e,n,f)}catch(it){Qf(e,n,it)}}function $m(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){t0(e,n,o)},function(o){return Qf(e,n,o)}):t0(e,n,a)}function t0(e,n,a){n.status="fulfilled",n.value=a,e0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Jm(e,a)))}function Qf(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,e0(n),n=n.next;while(n!==o)}e.action=null}function e0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function n0(e,n){return n}function i0(e,n){if(qe){var a=pn.formState;if(a!==null){t:{var o=Se;if(qe){if(Sn){e:{for(var u=Sn,f=pa;u.nodeType!==8;){if(!f){u=null;break e}if(u=ga(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Sn=ga(u.nextSibling),o=u.data==="F!";break t}}Lr(o)}o=!1}o&&(n=a[0])}}return a=Ai(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n0,lastRenderedState:n},a.queue=o,a=M0.bind(null,Se,o),o.dispatch=a,o=Kf(!1),f=ih.bind(null,Se,!1,o.queue),o=Ai(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=Sy.bind(null,Se,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function a0(e){var n=Gn();return r0(n,sn,e)}function r0(e,n,a){if(n=jf(e,n,n0)[0],e=Gc(nr)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Al(n)}catch(x){throw x===io?Uc:x}else o=n;n=Gn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(Se.flags|=2048,lo(9,{destroy:void 0},My.bind(null,u,a),null)),[o,f,e]}function My(e,n){e.action=n}function s0(e){var n=Gn(),a=sn;if(a!==null)return r0(n,a,e);Gn(),n=n.memoizedState,a=Gn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function lo(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=Se.updateQueue,n===null&&(n=Fc(),Se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function o0(){return Gn().memoizedState}function Vc(e,n,a,o){var u=Ai();Se.flags|=e,u.memoizedState=lo(1|n,{destroy:void 0},a,o===void 0?null:o)}function kc(e,n,a,o){var u=Gn();o=o===void 0?null:o;var f=u.memoizedState.inst;sn!==null&&o!==null&&Vf(o,sn.memoizedState.deps)?u.memoizedState=lo(n,f,a,o):(Se.flags|=e,u.memoizedState=lo(1|n,f,a,o))}function l0(e,n){Vc(8390656,8,e,n)}function Jf(e,n){kc(2048,8,e,n)}function Ey(e){Se.flags|=4;var n=Se.updateQueue;if(n===null)n=Fc(),Se.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function c0(e){var n=Gn().memoizedState;return Ey({ref:n,nextImpl:e}),function(){if(($e&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function u0(e,n){return kc(4,2,e,n)}function f0(e,n){return kc(4,4,e,n)}function h0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function d0(e,n,a){a=a!=null?a.concat([e]):null,kc(4,4,h0.bind(null,n,e),a)}function $f(){}function p0(e,n){var a=Gn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Vf(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function m0(e,n){var a=Gn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Vf(n,o[1]))return o[0];if(o=e(),Ms){Nt(!0);try{e()}finally{Nt(!1)}}return a.memoizedState=[o,n],o}function th(e,n,a){return a===void 0||(er&1073741824)!==0&&(He&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=gg(),Se.lanes|=e,Gr|=e,a)}function g0(e,n,a,o){return Zi(a,n)?a:ro.current!==null?(e=th(e,a,o),Zi(e,n)||(Xn=!0),e):(er&42)===0||(er&1073741824)!==0&&(He&261930)===0?(Xn=!0,e.memoizedState=a):(e=gg(),Se.lanes|=e,Gr|=e,n)}function v0(e,n,a,o,u){var f=Y.p;Y.p=f!==0&&8>f?f:8;var x=I.T,b={};I.T=b,ih(e,!1,n,a);try{var F=u(),it=I.S;if(it!==null&&it(b,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var dt=_y(F,o);wl(e,n,dt,ea(e))}else wl(e,n,o,ea(e))}catch(_t){wl(e,n,{then:function(){},status:"rejected",reason:_t},ea())}finally{Y.p=f,x!==null&&b.types!==null&&(x.types=b.types),I.T=x}}function by(){}function eh(e,n,a,o){if(e.tag!==5)throw Error(r(476));var u=_0(e).queue;v0(e,u,n,$,a===null?by:function(){return x0(e),a(o)})}function _0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:$,baseState:$,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:$},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nr,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function x0(e){var n=_0(e);n.next===null&&(n=e.alternate.memoizedState),wl(e,n.next.queue,{},ea())}function nh(){return ui(Wl)}function y0(){return Gn().memoizedState}function S0(){return Gn().memoizedState}function Ty(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=ea();e=zr(a);var o=Pr(n,e,a);o!==null&&(Gi(o,n,a),Ml(o,n,a)),n={cache:Uf()},e.payload=n;return}n=n.return}}function Ay(e,n,a){var o=ea();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Wc(e)?E0(n,a):(a=yf(e,n,a,o),a!==null&&(Gi(a,e,o),b0(a,n,o)))}function M0(e,n,a){var o=ea();wl(e,n,a,o)}function wl(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Wc(e))E0(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,b=f(x,a);if(u.hasEagerState=!0,u.eagerState=b,Zi(b,x))return bc(e,n,u,0),pn===null&&Ec(),!1}catch{}finally{}if(a=yf(e,n,u,o),a!==null)return Gi(a,e,o),b0(a,n,o),!0}return!1}function ih(e,n,a,o){if(o={lane:2,revertLane:zh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Wc(e)){if(n)throw Error(r(479))}else n=yf(e,a,o,2),n!==null&&Gi(n,e,2)}function Wc(e){var n=e.alternate;return e===Se||n!==null&&n===Se}function E0(e,n){so=Ic=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function b0(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Ya(e,a)}}var Rl={readContext:ui,use:Hc,useCallback:zn,useContext:zn,useEffect:zn,useImperativeHandle:zn,useLayoutEffect:zn,useInsertionEffect:zn,useMemo:zn,useReducer:zn,useRef:zn,useState:zn,useDebugValue:zn,useDeferredValue:zn,useTransition:zn,useSyncExternalStore:zn,useId:zn,useHostTransitionStatus:zn,useFormState:zn,useActionState:zn,useOptimistic:zn,useMemoCache:zn,useCacheRefresh:zn};Rl.useEffectEvent=zn;var T0={readContext:ui,use:Hc,useCallback:function(e,n){return Ai().memoizedState=[e,n===void 0?null:n],e},useContext:ui,useEffect:l0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Vc(4194308,4,h0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Vc(4194308,4,e,n)},useInsertionEffect:function(e,n){Vc(4,2,e,n)},useMemo:function(e,n){var a=Ai();n=n===void 0?null:n;var o=e();if(Ms){Nt(!0);try{e()}finally{Nt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=Ai();if(a!==void 0){var u=a(n);if(Ms){Nt(!0);try{a(n)}finally{Nt(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=Ay.bind(null,Se,e),[o.memoizedState,e]},useRef:function(e){var n=Ai();return e={current:e},n.memoizedState=e},useState:function(e){e=Kf(e);var n=e.queue,a=M0.bind(null,Se,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:$f,useDeferredValue:function(e,n){var a=Ai();return th(a,e,n)},useTransition:function(){var e=Kf(!1);return e=v0.bind(null,Se,e.queue,!0,!1),Ai().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=Se,u=Ai();if(qe){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),pn===null)throw Error(r(349));(He&127)!==0||qm(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,l0(jm.bind(null,o,f,e),[e]),o.flags|=2048,lo(9,{destroy:void 0},Ym.bind(null,o,f,a,n),null),a},useId:function(){var e=Ai(),n=pn.identifierPrefix;if(qe){var a=Fa,o=Ba;a=(o&~(1<<32-ae(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Bc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=xy++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:nh,useFormState:i0,useActionState:i0,useOptimistic:function(e){var n=Ai();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ih.bind(null,Se,!0,a),a.dispatch=n,[e,n]},useMemoCache:Yf,useCacheRefresh:function(){return Ai().memoizedState=Ty.bind(null,Se)},useEffectEvent:function(e){var n=Ai(),a={impl:e};return n.memoizedState=a,function(){if(($e&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},ah={readContext:ui,use:Hc,useCallback:p0,useContext:ui,useEffect:Jf,useImperativeHandle:d0,useInsertionEffect:u0,useLayoutEffect:f0,useMemo:m0,useReducer:Gc,useRef:o0,useState:function(){return Gc(nr)},useDebugValue:$f,useDeferredValue:function(e,n){var a=Gn();return g0(a,sn.memoizedState,e,n)},useTransition:function(){var e=Gc(nr)[0],n=Gn().memoizedState;return[typeof e=="boolean"?e:Al(e),n]},useSyncExternalStore:Xm,useId:y0,useHostTransitionStatus:nh,useFormState:a0,useActionState:a0,useOptimistic:function(e,n){var a=Gn();return Qm(a,sn,e,n)},useMemoCache:Yf,useCacheRefresh:S0};ah.useEffectEvent=c0;var A0={readContext:ui,use:Hc,useCallback:p0,useContext:ui,useEffect:Jf,useImperativeHandle:d0,useInsertionEffect:u0,useLayoutEffect:f0,useMemo:m0,useReducer:Zf,useRef:o0,useState:function(){return Zf(nr)},useDebugValue:$f,useDeferredValue:function(e,n){var a=Gn();return sn===null?th(a,e,n):g0(a,sn.memoizedState,e,n)},useTransition:function(){var e=Zf(nr)[0],n=Gn().memoizedState;return[typeof e=="boolean"?e:Al(e),n]},useSyncExternalStore:Xm,useId:y0,useHostTransitionStatus:nh,useFormState:s0,useActionState:s0,useOptimistic:function(e,n){var a=Gn();return sn!==null?Qm(a,sn,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Yf,useCacheRefresh:S0};A0.useEffectEvent=c0;function rh(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:v({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var sh={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=ea(),u=zr(o);u.payload=n,a!=null&&(u.callback=a),n=Pr(e,u,o),n!==null&&(Gi(n,e,o),Ml(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=ea(),u=zr(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Pr(e,u,o),n!==null&&(Gi(n,e,o),Ml(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=ea(),o=zr(a);o.tag=2,n!=null&&(o.callback=n),n=Pr(e,o,a),n!==null&&(Gi(n,e,a),Ml(n,e,a))}};function w0(e,n,a,o,u,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!pl(a,o)||!pl(u,f):!0}function R0(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&sh.enqueueReplaceState(n,n.state,null)}function Es(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=v({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function C0(e){Mc(e)}function D0(e){console.error(e)}function U0(e){Mc(e)}function Xc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function L0(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function oh(e,n,a){return a=zr(a),a.tag=3,a.payload={element:null},a.callback=function(){Xc(e,n)},a}function N0(e){return e=zr(e),e.tag=3,e}function O0(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){L0(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){L0(n,a,o),typeof u!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var b=o.stack;this.componentDidCatch(o.value,{componentStack:b!==null?b:""})})}function wy(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&to(n,a,u,!0),a=Qi.current,a!==null){switch(a.tag){case 31:case 13:return ma===null?iu():a.alternate===null&&Pn===0&&(Pn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Lc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Lh(e,o,u)),!1;case 22:return a.flags|=65536,o===Lc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Lh(e,o,u)),!1}throw Error(r(435,a.tag))}return Lh(e,o,u),iu(),!1}if(qe)return n=Qi.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Af&&(e=Error(r(422),{cause:o}),vl(fa(e,a)))):(o!==Af&&(n=Error(r(423),{cause:o}),vl(fa(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=fa(o,a),u=oh(e.stateNode,o,u),If(e,u),Pn!==4&&(Pn=2)),!1;var f=Error(r(520),{cause:o});if(f=fa(f,a),Pl===null?Pl=[f]:Pl.push(f),Pn!==4&&(Pn=2),n===null)return!0;o=fa(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=oh(a.stateNode,o,e),If(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Vr===null||!Vr.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=N0(u),O0(u,e,a,o),If(a,u),!1}a=a.return}while(a!==null);return!1}var lh=Error(r(461)),Xn=!1;function fi(e,n,a,o){n.child=e===null?Bm(n,null,a,o):Ss(n,e.child,a,o)}function z0(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var x={};for(var b in o)b!=="ref"&&(x[b]=o[b])}else x=o;return vs(n),o=kf(e,n,a,x,f,u),b=Wf(),e!==null&&!Xn?(Xf(e,n,u),ir(e,n,u)):(qe&&b&&bf(n),n.flags|=1,fi(e,n,o,u),n.child)}function P0(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!Sf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,I0(e,n,f,o,u)):(e=Ac(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!gh(e,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:pl,a(x,o)&&e.ref===n.ref)return ir(e,n,u)}return n.flags|=1,e=Qa(f,o),e.ref=n.ref,e.return=n,n.child=e}function I0(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(pl(f,o)&&e.ref===n.ref)if(Xn=!1,n.pendingProps=o=f,gh(e,u))(e.flags&131072)!==0&&(Xn=!0);else return n.lanes=e.lanes,ir(e,n,u)}return ch(e,n,a,o,u)}function B0(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return F0(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Dc(n,f!==null?f.cachePool:null),f!==null?Gm(n,f):Ff(),Vm(n);else return o=n.lanes=536870912,F0(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Dc(n,f.cachePool),Gm(n,f),Br(),n.memoizedState=null):(e!==null&&Dc(n,null),Ff(),Br());return fi(e,n,u,a),n.child}function Cl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function F0(e,n,a,o,u){var f=Nf();return f=f===null?null:{parent:kn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Dc(n,null),Ff(),Vm(n),e!==null&&to(e,n,o,!0),n.childLanes=u,null}function qc(e,n){return n=jc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function H0(e,n,a){return Ss(n,e.child,null,a),e=qc(n,n.pendingProps),e.flags|=2,Ji(n),n.memoizedState=null,e}function Ry(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(qe){if(o.mode==="hidden")return e=qc(n,o),n.lanes=536870912,Cl(null,e);if(Gf(n),(e=Sn)?(e=Jg(e,pa),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Dr!==null?{id:Ba,overflow:Fa}:null,retryLane:536870912,hydrationErrors:null},a=Em(e),a.return=n,n.child=a,ci=n,Sn=null)):e=null,e===null)throw Lr(n);return n.lanes=536870912,null}return qc(n,o)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(Gf(n),u)if(n.flags&256)n.flags&=-257,n=H0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(Xn||to(e,n,a,!1),u=(a&e.childLanes)!==0,Xn||u){if(o=pn,o!==null&&(x=Jn(o,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,ds(e,x),Gi(o,e,x),lh;iu(),n=H0(e,n,a)}else e=f.treeContext,Sn=ga(x.nextSibling),ci=n,qe=!0,Ur=null,pa=!1,e!==null&&Am(n,e),n=qc(n,o),n.flags|=4096;return n}return e=Qa(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Yc(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function ch(e,n,a,o,u){return vs(n),a=kf(e,n,a,o,void 0,u),o=Wf(),e!==null&&!Xn?(Xf(e,n,u),ir(e,n,u)):(qe&&o&&bf(n),n.flags|=1,fi(e,n,a,u),n.child)}function G0(e,n,a,o,u,f){return vs(n),n.updateQueue=null,a=Wm(n,o,a,u),km(e),o=Wf(),e!==null&&!Xn?(Xf(e,n,f),ir(e,n,f)):(qe&&o&&bf(n),n.flags|=1,fi(e,n,a,f),n.child)}function V0(e,n,a,o,u){if(vs(n),n.stateNode===null){var f=Ks,x=a.contextType;typeof x=="object"&&x!==null&&(f=ui(x)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=sh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},zf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?ui(x):Ks,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(rh(n,a,x,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&sh.enqueueReplaceState(f,f.state,null),bl(n,o,f,u),El(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var b=n.memoizedProps,F=Es(a,b);f.props=F;var it=f.context,dt=a.contextType;x=Ks,typeof dt=="object"&&dt!==null&&(x=ui(dt));var _t=a.getDerivedStateFromProps;dt=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||it!==x)&&R0(n,f,o,x),Or=!1;var ot=n.memoizedState;f.state=ot,bl(n,o,f,u),El(),it=n.memoizedState,b||ot!==it||Or?(typeof _t=="function"&&(rh(n,a,_t,o),it=n.memoizedState),(F=Or||w0(n,a,F,o,ot,it,x))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=it),f.props=o,f.state=it,f.context=x,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Pf(e,n),x=n.memoizedProps,dt=Es(a,x),f.props=dt,_t=n.pendingProps,ot=f.context,it=a.contextType,F=Ks,typeof it=="object"&&it!==null&&(F=ui(it)),b=a.getDerivedStateFromProps,(it=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==_t||ot!==F)&&R0(n,f,o,F),Or=!1,ot=n.memoizedState,f.state=ot,bl(n,o,f,u),El();var ct=n.memoizedState;x!==_t||ot!==ct||Or||e!==null&&e.dependencies!==null&&Rc(e.dependencies)?(typeof b=="function"&&(rh(n,a,b,o),ct=n.memoizedState),(dt=Or||w0(n,a,dt,o,ot,ct,F)||e!==null&&e.dependencies!==null&&Rc(e.dependencies))?(it||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ct,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ct,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&ot===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&ot===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ct),f.props=o,f.state=ct,f.context=F,o=dt):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&ot===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&ot===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,Yc(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=Ss(n,e.child,null,u),n.child=Ss(n,null,a,u)):fi(e,n,a,u),n.memoizedState=f.state,e=n.child):e=ir(e,n,u),e}function k0(e,n,a,o){return ms(),n.flags|=256,fi(e,n,a,o),n.child}var uh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fh(e){return{baseLanes:e,cachePool:Lm()}}function hh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=ta),e}function W0(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(Hn.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(qe){if(u?Ir(n):Br(),(e=Sn)?(e=Jg(e,pa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Dr!==null?{id:Ba,overflow:Fa}:null,retryLane:536870912,hydrationErrors:null},a=Em(e),a.return=n,n.child=a,ci=n,Sn=null)):e=null,e===null)throw Lr(n);return jh(e)?n.lanes=32:n.lanes=536870912,null}var b=o.children;return o=o.fallback,u?(Br(),u=n.mode,b=jc({mode:"hidden",children:b},u),o=ps(o,u,a,null),b.return=n,o.return=n,b.sibling=o,n.child=b,o=n.child,o.memoizedState=fh(a),o.childLanes=hh(e,x,a),n.memoizedState=uh,Cl(null,o)):(Ir(n),dh(n,b))}var F=e.memoizedState;if(F!==null&&(b=F.dehydrated,b!==null)){if(f)n.flags&256?(Ir(n),n.flags&=-257,n=ph(e,n,a)):n.memoizedState!==null?(Br(),n.child=e.child,n.flags|=128,n=null):(Br(),b=o.fallback,u=n.mode,o=jc({mode:"visible",children:o.children},u),b=ps(b,u,a,null),b.flags|=2,o.return=n,b.return=n,o.sibling=b,n.child=o,Ss(n,e.child,null,a),o=n.child,o.memoizedState=fh(a),o.childLanes=hh(e,x,a),n.memoizedState=uh,n=Cl(null,o));else if(Ir(n),jh(b)){if(x=b.nextSibling&&b.nextSibling.dataset,x)var it=x.dgst;x=it,o=Error(r(419)),o.stack="",o.digest=x,vl({value:o,source:null,stack:null}),n=ph(e,n,a)}else if(Xn||to(e,n,a,!1),x=(a&e.childLanes)!==0,Xn||x){if(x=pn,x!==null&&(o=Jn(x,a),o!==0&&o!==F.retryLane))throw F.retryLane=o,ds(e,o),Gi(x,e,o),lh;Yh(b)||iu(),n=ph(e,n,a)}else Yh(b)?(n.flags|=192,n.child=e.child,n=null):(e=F.treeContext,Sn=ga(b.nextSibling),ci=n,qe=!0,Ur=null,pa=!1,e!==null&&Am(n,e),n=dh(n,o.children),n.flags|=4096);return n}return u?(Br(),b=o.fallback,u=n.mode,F=e.child,it=F.sibling,o=Qa(F,{mode:"hidden",children:o.children}),o.subtreeFlags=F.subtreeFlags&65011712,it!==null?b=Qa(it,b):(b=ps(b,u,a,null),b.flags|=2),b.return=n,o.return=n,o.sibling=b,n.child=o,Cl(null,o),o=n.child,b=e.child.memoizedState,b===null?b=fh(a):(u=b.cachePool,u!==null?(F=kn._currentValue,u=u.parent!==F?{parent:F,pool:F}:u):u=Lm(),b={baseLanes:b.baseLanes|a,cachePool:u}),o.memoizedState=b,o.childLanes=hh(e,x,a),n.memoizedState=uh,Cl(e.child,o)):(Ir(n),a=e.child,e=a.sibling,a=Qa(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function dh(e,n){return n=jc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function jc(e,n){return e=Ki(22,e,null,n),e.lanes=0,e}function ph(e,n,a){return Ss(n,e.child,null,a),e=dh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function X0(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Cf(e.return,n,a)}function mh(e,n,a,o,u,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function q0(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var x=Hn.current,b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,yt(Hn,x),fi(e,n,o,a),o=qe?gl:0,!b&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&X0(e,a,n);else if(e.tag===19)X0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&Pc(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),mh(n,!1,u,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Pc(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}mh(n,!0,a,null,f,o);break;case"together":mh(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ir(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Gr|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(to(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=Qa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Qa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function gh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Rc(e)))}function Cy(e,n,a){switch(n.tag){case 3:Pt(n,n.stateNode.containerInfo),Nr(n,kn,e.memoizedState.cache),ms();break;case 27:case 5:ue(n);break;case 4:Pt(n,n.stateNode.containerInfo);break;case 10:Nr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Gf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ir(n),n.flags|=128,null):(a&n.child.childLanes)!==0?W0(e,n,a):(Ir(n),e=ir(e,n,a),e!==null?e.sibling:null);Ir(n);break;case 19:var u=(e.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(to(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return q0(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt(Hn,Hn.current),o)break;return null;case 22:return n.lanes=0,B0(e,n,a,n.pendingProps);case 24:Nr(n,kn,e.memoizedState.cache)}return ir(e,n,a)}function Y0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Xn=!0;else{if(!gh(e,a)&&(n.flags&128)===0)return Xn=!1,Cy(e,n,a);Xn=(e.flags&131072)!==0}else Xn=!1,qe&&(n.flags&1048576)!==0&&Tm(n,gl,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=xs(n.elementType),n.type=e,typeof e=="function")Sf(e)?(o=Es(e,o),n.tag=1,n=V0(null,n,e,o,a)):(n.tag=0,n=ch(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===D){n.tag=11,n=z0(null,n,e,o,a);break t}else if(u===U){n.tag=14,n=P0(null,n,e,o,a);break t}}throw n=ft(e)||e,Error(r(306,n,""))}}return n;case 0:return ch(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Es(o,n.pendingProps),V0(e,n,o,u,a);case 3:t:{if(Pt(n,n.stateNode.containerInfo),e===null)throw Error(r(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Pf(e,n),bl(n,o,null,a);var x=n.memoizedState;if(o=x.cache,Nr(n,kn,o),o!==f.cache&&Df(n,[kn],a,!0),El(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=k0(e,n,o,a);break t}else if(o!==u){u=fa(Error(r(424)),n),vl(u),n=k0(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Sn=ga(e.firstChild),ci=n,qe=!0,Ur=null,pa=!0,a=Bm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(ms(),o===u){n=ir(e,n,a);break t}fi(e,n,o,a)}n=n.child}return n;case 26:return Yc(e,n),e===null?(a=av(n.type,null,n.pendingProps,null))?n.memoizedState=a:qe||(a=n.type,e=n.pendingProps,o=uu(Et.current).createElement(a),o[hn]=n,o[Cn]=e,hi(o,a,e),Rt(o),n.stateNode=o):n.memoizedState=av(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ue(n),e===null&&qe&&(o=n.stateNode=ev(n.type,n.pendingProps,Et.current),ci=n,pa=!0,u=Sn,qr(n.type)?(Zh=u,Sn=ga(o.firstChild)):Sn=u),fi(e,n,n.pendingProps.children,a),Yc(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&qe&&((u=o=Sn)&&(o=rS(o,n.type,n.pendingProps,pa),o!==null?(n.stateNode=o,ci=n,Sn=ga(o.firstChild),pa=!1,u=!0):u=!1),u||Lr(n)),ue(n),u=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,o=f.children,Wh(u,f)?o=null:x!==null&&Wh(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=kf(e,n,yy,null,null,a),Wl._currentValue=u),Yc(e,n),fi(e,n,o,a),n.child;case 6:return e===null&&qe&&((e=a=Sn)&&(a=sS(a,n.pendingProps,pa),a!==null?(n.stateNode=a,ci=n,Sn=null,e=!0):e=!1),e||Lr(n)),null;case 13:return W0(e,n,a);case 4:return Pt(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Ss(n,null,o,a):fi(e,n,o,a),n.child;case 11:return z0(e,n,n.type,n.pendingProps,a);case 7:return fi(e,n,n.pendingProps,a),n.child;case 8:return fi(e,n,n.pendingProps.children,a),n.child;case 12:return fi(e,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Nr(n,n.type,o.value),fi(e,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,vs(n),u=ui(u),o=o(u),n.flags|=1,fi(e,n,o,a),n.child;case 14:return P0(e,n,n.type,n.pendingProps,a);case 15:return I0(e,n,n.type,n.pendingProps,a);case 19:return q0(e,n,a);case 31:return Ry(e,n,a);case 22:return B0(e,n,a,n.pendingProps);case 24:return vs(n),o=ui(kn),e===null?(u=Nf(),u===null&&(u=pn,f=Uf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},zf(n),Nr(n,kn,u)):((e.lanes&a)!==0&&(Pf(e,n),bl(n,null,null,a),El()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Nr(n,kn,o)):(o=f.cache,Nr(n,kn,o),o!==u.cache&&Df(n,[kn],a,!0))),fi(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ar(e){e.flags|=4}function vh(e,n,a,o,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(yg())e.flags|=8192;else throw ys=Lc,Of}else e.flags&=-16777217}function j0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!cv(n))if(yg())e.flags|=8192;else throw ys=Lc,Of}function Zc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?gn():536870912,e.lanes|=n,ho|=n)}function Dl(e,n){if(!qe)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Mn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Dy(e,n,a){var o=n.pendingProps;switch(Tf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(n),null;case 1:return Mn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),tr(kn),Gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&($s(n)?ar(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,wf())),Mn(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(ar(n),f!==null?(Mn(n),j0(n,f)):(Mn(n),vh(n,u,null,o,a))):f?f!==e.memoizedState?(ar(n),Mn(n),j0(n,f)):(Mn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&ar(n),Mn(n),vh(n,u,e,o,a)),null;case 27:if(Ke(n),a=Et.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ar(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Mn(n),null}e=Q.current,$s(n)?wm(n):(e=ev(u,o,a),n.stateNode=e,ar(n))}return Mn(n),null;case 5:if(Ke(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ar(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Mn(n),null}if(f=Q.current,$s(n))wm(n);else{var x=uu(Et.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(u,{is:o.is}):x.createElement(u)}}f[hn]=n,f[Cn]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(hi(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&ar(n)}}return Mn(n),vh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&ar(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(e=Et.current,$s(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=ci,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[hn]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Wg(e.nodeValue,a)),e||Lr(n,!0)}else e=uu(e).createTextNode(o),e[hn]=n,n.stateNode=e}return Mn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=$s(n),a!==null){if(e===null){if(!o)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[hn]=n}else ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Mn(n),e=!1}else a=wf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Ji(n),n):(Ji(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Mn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=$s(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[hn]=n}else ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Mn(n),u=!1}else u=wf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Ji(n),n):(Ji(n),null)}return Ji(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Zc(n,n.updateQueue),Mn(n),null);case 4:return Gt(),e===null&&Fh(n.stateNode.containerInfo),Mn(n),null;case 10:return tr(n.type),Mn(n),null;case 19:if(rt(Hn),o=n.memoizedState,o===null)return Mn(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)Dl(o,!1);else{if(Pn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Pc(e),f!==null){for(n.flags|=128,Dl(o,!1),e=f.updateQueue,n.updateQueue=e,Zc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Mm(a,e),a=a.sibling;return yt(Hn,Hn.current&1|2),qe&&Ja(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&mt()>tu&&(n.flags|=128,u=!0,Dl(o,!1),n.lanes=4194304)}else{if(!u)if(e=Pc(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Zc(n,e),Dl(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!qe)return Mn(n),null}else 2*mt()-o.renderingStartTime>tu&&a!==536870912&&(n.flags|=128,u=!0,Dl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=mt(),e.sibling=null,a=Hn.current,yt(Hn,u?a&1|2:a&1),qe&&Ja(n,o.treeForkCount),e):(Mn(n),null);case 22:case 23:return Ji(n),Hf(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Mn(n),n.subtreeFlags&6&&(n.flags|=8192)):Mn(n),a=n.updateQueue,a!==null&&Zc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&rt(_s),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),tr(kn),Mn(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Uy(e,n){switch(Tf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return tr(kn),Gt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ke(n),null;case 31:if(n.memoizedState!==null){if(Ji(n),n.alternate===null)throw Error(r(340));ms()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Ji(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));ms()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return rt(Hn),null;case 4:return Gt(),null;case 10:return tr(n.type),null;case 22:case 23:return Ji(n),Hf(),e!==null&&rt(_s),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return tr(kn),null;case 25:return null;default:return null}}function Z0(e,n){switch(Tf(n),n.tag){case 3:tr(kn),Gt();break;case 26:case 27:case 5:Ke(n);break;case 4:Gt();break;case 31:n.memoizedState!==null&&Ji(n);break;case 13:Ji(n);break;case 19:rt(Hn);break;case 10:tr(n.type);break;case 22:case 23:Ji(n),Hf(),e!==null&&rt(_s);break;case 24:tr(kn)}}function Ul(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,x=a.inst;o=f(),x.destroy=o}a=a.next}while(a!==u)}}catch(b){an(n,n.return,b)}}function Fr(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var x=o.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,u=n;var F=a,it=b;try{it()}catch(dt){an(u,F,dt)}}}o=o.next}while(o!==f)}}catch(dt){an(n,n.return,dt)}}function K0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Hm(n,a)}catch(o){an(e,e.return,o)}}}function Q0(e,n,a){a.props=Es(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){an(e,n,o)}}function Ll(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){an(e,n,u)}}function Ha(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){an(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){an(e,n,u)}else a.current=null}function J0(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){an(e,e.return,u)}}function _h(e,n,a){try{var o=e.stateNode;$y(o,e.type,a,n),o[Cn]=n}catch(u){an(e,e.return,u)}}function $0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&qr(e.type)||e.tag===4}function xh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||$0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&qr(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yh(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=sa));else if(o!==4&&(o===27&&qr(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(yh(e,n,a),e=e.sibling;e!==null;)yh(e,n,a),e=e.sibling}function Kc(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(o!==4&&(o===27&&qr(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Kc(e,n,a),e=e.sibling;e!==null;)Kc(e,n,a),e=e.sibling}function tg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);hi(n,o,a),n[hn]=e,n[Cn]=a}catch(f){an(e,e.return,f)}}var rr=!1,qn=!1,Sh=!1,eg=typeof WeakSet=="function"?WeakSet:Set,si=null;function Ly(e,n){if(e=e.containerInfo,Vh=vu,e=dm(e),pf(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var x=0,b=-1,F=-1,it=0,dt=0,_t=e,ot=null;e:for(;;){for(var ct;_t!==a||u!==0&&_t.nodeType!==3||(b=x+u),_t!==f||o!==0&&_t.nodeType!==3||(F=x+o),_t.nodeType===3&&(x+=_t.nodeValue.length),(ct=_t.firstChild)!==null;)ot=_t,_t=ct;for(;;){if(_t===e)break e;if(ot===a&&++it===u&&(b=x),ot===f&&++dt===o&&(F=x),(ct=_t.nextSibling)!==null)break;_t=ot,ot=_t.parentNode}_t=ct}a=b===-1||F===-1?null:{start:b,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(kh={focusedElem:e,selectionRange:a},vu=!1,si=n;si!==null;)if(n=si,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,si=e;else for(;si!==null;){switch(n=si,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var Xt=Es(a.type,u);e=o.getSnapshotBeforeUpdate(Xt,f),o.__reactInternalSnapshotBeforeUpdate=e}catch(se){an(a,a.return,se)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)qh(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":qh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,si=e;break}si=n.return}}function ng(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:or(e,a),o&4&&Ul(5,a);break;case 1:if(or(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){an(a,a.return,x)}else{var u=Es(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){an(a,a.return,x)}}o&64&&K0(a),o&512&&Ll(a,a.return);break;case 3:if(or(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Hm(e,n)}catch(x){an(a,a.return,x)}}break;case 27:n===null&&o&4&&tg(a);case 26:case 5:or(e,a),n===null&&o&4&&J0(a),o&512&&Ll(a,a.return);break;case 12:or(e,a);break;case 31:or(e,a),o&4&&rg(e,a);break;case 13:or(e,a),o&4&&sg(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Gy.bind(null,a),oS(e,a))));break;case 22:if(o=a.memoizedState!==null||rr,!o){n=n!==null&&n.memoizedState!==null||qn,u=rr;var f=qn;rr=o,(qn=n)&&!f?lr(e,a,(a.subtreeFlags&8772)!==0):or(e,a),rr=u,qn=f}break;case 30:break;default:or(e,a)}}function ig(e){var n=e.alternate;n!==null&&(e.alternate=null,ig(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&lt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var An=null,Ii=!1;function sr(e,n,a){for(a=a.child;a!==null;)ag(e,n,a),a=a.sibling}function ag(e,n,a){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount($t,a)}catch{}switch(a.tag){case 26:qn||Ha(a,n),sr(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:qn||Ha(a,n);var o=An,u=Ii;qr(a.type)&&(An=a.stateNode,Ii=!1),sr(e,n,a),Gl(a.stateNode),An=o,Ii=u;break;case 5:qn||Ha(a,n);case 6:if(o=An,u=Ii,An=null,sr(e,n,a),An=o,Ii=u,An!==null)if(Ii)try{(An.nodeType===9?An.body:An.nodeName==="HTML"?An.ownerDocument.body:An).removeChild(a.stateNode)}catch(f){an(a,n,f)}else try{An.removeChild(a.stateNode)}catch(f){an(a,n,f)}break;case 18:An!==null&&(Ii?(e=An,Kg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),So(e)):Kg(An,a.stateNode));break;case 4:o=An,u=Ii,An=a.stateNode.containerInfo,Ii=!0,sr(e,n,a),An=o,Ii=u;break;case 0:case 11:case 14:case 15:Fr(2,a,n),qn||Fr(4,a,n),sr(e,n,a);break;case 1:qn||(Ha(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Q0(a,n,o)),sr(e,n,a);break;case 21:sr(e,n,a);break;case 22:qn=(o=qn)||a.memoizedState!==null,sr(e,n,a),qn=o;break;default:sr(e,n,a)}}function rg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{So(e)}catch(a){an(n,n.return,a)}}}function sg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{So(e)}catch(a){an(n,n.return,a)}}function Ny(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new eg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new eg),n;default:throw Error(r(435,e.tag))}}function Qc(e,n){var a=Ny(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Vy.bind(null,e,o);o.then(u,u)}})}function Bi(e,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],f=e,x=n,b=x;t:for(;b!==null;){switch(b.tag){case 27:if(qr(b.type)){An=b.stateNode,Ii=!1;break t}break;case 5:An=b.stateNode,Ii=!1;break t;case 3:case 4:An=b.stateNode.containerInfo,Ii=!0;break t}b=b.return}if(An===null)throw Error(r(160));ag(f,x,u),An=null,Ii=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)og(n,e),n=n.sibling}var wa=null;function og(e,n){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bi(n,e),Fi(e),o&4&&(Fr(3,e,e.return),Ul(3,e),Fr(5,e,e.return));break;case 1:Bi(n,e),Fi(e),o&512&&(qn||a===null||Ha(a,a.return)),o&64&&rr&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=wa;if(Bi(n,e),Fi(e),o&512&&(qn||a===null||Ha(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){t:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":f=u.getElementsByTagName("title")[0],(!f||f[j]||f[hn]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(o),u.head.insertBefore(f,u.querySelector("head > title"))),hi(f,o,a),f[hn]=e,Rt(f),o=f;break t;case"link":var x=ov("link","href",u).get(o+(a.href||""));if(x){for(var b=0;b<x.length;b++)if(f=x[b],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(b,1);break e}}f=u.createElement(o),hi(f,o,a),u.head.appendChild(f);break;case"meta":if(x=ov("meta","content",u).get(o+(a.content||""))){for(b=0;b<x.length;b++)if(f=x[b],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(b,1);break e}}f=u.createElement(o),hi(f,o,a),u.head.appendChild(f);break;default:throw Error(r(468,o))}f[hn]=e,Rt(f),o=f}e.stateNode=o}else lv(u,e.type,e.stateNode);else e.stateNode=sv(u,o,e.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?lv(u,e.type,e.stateNode):sv(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&_h(e,e.memoizedProps,a.memoizedProps)}break;case 27:Bi(n,e),Fi(e),o&512&&(qn||a===null||Ha(a,a.return)),a!==null&&o&4&&_h(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Bi(n,e),Fi(e),o&512&&(qn||a===null||Ha(a,a.return)),e.flags&32){u=e.stateNode;try{ja(u,"")}catch(Xt){an(e,e.return,Xt)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,_h(e,u,a!==null?a.memoizedProps:u)),o&1024&&(Sh=!0);break;case 6:if(Bi(n,e),Fi(e),o&4){if(e.stateNode===null)throw Error(r(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(Xt){an(e,e.return,Xt)}}break;case 3:if(du=null,u=wa,wa=fu(n.containerInfo),Bi(n,e),wa=u,Fi(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{So(n.containerInfo)}catch(Xt){an(e,e.return,Xt)}Sh&&(Sh=!1,lg(e));break;case 4:o=wa,wa=fu(e.stateNode.containerInfo),Bi(n,e),Fi(e),wa=o;break;case 12:Bi(n,e),Fi(e);break;case 31:Bi(n,e),Fi(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Qc(e,o)));break;case 13:Bi(n,e),Fi(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&($c=mt()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Qc(e,o)));break;case 22:u=e.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,it=rr,dt=qn;if(rr=it||u,qn=dt||F,Bi(n,e),qn=dt,rr=it,Fi(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||F||rr||qn||bs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,u)x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{b=F.stateNode;var _t=F.memoizedProps.style,ot=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;b.style.display=ot==null||typeof ot=="boolean"?"":(""+ot).trim()}}catch(Xt){an(F,F.return,Xt)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=u?"":F.memoizedProps}catch(Xt){an(F,F.return,Xt)}}}else if(n.tag===18){if(a===null){F=n;try{var ct=F.stateNode;u?Qg(ct,!0):Qg(F.stateNode,!1)}catch(Xt){an(F,F.return,Xt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Qc(e,a))));break;case 19:Bi(n,e),Fi(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Qc(e,o)));break;case 30:break;case 21:break;default:Bi(n,e),Fi(e)}}function Fi(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if($0(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=xh(e);Kc(e,f,u);break;case 5:var x=a.stateNode;a.flags&32&&(ja(x,""),a.flags&=-33);var b=xh(e);Kc(e,b,x);break;case 3:case 4:var F=a.stateNode.containerInfo,it=xh(e);yh(e,it,F);break;default:throw Error(r(161))}}catch(dt){an(e,e.return,dt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function lg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;lg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function or(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)ng(e,n.alternate,n),n=n.sibling}function bs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Fr(4,n,n.return),bs(n);break;case 1:Ha(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Q0(n,n.return,a),bs(n);break;case 27:Gl(n.stateNode);case 26:case 5:Ha(n,n.return),bs(n);break;case 22:n.memoizedState===null&&bs(n);break;case 30:bs(n);break;default:bs(n)}e=e.sibling}}function lr(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,x=f.flags;switch(f.tag){case 0:case 11:case 15:lr(u,f,a),Ul(4,f);break;case 1:if(lr(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(it){an(o,o.return,it)}if(o=f,u=o.updateQueue,u!==null){var b=o.stateNode;try{var F=u.shared.hiddenCallbacks;if(F!==null)for(u.shared.hiddenCallbacks=null,u=0;u<F.length;u++)Fm(F[u],b)}catch(it){an(o,o.return,it)}}a&&x&64&&K0(f),Ll(f,f.return);break;case 27:tg(f);case 26:case 5:lr(u,f,a),a&&o===null&&x&4&&J0(f),Ll(f,f.return);break;case 12:lr(u,f,a);break;case 31:lr(u,f,a),a&&x&4&&rg(u,f);break;case 13:lr(u,f,a),a&&x&4&&sg(u,f);break;case 22:f.memoizedState===null&&lr(u,f,a),Ll(f,f.return);break;case 30:break;default:lr(u,f,a)}n=n.sibling}}function Mh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&_l(a))}function Eh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&_l(e))}function Ra(e,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)cg(e,n,a,o),n=n.sibling}function cg(e,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ra(e,n,a,o),u&2048&&Ul(9,n);break;case 1:Ra(e,n,a,o);break;case 3:Ra(e,n,a,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&_l(e)));break;case 12:if(u&2048){Ra(e,n,a,o),e=n.stateNode;try{var f=n.memoizedProps,x=f.id,b=f.onPostCommit;typeof b=="function"&&b(x,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(F){an(n,n.return,F)}}else Ra(e,n,a,o);break;case 31:Ra(e,n,a,o);break;case 13:Ra(e,n,a,o);break;case 23:break;case 22:f=n.stateNode,x=n.alternate,n.memoizedState!==null?f._visibility&2?Ra(e,n,a,o):Nl(e,n):f._visibility&2?Ra(e,n,a,o):(f._visibility|=2,co(e,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Mh(x,n);break;case 24:Ra(e,n,a,o),u&2048&&Eh(n.alternate,n);break;default:Ra(e,n,a,o)}}function co(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,b=a,F=o,it=x.flags;switch(x.tag){case 0:case 11:case 15:co(f,x,b,F,u),Ul(8,x);break;case 23:break;case 22:var dt=x.stateNode;x.memoizedState!==null?dt._visibility&2?co(f,x,b,F,u):Nl(f,x):(dt._visibility|=2,co(f,x,b,F,u)),u&&it&2048&&Mh(x.alternate,x);break;case 24:co(f,x,b,F,u),u&&it&2048&&Eh(x.alternate,x);break;default:co(f,x,b,F,u)}n=n.sibling}}function Nl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:Nl(a,o),u&2048&&Mh(o.alternate,o);break;case 24:Nl(a,o),u&2048&&Eh(o.alternate,o);break;default:Nl(a,o)}n=n.sibling}}var Ol=8192;function uo(e,n,a){if(e.subtreeFlags&Ol)for(e=e.child;e!==null;)ug(e,n,a),e=e.sibling}function ug(e,n,a){switch(e.tag){case 26:uo(e,n,a),e.flags&Ol&&e.memoizedState!==null&&xS(a,wa,e.memoizedState,e.memoizedProps);break;case 5:uo(e,n,a);break;case 3:case 4:var o=wa;wa=fu(e.stateNode.containerInfo),uo(e,n,a),wa=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Ol,Ol=16777216,uo(e,n,a),Ol=o):uo(e,n,a));break;default:uo(e,n,a)}}function fg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function zl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];si=o,dg(o,e)}fg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)hg(e),e=e.sibling}function hg(e){switch(e.tag){case 0:case 11:case 15:zl(e),e.flags&2048&&Fr(9,e,e.return);break;case 3:zl(e);break;case 12:zl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Jc(e)):zl(e);break;default:zl(e)}}function Jc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];si=o,dg(o,e)}fg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Fr(8,n,n.return),Jc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Jc(n));break;default:Jc(n)}e=e.sibling}}function dg(e,n){for(;si!==null;){var a=si;switch(a.tag){case 0:case 11:case 15:Fr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:_l(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,si=o;else t:for(a=e;si!==null;){o=si;var u=o.sibling,f=o.return;if(ig(o),o===a){si=null;break t}if(u!==null){u.return=f,si=u;break t}si=f}}}var Oy={getCacheForType:function(e){var n=ui(kn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return ui(kn).controller.signal}},zy=typeof WeakMap=="function"?WeakMap:Map,$e=0,pn=null,Pe=null,He=0,nn=0,$i=null,Hr=!1,fo=!1,bh=!1,cr=0,Pn=0,Gr=0,Ts=0,Th=0,ta=0,ho=0,Pl=null,Hi=null,Ah=!1,$c=0,pg=0,tu=1/0,eu=null,Vr=null,ti=0,kr=null,po=null,ur=0,wh=0,Rh=null,mg=null,Il=0,Ch=null;function ea(){return($e&2)!==0&&He!==0?He&-He:I.T!==null?zh():Pa()}function gg(){if(ta===0)if((He&536870912)===0||qe){var e=ut;ut<<=1,(ut&3932160)===0&&(ut=262144),ta=e}else ta=536870912;return e=Qi.current,e!==null&&(e.flags|=32),ta}function Gi(e,n,a){(e===pn&&(nn===2||nn===9)||e.cancelPendingCommit!==null)&&(mo(e,0),Wr(e,He,ta,!1)),In(e,a),(($e&2)===0||e!==pn)&&(e===pn&&(($e&2)===0&&(Ts|=a),Pn===4&&Wr(e,He,ta,!1)),Ga(e))}function vg(e,n,a){if(($e&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||oe(e,n),u=o?By(e,n):Uh(e,n,!0),f=o;do{if(u===0){fo&&!o&&Wr(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Py(a)){u=Uh(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=e;u=Pl;var F=b.current.memoizedState.isDehydrated;if(F&&(mo(b,x).flags|=256),x=Uh(b,x,!1),x!==2){if(bh&&!F){b.errorRecoveryDisabledLanes|=f,Ts|=f,u=4;break t}f=Hi,Hi=u,f!==null&&(Hi===null?Hi=f:Hi.push.apply(Hi,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){mo(e,0),Wr(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Wr(o,n,ta,!Hr);break t;case 2:Hi=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=$c+300-mt(),10<u)){if(Wr(o,n,ta,!Hr),Lt(o,0,!0)!==0)break t;ur=n,o.timeoutHandle=jg(_g.bind(null,o,a,Hi,eu,Ah,n,ta,Ts,ho,Hr,f,"Throttled",-0,0),u);break t}_g(o,a,Hi,eu,Ah,n,ta,Ts,ho,Hr,f,null,-0,0)}}break}while(!0);Ga(e)}function _g(e,n,a,o,u,f,x,b,F,it,dt,_t,ot,ct){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:sa},ug(n,f,_t);var Xt=(f&62914560)===f?$c-mt():(f&4194048)===f?pg-mt():0;if(Xt=yS(_t,Xt),Xt!==null){ur=f,e.cancelPendingCommit=Xt(Ag.bind(null,e,n,f,a,o,u,x,b,F,dt,_t,null,ot,ct)),Wr(e,f,x,!it);return}}Ag(e,n,f,a,o,u,x,b,F)}function Py(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!Zi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wr(e,n,a,o){n&=~Th,n&=~Ts,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-ae(u),x=1<<f;o[f]=-1,u&=~x}a!==0&&Ma(e,a,n)}function nu(){return($e&6)===0?(Bl(0),!1):!0}function Dh(){if(Pe!==null){if(nn===0)var e=Pe.return;else e=Pe,$a=gs=null,qf(e),ao=null,yl=0,e=Pe;for(;e!==null;)Z0(e.alternate,e),e=e.return;Pe=null}}function mo(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,nS(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ur=0,Dh(),pn=e,Pe=a=Qa(e.current,null),He=n,nn=0,$i=null,Hr=!1,fo=oe(e,n),bh=!1,ho=ta=Th=Ts=Gr=Pn=0,Hi=Pl=null,Ah=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-ae(o),f=1<<u;n|=e[u],o&=~f}return cr=n,Ec(),a}function xg(e,n){Se=null,I.H=Rl,n===io||n===Uc?(n=zm(),nn=3):n===Of?(n=zm(),nn=4):nn=n===lh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,$i=n,Pe===null&&(Pn=1,Xc(e,fa(n,e.current)))}function yg(){var e=Qi.current;return e===null?!0:(He&4194048)===He?ma===null:(He&62914560)===He||(He&536870912)!==0?e===ma:!1}function Sg(){var e=I.H;return I.H=Rl,e===null?Rl:e}function Mg(){var e=I.A;return I.A=Oy,e}function iu(){Pn=4,Hr||(He&4194048)!==He&&Qi.current!==null||(fo=!0),(Gr&134217727)===0&&(Ts&134217727)===0||pn===null||Wr(pn,He,ta,!1)}function Uh(e,n,a){var o=$e;$e|=2;var u=Sg(),f=Mg();(pn!==e||He!==n)&&(eu=null,mo(e,n)),n=!1;var x=Pn;t:do try{if(nn!==0&&Pe!==null){var b=Pe,F=$i;switch(nn){case 8:Dh(),x=6;break t;case 3:case 2:case 9:case 6:Qi.current===null&&(n=!0);var it=nn;if(nn=0,$i=null,go(e,b,F,it),a&&fo){x=0;break t}break;default:it=nn,nn=0,$i=null,go(e,b,F,it)}}Iy(),x=Pn;break}catch(dt){xg(e,dt)}while(!0);return n&&e.shellSuspendCounter++,$a=gs=null,$e=o,I.H=u,I.A=f,Pe===null&&(pn=null,He=0,Ec()),x}function Iy(){for(;Pe!==null;)Eg(Pe)}function By(e,n){var a=$e;$e|=2;var o=Sg(),u=Mg();pn!==e||He!==n?(eu=null,tu=mt()+500,mo(e,n)):fo=oe(e,n);t:do try{if(nn!==0&&Pe!==null){n=Pe;var f=$i;e:switch(nn){case 1:nn=0,$i=null,go(e,n,f,1);break;case 2:case 9:if(Nm(f)){nn=0,$i=null,bg(n);break}n=function(){nn!==2&&nn!==9||pn!==e||(nn=7),Ga(e)},f.then(n,n);break t;case 3:nn=7;break t;case 4:nn=5;break t;case 7:Nm(f)?(nn=0,$i=null,bg(n)):(nn=0,$i=null,go(e,n,f,7));break;case 5:var x=null;switch(Pe.tag){case 26:x=Pe.memoizedState;case 5:case 27:var b=Pe;if(x?cv(x):b.stateNode.complete){nn=0,$i=null;var F=b.sibling;if(F!==null)Pe=F;else{var it=b.return;it!==null?(Pe=it,au(it)):Pe=null}break e}}nn=0,$i=null,go(e,n,f,5);break;case 6:nn=0,$i=null,go(e,n,f,6);break;case 8:Dh(),Pn=6;break t;default:throw Error(r(462))}}Fy();break}catch(dt){xg(e,dt)}while(!0);return $a=gs=null,I.H=o,I.A=u,$e=a,Pe!==null?0:(pn=null,He=0,Ec(),Pn)}function Fy(){for(;Pe!==null&&!T();)Eg(Pe)}function Eg(e){var n=Y0(e.alternate,e,cr);e.memoizedProps=e.pendingProps,n===null?au(e):Pe=n}function bg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=G0(a,n,n.pendingProps,n.type,void 0,He);break;case 11:n=G0(a,n,n.pendingProps,n.type.render,n.ref,He);break;case 5:qf(n);default:Z0(a,n),n=Pe=Mm(n,cr),n=Y0(a,n,cr)}e.memoizedProps=e.pendingProps,n===null?au(e):Pe=n}function go(e,n,a,o){$a=gs=null,qf(n),ao=null,yl=0;var u=n.return;try{if(wy(e,u,n,a,He)){Pn=1,Xc(e,fa(a,e.current)),Pe=null;return}}catch(f){if(u!==null)throw Pe=u,f;Pn=1,Xc(e,fa(a,e.current)),Pe=null;return}n.flags&32768?(qe||o===1?e=!0:fo||(He&536870912)!==0?e=!1:(Hr=e=!0,(o===2||o===9||o===3||o===6)&&(o=Qi.current,o!==null&&o.tag===13&&(o.flags|=16384))),Tg(n,e)):au(n)}function au(e){var n=e;do{if((n.flags&32768)!==0){Tg(n,Hr);return}e=n.return;var a=Dy(n.alternate,n,cr);if(a!==null){Pe=a;return}if(n=n.sibling,n!==null){Pe=n;return}Pe=n=e}while(n!==null);Pn===0&&(Pn=5)}function Tg(e,n){do{var a=Uy(e.alternate,e);if(a!==null){a.flags&=32767,Pe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Pe=e;return}Pe=e=a}while(e!==null);Pn=6,Pe=null}function Ag(e,n,a,o,u,f,x,b,F){e.cancelPendingCommit=null;do ru();while(ti!==0);if(($e&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=xf,Qn(e,a,f,x,b,F),e===pn&&(Pe=pn=null,He=0),po=n,kr=e,ur=a,wh=f,Rh=u,mg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ky(Ct,function(){return Ug(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=I.T,I.T=null,u=Y.p,Y.p=2,x=$e,$e|=4;try{Ly(e,n,a)}finally{$e=x,Y.p=u,I.T=o}}ti=1,wg(),Rg(),Cg()}}function wg(){if(ti===1){ti=0;var e=kr,n=po,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var o=Y.p;Y.p=2;var u=$e;$e|=4;try{og(n,e);var f=kh,x=dm(e.containerInfo),b=f.focusedElem,F=f.selectionRange;if(x!==b&&b&&b.ownerDocument&&hm(b.ownerDocument.documentElement,b)){if(F!==null&&pf(b)){var it=F.start,dt=F.end;if(dt===void 0&&(dt=it),"selectionStart"in b)b.selectionStart=it,b.selectionEnd=Math.min(dt,b.value.length);else{var _t=b.ownerDocument||document,ot=_t&&_t.defaultView||window;if(ot.getSelection){var ct=ot.getSelection(),Xt=b.textContent.length,se=Math.min(F.start,Xt),ln=F.end===void 0?se:Math.min(F.end,Xt);!ct.extend&&se>ln&&(x=ln,ln=se,se=x);var J=fm(b,se),V=fm(b,ln);if(J&&V&&(ct.rangeCount!==1||ct.anchorNode!==J.node||ct.anchorOffset!==J.offset||ct.focusNode!==V.node||ct.focusOffset!==V.offset)){var nt=_t.createRange();nt.setStart(J.node,J.offset),ct.removeAllRanges(),se>ln?(ct.addRange(nt),ct.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),ct.addRange(nt))}}}}for(_t=[],ct=b;ct=ct.parentNode;)ct.nodeType===1&&_t.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<_t.length;b++){var vt=_t[b];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}vu=!!Vh,kh=Vh=null}finally{$e=u,Y.p=o,I.T=a}}e.current=n,ti=2}}function Rg(){if(ti===2){ti=0;var e=kr,n=po,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var o=Y.p;Y.p=2;var u=$e;$e|=4;try{ng(e,n.alternate,n)}finally{$e=u,Y.p=o,I.T=a}}ti=3}}function Cg(){if(ti===4||ti===3){ti=0,at();var e=kr,n=po,a=ur,o=mg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ti=5:(ti=0,po=kr=null,Dg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Vr=null),Li(a),n=n.stateNode,Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot($t,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=I.T,u=Y.p,Y.p=2,I.T=null;try{for(var f=e.onRecoverableError,x=0;x<o.length;x++){var b=o[x];f(b.value,{componentStack:b.stack})}}finally{I.T=n,Y.p=u}}(ur&3)!==0&&ru(),Ga(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Ch?Il++:(Il=0,Ch=e):Il=0,Bl(0)}}function Dg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,_l(n)))}function ru(){return wg(),Rg(),Cg(),Ug()}function Ug(){if(ti!==5)return!1;var e=kr,n=wh;wh=0;var a=Li(ur),o=I.T,u=Y.p;try{Y.p=32>a?32:a,I.T=null,a=Rh,Rh=null;var f=kr,x=ur;if(ti=0,po=kr=null,ur=0,($e&6)!==0)throw Error(r(331));var b=$e;if($e|=4,hg(f.current),cg(f,f.current,x,a),$e=b,Bl(0,!1),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot($t,f)}catch{}return!0}finally{Y.p=u,I.T=o,Dg(e,n)}}function Lg(e,n,a){n=fa(a,n),n=oh(e.stateNode,n,2),e=Pr(e,n,2),e!==null&&(In(e,2),Ga(e))}function an(e,n,a){if(e.tag===3)Lg(e,e,a);else for(;n!==null;){if(n.tag===3){Lg(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Vr===null||!Vr.has(o))){e=fa(a,e),a=N0(2),o=Pr(n,a,2),o!==null&&(O0(a,o,n,e),In(o,2),Ga(o));break}}n=n.return}}function Lh(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new zy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(bh=!0,u.add(a),e=Hy.bind(null,e,n,a),n.then(e,e))}function Hy(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,pn===e&&(He&a)===a&&(Pn===4||Pn===3&&(He&62914560)===He&&300>mt()-$c?($e&2)===0&&mo(e,0):Th|=a,ho===He&&(ho=0)),Ga(e)}function Ng(e,n){n===0&&(n=gn()),e=ds(e,n),e!==null&&(In(e,n),Ga(e))}function Gy(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Ng(e,a)}function Vy(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),Ng(e,a)}function ky(e,n){return Jt(e,n)}var su=null,vo=null,Nh=!1,ou=!1,Oh=!1,Xr=0;function Ga(e){e!==vo&&e.next===null&&(vo===null?su=vo=e:vo=vo.next=e),ou=!0,Nh||(Nh=!0,Xy())}function Bl(e,n){if(!Oh&&ou){Oh=!0;do for(var a=!1,o=su;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var x=o.suspendedLanes,b=o.pingedLanes;f=(1<<31-ae(42|e)+1)-1,f&=u&~(x&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Ig(o,f))}else f=He,f=Lt(o,o===pn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||oe(o,f)||(a=!0,Ig(o,f));o=o.next}while(a);Oh=!1}}function Wy(){Og()}function Og(){ou=Nh=!1;var e=0;Xr!==0&&eS()&&(e=Xr);for(var n=mt(),a=null,o=su;o!==null;){var u=o.next,f=zg(o,n);f===0?(o.next=null,a===null?su=u:a.next=u,u===null&&(vo=a)):(a=o,(e!==0||(f&3)!==0)&&(ou=!0)),o=u}ti!==0&&ti!==5||Bl(e),Xr!==0&&(Xr=0)}function zg(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-ae(f),b=1<<x,F=u[x];F===-1?((b&a)===0||(b&o)!==0)&&(u[x]=mn(b,n)):F<=n&&(e.expiredLanes|=b),f&=~b}if(n=pn,a=He,a=Lt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(nn===2||nn===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&N(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||oe(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&N(o),Li(a)){case 2:case 8:a=Zt;break;case 32:a=Ct;break;case 268435456:a=ye;break;default:a=Ct}return o=Pg.bind(null,e),a=Jt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&N(o),e.callbackPriority=2,e.callbackNode=null,2}function Pg(e,n){if(ti!==0&&ti!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ru()&&e.callbackNode!==a)return null;var o=He;return o=Lt(e,e===pn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(vg(e,o,n),zg(e,mt()),e.callbackNode!=null&&e.callbackNode===a?Pg.bind(null,e):null)}function Ig(e,n){if(ru())return null;vg(e,n,!0)}function Xy(){iS(function(){($e&6)!==0?Jt(et,Wy):Og()})}function zh(){if(Xr===0){var e=eo;e===0&&(e=Dt,Dt<<=1,(Dt&261888)===0&&(Dt=256)),Xr=e}return Xr}function Bg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ls(""+e)}function Fg(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function qy(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=Bg((u[Cn]||null).action),x=o.submitter;x&&(n=(n=x[Cn]||null)?Bg(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var b=new Pi("action","action",null,o,u);e.push({event:b,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Xr!==0){var F=x?Fg(u,x):new FormData(u);eh(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(b.preventDefault(),F=x?Fg(u,x):new FormData(u),eh(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var Ph=0;Ph<_f.length;Ph++){var Ih=_f[Ph],Yy=Ih.toLowerCase(),jy=Ih[0].toUpperCase()+Ih.slice(1);Aa(Yy,"on"+jy)}Aa(gm,"onAnimationEnd"),Aa(vm,"onAnimationIteration"),Aa(_m,"onAnimationStart"),Aa("dblclick","onDoubleClick"),Aa("focusin","onFocus"),Aa("focusout","onBlur"),Aa(uy,"onTransitionRun"),Aa(fy,"onTransitionStart"),Aa(hy,"onTransitionCancel"),Aa(xm,"onTransitionEnd"),Vt("onMouseEnter",["mouseout","mouseover"]),Vt("onMouseLeave",["mouseout","mouseover"]),Vt("onPointerEnter",["pointerout","pointerover"]),Vt("onPointerLeave",["pointerout","pointerover"]),ie("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ie("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ie("onBeforeInput",["compositionend","keypress","textInput","paste"]),ie("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ie("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ie("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Zy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fl));function Hg(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var b=o[x],F=b.instance,it=b.currentTarget;if(b=b.listener,F!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=it;try{f(u)}catch(dt){Mc(dt)}u.currentTarget=null,f=F}else for(x=0;x<o.length;x++){if(b=o[x],F=b.instance,it=b.currentTarget,b=b.listener,F!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=it;try{f(u)}catch(dt){Mc(dt)}u.currentTarget=null,f=F}}}}function Ie(e,n){var a=n[Oi];a===void 0&&(a=n[Oi]=new Set);var o=e+"__bubble";a.has(o)||(Gg(n,e,2,!1),a.add(o))}function Bh(e,n,a){var o=0;n&&(o|=4),Gg(a,e,o,n)}var lu="_reactListening"+Math.random().toString(36).slice(2);function Fh(e){if(!e[lu]){e[lu]=!0,kt.forEach(function(a){a!=="selectionchange"&&(Zy.has(a)||Bh(a,!1,e),Bh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[lu]||(n[lu]=!0,Bh("selectionchange",!1,n))}}function Gg(e,n,a,o){switch(gv(n)){case 2:var u=ES;break;case 8:u=bS;break;default:u=td}a=u.bind(null,n,a,e),u=void 0,!We||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Hh(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var b=o.stateNode.containerInfo;if(b===u)break;if(x===4)for(x=o.return;x!==null;){var F=x.tag;if((F===3||F===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;b!==null;){if(x=st(b),x===null)return;if(F=x.tag,F===5||F===6||F===26||F===27){o=f=x;continue t}b=b.parentNode}}o=o.return}ge(function(){var it=f,dt=Wt(a),_t=[];t:{var ot=ym.get(e);if(ot!==void 0){var ct=Pi,Xt=e;switch(e){case"keypress":if(De(a)===0)break t;case"keydown":case"keyup":ct=we;break;case"focusin":Xt="focus",ct=Yi;break;case"focusout":Xt="blur",ct=Yi;break;case"beforeblur":case"afterblur":ct=Yi;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=wn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=Ia;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=ca;break;case gm:case vm:case _m:ct=la;break;case xm:ct=Xs;break;case"scroll":case"scrollend":ct=Nn;break;case"wheel":ct=Zx;break;case"copy":case"cut":case"paste":ct=Ti;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=yn;break;case"toggle":case"beforetoggle":ct=Qx}var se=(n&4)!==0,ln=!se&&(e==="scroll"||e==="scrollend"),J=se?ot!==null?ot+"Capture":null:ot;se=[];for(var V=it,nt;V!==null;){var vt=V;if(nt=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||nt===null||J===null||(vt=be(V,J),vt!=null&&se.push(Hl(V,vt,nt))),ln)break;V=V.return}0<se.length&&(ot=new ct(ot,Xt,null,a,dt),_t.push({event:ot,listeners:se}))}}if((n&7)===0){t:{if(ot=e==="mouseover"||e==="pointerover",ct=e==="mouseout"||e==="pointerout",ot&&a!==Ws&&(Xt=a.relatedTarget||a.fromElement)&&(st(Xt)||Xt[Ni]))break t;if((ct||ot)&&(ot=dt.window===dt?dt:(ot=dt.ownerDocument)?ot.defaultView||ot.parentWindow:window,ct?(Xt=a.relatedTarget||a.toElement,ct=it,Xt=Xt?st(Xt):null,Xt!==null&&(ln=c(Xt),se=Xt.tag,Xt!==ln||se!==5&&se!==27&&se!==6)&&(Xt=null)):(ct=null,Xt=it),ct!==Xt)){if(se=wn,vt="onMouseLeave",J="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(se=yn,vt="onPointerLeave",J="onPointerEnter",V="pointer"),ln=ct==null?ot:At(ct),nt=Xt==null?ot:At(Xt),ot=new se(vt,V+"leave",ct,a,dt),ot.target=ln,ot.relatedTarget=nt,vt=null,st(dt)===it&&(se=new se(J,V+"enter",Xt,a,dt),se.target=nt,se.relatedTarget=ln,vt=se),ln=vt,ct&&Xt)e:{for(se=Ky,J=ct,V=Xt,nt=0,vt=J;vt;vt=se(vt))nt++;vt=0;for(var ee=V;ee;ee=se(ee))vt++;for(;0<nt-vt;)J=se(J),nt--;for(;0<vt-nt;)V=se(V),vt--;for(;nt--;){if(J===V||V!==null&&J===V.alternate){se=J;break e}J=se(J),V=se(V)}se=null}else se=null;ct!==null&&Vg(_t,ot,ct,se,!1),Xt!==null&&ln!==null&&Vg(_t,ln,Xt,se,!0)}}t:{if(ot=it?At(it):window,ct=ot.nodeName&&ot.nodeName.toLowerCase(),ct==="select"||ct==="input"&&ot.type==="file")var Qe=rm;else if(im(ot))if(sm)Qe=oy;else{Qe=ry;var Qt=ay}else ct=ot.nodeName,!ct||ct.toLowerCase()!=="input"||ot.type!=="checkbox"&&ot.type!=="radio"?it&&Za(it.elementType)&&(Qe=rm):Qe=sy;if(Qe&&(Qe=Qe(e,it))){am(_t,Qe,a,dt);break t}Qt&&Qt(e,ot,it),e==="focusout"&&it&&ot.type==="number"&&it.memoizedProps.value!=null&&Bn(ot,"number",ot.value)}switch(Qt=it?At(it):window,e){case"focusin":(im(Qt)||Qt.contentEditable==="true")&&(Ys=Qt,mf=it,ml=null);break;case"focusout":ml=mf=Ys=null;break;case"mousedown":gf=!0;break;case"contextmenu":case"mouseup":case"dragend":gf=!1,pm(_t,a,dt);break;case"selectionchange":if(cy)break;case"keydown":case"keyup":pm(_t,a,dt)}var Te;if(ff)t:{switch(e){case"compositionstart":var Ge="onCompositionStart";break t;case"compositionend":Ge="onCompositionEnd";break t;case"compositionupdate":Ge="onCompositionUpdate";break t}Ge=void 0}else qs?em(e,a)&&(Ge="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Ge="onCompositionStart");Ge&&(Jp&&a.locale!=="ko"&&(qs||Ge!=="onCompositionStart"?Ge==="onCompositionEnd"&&qs&&(Te=me()):(Xe=dt,li="value"in Xe?Xe.value:Xe.textContent,qs=!0)),Qt=cu(it,Ge),0<Qt.length&&(Ge=new ba(Ge,e,null,a,dt),_t.push({event:Ge,listeners:Qt}),Te?Ge.data=Te:(Te=nm(a),Te!==null&&(Ge.data=Te)))),(Te=$x?ty(e,a):ey(e,a))&&(Ge=cu(it,"onBeforeInput"),0<Ge.length&&(Qt=new ba("onBeforeInput","beforeinput",null,a,dt),_t.push({event:Qt,listeners:Ge}),Qt.data=Te)),qy(_t,e,it,a,dt)}Hg(_t,n)})}function Hl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function cu(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=be(e,a),u!=null&&o.unshift(Hl(e,u,f)),u=be(e,n),u!=null&&o.push(Hl(e,u,f))),e.tag===3)return o;e=e.return}return[]}function Ky(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Vg(e,n,a,o,u){for(var f=n._reactName,x=[];a!==null&&a!==o;){var b=a,F=b.alternate,it=b.stateNode;if(b=b.tag,F!==null&&F===o)break;b!==5&&b!==26&&b!==27||it===null||(F=it,u?(it=be(a,f),it!=null&&x.unshift(Hl(a,it,F))):u||(it=be(a,f),it!=null&&x.push(Hl(a,it,F)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var Qy=/\r\n?/g,Jy=/\u0000|\uFFFD/g;function kg(e){return(typeof e=="string"?e:""+e).replace(Qy,`
`).replace(Jy,"")}function Wg(e,n){return n=kg(n),kg(e)===n}function on(e,n,a,o,u,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||ja(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&ja(e,""+o);break;case"className":Bt(e,"class",o);break;case"tabIndex":Bt(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Bt(e,a,o);break;case"style":qi(e,o,f);break;case"data":if(n!=="object"){Bt(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=ls(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&on(e,n,"name",u.name,u,null),on(e,n,"formEncType",u.formEncType,u,null),on(e,n,"formMethod",u.formMethod,u,null),on(e,n,"formTarget",u.formTarget,u,null)):(on(e,n,"encType",u.encType,u,null),on(e,n,"method",u.method,u,null),on(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=ls(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=sa);break;case"onScroll":o!=null&&Ie("scroll",e);break;case"onScrollEnd":o!=null&&Ie("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=ls(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Ie("beforetoggle",e),Ie("toggle",e),le(e,"popover",o);break;case"xlinkActuate":dn(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":dn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":dn(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":dn(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":dn(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":dn(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":dn(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":dn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":dn(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":le(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=os.get(a)||a,le(e,a,o))}}function Gh(e,n,a,o,u,f){switch(a){case"style":qi(e,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof o=="string"?ja(e,o):(typeof o=="number"||typeof o=="bigint")&&ja(e,""+o);break;case"onScroll":o!=null&&Ie("scroll",e);break;case"onScrollEnd":o!=null&&Ie("scrollend",e);break;case"onClick":o!=null&&(e.onclick=sa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!re.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Cn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof o=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,u);break t}a in e?e[a]=o:o===!0?e.setAttribute(a,""):le(e,a,o)}}}function hi(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ie("error",e),Ie("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:on(e,n,f,x,a,null)}}u&&on(e,n,"srcSet",a.srcSet,a,null),o&&on(e,n,"src",a.src,a,null);return;case"input":Ie("invalid",e);var b=f=x=u=null,F=null,it=null;for(o in a)if(a.hasOwnProperty(o)){var dt=a[o];if(dt!=null)switch(o){case"name":u=dt;break;case"type":x=dt;break;case"checked":F=dt;break;case"defaultChecked":it=dt;break;case"value":f=dt;break;case"defaultValue":b=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(r(137,n));break;default:on(e,n,o,dt,a,null)}}zi(e,f,b,F,it,x,u,!1);return;case"select":Ie("invalid",e),o=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":x=b;break;case"multiple":o=b;default:on(e,n,u,b,a,null)}n=f,a=x,e.multiple=!!o,n!=null?xn(e,!!o,n,!1):a!=null&&xn(e,!!o,a,!0);return;case"textarea":Ie("invalid",e),f=u=o=null;for(x in a)if(a.hasOwnProperty(x)&&(b=a[x],b!=null))switch(x){case"value":o=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:on(e,n,x,b,a,null)}cl(e,o,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(o=a[F],o!=null))switch(F){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:on(e,n,F,o,a,null)}return;case"dialog":Ie("beforetoggle",e),Ie("toggle",e),Ie("cancel",e),Ie("close",e);break;case"iframe":case"object":Ie("load",e);break;case"video":case"audio":for(o=0;o<Fl.length;o++)Ie(Fl[o],e);break;case"image":Ie("error",e),Ie("load",e);break;case"details":Ie("toggle",e);break;case"embed":case"source":case"link":Ie("error",e),Ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(it in a)if(a.hasOwnProperty(it)&&(o=a[it],o!=null))switch(it){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:on(e,n,it,o,a,null)}return;default:if(Za(n)){for(dt in a)a.hasOwnProperty(dt)&&(o=a[dt],o!==void 0&&Gh(e,n,dt,o,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(o=a[b],o!=null&&on(e,n,b,o,a,null))}function $y(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,b=null,F=null,it=null,dt=null;for(ct in a){var _t=a[ct];if(a.hasOwnProperty(ct)&&_t!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":F=_t;default:o.hasOwnProperty(ct)||on(e,n,ct,null,o,_t)}}for(var ot in o){var ct=o[ot];if(_t=a[ot],o.hasOwnProperty(ot)&&(ct!=null||_t!=null))switch(ot){case"type":f=ct;break;case"name":u=ct;break;case"checked":it=ct;break;case"defaultChecked":dt=ct;break;case"value":x=ct;break;case"defaultValue":b=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(r(137,n));break;default:ct!==_t&&on(e,n,ot,ct,o,_t)}}_n(e,x,b,F,it,dt,f,u);return;case"select":ct=x=b=ot=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":ct=F;default:o.hasOwnProperty(f)||on(e,n,f,null,o,F)}for(u in o)if(f=o[u],F=a[u],o.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":ot=f;break;case"defaultValue":b=f;break;case"multiple":x=f;default:f!==F&&on(e,n,u,f,o,F)}n=b,a=x,o=ct,ot!=null?xn(e,!!a,ot,!1):!!o!=!!a&&(n!=null?xn(e,!!a,n,!0):xn(e,!!a,a?[]:"",!1));return;case"textarea":ct=ot=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!o.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:on(e,n,b,null,o,u)}for(x in o)if(u=o[x],f=a[x],o.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":ot=u;break;case"defaultValue":ct=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&on(e,n,x,u,o,f)}ks(e,ot,ct);return;case"option":for(var Xt in a)if(ot=a[Xt],a.hasOwnProperty(Xt)&&ot!=null&&!o.hasOwnProperty(Xt))switch(Xt){case"selected":e.selected=!1;break;default:on(e,n,Xt,null,o,ot)}for(F in o)if(ot=o[F],ct=a[F],o.hasOwnProperty(F)&&ot!==ct&&(ot!=null||ct!=null))switch(F){case"selected":e.selected=ot&&typeof ot!="function"&&typeof ot!="symbol";break;default:on(e,n,F,ot,o,ct)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var se in a)ot=a[se],a.hasOwnProperty(se)&&ot!=null&&!o.hasOwnProperty(se)&&on(e,n,se,null,o,ot);for(it in o)if(ot=o[it],ct=a[it],o.hasOwnProperty(it)&&ot!==ct&&(ot!=null||ct!=null))switch(it){case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:on(e,n,it,ot,o,ct)}return;default:if(Za(n)){for(var ln in a)ot=a[ln],a.hasOwnProperty(ln)&&ot!==void 0&&!o.hasOwnProperty(ln)&&Gh(e,n,ln,void 0,o,ot);for(dt in o)ot=o[dt],ct=a[dt],!o.hasOwnProperty(dt)||ot===ct||ot===void 0&&ct===void 0||Gh(e,n,dt,ot,o,ct);return}}for(var J in a)ot=a[J],a.hasOwnProperty(J)&&ot!=null&&!o.hasOwnProperty(J)&&on(e,n,J,null,o,ot);for(_t in o)ot=o[_t],ct=a[_t],!o.hasOwnProperty(_t)||ot===ct||ot==null&&ct==null||on(e,n,_t,ot,o,ct)}function Xg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function tS(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,x=u.initiatorType,b=u.duration;if(f&&b&&Xg(x)){for(x=0,b=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],it=F.startTime;if(it>b)break;var dt=F.transferSize,_t=F.initiatorType;dt&&Xg(_t)&&(F=F.responseEnd,x+=dt*(F<b?1:(b-it)/(F-it)))}if(--o,n+=8*(f+x)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Vh=null,kh=null;function uu(e){return e.nodeType===9?e:e.ownerDocument}function qg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Yg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Wh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Xh=null;function eS(){var e=window.event;return e&&e.type==="popstate"?e===Xh?!1:(Xh=e,!0):(Xh=null,!1)}var jg=typeof setTimeout=="function"?setTimeout:void 0,nS=typeof clearTimeout=="function"?clearTimeout:void 0,Zg=typeof Promise=="function"?Promise:void 0,iS=typeof queueMicrotask=="function"?queueMicrotask:typeof Zg<"u"?function(e){return Zg.resolve(null).then(e).catch(aS)}:jg;function aS(e){setTimeout(function(){throw e})}function qr(e){return e==="head"}function Kg(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),So(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Gl(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Gl(a);for(var f=a.firstChild;f;){var x=f.nextSibling,b=f.nodeName;f[j]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Gl(e.ownerDocument.body);a=u}while(a);So(n)}function Qg(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function qh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":qh(a),lt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function rS(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[j])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=ga(e.nextSibling),e===null)break}return null}function sS(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ga(e.nextSibling),e===null))return null;return e}function Jg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ga(e.nextSibling),e===null))return null;return e}function Yh(e){return e.data==="$?"||e.data==="$~"}function jh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function oS(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function ga(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Zh=null;function $g(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ga(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function tv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function ev(e,n,a){switch(n=uu(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Gl(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);lt(e)}var va=new Map,nv=new Set;function fu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var fr=Y.d;Y.d={f:lS,r:cS,D:uS,C:fS,L:hS,m:dS,X:mS,S:pS,M:gS};function lS(){var e=fr.f(),n=nu();return e||n}function cS(e){var n=q(e);n!==null&&n.tag===5&&n.type==="form"?x0(n):fr.r(e)}var _o=typeof document>"u"?null:document;function iv(e,n,a){var o=_o;if(o&&typeof n=="string"&&n){var u=Un(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),nv.has(u)||(nv.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),hi(n,"link",e),Rt(n),o.head.appendChild(n)))}}function uS(e){fr.D(e),iv("dns-prefetch",e,null)}function fS(e,n){fr.C(e,n),iv("preconnect",e,n)}function hS(e,n,a){fr.L(e,n,a);var o=_o;if(o&&e&&n){var u='link[rel="preload"][as="'+Un(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Un(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Un(a.imageSizes)+'"]')):u+='[href="'+Un(e)+'"]';var f=u;switch(n){case"style":f=xo(e);break;case"script":f=yo(e)}va.has(f)||(e=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),va.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Vl(f))||n==="script"&&o.querySelector(kl(f))||(n=o.createElement("link"),hi(n,"link",e),Rt(n),o.head.appendChild(n)))}}function dS(e,n){fr.m(e,n);var a=_o;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Un(o)+'"][href="'+Un(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=yo(e)}if(!va.has(f)&&(e=v({rel:"modulepreload",href:e},n),va.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(kl(f)))return}o=a.createElement("link"),hi(o,"link",e),Rt(o),a.head.appendChild(o)}}}function pS(e,n,a){fr.S(e,n,a);var o=_o;if(o&&e){var u=wt(o).hoistableStyles,f=xo(e);n=n||"default";var x=u.get(f);if(!x){var b={loading:0,preload:null};if(x=o.querySelector(Vl(f)))b.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":n},a),(a=va.get(f))&&Kh(e,a);var F=x=o.createElement("link");Rt(F),hi(F,"link",e),F._p=new Promise(function(it,dt){F.onload=it,F.onerror=dt}),F.addEventListener("load",function(){b.loading|=1}),F.addEventListener("error",function(){b.loading|=2}),b.loading|=4,hu(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:b},u.set(f,x)}}}function mS(e,n){fr.X(e,n);var a=_o;if(a&&e){var o=wt(a).hoistableScripts,u=yo(e),f=o.get(u);f||(f=a.querySelector(kl(u)),f||(e=v({src:e,async:!0},n),(n=va.get(u))&&Qh(e,n),f=a.createElement("script"),Rt(f),hi(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function gS(e,n){fr.M(e,n);var a=_o;if(a&&e){var o=wt(a).hoistableScripts,u=yo(e),f=o.get(u);f||(f=a.querySelector(kl(u)),f||(e=v({src:e,async:!0,type:"module"},n),(n=va.get(u))&&Qh(e,n),f=a.createElement("script"),Rt(f),hi(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function av(e,n,a,o){var u=(u=Et.current)?fu(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=xo(a.href),a=wt(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=xo(a.href);var f=wt(u).hoistableStyles,x=f.get(e);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=u.querySelector(Vl(e)))&&!f._p&&(x.instance=f,x.state.loading=5),va.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},va.set(e,a),f||vS(u,e,a,x.state))),n&&o===null)throw Error(r(528,""));return x}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=yo(a),a=wt(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function xo(e){return'href="'+Un(e)+'"'}function Vl(e){return'link[rel="stylesheet"]['+e+"]"}function rv(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function vS(e,n,a,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),hi(n,"link",a),Rt(n),e.head.appendChild(n))}function yo(e){return'[src="'+Un(e)+'"]'}function kl(e){return"script[async]"+e}function sv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Un(a.href)+'"]');if(o)return n.instance=o,Rt(o),o;var u=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Rt(o),hi(o,"style",u),hu(o,a.precedence,e),n.instance=o;case"stylesheet":u=xo(a.href);var f=e.querySelector(Vl(u));if(f)return n.state.loading|=4,n.instance=f,Rt(f),f;o=rv(a),(u=va.get(u))&&Kh(o,u),f=(e.ownerDocument||e).createElement("link"),Rt(f);var x=f;return x._p=new Promise(function(b,F){x.onload=b,x.onerror=F}),hi(f,"link",o),n.state.loading|=4,hu(f,a.precedence,e),n.instance=f;case"script":return f=yo(a.src),(u=e.querySelector(kl(f)))?(n.instance=u,Rt(u),u):(o=a,(u=va.get(f))&&(o=v({},a),Qh(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Rt(u),hi(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,hu(o,a.precedence,e));return n.instance}function hu(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,x=0;x<o.length;x++){var b=o[x];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Kh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Qh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var du=null;function ov(e,n,a){if(du===null){var o=new Map,u=du=new Map;u.set(a,o)}else u=du,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[j]||f[hn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var b=o.get(x);b?b.push(f):o.set(x,[f])}}return o}function lv(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function _S(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function cv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function xS(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=xo(o.href),f=n.querySelector(Vl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=pu.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Rt(f);return}f=n.ownerDocument||n,o=rv(o),(u=va.get(u))&&Kh(o,u),f=f.createElement("link"),Rt(f);var x=f;x._p=new Promise(function(b,F){x.onload=b,x.onerror=F}),hi(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=pu.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Jh=0;function yS(e,n){return e.stylesheets&&e.count===0&&gu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&gu(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Jh===0&&(Jh=62500*tS());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&gu(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Jh?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function pu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)gu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var mu=null;function gu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,mu=new Map,n.forEach(SS,e),mu=null,pu.call(e))}function SS(e,n){if(!(n.state.loading&4)){var a=mu.get(e);if(a)var o=a.get(null);else{a=new Map,mu.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||o,f===o&&a.set(null,u),a.set(x,u),this.count++,o=pu.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Wl={$$typeof:O,Provider:null,Consumer:null,_currentValue:$,_currentValue2:$,_threadCount:0};function MS(e,n,a,o,u,f,x,b,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ve(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ve(0),this.hiddenUpdates=Ve(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function uv(e,n,a,o,u,f,x,b,F,it,dt,_t){return e=new MS(e,n,a,x,F,it,dt,_t,b),n=1,f===!0&&(n|=24),f=Ki(3,null,null,n),e.current=f,f.stateNode=e,n=Uf(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},zf(f),e}function fv(e){return e?(e=Ks,e):Ks}function hv(e,n,a,o,u,f){u=fv(u),o.context===null?o.context=u:o.pendingContext=u,o=zr(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=Pr(e,o,n),a!==null&&(Gi(a,e,n),Ml(a,e,n))}function dv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function $h(e,n){dv(e,n),(e=e.alternate)&&dv(e,n)}function pv(e){if(e.tag===13||e.tag===31){var n=ds(e,67108864);n!==null&&Gi(n,e,67108864),$h(e,67108864)}}function mv(e){if(e.tag===13||e.tag===31){var n=ea();n=za(n);var a=ds(e,n);a!==null&&Gi(a,e,n),$h(e,n)}}var vu=!0;function ES(e,n,a,o){var u=I.T;I.T=null;var f=Y.p;try{Y.p=2,td(e,n,a,o)}finally{Y.p=f,I.T=u}}function bS(e,n,a,o){var u=I.T;I.T=null;var f=Y.p;try{Y.p=8,td(e,n,a,o)}finally{Y.p=f,I.T=u}}function td(e,n,a,o){if(vu){var u=ed(o);if(u===null)Hh(e,n,o,_u,a),vv(e,o);else if(AS(u,e,n,a,o))o.stopPropagation();else if(vv(e,o),n&4&&-1<TS.indexOf(e)){for(;u!==null;){var f=q(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ut(f.pendingLanes);if(x!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var F=1<<31-ae(x);b.entanglements[1]|=F,x&=~F}Ga(f),($e&6)===0&&(tu=mt()+500,Bl(0))}}break;case 31:case 13:b=ds(f,2),b!==null&&Gi(b,f,2),nu(),$h(f,2)}if(f=ed(o),f===null&&Hh(e,n,o,_u,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else Hh(e,n,o,null,a)}}function ed(e){return e=Wt(e),nd(e)}var _u=null;function nd(e){if(_u=null,e=st(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return _u=e,null}function gv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case et:return 2;case Zt:return 8;case Ct:case Ft:return 32;case ye:return 268435456;default:return 32}default:return 32}}var id=!1,Yr=null,jr=null,Zr=null,Xl=new Map,ql=new Map,Kr=[],TS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function vv(e,n){switch(e){case"focusin":case"focusout":Yr=null;break;case"dragenter":case"dragleave":jr=null;break;case"mouseover":case"mouseout":Zr=null;break;case"pointerover":case"pointerout":Xl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ql.delete(n.pointerId)}}function Yl(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=q(n),n!==null&&pv(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function AS(e,n,a,o,u){switch(n){case"focusin":return Yr=Yl(Yr,e,n,a,o,u),!0;case"dragenter":return jr=Yl(jr,e,n,a,o,u),!0;case"mouseover":return Zr=Yl(Zr,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return Xl.set(f,Yl(Xl.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,ql.set(f,Yl(ql.get(f)||null,e,n,a,o,u)),!0}return!1}function _v(e){var n=st(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Wi(e.priority,function(){mv(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Wi(e.priority,function(){mv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function xu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=ed(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Ws=o,a.target.dispatchEvent(o),Ws=null}else return n=q(a),n!==null&&pv(n),e.blockedOn=a,!1;n.shift()}return!0}function xv(e,n,a){xu(e)&&a.delete(n)}function wS(){id=!1,Yr!==null&&xu(Yr)&&(Yr=null),jr!==null&&xu(jr)&&(jr=null),Zr!==null&&xu(Zr)&&(Zr=null),Xl.forEach(xv),ql.forEach(xv)}function yu(e,n){e.blockedOn===n&&(e.blockedOn=null,id||(id=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,wS)))}var Su=null;function yv(e){Su!==e&&(Su=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Su===e&&(Su=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(nd(o||a)===null)continue;break}var f=q(a);f!==null&&(e.splice(n,3),n-=3,eh(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function So(e){function n(F){return yu(F,e)}Yr!==null&&yu(Yr,e),jr!==null&&yu(jr,e),Zr!==null&&yu(Zr,e),Xl.forEach(n),ql.forEach(n);for(var a=0;a<Kr.length;a++){var o=Kr[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Kr.length&&(a=Kr[0],a.blockedOn===null);)_v(a),a.blockedOn===null&&Kr.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],x=u[Cn]||null;if(typeof f=="function")x||yv(a);else if(x){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[Cn]||null)b=x.formAction;else if(nd(u)!==null)continue}else b=x.action;typeof b=="function"?a[o+1]=b:(a.splice(o,3),o-=3),yv(a)}}}function Sv(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function ad(e){this._internalRoot=e}Mu.prototype.render=ad.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=ea();hv(a,o,e,n,null,null)},Mu.prototype.unmount=ad.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;hv(e.current,2,null,e,null,null),nu(),n[Ni]=null}};function Mu(e){this._internalRoot=e}Mu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Pa();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Kr.length&&n!==0&&n<Kr[a].priority;a++);Kr.splice(a,0,e),a===0&&_v(e)}};var Mv=t.version;if(Mv!=="19.2.4")throw Error(r(527,Mv,"19.2.4"));Y.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var RS={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Eu.isDisabled&&Eu.supportsFiber)try{$t=Eu.inject(RS),Yt=Eu}catch{}}return Zl.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,o="",u=C0,f=D0,x=U0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=uv(e,1,!1,null,null,a,o,null,u,f,x,Sv),e[Ni]=n.current,Fh(e),new ad(n)},Zl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var o=!1,u="",f=C0,x=D0,b=U0,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=uv(e,1,!0,n,a??null,o,u,F,f,x,b,Sv),n.context=fv(null),a=n.current,o=ea(),o=za(o),u=zr(o),u.callback=null,Pr(a,u,o),a=o,n.current.lanes=a,In(n,a),Ga(n),e[Ni]=n.current,Fh(e),new Mu(n)},Zl.version="19.2.4",Zl}var Lv;function BS(){if(Lv)return od.exports;Lv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),od.exports=IS(),od.exports}var FS=BS();const HS=ax(FS);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bp="170",GS=0,Nv=1,VS=2,sx=1,kS=2,vr=3,Ar=0,ni=1,Di=2,as=0,Xo=1,Ps=2,Ov=3,zv=4,WS=5,Is=100,XS=101,qS=102,YS=103,jS=104,ZS=200,KS=201,QS=202,JS=203,qd=204,Yd=205,$S=206,tM=207,eM=208,nM=209,iM=210,aM=211,rM=212,sM=213,oM=214,jd=0,Zd=1,Kd=2,Zo=3,Qd=4,Jd=5,$d=6,tp=7,ox=0,lM=1,cM=2,Er=0,uM=1,fM=2,hM=3,dM=4,pM=5,mM=6,gM=7,lx=300,Ko=301,Qo=302,ep=303,np=304,rf=306,dc=1e3,Oa=1001,ip=1002,ra=1003,vM=1004,bu=1005,Vi=1006,fd=1007,Sr=1008,wr=1009,cx=1010,ux=1011,pc=1012,Fp=1013,Gs=1014,qa=1015,il=1016,Hp=1017,Gp=1018,Jo=1020,fx=35902,hx=1021,dx=1022,aa=1023,px=1024,mx=1025,qo=1026,$o=1027,gx=1028,Vp=1029,vx=1030,kp=1031,Wp=1033,Ku=33776,Qu=33777,Ju=33778,$u=33779,ap=35840,rp=35841,sp=35842,op=35843,lp=36196,cp=37492,up=37496,fp=37808,hp=37809,dp=37810,pp=37811,mp=37812,gp=37813,vp=37814,_p=37815,xp=37816,yp=37817,Sp=37818,Mp=37819,Ep=37820,bp=37821,tf=36492,Tp=36494,Ap=36495,_x=36283,wp=36284,Rp=36285,Cp=36286,_M=3200,xM=3201,yM=0,SM=1,xr="",yi="srgb",al="srgb-linear",sf="linear",un="srgb",Mo=7680,Pv=519,MM=512,EM=513,bM=514,xx=515,TM=516,AM=517,wM=518,RM=519,Dp=35044,Iv="300 es",Mr=2e3,nf=2001;class rl{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const _i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bv=1234567;const fc=Math.PI/180,mc=180/Math.PI;function br(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_i[s&255]+_i[s>>8&255]+_i[s>>16&255]+_i[s>>24&255]+"-"+_i[t&255]+_i[t>>8&255]+"-"+_i[t>>16&15|64]+_i[t>>24&255]+"-"+_i[i&63|128]+_i[i>>8&255]+"-"+_i[i>>16&255]+_i[i>>24&255]+_i[r&255]+_i[r>>8&255]+_i[r>>16&255]+_i[r>>24&255]).toLowerCase()}function Si(s,t,i){return Math.max(t,Math.min(i,s))}function Xp(s,t){return(s%t+t)%t}function CM(s,t,i,r,l){return r+(s-t)*(l-r)/(i-t)}function DM(s,t,i){return s!==t?(i-s)/(t-s):0}function hc(s,t,i){return(1-i)*s+i*t}function UM(s,t,i,r){return hc(s,t,1-Math.exp(-i*r))}function LM(s,t=1){return t-Math.abs(Xp(s,t*2)-t)}function NM(s,t,i){return s<=t?0:s>=i?1:(s=(s-t)/(i-t),s*s*(3-2*s))}function OM(s,t,i){return s<=t?0:s>=i?1:(s=(s-t)/(i-t),s*s*s*(s*(s*6-15)+10))}function zM(s,t){return s+Math.floor(Math.random()*(t-s+1))}function PM(s,t){return s+Math.random()*(t-s)}function IM(s){return s*(.5-Math.random())}function BM(s){s!==void 0&&(Bv=s);let t=Bv+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function FM(s){return s*fc}function HM(s){return s*mc}function GM(s){return(s&s-1)===0&&s!==0}function VM(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function kM(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function WM(s,t,i,r,l){const c=Math.cos,d=Math.sin,h=c(i/2),p=d(i/2),m=c((t+r)/2),g=d((t+r)/2),v=c((t-r)/2),y=d((t-r)/2),M=c((r-t)/2),E=d((r-t)/2);switch(l){case"XYX":s.set(h*g,p*v,p*y,h*m);break;case"YZY":s.set(p*y,h*g,p*v,h*m);break;case"ZXZ":s.set(p*v,p*y,h*g,h*m);break;case"XZX":s.set(h*g,p*E,p*M,h*m);break;case"YXY":s.set(p*M,h*g,p*E,h*m);break;case"ZYZ":s.set(p*E,p*M,h*g,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Na(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const xa={DEG2RAD:fc,RAD2DEG:mc,generateUUID:br,clamp:Si,euclideanModulo:Xp,mapLinear:CM,inverseLerp:DM,lerp:hc,damp:UM,pingpong:LM,smoothstep:NM,smootherstep:OM,randInt:zM,randFloat:PM,randFloatSpread:IM,seededRandom:BM,degToRad:FM,radToDeg:HM,isPowerOfTwo:GM,ceilPowerOfTwo:VM,floorPowerOfTwo:kM,setQuaternionFromProperEuler:WM,normalize:rn,denormalize:Na};class Fe{constructor(t=0,i=0){Fe.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Si(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*r-d*l+t.x,this.y=c*l+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ae{constructor(t,i,r,l,c,d,h,p,m){Ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,d,h,p,m)}set(t,i,r,l,c,d,h,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=p,g[6]=r,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,d=r[0],h=r[3],p=r[6],m=r[1],g=r[4],v=r[7],y=r[2],M=r[5],E=r[8],A=l[0],S=l[3],_=l[6],P=l[1],O=l[4],D=l[7],k=l[2],L=l[5],U=l[8];return c[0]=d*A+h*P+p*k,c[3]=d*S+h*O+p*L,c[6]=d*_+h*D+p*U,c[1]=m*A+g*P+v*k,c[4]=m*S+g*O+v*L,c[7]=m*_+g*D+v*U,c[2]=y*A+M*P+E*k,c[5]=y*S+M*O+E*L,c[8]=y*_+M*D+E*U,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8];return i*d*g-i*h*m-r*c*g+r*h*p+l*c*m-l*d*p}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8],v=g*d-h*m,y=h*p-g*c,M=m*c-d*p,E=i*v+r*y+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=v*A,t[1]=(l*m-g*r)*A,t[2]=(h*r-l*d)*A,t[3]=y*A,t[4]=(g*i-l*p)*A,t[5]=(l*c-h*i)*A,t[6]=M*A,t[7]=(r*p-m*i)*A,t[8]=(d*i-r*c)*A,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*d+m*h)+d+t,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(hd.makeScale(t,i)),this}rotate(t){return this.premultiply(hd.makeRotation(-t)),this}translate(t,i){return this.premultiply(hd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hd=new Ae;function yx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function gc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function XM(){const s=gc("canvas");return s.style.display="block",s}const Fv={};function lc(s){s in Fv||(Fv[s]=!0,console.warn(s))}function qM(s,t,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function YM(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jM(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ze={enabled:!0,workingColorSpace:al,spaces:{},convert:function(s,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===un&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===un&&(s.r=Yo(s.r),s.g=Yo(s.g),s.b=Yo(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xr?sf:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,i){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Tr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Hv=[.64,.33,.3,.6,.15,.06],Gv=[.2126,.7152,.0722],Vv=[.3127,.329],kv=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wv=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze.define({[al]:{primaries:Hv,whitePoint:Vv,transfer:sf,toXYZ:kv,fromXYZ:Wv,luminanceCoefficients:Gv,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:Hv,whitePoint:Vv,transfer:un,toXYZ:kv,fromXYZ:Wv,luminanceCoefficients:Gv,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}});let Eo;class ZM{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Eo===void 0&&(Eo=gc("canvas")),Eo.width=t.width,Eo.height=t.height;const r=Eo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Eo}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=gc("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=Tr(c[d]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Tr(i[r]/255)*255):i[r]=Tr(i[r]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let KM=0;class Sx{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:KM++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(dd(l[d].image)):c.push(dd(l[d]))}else c=dd(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function dd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ZM.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let QM=0;class pi extends rl{constructor(t=pi.DEFAULT_IMAGE,i=pi.DEFAULT_MAPPING,r=Oa,l=Oa,c=Vi,d=Sr,h=aa,p=wr,m=pi.DEFAULT_ANISOTROPY,g=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=br(),this.name="",this.source=new Sx(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dc:t.x=t.x-Math.floor(t.x);break;case Oa:t.x=t.x<0?0:1;break;case ip:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dc:t.y=t.y-Math.floor(t.y);break;case Oa:t.y=t.y<0?0:1;break;case ip:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=lx;pi.DEFAULT_ANISOTROPY=1;class fn{constructor(t=0,i=0,r=0,l=1){fn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const p=t.elements,m=p[0],g=p[4],v=p[8],y=p[1],M=p[5],E=p[9],A=p[2],S=p[6],_=p[10];if(Math.abs(g-y)<.01&&Math.abs(v-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+y)<.1&&Math.abs(v+A)<.1&&Math.abs(E+S)<.1&&Math.abs(m+M+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,D=(M+1)/2,k=(_+1)/2,L=(g+y)/4,U=(v+A)/4,G=(E+S)/4;return O>D&&O>k?O<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(O),l=L/r,c=U/r):D>k?D<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),r=L/l,c=G/l):k<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(k),r=U/c,l=G/c),this.set(r,l,c,i),this}let P=Math.sqrt((S-E)*(S-E)+(v-A)*(v-A)+(y-g)*(y-g));return Math.abs(P)<.001&&(P=1),this.x=(S-E)/P,this.y=(v-A)/P,this.z=(y-g)/P,this.w=Math.acos((m+M+_-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class JM extends rl{constructor(t=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new fn(0,0,t,i),this.scissorTest=!1,this.viewport=new fn(0,0,t,i);const l={width:t,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new pi(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let r=0,l=t.textures.length;r<l;r++)this.textures[r]=t.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new Sx(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rr extends JM{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class Mx extends pi{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=ra,this.minFilter=ra,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $M extends pi{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=ra,this.minFilter=ra,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,d,h){let p=r[l+0],m=r[l+1],g=r[l+2],v=r[l+3];const y=c[d+0],M=c[d+1],E=c[d+2],A=c[d+3];if(h===0){t[i+0]=p,t[i+1]=m,t[i+2]=g,t[i+3]=v;return}if(h===1){t[i+0]=y,t[i+1]=M,t[i+2]=E,t[i+3]=A;return}if(v!==A||p!==y||m!==M||g!==E){let S=1-h;const _=p*y+m*M+g*E+v*A,P=_>=0?1:-1,O=1-_*_;if(O>Number.EPSILON){const k=Math.sqrt(O),L=Math.atan2(k,_*P);S=Math.sin(S*L)/k,h=Math.sin(h*L)/k}const D=h*P;if(p=p*S+y*D,m=m*S+M*D,g=g*S+E*D,v=v*S+A*D,S===1-h){const k=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=k,m*=k,g*=k,v*=k}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=v}static multiplyQuaternionsFlat(t,i,r,l,c,d){const h=r[l],p=r[l+1],m=r[l+2],g=r[l+3],v=c[d],y=c[d+1],M=c[d+2],E=c[d+3];return t[i]=h*E+g*v+p*M-m*y,t[i+1]=p*E+g*y+m*v-h*M,t[i+2]=m*E+g*M+h*y-p*v,t[i+3]=g*E-h*v-p*y-m*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,d=t._order,h=Math.cos,p=Math.sin,m=h(r/2),g=h(l/2),v=h(c/2),y=p(r/2),M=p(l/2),E=p(c/2);switch(d){case"XYZ":this._x=y*g*v+m*M*E,this._y=m*M*v-y*g*E,this._z=m*g*E+y*M*v,this._w=m*g*v-y*M*E;break;case"YXZ":this._x=y*g*v+m*M*E,this._y=m*M*v-y*g*E,this._z=m*g*E-y*M*v,this._w=m*g*v+y*M*E;break;case"ZXY":this._x=y*g*v-m*M*E,this._y=m*M*v+y*g*E,this._z=m*g*E+y*M*v,this._w=m*g*v-y*M*E;break;case"ZYX":this._x=y*g*v-m*M*E,this._y=m*M*v+y*g*E,this._z=m*g*E-y*M*v,this._w=m*g*v+y*M*E;break;case"YZX":this._x=y*g*v+m*M*E,this._y=m*M*v+y*g*E,this._z=m*g*E-y*M*v,this._w=m*g*v-y*M*E;break;case"XZY":this._x=y*g*v-m*M*E,this._y=m*M*v-y*g*E,this._z=m*g*E+y*M*v,this._w=m*g*v+y*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],m=i[2],g=i[6],v=i[10],y=r+h+v;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(g-p)*M,this._y=(c-m)*M,this._z=(d-l)*M}else if(r>h&&r>v){const M=2*Math.sqrt(1+r-h-v);this._w=(g-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+m)/M}else if(h>v){const M=2*Math.sqrt(1+h-r-v);this._w=(c-m)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+g)/M}else{const M=2*Math.sqrt(1+v-r-h);this._w=(d-l)/M,this._x=(c+m)/M,this._y=(p+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Si(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,d=t._w,h=i._x,p=i._y,m=i._z,g=i._w;return this._x=r*g+d*h+l*m-c*p,this._y=l*g+d*p+c*h-r*m,this._z=c*g+d*m+r*p-l*h,this._w=d*g-r*h-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const r=this._x,l=this._y,c=this._z,d=this._w;let h=d*t._w+r*t._x+l*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=d,this._x=r,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*r+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),v=Math.sin((1-i)*g)/m,y=Math.sin(i*g)/m;return this._w=d*v+this._w*y,this._x=r*v+this._x*y,this._y=l*v+this._y*y,this._z=c*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,i=0,r=0){W.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Xv.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Xv.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,d=t.y,h=t.z,p=t.w,m=2*(d*l-h*r),g=2*(h*i-c*l),v=2*(c*r-d*i);return this.x=i+p*m+d*v-h*g,this.y=r+p*g+h*m-c*v,this.z=l+p*v+c*g-d*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-r*p,this.z=r*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return pd.copy(this).projectOnVector(t),this.sub(pd)}reflect(t){return this.sub(pd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Si(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pd=new W,Xv=new vc;class _c{constructor(t=new W(1/0,1/0,1/0),i=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(Ca.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(Ca.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=Ca.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Ca):Ca.fromBufferAttribute(c,d),Ca.applyMatrix4(t.matrixWorld),this.expandByPoint(Ca);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tu.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Tu.copy(r.boundingBox)),Tu.applyMatrix4(t.matrixWorld),this.union(Tu)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ca),Ca.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kl),Au.subVectors(this.max,Kl),bo.subVectors(t.a,Kl),To.subVectors(t.b,Kl),Ao.subVectors(t.c,Kl),Jr.subVectors(To,bo),$r.subVectors(Ao,To),As.subVectors(bo,Ao);let i=[0,-Jr.z,Jr.y,0,-$r.z,$r.y,0,-As.z,As.y,Jr.z,0,-Jr.x,$r.z,0,-$r.x,As.z,0,-As.x,-Jr.y,Jr.x,0,-$r.y,$r.x,0,-As.y,As.x,0];return!md(i,bo,To,Ao,Au)||(i=[1,0,0,0,1,0,0,0,1],!md(i,bo,To,Ao,Au))?!1:(wu.crossVectors(Jr,$r),i=[wu.x,wu.y,wu.z],md(i,bo,To,Ao,Au))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ca).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ca).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hr=[new W,new W,new W,new W,new W,new W,new W,new W],Ca=new W,Tu=new _c,bo=new W,To=new W,Ao=new W,Jr=new W,$r=new W,As=new W,Kl=new W,Au=new W,wu=new W,ws=new W;function md(s,t,i,r,l){for(let c=0,d=s.length-3;c<=d;c+=3){ws.fromArray(s,c);const h=l.x*Math.abs(ws.x)+l.y*Math.abs(ws.y)+l.z*Math.abs(ws.z),p=t.dot(ws),m=i.dot(ws),g=r.dot(ws);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const t1=new _c,Ql=new W,gd=new W;class sl{constructor(t=new W,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):t1.setFromPoints(t).getCenter(r);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ql.subVectors(t,this.center);const i=Ql.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Ql,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ql.copy(t.center).add(gd)),this.expandByPoint(Ql.copy(t.center).sub(gd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dr=new W,vd=new W,Ru=new W,ts=new W,_d=new W,Cu=new W,xd=new W;class qp{constructor(t=new W,i=new W(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dr)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=dr.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(dr.copy(this.origin).addScaledVector(this.direction,i),dr.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){vd.copy(t).add(i).multiplyScalar(.5),Ru.copy(i).sub(t).normalize(),ts.copy(this.origin).sub(vd);const c=t.distanceTo(i)*.5,d=-this.direction.dot(Ru),h=ts.dot(this.direction),p=-ts.dot(Ru),m=ts.lengthSq(),g=Math.abs(1-d*d);let v,y,M,E;if(g>0)if(v=d*p-h,y=d*h-p,E=c*g,v>=0)if(y>=-E)if(y<=E){const A=1/g;v*=A,y*=A,M=v*(v+d*y+2*h)+y*(d*v+y+2*p)+m}else y=c,v=Math.max(0,-(d*y+h)),M=-v*v+y*(y+2*p)+m;else y=-c,v=Math.max(0,-(d*y+h)),M=-v*v+y*(y+2*p)+m;else y<=-E?(v=Math.max(0,-(-d*c+h)),y=v>0?-c:Math.min(Math.max(-c,-p),c),M=-v*v+y*(y+2*p)+m):y<=E?(v=0,y=Math.min(Math.max(-c,-p),c),M=y*(y+2*p)+m):(v=Math.max(0,-(d*c+h)),y=v>0?c:Math.min(Math.max(-c,-p),c),M=-v*v+y*(y+2*p)+m);else y=d>0?-c:c,v=Math.max(0,-(d*y+h)),M=-v*v+y*(y+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(vd).addScaledVector(Ru,y),M}intersectSphere(t,i){dr.subVectors(t.center,this.origin);const r=dr.dot(this.direction),l=dr.dot(dr)-r*r,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,d,h,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,y=this.origin;return m>=0?(r=(t.min.x-y.x)*m,l=(t.max.x-y.x)*m):(r=(t.max.x-y.x)*m,l=(t.min.x-y.x)*m),g>=0?(c=(t.min.y-y.y)*g,d=(t.max.y-y.y)*g):(c=(t.max.y-y.y)*g,d=(t.min.y-y.y)*g),r>d||c>l||((c>r||isNaN(r))&&(r=c),(d<l||isNaN(l))&&(l=d),v>=0?(h=(t.min.z-y.z)*v,p=(t.max.z-y.z)*v):(h=(t.max.z-y.z)*v,p=(t.min.z-y.z)*v),r>p||h>l)||((h>r||r!==r)&&(r=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,dr)!==null}intersectTriangle(t,i,r,l,c){_d.subVectors(i,t),Cu.subVectors(r,t),xd.crossVectors(_d,Cu);let d=this.direction.dot(xd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ts.subVectors(this.origin,t);const p=h*this.direction.dot(Cu.crossVectors(ts,Cu));if(p<0)return null;const m=h*this.direction.dot(_d.cross(ts));if(m<0||p+m>d)return null;const g=-h*ts.dot(xd);return g<0?null:this.at(g/d,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rn{constructor(t,i,r,l,c,d,h,p,m,g,v,y,M,E,A,S){Rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,d,h,p,m,g,v,y,M,E,A,S)}set(t,i,r,l,c,d,h,p,m,g,v,y,M,E,A,S){const _=this.elements;return _[0]=t,_[4]=i,_[8]=r,_[12]=l,_[1]=c,_[5]=d,_[9]=h,_[13]=p,_[2]=m,_[6]=g,_[10]=v,_[14]=y,_[3]=M,_[7]=E,_[11]=A,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rn().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,l=1/wo.setFromMatrixColumn(t,0).length(),c=1/wo.setFromMatrixColumn(t,1).length(),d=1/wo.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const y=d*g,M=d*v,E=h*g,A=h*v;i[0]=p*g,i[4]=-p*v,i[8]=m,i[1]=M+E*m,i[5]=y-A*m,i[9]=-h*p,i[2]=A-y*m,i[6]=E+M*m,i[10]=d*p}else if(t.order==="YXZ"){const y=p*g,M=p*v,E=m*g,A=m*v;i[0]=y+A*h,i[4]=E*h-M,i[8]=d*m,i[1]=d*v,i[5]=d*g,i[9]=-h,i[2]=M*h-E,i[6]=A+y*h,i[10]=d*p}else if(t.order==="ZXY"){const y=p*g,M=p*v,E=m*g,A=m*v;i[0]=y-A*h,i[4]=-d*v,i[8]=E+M*h,i[1]=M+E*h,i[5]=d*g,i[9]=A-y*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(t.order==="ZYX"){const y=d*g,M=d*v,E=h*g,A=h*v;i[0]=p*g,i[4]=E*m-M,i[8]=y*m+A,i[1]=p*v,i[5]=A*m+y,i[9]=M*m-E,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(t.order==="YZX"){const y=d*p,M=d*m,E=h*p,A=h*m;i[0]=p*g,i[4]=A-y*v,i[8]=E*v+M,i[1]=v,i[5]=d*g,i[9]=-h*g,i[2]=-m*g,i[6]=M*v+E,i[10]=y-A*v}else if(t.order==="XZY"){const y=d*p,M=d*m,E=h*p,A=h*m;i[0]=p*g,i[4]=-v,i[8]=m*g,i[1]=y*v+A,i[5]=d*g,i[9]=M*v-E,i[2]=E*v-M,i[6]=h*g,i[10]=A*v+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e1,t,n1)}lookAt(t,i,r){const l=this.elements;return na.subVectors(t,i),na.lengthSq()===0&&(na.z=1),na.normalize(),es.crossVectors(r,na),es.lengthSq()===0&&(Math.abs(r.z)===1?na.x+=1e-4:na.z+=1e-4,na.normalize(),es.crossVectors(r,na)),es.normalize(),Du.crossVectors(na,es),l[0]=es.x,l[4]=Du.x,l[8]=na.x,l[1]=es.y,l[5]=Du.y,l[9]=na.y,l[2]=es.z,l[6]=Du.z,l[10]=na.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,d=r[0],h=r[4],p=r[8],m=r[12],g=r[1],v=r[5],y=r[9],M=r[13],E=r[2],A=r[6],S=r[10],_=r[14],P=r[3],O=r[7],D=r[11],k=r[15],L=l[0],U=l[4],G=l[8],C=l[12],w=l[1],H=l[5],B=l[9],K=l[13],ft=l[2],gt=l[6],I=l[10],Y=l[14],$=l[3],St=l[7],Tt=l[11],z=l[15];return c[0]=d*L+h*w+p*ft+m*$,c[4]=d*U+h*H+p*gt+m*St,c[8]=d*G+h*B+p*I+m*Tt,c[12]=d*C+h*K+p*Y+m*z,c[1]=g*L+v*w+y*ft+M*$,c[5]=g*U+v*H+y*gt+M*St,c[9]=g*G+v*B+y*I+M*Tt,c[13]=g*C+v*K+y*Y+M*z,c[2]=E*L+A*w+S*ft+_*$,c[6]=E*U+A*H+S*gt+_*St,c[10]=E*G+A*B+S*I+_*Tt,c[14]=E*C+A*K+S*Y+_*z,c[3]=P*L+O*w+D*ft+k*$,c[7]=P*U+O*H+D*gt+k*St,c[11]=P*G+O*B+D*I+k*Tt,c[15]=P*C+O*K+D*Y+k*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],d=t[1],h=t[5],p=t[9],m=t[13],g=t[2],v=t[6],y=t[10],M=t[14],E=t[3],A=t[7],S=t[11],_=t[15];return E*(+c*p*v-l*m*v-c*h*y+r*m*y+l*h*M-r*p*M)+A*(+i*p*M-i*m*y+c*d*y-l*d*M+l*m*g-c*p*g)+S*(+i*m*v-i*h*M-c*d*v+r*d*M+c*h*g-r*m*g)+_*(-l*h*g-i*p*v+i*h*y+l*d*v-r*d*y+r*p*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8],v=t[9],y=t[10],M=t[11],E=t[12],A=t[13],S=t[14],_=t[15],P=v*S*m-A*y*m+A*p*M-h*S*M-v*p*_+h*y*_,O=E*y*m-g*S*m-E*p*M+d*S*M+g*p*_-d*y*_,D=g*A*m-E*v*m+E*h*M-d*A*M-g*h*_+d*v*_,k=E*v*p-g*A*p-E*h*y+d*A*y+g*h*S-d*v*S,L=i*P+r*O+l*D+c*k;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/L;return t[0]=P*U,t[1]=(A*y*c-v*S*c-A*l*M+r*S*M+v*l*_-r*y*_)*U,t[2]=(h*S*c-A*p*c+A*l*m-r*S*m-h*l*_+r*p*_)*U,t[3]=(v*p*c-h*y*c-v*l*m+r*y*m+h*l*M-r*p*M)*U,t[4]=O*U,t[5]=(g*S*c-E*y*c+E*l*M-i*S*M-g*l*_+i*y*_)*U,t[6]=(E*p*c-d*S*c-E*l*m+i*S*m+d*l*_-i*p*_)*U,t[7]=(d*y*c-g*p*c+g*l*m-i*y*m-d*l*M+i*p*M)*U,t[8]=D*U,t[9]=(E*v*c-g*A*c-E*r*M+i*A*M+g*r*_-i*v*_)*U,t[10]=(d*A*c-E*h*c+E*r*m-i*A*m-d*r*_+i*h*_)*U,t[11]=(g*h*c-d*v*c-g*r*m+i*v*m+d*r*M-i*h*M)*U,t[12]=k*U,t[13]=(g*A*l-E*v*l+E*r*y-i*A*y-g*r*S+i*v*S)*U,t[14]=(E*h*l-d*A*l-E*r*p+i*A*p+d*r*S-i*h*S)*U,t[15]=(d*v*l-g*h*l+g*r*p-i*v*p-d*r*y+i*h*y)*U,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,d=t.x,h=t.y,p=t.z,m=c*d,g=c*h;return this.set(m*d+r,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+r,g*p-l*d,0,m*p-l*h,g*p+l*d,c*p*p+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,d){return this.set(1,r,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,m=c+c,g=d+d,v=h+h,y=c*m,M=c*g,E=c*v,A=d*g,S=d*v,_=h*v,P=p*m,O=p*g,D=p*v,k=r.x,L=r.y,U=r.z;return l[0]=(1-(A+_))*k,l[1]=(M+D)*k,l[2]=(E-O)*k,l[3]=0,l[4]=(M-D)*L,l[5]=(1-(y+_))*L,l[6]=(S+P)*L,l[7]=0,l[8]=(E+O)*U,l[9]=(S-P)*U,l[10]=(1-(y+A))*U,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;let c=wo.set(l[0],l[1],l[2]).length();const d=wo.set(l[4],l[5],l[6]).length(),h=wo.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Da.copy(this);const m=1/c,g=1/d,v=1/h;return Da.elements[0]*=m,Da.elements[1]*=m,Da.elements[2]*=m,Da.elements[4]*=g,Da.elements[5]*=g,Da.elements[6]*=g,Da.elements[8]*=v,Da.elements[9]*=v,Da.elements[10]*=v,i.setFromRotationMatrix(Da),r.x=c,r.y=d,r.z=h,this}makePerspective(t,i,r,l,c,d,h=Mr){const p=this.elements,m=2*c/(i-t),g=2*c/(r-l),v=(i+t)/(i-t),y=(r+l)/(r-l);let M,E;if(h===Mr)M=-(d+c)/(d-c),E=-2*d*c/(d-c);else if(h===nf)M=-d/(d-c),E=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,r,l,c,d,h=Mr){const p=this.elements,m=1/(i-t),g=1/(r-l),v=1/(d-c),y=(i+t)*m,M=(r+l)*g;let E,A;if(h===Mr)E=(d+c)*v,A=-2*v;else if(h===nf)E=c*v,A=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=A,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const wo=new W,Da=new Rn,e1=new W(0,0,0),n1=new W(1,1,1),es=new W,Du=new W,na=new W,qv=new Rn,Yv=new vc;class Cr{constructor(t=0,i=0,r=0,l=Cr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],v=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Si(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Si(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Si(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Si(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Si(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Si(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return qv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qv,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Yv.setFromEuler(this),this.setFromQuaternion(Yv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cr.DEFAULT_ORDER="XYZ";let Yp=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i1=0;const jv=new W,Ro=new vc,pr=new Rn,Uu=new W,Jl=new W,a1=new W,r1=new vc,Zv=new W(1,0,0),Kv=new W(0,1,0),Qv=new W(0,0,1),Jv={type:"added"},s1={type:"removed"},Co={type:"childadded",child:null},yd={type:"childremoved",child:null};class Ui extends rl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ui.DEFAULT_UP.clone();const t=new W,i=new Cr,r=new vc,l=new W(1,1,1);function c(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Rn},normalMatrix:{value:new Ae}}),this.matrix=new Rn,this.matrixWorld=new Rn,this.matrixAutoUpdate=Ui.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ro.setFromAxisAngle(t,i),this.quaternion.multiply(Ro),this}rotateOnWorldAxis(t,i){return Ro.setFromAxisAngle(t,i),this.quaternion.premultiply(Ro),this}rotateX(t){return this.rotateOnAxis(Zv,t)}rotateY(t){return this.rotateOnAxis(Kv,t)}rotateZ(t){return this.rotateOnAxis(Qv,t)}translateOnAxis(t,i){return jv.copy(t).applyQuaternion(this.quaternion),this.position.add(jv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Zv,t)}translateY(t){return this.translateOnAxis(Kv,t)}translateZ(t){return this.translateOnAxis(Qv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Uu.copy(t):Uu.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Jl,Uu,this.up):pr.lookAt(Uu,Jl,this.up),this.quaternion.setFromRotationMatrix(pr),l&&(pr.extractRotation(l.matrixWorld),Ro.setFromRotationMatrix(pr),this.quaternion.premultiply(Ro.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jv),Co.child=t,this.dispatchEvent(Co),Co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(s1),yd.child=t,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pr.multiply(t.parent.matrixWorld)),t.applyMatrix4(pr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jv),Co.child=t,this.dispatchEvent(Co),Co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,t,a1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,r1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];c(t.shapes,v)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(t.materials,this.material[p]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(t.animations,p))}}if(i){const h=d(t.geometries),p=d(t.materials),m=d(t.textures),g=d(t.images),v=d(t.shapes),y=d(t.skeletons),M=d(t.animations),E=d(t.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=l,r;function d(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}Ui.DEFAULT_UP=new W(0,1,0);Ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ua=new W,mr=new W,Sd=new W,gr=new W,Do=new W,Uo=new W,$v=new W,Md=new W,Ed=new W,bd=new W,Td=new fn,Ad=new fn,wd=new fn;class Sa{constructor(t=new W,i=new W,r=new W){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Ua.subVectors(t,i),l.cross(Ua);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){Ua.subVectors(l,i),mr.subVectors(r,i),Sd.subVectors(t,i);const d=Ua.dot(Ua),h=Ua.dot(mr),p=Ua.dot(Sd),m=mr.dot(mr),g=mr.dot(Sd),v=d*m-h*h;if(v===0)return c.set(0,0,0),null;const y=1/v,M=(m*p-h*g)*y,E=(d*g-h*p)*y;return c.set(1-M-E,E,M)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(t,i,r,l,c,d,h,p){return this.getBarycoord(t,i,r,l,gr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,gr.x),p.addScaledVector(d,gr.y),p.addScaledVector(h,gr.z),p)}static getInterpolatedAttribute(t,i,r,l,c,d){return Td.setScalar(0),Ad.setScalar(0),wd.setScalar(0),Td.fromBufferAttribute(t,i),Ad.fromBufferAttribute(t,r),wd.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Td,c.x),d.addScaledVector(Ad,c.y),d.addScaledVector(wd,c.z),d}static isFrontFacing(t,i,r,l){return Ua.subVectors(r,i),mr.subVectors(t,i),Ua.cross(mr).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ua.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Ua.cross(mr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Sa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,c){return Sa.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return Sa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let d,h;Do.subVectors(l,r),Uo.subVectors(c,r),Md.subVectors(t,r);const p=Do.dot(Md),m=Uo.dot(Md);if(p<=0&&m<=0)return i.copy(r);Ed.subVectors(t,l);const g=Do.dot(Ed),v=Uo.dot(Ed);if(g>=0&&v<=g)return i.copy(l);const y=p*v-g*m;if(y<=0&&p>=0&&g<=0)return d=p/(p-g),i.copy(r).addScaledVector(Do,d);bd.subVectors(t,c);const M=Do.dot(bd),E=Uo.dot(bd);if(E>=0&&M<=E)return i.copy(c);const A=M*m-p*E;if(A<=0&&m>=0&&E<=0)return h=m/(m-E),i.copy(r).addScaledVector(Uo,h);const S=g*E-M*v;if(S<=0&&v-g>=0&&M-E>=0)return $v.subVectors(c,l),h=(v-g)/(v-g+(M-E)),i.copy(l).addScaledVector($v,h);const _=1/(S+A+y);return d=A*_,h=y*_,i.copy(r).addScaledVector(Do,d).addScaledVector(Uo,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ex={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Lu={h:0,s:0,l:0};function Rd(s,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(t-s)*6*i:i<1/2?t:i<2/3?s+(t-s)*6*(2/3-i):s}class Be{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.toWorkingColorSpace(this,i),this}setRGB(t,i,r,l=Ze.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ze.toWorkingColorSpace(this,l),this}setHSL(t,i,r,l=Ze.workingColorSpace){if(t=Xp(t,1),i=Si(i,0,1),r=Si(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,d=2*r-c;this.r=Rd(d,c,t+1/3),this.g=Rd(d,c,t),this.b=Rd(d,c,t-1/3)}return Ze.toWorkingColorSpace(this,l),this}setStyle(t,i=yi){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=yi){const r=Ex[t.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}copyLinearToSRGB(t){return this.r=Yo(t.r),this.g=Yo(t.g),this.b=Yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return Ze.fromWorkingColorSpace(xi.copy(this),t),Math.round(Si(xi.r*255,0,255))*65536+Math.round(Si(xi.g*255,0,255))*256+Math.round(Si(xi.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ze.workingColorSpace){Ze.fromWorkingColorSpace(xi.copy(this),i);const r=xi.r,l=xi.g,c=xi.b,d=Math.max(r,l,c),h=Math.min(r,l,c);let p,m;const g=(h+d)/2;if(h===d)p=0,m=0;else{const v=d-h;switch(m=g<=.5?v/(d+h):v/(2-d-h),d){case r:p=(l-c)/v+(l<c?6:0);break;case l:p=(c-r)/v+2;break;case c:p=(r-l)/v+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(xi.copy(this),i),t.r=xi.r,t.g=xi.g,t.b=xi.b,t}getStyle(t=yi){Ze.fromWorkingColorSpace(xi.copy(this),t);const i=xi.r,r=xi.g,l=xi.b;return t!==yi?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+i,ns.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(ns),t.getHSL(Lu);const r=hc(ns.h,Lu.h,i),l=hc(ns.s,Lu.s,i),c=hc(ns.l,Lu.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xi=new Be;Be.NAMES=Ex;let o1=0;class ol extends rl{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=br(),this.name="",this.blending=Xo,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=Yd,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Xo&&(r.blending=this.blending),this.side!==Ar&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==qd&&(r.blendSrc=this.blendSrc),this.blendDst!==Yd&&(r.blendDst=this.blendDst),this.blendEquation!==Is&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Zo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Mo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Mo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bx extends ol{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=ox,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const yr=l1();function l1(){const s=new ArrayBuffer(4),t=new Float32Array(s),i=new Uint32Array(s),r=new Uint32Array(512),l=new Uint32Array(512);for(let p=0;p<256;++p){const m=p-127;m<-27?(r[p]=0,r[p|256]=32768,l[p]=24,l[p|256]=24):m<-14?(r[p]=1024>>-m-14,r[p|256]=1024>>-m-14|32768,l[p]=-m-1,l[p|256]=-m-1):m<=15?(r[p]=m+15<<10,r[p|256]=m+15<<10|32768,l[p]=13,l[p|256]=13):m<128?(r[p]=31744,r[p|256]=64512,l[p]=24,l[p|256]=24):(r[p]=31744,r[p|256]=64512,l[p]=13,l[p|256]=13)}const c=new Uint32Array(2048),d=new Uint32Array(64),h=new Uint32Array(64);for(let p=1;p<1024;++p){let m=p<<13,g=0;for(;(m&8388608)===0;)m<<=1,g-=8388608;m&=-8388609,g+=947912704,c[p]=m|g}for(let p=1024;p<2048;++p)c[p]=939524096+(p-1024<<13);for(let p=1;p<31;++p)d[p]=p<<23;d[31]=1199570944,d[32]=2147483648;for(let p=33;p<63;++p)d[p]=2147483648+(p-32<<23);d[63]=3347054592;for(let p=1;p<64;++p)p!==32&&(h[p]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:l,mantissaTable:c,exponentTable:d,offsetTable:h}}function c1(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Si(s,-65504,65504),yr.floatView[0]=s;const t=yr.uint32View[0],i=t>>23&511;return yr.baseTable[i]+((t&8388607)>>yr.shiftTable[i])}function u1(s){const t=s>>10;return yr.uint32View[0]=yr.mantissaTable[yr.offsetTable[t]+(s&1023)]+yr.exponentTable[t],yr.floatView[0]}const f1={toHalfFloat:c1,fromHalfFloat:u1},Yn=new W,Nu=new Fe;class Mi{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=Dp,this.updateRanges=[],this.gpuType=qa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Nu.fromBufferAttribute(this,i),Nu.applyMatrix3(t),this.setXY(i,Nu.x,Nu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyMatrix3(t),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyMatrix4(t),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyNormalMatrix(t),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.transformDirection(t),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=Na(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=rn(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Na(i,this.array)),i}setX(t,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Na(i,this.array)),i}setY(t,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Na(i,this.array)),i}setZ(t,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Na(i,this.array)),i}setW(t,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=rn(i,this.array),r=rn(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=rn(i,this.array),r=rn(r,this.array),l=rn(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=rn(i,this.array),r=rn(r,this.array),l=rn(l,this.array),c=rn(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dp&&(t.usage=this.usage),t}}class Tx extends Mi{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Ax extends Mi{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class di extends Mi{constructor(t,i,r){super(new Float32Array(t),i,r)}}let h1=0;const _a=new Rn,Cd=new Ui,Lo=new W,ia=new _c,$l=new _c,oi=new W;class ki extends rl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yx(t)?Ax:Tx)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new Ae().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _a.makeRotationFromQuaternion(t),this.applyMatrix4(_a),this}rotateX(t){return _a.makeRotationX(t),this.applyMatrix4(_a),this}rotateY(t){return _a.makeRotationY(t),this.applyMatrix4(_a),this}rotateZ(t){return _a.makeRotationZ(t),this.applyMatrix4(_a),this}translate(t,i,r){return _a.makeTranslation(t,i,r),this.applyMatrix4(_a),this}scale(t,i,r){return _a.makeScale(t,i,r),this.applyMatrix4(_a),this}lookAt(t){return Cd.lookAt(t),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new di(r,3))}else{for(let r=0,l=i.count;r<l;r++){const c=t[r];i.setXYZ(r,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _c);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ia.setFromBufferAttribute(c),this.morphTargetsRelative?(oi.addVectors(this.boundingBox.min,ia.min),this.boundingBox.expandByPoint(oi),oi.addVectors(this.boundingBox.max,ia.max),this.boundingBox.expandByPoint(oi)):(this.boundingBox.expandByPoint(ia.min),this.boundingBox.expandByPoint(ia.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const r=this.boundingSphere.center;if(ia.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];$l.setFromBufferAttribute(h),this.morphTargetsRelative?(oi.addVectors(ia.min,$l.min),ia.expandByPoint(oi),oi.addVectors(ia.max,$l.max),ia.expandByPoint(oi)):(ia.expandByPoint($l.min),ia.expandByPoint($l.max))}ia.getCenter(r);let l=0;for(let c=0,d=t.count;c<d;c++)oi.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(oi));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)oi.fromBufferAttribute(h,m),p&&(Lo.fromBufferAttribute(t,m),oi.add(Lo)),l=Math.max(l,r.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let G=0;G<r.count;G++)h[G]=new W,p[G]=new W;const m=new W,g=new W,v=new W,y=new Fe,M=new Fe,E=new Fe,A=new W,S=new W;function _(G,C,w){m.fromBufferAttribute(r,G),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,w),y.fromBufferAttribute(c,G),M.fromBufferAttribute(c,C),E.fromBufferAttribute(c,w),g.sub(m),v.sub(m),M.sub(y),E.sub(y);const H=1/(M.x*E.y-E.x*M.y);isFinite(H)&&(A.copy(g).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(H),S.copy(v).multiplyScalar(M.x).addScaledVector(g,-E.x).multiplyScalar(H),h[G].add(A),h[C].add(A),h[w].add(A),p[G].add(S),p[C].add(S),p[w].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let G=0,C=P.length;G<C;++G){const w=P[G],H=w.start,B=w.count;for(let K=H,ft=H+B;K<ft;K+=3)_(t.getX(K+0),t.getX(K+1),t.getX(K+2))}const O=new W,D=new W,k=new W,L=new W;function U(G){k.fromBufferAttribute(l,G),L.copy(k);const C=h[G];O.copy(C),O.sub(k.multiplyScalar(k.dot(C))).normalize(),D.crossVectors(L,C);const H=D.dot(p[G])<0?-1:1;d.setXYZW(G,O.x,O.y,O.z,H)}for(let G=0,C=P.length;G<C;++G){const w=P[G],H=w.start,B=w.count;for(let K=H,ft=H+B;K<ft;K+=3)U(t.getX(K+0)),U(t.getX(K+1)),U(t.getX(K+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Mi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const l=new W,c=new W,d=new W,h=new W,p=new W,m=new W,g=new W,v=new W;if(t)for(let y=0,M=t.count;y<M;y+=3){const E=t.getX(y+0),A=t.getX(y+1),S=t.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),g.subVectors(d,c),v.subVectors(l,c),g.cross(v),h.fromBufferAttribute(r,E),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,S),h.add(g),p.add(g),m.add(g),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(A,p.x,p.y,p.z),r.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),g.subVectors(d,c),v.subVectors(l,c),g.cross(v),r.setXYZ(y+0,g.x,g.y,g.z),r.setXYZ(y+1,g.x,g.y,g.z),r.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)oi.fromBufferAttribute(t,i),oi.normalize(),t.setXYZ(i,oi.x,oi.y,oi.z)}toNonIndexed(){function t(h,p){const m=h.array,g=h.itemSize,v=h.normalized,y=new m.constructor(p.length*g);let M=0,E=0;for(let A=0,S=p.length;A<S;A++){h.isInterleavedBufferAttribute?M=p[A]*h.data.stride+h.offset:M=p[A]*g;for(let _=0;_<g;_++)y[E++]=m[M++]}return new Mi(y,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ki,r=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=t(p,r);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,v=m.length;g<v;g++){const y=m[g],M=t(y,r);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,y=m.length;v<y;v++){const M=m[v];g.push(M.toJSON(t.data))}g.length>0&&(l[p]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(i));const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],v=c[m];for(let y=0,M=v.length;y<M;y++)g.push(v[y].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let m=0,g=d.length;m<g;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const t_=new Rn,Rs=new qp,Ou=new sl,e_=new W,zu=new W,Pu=new W,Iu=new W,Dd=new W,Bu=new W,n_=new W,Fu=new W;class Zn extends Ui{constructor(t=new ki,i=new bx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){Bu.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],v=c[p];g!==0&&(Dd.fromBufferAttribute(v,t),d?Bu.addScaledVector(Dd,g):Bu.addScaledVector(Dd.sub(i),g))}i.add(Bu)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ou.copy(r.boundingSphere),Ou.applyMatrix4(c),Rs.copy(t.ray).recast(t.near),!(Ou.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ou,e_)===null||Rs.origin.distanceToSquared(e_)>(t.far-t.near)**2))&&(t_.copy(c).invert(),Rs.copy(t.ray).applyMatrix4(t_),!(r.boundingBox!==null&&Rs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,Rs)))}_computeIntersections(t,i,r){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,y=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,A=y.length;E<A;E++){const S=y[E],_=d[S.materialIndex],P=Math.max(S.start,M.start),O=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let D=P,k=O;D<k;D+=3){const L=h.getX(D),U=h.getX(D+1),G=h.getX(D+2);l=Hu(this,_,t,r,m,g,v,L,U,G),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(h.count,M.start+M.count);for(let S=E,_=A;S<_;S+=3){const P=h.getX(S),O=h.getX(S+1),D=h.getX(S+2);l=Hu(this,d,t,r,m,g,v,P,O,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let E=0,A=y.length;E<A;E++){const S=y[E],_=d[S.materialIndex],P=Math.max(S.start,M.start),O=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let D=P,k=O;D<k;D+=3){const L=D,U=D+1,G=D+2;l=Hu(this,_,t,r,m,g,v,L,U,G),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let S=E,_=A;S<_;S+=3){const P=S,O=S+1,D=S+2;l=Hu(this,d,t,r,m,g,v,P,O,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function d1(s,t,i,r,l,c,d,h){let p;if(t.side===ni?p=r.intersectTriangle(d,c,l,!0,h):p=r.intersectTriangle(l,c,d,t.side===Ar,h),p===null)return null;Fu.copy(h),Fu.applyMatrix4(s.matrixWorld);const m=i.ray.origin.distanceTo(Fu);return m<i.near||m>i.far?null:{distance:m,point:Fu.clone(),object:s}}function Hu(s,t,i,r,l,c,d,h,p,m){s.getVertexPosition(h,zu),s.getVertexPosition(p,Pu),s.getVertexPosition(m,Iu);const g=d1(s,t,i,r,zu,Pu,Iu,n_);if(g){const v=new W;Sa.getBarycoord(n_,zu,Pu,Iu,v),l&&(g.uv=Sa.getInterpolatedAttribute(l,h,p,m,v,new Fe)),c&&(g.uv1=Sa.getInterpolatedAttribute(c,h,p,m,v,new Fe)),d&&(g.normal=Sa.getInterpolatedAttribute(d,h,p,m,v,new W),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const y={a:h,b:p,c:m,normal:new W,materialIndex:0};Sa.getNormal(zu,Pu,Iu,y.normal),g.face=y,g.barycoord=v}return g}class xc extends ki{constructor(t=1,i=1,r=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],g=[],v=[];let y=0,M=0;E("z","y","x",-1,-1,r,i,t,d,c,0),E("z","y","x",1,-1,r,i,-t,d,c,1),E("x","z","y",1,1,t,r,i,l,d,2),E("x","z","y",1,-1,t,r,-i,l,d,3),E("x","y","z",1,-1,t,i,r,l,c,4),E("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new di(m,3)),this.setAttribute("normal",new di(g,3)),this.setAttribute("uv",new di(v,2));function E(A,S,_,P,O,D,k,L,U,G,C){const w=D/U,H=k/G,B=D/2,K=k/2,ft=L/2,gt=U+1,I=G+1;let Y=0,$=0;const St=new W;for(let Tt=0;Tt<I;Tt++){const z=Tt*H-K;for(let rt=0;rt<gt;rt++){const yt=rt*w-B;St[A]=yt*P,St[S]=z*O,St[_]=ft,m.push(St.x,St.y,St.z),St[A]=0,St[S]=0,St[_]=L>0?1:-1,g.push(St.x,St.y,St.z),v.push(rt/U),v.push(1-Tt/G),Y+=1}}for(let Tt=0;Tt<G;Tt++)for(let z=0;z<U;z++){const rt=y+z+gt*Tt,yt=y+z+gt*(Tt+1),Q=y+(z+1)+gt*(Tt+1),ht=y+(z+1)+gt*Tt;p.push(rt,yt,ht),p.push(yt,Q,ht),$+=6}h.addGroup(M,$,C),M+=$,y+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function tl(s){const t={};for(const i in s){t[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function Ri(s){const t={};for(let i=0;i<s.length;i++){const r=tl(s[i]);for(const l in r)t[l]=r[l]}return t}function p1(s){const t=[];for(let i=0;i<s.length;i++)t.push(s[i].clone());return t}function wx(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}const m1={clone:tl,merge:Ri};var g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends ol{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=v1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tl(t.uniforms),this.uniformsGroups=p1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Rx extends Ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rn,this.projectionMatrix=new Rn,this.projectionMatrixInverse=new Rn,this.coordinateSystem=Mr}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new W,i_=new Fe,a_=new Fe;class ya extends Rx{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,i){return this.getViewBounds(t,i_,a_),i.subVectors(a_,i_)}setViewOffset(t,i,r,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(fc*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*r/m,l*=d.width/p,r*=d.height/m}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const No=-90,Oo=1;class _1 extends Ui{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ya(No,Oo,t,i);l.layers=this.layers,this.add(l);const c=new ya(No,Oo,t,i);c.layers=this.layers,this.add(c);const d=new ya(No,Oo,t,i);d.layers=this.layers,this.add(d);const h=new ya(No,Oo,t,i);h.layers=this.layers,this.add(h);const p=new ya(No,Oo,t,i);p.layers=this.layers,this.add(p);const m=new ya(No,Oo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,d,h,p]=i;for(const m of i)this.remove(m);if(t===Mr)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===nf)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,g]=this.children,v=t.getRenderTarget(),y=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,d),t.setRenderTarget(r,2,l),t.render(i,h),t.setRenderTarget(r,3,l),t.render(i,p),t.setRenderTarget(r,4,l),t.render(i,m),r.texture.generateMipmaps=A,t.setRenderTarget(r,5,l),t.render(i,g),t.setRenderTarget(v,y,M),t.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Cx extends pi{constructor(t,i,r,l,c,d,h,p,m,g){t=t!==void 0?t:[],i=i!==void 0?i:Ko,super(t,i,r,l,c,d,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class x1 extends Rr{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new Cx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Vi}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new xc(5,5,5),c=new jn({name:"CubemapFromEquirect",uniforms:tl(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ni,blending:as});c.uniforms.tEquirect.value=i;const d=new Zn(l,c),h=i.minFilter;return i.minFilter===Sr&&(i.minFilter=Vi),new _1(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i,r,l){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,r,l);t.setRenderTarget(c)}}const Ud=new W,y1=new W,S1=new Ae;class _r{constructor(t=new W(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=Ud.subVectors(r,i).cross(y1.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(Ud),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||S1.getNormalMatrix(t),l=this.coplanarPoint(Ud).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cs=new sl,Gu=new W;class Dx{constructor(t=new _r,i=new _r,r=new _r,l=new _r,c=new _r,d=new _r){this.planes=[t,i,r,l,c,d]}set(t,i,r,l,c,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=Mr){const r=this.planes,l=t.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],g=l[5],v=l[6],y=l[7],M=l[8],E=l[9],A=l[10],S=l[11],_=l[12],P=l[13],O=l[14],D=l[15];if(r[0].setComponents(p-c,y-m,S-M,D-_).normalize(),r[1].setComponents(p+c,y+m,S+M,D+_).normalize(),r[2].setComponents(p+d,y+g,S+E,D+P).normalize(),r[3].setComponents(p-d,y-g,S-E,D-P).normalize(),r[4].setComponents(p-h,y-v,S-A,D-O).normalize(),i===Mr)r[5].setComponents(p+h,y+v,S+A,D+O).normalize();else if(i===nf)r[5].setComponents(h,v,A,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Gu.x=l.normal.x>0?t.max.x:t.min.x,Gu.y=l.normal.y>0?t.max.y:t.min.y,Gu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Gu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ux(){let s=null,t=!1,i=null,r=null;function l(c,d){i(c,d),r=s.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=s.requestAnimationFrame(l),t=!0)},stop:function(){s.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function M1(s){const t=new WeakMap;function i(h,p){const m=h.array,g=h.usage,v=m.byteLength,y=s.createBuffer();s.bindBuffer(p,y),s.bufferData(p,m,g),h.onUploadCallback();let M;if(m instanceof Float32Array)M=s.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=s.SHORT;else if(m instanceof Uint32Array)M=s.UNSIGNED_INT;else if(m instanceof Int32Array)M=s.INT;else if(m instanceof Int8Array)M=s.BYTE;else if(m instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,p,m){const g=p.array,v=p.updateRanges;if(s.bindBuffer(m,h),v.length===0)s.bufferSubData(m,0,g);else{v.sort((M,E)=>M.start-E.start);let y=0;for(let M=1;M<v.length;M++){const E=v[y],A=v[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++y,v[y]=A)}v.length=y+1;for(let M=0,E=v.length;M<E;M++){const A=v[M];s.bufferSubData(m,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(s.deleteBuffer(p.buffer),t.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}class el extends ki{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,d=i/2,h=Math.floor(r),p=Math.floor(l),m=h+1,g=p+1,v=t/h,y=i/p,M=[],E=[],A=[],S=[];for(let _=0;_<g;_++){const P=_*y-d;for(let O=0;O<m;O++){const D=O*v-c;E.push(D,-P,0),A.push(0,0,1),S.push(O/h),S.push(1-_/p)}}for(let _=0;_<p;_++)for(let P=0;P<h;P++){const O=P+m*_,D=P+m*(_+1),k=P+1+m*(_+1),L=P+1+m*_;M.push(O,D,L),M.push(D,k,L)}this.setIndex(M),this.setAttribute("position",new di(E,3)),this.setAttribute("normal",new di(A,3)),this.setAttribute("uv",new di(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.width,t.height,t.widthSegments,t.heightSegments)}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,T1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C1=`#ifdef USE_AOMAP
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
#endif`,D1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U1=`#ifdef USE_BATCHING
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
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P1=`#ifdef USE_IRIDESCENCE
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
#endif`,I1=`#ifdef USE_BUMPMAP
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q1=`#define PI 3.141592653589793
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
} // validated`,Y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j1=`vec3 transformedNormal = objectNormal;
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
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$1="gl_FragColor = linearToOutputTexel( gl_FragColor );",tE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eE=`#ifdef USE_ENVMAP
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
#endif`,nE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iE=`#ifdef USE_ENVMAP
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
#endif`,aE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rE=`#ifdef USE_ENVMAP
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
#endif`,sE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uE=`#ifdef USE_GRADIENTMAP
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
}`,fE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pE=`uniform bool receiveShadow;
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
#endif`,mE=`#ifdef USE_ENVMAP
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
#endif`,gE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_E=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yE=`PhysicalMaterial material;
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
#endif`,SE=`struct PhysicalMaterial {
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
}`,ME=`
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
#endif`,EE=`#if defined( RE_IndirectDiffuse )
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
#endif`,bE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,CE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,DE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LE=`#if defined( USE_POINTS_UV )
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
#endif`,NE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,PE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,IE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BE=`#ifdef USE_MORPHTARGETS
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
#endif`,FE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,GE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,VE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,XE=`#ifdef USE_NORMALMAP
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
#endif`,qE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$E=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ob=`float getShadowMask() {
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
}`,lb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cb=`#ifdef USE_SKINNING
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
#endif`,ub=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fb=`#ifdef USE_SKINNING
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
#endif`,hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gb=`#ifdef USE_TRANSMISSION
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
#endif`,vb=`#ifdef USE_TRANSMISSION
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eb=`uniform sampler2D t2D;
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`#include <common>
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
}`,Cb=`#if DEPTH_PACKING == 3200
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
}`,Db=`#define DISTANCE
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
}`,Ub=`#define DISTANCE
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ob=`uniform float scale;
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
}`,zb=`uniform vec3 diffuse;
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
}`,Pb=`#include <common>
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Bb=`#define LAMBERT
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
}`,Fb=`#define LAMBERT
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
}`,Hb=`#define MATCAP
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
}`,Gb=`#define MATCAP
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
}`,Vb=`#define NORMAL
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
}`,kb=`#define NORMAL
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
}`,Wb=`#define PHONG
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
}`,Xb=`#define PHONG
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
}`,qb=`#define STANDARD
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
}`,Yb=`#define STANDARD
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
}`,jb=`#define TOON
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
}`,Zb=`#define TOON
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
}`,Kb=`uniform float size;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,$b=`uniform vec3 color;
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
}`,tT=`uniform float rotation;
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
}`,eT=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:E1,alphahash_pars_fragment:b1,alphamap_fragment:T1,alphamap_pars_fragment:A1,alphatest_fragment:w1,alphatest_pars_fragment:R1,aomap_fragment:C1,aomap_pars_fragment:D1,batching_pars_vertex:U1,batching_vertex:L1,begin_vertex:N1,beginnormal_vertex:O1,bsdfs:z1,iridescence_fragment:P1,bumpmap_pars_fragment:I1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:F1,clipping_planes_pars_vertex:H1,clipping_planes_vertex:G1,color_fragment:V1,color_pars_fragment:k1,color_pars_vertex:W1,color_vertex:X1,common:q1,cube_uv_reflection_fragment:Y1,defaultnormal_vertex:j1,displacementmap_pars_vertex:Z1,displacementmap_vertex:K1,emissivemap_fragment:Q1,emissivemap_pars_fragment:J1,colorspace_fragment:$1,colorspace_pars_fragment:tE,envmap_fragment:eE,envmap_common_pars_fragment:nE,envmap_pars_fragment:iE,envmap_pars_vertex:aE,envmap_physical_pars_fragment:mE,envmap_vertex:rE,fog_vertex:sE,fog_pars_vertex:oE,fog_fragment:lE,fog_pars_fragment:cE,gradientmap_pars_fragment:uE,lightmap_pars_fragment:fE,lights_lambert_fragment:hE,lights_lambert_pars_fragment:dE,lights_pars_begin:pE,lights_toon_fragment:gE,lights_toon_pars_fragment:vE,lights_phong_fragment:_E,lights_phong_pars_fragment:xE,lights_physical_fragment:yE,lights_physical_pars_fragment:SE,lights_fragment_begin:ME,lights_fragment_maps:EE,lights_fragment_end:bE,logdepthbuf_fragment:TE,logdepthbuf_pars_fragment:AE,logdepthbuf_pars_vertex:wE,logdepthbuf_vertex:RE,map_fragment:CE,map_pars_fragment:DE,map_particle_fragment:UE,map_particle_pars_fragment:LE,metalnessmap_fragment:NE,metalnessmap_pars_fragment:OE,morphinstance_vertex:zE,morphcolor_vertex:PE,morphnormal_vertex:IE,morphtarget_pars_vertex:BE,morphtarget_vertex:FE,normal_fragment_begin:HE,normal_fragment_maps:GE,normal_pars_fragment:VE,normal_pars_vertex:kE,normal_vertex:WE,normalmap_pars_fragment:XE,clearcoat_normal_fragment_begin:qE,clearcoat_normal_fragment_maps:YE,clearcoat_pars_fragment:jE,iridescence_pars_fragment:ZE,opaque_fragment:KE,packing:QE,premultiplied_alpha_fragment:JE,project_vertex:$E,dithering_fragment:tb,dithering_pars_fragment:eb,roughnessmap_fragment:nb,roughnessmap_pars_fragment:ib,shadowmap_pars_fragment:ab,shadowmap_pars_vertex:rb,shadowmap_vertex:sb,shadowmask_pars_fragment:ob,skinbase_vertex:lb,skinning_pars_vertex:cb,skinning_vertex:ub,skinnormal_vertex:fb,specularmap_fragment:hb,specularmap_pars_fragment:db,tonemapping_fragment:pb,tonemapping_pars_fragment:mb,transmission_fragment:gb,transmission_pars_fragment:vb,uv_pars_fragment:_b,uv_pars_vertex:xb,uv_vertex:yb,worldpos_vertex:Sb,background_vert:Mb,background_frag:Eb,backgroundCube_vert:bb,backgroundCube_frag:Tb,cube_vert:Ab,cube_frag:wb,depth_vert:Rb,depth_frag:Cb,distanceRGBA_vert:Db,distanceRGBA_frag:Ub,equirect_vert:Lb,equirect_frag:Nb,linedashed_vert:Ob,linedashed_frag:zb,meshbasic_vert:Pb,meshbasic_frag:Ib,meshlambert_vert:Bb,meshlambert_frag:Fb,meshmatcap_vert:Hb,meshmatcap_frag:Gb,meshnormal_vert:Vb,meshnormal_frag:kb,meshphong_vert:Wb,meshphong_frag:Xb,meshphysical_vert:qb,meshphysical_frag:Yb,meshtoon_vert:jb,meshtoon_frag:Zb,points_vert:Kb,points_frag:Qb,shadow_vert:Jb,shadow_frag:$b,sprite_vert:tT,sprite_frag:eT},Ot={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Xa={basic:{uniforms:Ri([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Ri([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Be(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Ri([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Ri([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Ri([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Be(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Ri([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Ri([Ot.points,Ot.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Ri([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Ri([Ot.common,Ot.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Ri([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Ri([Ot.sprite,Ot.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:Ri([Ot.common,Ot.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:Ri([Ot.lights,Ot.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Xa.physical={uniforms:Ri([Xa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};const Vu={r:0,b:0,g:0},Ds=new Cr,nT=new Rn;function iT(s,t,i,r,l,c,d){const h=new Be(0);let p=c===!0?0:1,m,g,v=null,y=0,M=null;function E(P){let O=P.isScene===!0?P.background:null;return O&&O.isTexture&&(O=(P.backgroundBlurriness>0?i:t).get(O)),O}function A(P){let O=!1;const D=E(P);D===null?_(h,p):D&&D.isColor&&(_(D,1),O=!0);const k=s.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,d):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||O)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(P,O){const D=E(O);D&&(D.isCubeTexture||D.mapping===rf)?(g===void 0&&(g=new Zn(new xc(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:tl(Xa.backgroundCube.uniforms),vertexShader:Xa.backgroundCube.vertexShader,fragmentShader:Xa.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(k,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),Ds.copy(O.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),g.material.uniforms.envMap.value=D,g.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(nT.makeRotationFromEuler(Ds)),g.material.toneMapped=Ze.getTransfer(D.colorSpace)!==un,(v!==D||y!==D.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,v=D,y=D.version,M=s.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new Zn(new el(2,2),new jn({name:"BackgroundMaterial",uniforms:tl(Xa.background.uniforms),vertexShader:Xa.background.vertexShader,fragmentShader:Xa.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=Ze.getTransfer(D.colorSpace)!==un,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||y!==D.version||M!==s.toneMapping)&&(m.material.needsUpdate=!0,v=D,y=D.version,M=s.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function _(P,O){P.getRGB(Vu,wx(s)),r.buffers.color.setClear(Vu.r,Vu.g,Vu.b,O,d)}return{getClearColor:function(){return h},setClearColor:function(P,O=1){h.set(P),p=O,_(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,_(h,p)},render:A,addToRenderList:S}}function aT(s,t){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=y(null);let c=l,d=!1;function h(w,H,B,K,ft){let gt=!1;const I=v(K,B,H);c!==I&&(c=I,m(c.object)),gt=M(w,K,B,ft),gt&&E(w,K,B,ft),ft!==null&&t.update(ft,s.ELEMENT_ARRAY_BUFFER),(gt||d)&&(d=!1,D(w,H,B,K),ft!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(ft).buffer))}function p(){return s.createVertexArray()}function m(w){return s.bindVertexArray(w)}function g(w){return s.deleteVertexArray(w)}function v(w,H,B){const K=B.wireframe===!0;let ft=r[w.id];ft===void 0&&(ft={},r[w.id]=ft);let gt=ft[H.id];gt===void 0&&(gt={},ft[H.id]=gt);let I=gt[K];return I===void 0&&(I=y(p()),gt[K]=I),I}function y(w){const H=[],B=[],K=[];for(let ft=0;ft<i;ft++)H[ft]=0,B[ft]=0,K[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:K,object:w,attributes:{},index:null}}function M(w,H,B,K){const ft=c.attributes,gt=H.attributes;let I=0;const Y=B.getAttributes();for(const $ in Y)if(Y[$].location>=0){const Tt=ft[$];let z=gt[$];if(z===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),Tt===void 0||Tt.attribute!==z||z&&Tt.data!==z.data)return!0;I++}return c.attributesNum!==I||c.index!==K}function E(w,H,B,K){const ft={},gt=H.attributes;let I=0;const Y=B.getAttributes();for(const $ in Y)if(Y[$].location>=0){let Tt=gt[$];Tt===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor));const z={};z.attribute=Tt,Tt&&Tt.data&&(z.data=Tt.data),ft[$]=z,I++}c.attributes=ft,c.attributesNum=I,c.index=K}function A(){const w=c.newAttributes;for(let H=0,B=w.length;H<B;H++)w[H]=0}function S(w){_(w,0)}function _(w,H){const B=c.newAttributes,K=c.enabledAttributes,ft=c.attributeDivisors;B[w]=1,K[w]===0&&(s.enableVertexAttribArray(w),K[w]=1),ft[w]!==H&&(s.vertexAttribDivisor(w,H),ft[w]=H)}function P(){const w=c.newAttributes,H=c.enabledAttributes;for(let B=0,K=H.length;B<K;B++)H[B]!==w[B]&&(s.disableVertexAttribArray(B),H[B]=0)}function O(w,H,B,K,ft,gt,I){I===!0?s.vertexAttribIPointer(w,H,B,ft,gt):s.vertexAttribPointer(w,H,B,K,ft,gt)}function D(w,H,B,K){A();const ft=K.attributes,gt=B.getAttributes(),I=H.defaultAttributeValues;for(const Y in gt){const $=gt[Y];if($.location>=0){let St=ft[Y];if(St===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){const Tt=St.normalized,z=St.itemSize,rt=t.get(St);if(rt===void 0)continue;const yt=rt.buffer,Q=rt.type,ht=rt.bytesPerElement,Et=Q===s.INT||Q===s.UNSIGNED_INT||St.gpuType===Fp;if(St.isInterleavedBufferAttribute){const pt=St.data,Pt=pt.stride,Gt=St.offset;if(pt.isInstancedInterleavedBuffer){for(let ue=0;ue<$.locationSize;ue++)_($.location+ue,pt.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ue=0;ue<$.locationSize;ue++)S($.location+ue);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let ue=0;ue<$.locationSize;ue++)O($.location+ue,z/$.locationSize,Q,Tt,Pt*ht,(Gt+z/$.locationSize*ue)*ht,Et)}else{if(St.isInstancedBufferAttribute){for(let pt=0;pt<$.locationSize;pt++)_($.location+pt,St.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let pt=0;pt<$.locationSize;pt++)S($.location+pt);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let pt=0;pt<$.locationSize;pt++)O($.location+pt,z/$.locationSize,Q,Tt,z*ht,z/$.locationSize*pt*ht,Et)}}else if(I!==void 0){const Tt=I[Y];if(Tt!==void 0)switch(Tt.length){case 2:s.vertexAttrib2fv($.location,Tt);break;case 3:s.vertexAttrib3fv($.location,Tt);break;case 4:s.vertexAttrib4fv($.location,Tt);break;default:s.vertexAttrib1fv($.location,Tt)}}}}P()}function k(){G();for(const w in r){const H=r[w];for(const B in H){const K=H[B];for(const ft in K)g(K[ft].object),delete K[ft];delete H[B]}delete r[w]}}function L(w){if(r[w.id]===void 0)return;const H=r[w.id];for(const B in H){const K=H[B];for(const ft in K)g(K[ft].object),delete K[ft];delete H[B]}delete r[w.id]}function U(w){for(const H in r){const B=r[H];if(B[w.id]===void 0)continue;const K=B[w.id];for(const ft in K)g(K[ft].object),delete K[ft];delete B[w.id]}}function G(){C(),d=!0,c!==l&&(c=l,m(c.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:G,resetDefaultState:C,dispose:k,releaseStatesOfGeometry:L,releaseStatesOfProgram:U,initAttributes:A,enableAttribute:S,disableUnusedAttributes:P}}function rT(s,t,i){let r;function l(m){r=m}function c(m,g){s.drawArrays(r,m,g),i.update(g,r,1)}function d(m,g,v){v!==0&&(s.drawArraysInstanced(r,m,g,v),i.update(g,r,v))}function h(m,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,g,0,v);let M=0;for(let E=0;E<v;E++)M+=g[E];i.update(M,r,1)}function p(m,g,v,y){if(v===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<m.length;E++)d(m[E],g[E],y[E]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,g,0,y,0,v);let E=0;for(let A=0;A<v;A++)E+=g[A]*y[A];i.update(E,r,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function sT(s,t,i,r){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");l=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(U){return!(U!==aa&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(U){const G=U===il&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==wr&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==qa&&!G)}function p(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),O=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=E>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:P,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:k,maxSamples:L}}function oT(s){const t=this;let i=null,r=0,l=!1,c=!1;const d=new _r,h=new Ae,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const M=v.length!==0||y||r!==0||l;return l=y,r=v.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,y){i=g(v,y,0)},this.setState=function(v,y,M){const E=v.clippingPlanes,A=v.clipIntersection,S=v.clipShadows,_=s.get(v);if(!l||E===null||E.length===0||c&&!S)c?g(null):m();else{const P=c?0:r,O=P*4;let D=_.clippingState||null;p.value=D,D=g(E,y,O,M);for(let k=0;k!==O;++k)D[k]=i[k];_.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function g(v,y,M,E){const A=v!==null?v.length:0;let S=null;if(A!==0){if(S=p.value,E!==!0||S===null){const _=M+A*4,P=y.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<_)&&(S=new Float32Array(_));for(let O=0,D=M;O!==A;++O,D+=4)d.copy(v[O]).applyMatrix4(P,h),d.normal.toArray(S,D),S[D+3]=d.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,S}}function lT(s){let t=new WeakMap;function i(d,h){return h===ep?d.mapping=Ko:h===np&&(d.mapping=Qo),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===ep||h===np)if(t.has(d)){const p=t.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new x1(p.height);return m.fromEquirectangularTexture(s,d),t.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}class cT extends Rx{constructor(t=-1,i=1,r=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,d=r+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const ko=4,r_=[.125,.215,.35,.446,.526,.582],Bs=20,Ld=new cT,s_=new Be;let Nd=null,Od=0,zd=0,Pd=!1;const zs=(1+Math.sqrt(5))/2,zo=1/zs,o_=[new W(-zs,zo,0),new W(zs,zo,0),new W(-zo,0,zs),new W(zo,0,zs),new W(0,zs,-zo),new W(0,zs,zo),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class l_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,r=.1,l=100){Nd=this._renderer.getRenderTarget(),Od=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nd,Od,zd),this._renderer.xr.enabled=Pd,t.scissorTest=!1,ku(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Ko||t.mapping===Qo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nd=this._renderer.getRenderTarget(),Od=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Pd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:il,format:aa,colorSpace:al,depthBuffer:!1},l=c_(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c_(t,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uT(c)),this._blurMaterial=fT(c,t,i)}return l}_compileMaterial(t){const i=new Zn(this._lodPlanes[0],t);this._renderer.compile(i,Ld)}_sceneToCubeUV(t,i,r,l){const h=new ya(90,1,i,r),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(s_),g.toneMapping=Er,g.autoClear=!1;const M=new bx({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),E=new Zn(new xc,M);let A=!1;const S=t.background;S?S.isColor&&(M.color.copy(S),t.background=null,A=!0):(M.color.copy(s_),A=!0);for(let _=0;_<6;_++){const P=_%3;P===0?(h.up.set(0,p[_],0),h.lookAt(m[_],0,0)):P===1?(h.up.set(0,0,p[_]),h.lookAt(0,m[_],0)):(h.up.set(0,p[_],0),h.lookAt(0,0,m[_]));const O=this._cubeSize;ku(l,P*O,_>2?O:0,O,O),g.setRenderTarget(l),A&&g.render(E,h),g.render(t,h)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=y,g.autoClear=v,t.background=S}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===Ko||t.mapping===Qo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=f_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new Zn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const p=this._cubeSize;ku(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(d,Ld)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=o_[(l-c-1)%o_.length];this._blur(t,c-1,c,d,h)}i.autoClear=r}_blur(t,i,r,l,c){const d=this._pingPongRenderTarget;this._halfBlur(t,d,i,r,l,"latitudinal",c),this._halfBlur(d,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new Zn(this._lodPlanes[l],m),y=m.uniforms,M=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Bs-1),A=c/E,S=isFinite(c)?1+Math.floor(g*A):Bs;S>Bs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Bs}`);const _=[];let P=0;for(let U=0;U<Bs;++U){const G=U/A,C=Math.exp(-G*G/2);_.push(C),U===0?P+=C:U<S&&(P+=2*C)}for(let U=0;U<_.length;U++)_[U]=_[U]/P;y.envMap.value=t.texture,y.samples.value=S,y.weights.value=_,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:O}=this;y.dTheta.value=E,y.mipInt.value=O-r;const D=this._sizeLods[l],k=3*D*(l>O-ko?l-O+ko:0),L=4*(this._cubeSize-D);ku(i,k,L,3*D,2*D),p.setRenderTarget(i),p.render(v,Ld)}}function uT(s){const t=[],i=[],r=[];let l=s;const c=s-ko+1+r_.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>s-ko?p=r_[d-s+ko-1]:d===0&&(p=0),r.push(p);const m=1/(h-2),g=-m,v=1+m,y=[g,g,v,g,v,v,g,g,v,v,g,v],M=6,E=6,A=3,S=2,_=1,P=new Float32Array(A*E*M),O=new Float32Array(S*E*M),D=new Float32Array(_*E*M);for(let L=0;L<M;L++){const U=L%3*2/3-1,G=L>2?0:-1,C=[U,G,0,U+2/3,G,0,U+2/3,G+1,0,U,G,0,U+2/3,G+1,0,U,G+1,0];P.set(C,A*E*L),O.set(y,S*E*L);const w=[L,L,L,L,L,L];D.set(w,_*E*L)}const k=new ki;k.setAttribute("position",new Mi(P,A)),k.setAttribute("uv",new Mi(O,S)),k.setAttribute("faceIndex",new Mi(D,_)),t.push(k),l>ko&&l--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function c_(s,t,i){const r=new Rr(s,t,i);return r.texture.mapping=rf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ku(s,t,i,r,l){s.viewport.set(t,i,r,l),s.scissor.set(t,i,r,l)}function fT(s,t,i){const r=new Float32Array(Bs),l=new W(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:jp(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function u_(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jp(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function f_(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function jp(){return`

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
	`}function hT(s){let t=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const p=h.mapping,m=p===ep||p===np,g=p===Ko||p===Qo;if(m||g){let v=t.get(h);const y=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new l_(s)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const M=h.image;return m&&M&&M.height>0||g&&M&&l(M)?(i===null&&(i=new l_(s)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function dT(s){const t={};function i(r){if(t[r]!==void 0)return t[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&lc("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function pT(s,t,i,r){const l={},c=new WeakMap;function d(v){const y=v.target;y.index!==null&&t.remove(y.index);for(const E in y.attributes)t.remove(y.attributes[E]);for(const E in y.morphAttributes){const A=y.morphAttributes[E];for(let S=0,_=A.length;S<_;S++)t.remove(A[S])}y.removeEventListener("dispose",d),delete l[y.id];const M=c.get(y);M&&(t.remove(M),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(v,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function p(v){const y=v.attributes;for(const E in y)t.update(y[E],s.ARRAY_BUFFER);const M=v.morphAttributes;for(const E in M){const A=M[E];for(let S=0,_=A.length;S<_;S++)t.update(A[S],s.ARRAY_BUFFER)}}function m(v){const y=[],M=v.index,E=v.attributes.position;let A=0;if(M!==null){const P=M.array;A=M.version;for(let O=0,D=P.length;O<D;O+=3){const k=P[O+0],L=P[O+1],U=P[O+2];y.push(k,L,L,U,U,k)}}else if(E!==void 0){const P=E.array;A=E.version;for(let O=0,D=P.length/3-1;O<D;O+=3){const k=O+0,L=O+1,U=O+2;y.push(k,L,L,U,U,k)}}else return;const S=new(yx(y)?Ax:Tx)(y,1);S.version=A;const _=c.get(v);_&&t.remove(_),c.set(v,S)}function g(v){const y=c.get(v);if(y){const M=v.index;M!==null&&y.version<M.version&&m(v)}else m(v);return c.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function mT(s,t,i){let r;function l(y){r=y}let c,d;function h(y){c=y.type,d=y.bytesPerElement}function p(y,M){s.drawElements(r,M,c,y*d),i.update(M,r,1)}function m(y,M,E){E!==0&&(s.drawElementsInstanced(r,M,c,y*d,E),i.update(M,r,E))}function g(y,M,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,y,0,E);let S=0;for(let _=0;_<E;_++)S+=M[_];i.update(S,r,1)}function v(y,M,E,A){if(E===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<y.length;_++)m(y[_]/d,M[_],A[_]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,c,y,0,A,0,E);let _=0;for(let P=0;P<E;P++)_+=M[P]*A[P];i.update(_,r,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function gT(s){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,h){switch(i.calls++,d){case s.TRIANGLES:i.triangles+=h*(c/3);break;case s.LINES:i.lines+=h*(c/2);break;case s.LINE_STRIP:i.lines+=h*(c-1);break;case s.LINE_LOOP:i.lines+=h*c;break;case s.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function vT(s,t,i){const r=new WeakMap,l=new fn;function c(d,h,p){const m=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let y=r.get(h);if(y===void 0||y.count!==v){let w=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",w)};var M=w;y!==void 0&&y.texture.dispose();const E=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let D=0;E===!0&&(D=1),A===!0&&(D=2),S===!0&&(D=3);let k=h.attributes.position.count*D,L=1;k>t.maxTextureSize&&(L=Math.ceil(k/t.maxTextureSize),k=t.maxTextureSize);const U=new Float32Array(k*L*4*v),G=new Mx(U,k,L,v);G.type=qa,G.needsUpdate=!0;const C=D*4;for(let H=0;H<v;H++){const B=_[H],K=P[H],ft=O[H],gt=k*L*4*H;for(let I=0;I<B.count;I++){const Y=I*C;E===!0&&(l.fromBufferAttribute(B,I),U[gt+Y+0]=l.x,U[gt+Y+1]=l.y,U[gt+Y+2]=l.z,U[gt+Y+3]=0),A===!0&&(l.fromBufferAttribute(K,I),U[gt+Y+4]=l.x,U[gt+Y+5]=l.y,U[gt+Y+6]=l.z,U[gt+Y+7]=0),S===!0&&(l.fromBufferAttribute(ft,I),U[gt+Y+8]=l.x,U[gt+Y+9]=l.y,U[gt+Y+10]=l.z,U[gt+Y+11]=ft.itemSize===4?l.w:1)}}y={count:v,texture:G,size:new Fe(k,L)},r.set(h,y),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,i);else{let E=0;for(let S=0;S<m.length;S++)E+=m[S];const A=h.morphTargetsRelative?1:1-E;p.getUniforms().setValue(s,"morphTargetBaseInfluence",A),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:c}}function _T(s,t,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,g=p.geometry,v=t.get(p,g);if(l.get(v)!==m&&(t.update(v),l.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return v}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:d}}class Lx extends pi{constructor(t,i,r,l,c,d,h,p,m,g=qo){if(g!==qo&&g!==$o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===qo&&(r=Gs),r===void 0&&g===$o&&(r=Jo),super(null,l,c,d,h,p,g,r,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:ra,this.minFilter=p!==void 0?p:ra,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Nx=new pi,h_=new Lx(1,1),Ox=new Mx,zx=new $M,Px=new Cx,d_=[],p_=[],m_=new Float32Array(16),g_=new Float32Array(9),v_=new Float32Array(4);function ll(s,t,i){const r=s[0];if(r<=0||r>0)return s;const l=t*i;let c=d_[l];if(c===void 0&&(c=new Float32Array(l),d_[l]=c),t!==0){r.toArray(c,0);for(let d=1,h=0;d!==t;++d)h+=i,s[d].toArray(c,h)}return c}function ii(s,t){if(s.length!==t.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==t[i])return!1;return!0}function ai(s,t){for(let i=0,r=t.length;i<r;i++)s[i]=t[i]}function of(s,t){let i=p_[t];i===void 0&&(i=new Int32Array(t),p_[t]=i);for(let r=0;r!==t;++r)i[r]=s.allocateTextureUnit();return i}function xT(s,t){const i=this.cache;i[0]!==t&&(s.uniform1f(this.addr,t),i[0]=t)}function yT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ii(i,t))return;s.uniform2fv(this.addr,t),ai(i,t)}}function ST(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ii(i,t))return;s.uniform3fv(this.addr,t),ai(i,t)}}function MT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ii(i,t))return;s.uniform4fv(this.addr,t),ai(i,t)}}function ET(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(ii(i,t))return;s.uniformMatrix2fv(this.addr,!1,t),ai(i,t)}else{if(ii(i,r))return;v_.set(r),s.uniformMatrix2fv(this.addr,!1,v_),ai(i,r)}}function bT(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(ii(i,t))return;s.uniformMatrix3fv(this.addr,!1,t),ai(i,t)}else{if(ii(i,r))return;g_.set(r),s.uniformMatrix3fv(this.addr,!1,g_),ai(i,r)}}function TT(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(ii(i,t))return;s.uniformMatrix4fv(this.addr,!1,t),ai(i,t)}else{if(ii(i,r))return;m_.set(r),s.uniformMatrix4fv(this.addr,!1,m_),ai(i,r)}}function AT(s,t){const i=this.cache;i[0]!==t&&(s.uniform1i(this.addr,t),i[0]=t)}function wT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ii(i,t))return;s.uniform2iv(this.addr,t),ai(i,t)}}function RT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ii(i,t))return;s.uniform3iv(this.addr,t),ai(i,t)}}function CT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ii(i,t))return;s.uniform4iv(this.addr,t),ai(i,t)}}function DT(s,t){const i=this.cache;i[0]!==t&&(s.uniform1ui(this.addr,t),i[0]=t)}function UT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ii(i,t))return;s.uniform2uiv(this.addr,t),ai(i,t)}}function LT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ii(i,t))return;s.uniform3uiv(this.addr,t),ai(i,t)}}function NT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ii(i,t))return;s.uniform4uiv(this.addr,t),ai(i,t)}}function OT(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(h_.compareFunction=xx,c=h_):c=Nx,i.setTexture2D(t||c,l)}function zT(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||zx,l)}function PT(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||Px,l)}function IT(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||Ox,l)}function BT(s){switch(s){case 5126:return xT;case 35664:return yT;case 35665:return ST;case 35666:return MT;case 35674:return ET;case 35675:return bT;case 35676:return TT;case 5124:case 35670:return AT;case 35667:case 35671:return wT;case 35668:case 35672:return RT;case 35669:case 35673:return CT;case 5125:return DT;case 36294:return UT;case 36295:return LT;case 36296:return NT;case 35678:case 36198:case 36298:case 36306:case 35682:return OT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return PT;case 36289:case 36303:case 36311:case 36292:return IT}}function FT(s,t){s.uniform1fv(this.addr,t)}function HT(s,t){const i=ll(t,this.size,2);s.uniform2fv(this.addr,i)}function GT(s,t){const i=ll(t,this.size,3);s.uniform3fv(this.addr,i)}function VT(s,t){const i=ll(t,this.size,4);s.uniform4fv(this.addr,i)}function kT(s,t){const i=ll(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function WT(s,t){const i=ll(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function XT(s,t){const i=ll(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function qT(s,t){s.uniform1iv(this.addr,t)}function YT(s,t){s.uniform2iv(this.addr,t)}function jT(s,t){s.uniform3iv(this.addr,t)}function ZT(s,t){s.uniform4iv(this.addr,t)}function KT(s,t){s.uniform1uiv(this.addr,t)}function QT(s,t){s.uniform2uiv(this.addr,t)}function JT(s,t){s.uniform3uiv(this.addr,t)}function $T(s,t){s.uniform4uiv(this.addr,t)}function t2(s,t,i){const r=this.cache,l=t.length,c=of(i,l);ii(r,c)||(s.uniform1iv(this.addr,c),ai(r,c));for(let d=0;d!==l;++d)i.setTexture2D(t[d]||Nx,c[d])}function e2(s,t,i){const r=this.cache,l=t.length,c=of(i,l);ii(r,c)||(s.uniform1iv(this.addr,c),ai(r,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||zx,c[d])}function n2(s,t,i){const r=this.cache,l=t.length,c=of(i,l);ii(r,c)||(s.uniform1iv(this.addr,c),ai(r,c));for(let d=0;d!==l;++d)i.setTextureCube(t[d]||Px,c[d])}function i2(s,t,i){const r=this.cache,l=t.length,c=of(i,l);ii(r,c)||(s.uniform1iv(this.addr,c),ai(r,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||Ox,c[d])}function a2(s){switch(s){case 5126:return FT;case 35664:return HT;case 35665:return GT;case 35666:return VT;case 35674:return kT;case 35675:return WT;case 35676:return XT;case 5124:case 35670:return qT;case 35667:case 35671:return YT;case 35668:case 35672:return jT;case 35669:case 35673:return ZT;case 5125:return KT;case 36294:return QT;case 36295:return JT;case 36296:return $T;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}class r2{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=BT(i.type)}}class s2{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=a2(i.type)}}class o2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(t,i[h.id],r)}}}const Id=/(\w+)(\])?(\[|\.)?/g;function __(s,t){s.seq.push(t),s.map[t.id]=t}function l2(s,t,i){const r=s.name,l=r.length;for(Id.lastIndex=0;;){const c=Id.exec(r),d=Id.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){__(i,m===void 0?new r2(h,s,t):new s2(h,s,t));break}else{let v=i.map[h];v===void 0&&(v=new o2(h),__(i,v)),i=v}}}class ef{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=t.getActiveUniform(i,l),d=t.getUniformLocation(i,c.name);l2(c,d,this)}}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=r[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&r.push(d)}return r}}function x_(s,t,i){const r=s.createShader(t);return s.shaderSource(r,i),s.compileShader(r),r}const c2=37297;let u2=0;function f2(s,t){const i=s.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const h=d+1;r.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const y_=new Ae;function h2(s){Ze._getMatrix(y_,Ze.workingColorSpace,s);const t=`mat3( ${y_.elements.map(i=>i.toFixed(4))} )`;switch(Ze.getTransfer(s)){case sf:return[t,"LinearTransferOETF"];case un:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function S_(s,t,i){const r=s.getShaderParameter(t,s.COMPILE_STATUS),l=s.getShaderInfoLog(t).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+f2(s.getShaderSource(t),d)}else return l}function d2(s,t){const i=h2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function p2(s,t){let i;switch(t){case uM:i="Linear";break;case fM:i="Reinhard";break;case hM:i="Cineon";break;case dM:i="ACESFilmic";break;case mM:i="AgX";break;case gM:i="Neutral";break;case pM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Wu=new W;function m2(){Ze.getLuminanceCoefficients(Wu);const s=Wu.x.toFixed(4),t=Wu.y.toFixed(4),i=Wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cc).join(`
`)}function v2(s){const t=[];for(const i in s){const r=s[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function _2(s,t){const i={},r=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(t,l),d=c.name;let h=1;c.type===s.FLOAT_MAT2&&(h=2),c.type===s.FLOAT_MAT3&&(h=3),c.type===s.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:s.getAttribLocation(t,d),locationSize:h}}return i}function cc(s){return s!==""}function M_(s,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function E_(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(s){return s.replace(x2,S2)}const y2=new Map;function S2(s,t){let i=Re[t];if(i===void 0){const r=y2.get(t);if(r!==void 0)i=Re[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Up(i)}const M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b_(s){return s.replace(M2,E2)}function E2(s,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function T_(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function b2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===sx?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===kS?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vr&&(t="SHADOWMAP_TYPE_VSM"),t}function T2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ko:case Qo:t="ENVMAP_TYPE_CUBE";break;case rf:t="ENVMAP_TYPE_CUBE_UV";break}return t}function A2(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qo:t="ENVMAP_MODE_REFRACTION";break}return t}function w2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ox:t="ENVMAP_BLENDING_MULTIPLY";break;case lM:t="ENVMAP_BLENDING_MIX";break;case cM:t="ENVMAP_BLENDING_ADD";break}return t}function R2(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function C2(s,t,i,r){const l=s.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=b2(i),m=T2(i),g=A2(i),v=w2(i),y=R2(i),M=g2(i),E=v2(c),A=l.createProgram();let S,_,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(cc).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(cc).join(`
`),_.length>0&&(_+=`
`)):(S=[T_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cc).join(`
`),_=[T_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Er?"#define TONE_MAPPING":"",i.toneMapping!==Er?Re.tonemapping_pars_fragment:"",i.toneMapping!==Er?p2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,d2("linearToOutputTexel",i.outputColorSpace),m2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(cc).join(`
`)),d=Up(d),d=M_(d,i),d=E_(d,i),h=Up(h),h=M_(h,i),h=E_(h,i),d=b_(d),h=b_(h),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",i.glslVersion===Iv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Iv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const O=P+S+d,D=P+_+h,k=x_(l,l.VERTEX_SHADER,O),L=x_(l,l.FRAGMENT_SHADER,D);l.attachShader(A,k),l.attachShader(A,L),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function U(H){if(s.debug.checkShaderErrors){const B=l.getProgramInfoLog(A).trim(),K=l.getShaderInfoLog(k).trim(),ft=l.getShaderInfoLog(L).trim();let gt=!0,I=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(gt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,A,k,L);else{const Y=S_(l,k,"vertex"),$=S_(l,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+B+`
`+Y+`
`+$)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(K===""||ft==="")&&(I=!1);I&&(H.diagnostics={runnable:gt,programLog:B,vertexShader:{log:K,prefix:S},fragmentShader:{log:ft,prefix:_}})}l.deleteShader(k),l.deleteShader(L),G=new ef(l,A),C=_2(l,A)}let G;this.getUniforms=function(){return G===void 0&&U(this),G};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(A,c2)),w},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=u2++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=k,this.fragmentShader=L,this}let D2=0;class U2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),d=this._getShaderCacheForMaterial(t);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new L2(t),i.set(t,r)),r}}class L2{constructor(t){this.id=D2++,this.code=t,this.usedTimes=0}}function N2(s,t,i,r,l,c,d){const h=new Yp,p=new U2,m=new Set,g=[],v=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(C){return m.add(C),C===0?"uv":`uv${C}`}function S(C,w,H,B,K){const ft=B.fog,gt=K.geometry,I=C.isMeshStandardMaterial?B.environment:null,Y=(C.isMeshStandardMaterial?i:t).get(C.envMap||I),$=Y&&Y.mapping===rf?Y.image.height:null,St=E[C.type];C.precision!==null&&(M=l.getMaxPrecision(C.precision),M!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",M,"instead."));const Tt=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,z=Tt!==void 0?Tt.length:0;let rt=0;gt.morphAttributes.position!==void 0&&(rt=1),gt.morphAttributes.normal!==void 0&&(rt=2),gt.morphAttributes.color!==void 0&&(rt=3);let yt,Q,ht,Et;if(St){const Ve=Xa[St];yt=Ve.vertexShader,Q=Ve.fragmentShader}else yt=C.vertexShader,Q=C.fragmentShader,p.update(C),ht=p.getVertexShaderID(C),Et=p.getFragmentShaderID(C);const pt=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),Gt=K.isInstancedMesh===!0,ue=K.isBatchedMesh===!0,Ke=!!C.map,fe=!!C.matcap,tn=!!Y,Z=!!C.aoMap,Kn=!!C.lightMap,Ee=!!C.bumpMap,Ce=!!C.normalMap,te=!!C.displacementMap,je=!!C.emissiveMap,Jt=!!C.metalnessMap,N=!!C.roughnessMap,T=C.anisotropy>0,at=C.clearcoat>0,mt=C.dispersion>0,Mt=C.iridescence>0,et=C.sheen>0,Zt=C.transmission>0,Ct=T&&!!C.anisotropyMap,Ft=at&&!!C.clearcoatMap,ye=at&&!!C.clearcoatNormalMap,bt=at&&!!C.clearcoatRoughnessMap,It=Mt&&!!C.iridescenceMap,$t=Mt&&!!C.iridescenceThicknessMap,Yt=et&&!!C.sheenColorMap,Nt=et&&!!C.sheenRoughnessMap,ae=!!C.specularMap,he=!!C.specularColorMap,en=!!C.specularIntensityMap,X=Zt&&!!C.transmissionMap,Dt=Zt&&!!C.thicknessMap,ut=!!C.gradientMap,xt=!!C.alphaMap,Ut=C.alphaTest>0,Lt=!!C.alphaHash,oe=!!C.extensions;let mn=Er;C.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(mn=s.toneMapping);const gn={shaderID:St,shaderType:C.type,shaderName:C.name,vertexShader:yt,fragmentShader:Q,defines:C.defines,customVertexShaderID:ht,customFragmentShaderID:Et,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:M,batching:ue,batchingColor:ue&&K._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&K.instanceColor!==null,instancingMorph:Gt&&K.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:pt===null?s.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:al,alphaToCoverage:!!C.alphaToCoverage,map:Ke,matcap:fe,envMap:tn,envMapMode:tn&&Y.mapping,envMapCubeUVHeight:$,aoMap:Z,lightMap:Kn,bumpMap:Ee,normalMap:Ce,displacementMap:y&&te,emissiveMap:je,normalMapObjectSpace:Ce&&C.normalMapType===SM,normalMapTangentSpace:Ce&&C.normalMapType===yM,metalnessMap:Jt,roughnessMap:N,anisotropy:T,anisotropyMap:Ct,clearcoat:at,clearcoatMap:Ft,clearcoatNormalMap:ye,clearcoatRoughnessMap:bt,dispersion:mt,iridescence:Mt,iridescenceMap:It,iridescenceThicknessMap:$t,sheen:et,sheenColorMap:Yt,sheenRoughnessMap:Nt,specularMap:ae,specularColorMap:he,specularIntensityMap:en,transmission:Zt,transmissionMap:X,thicknessMap:Dt,gradientMap:ut,opaque:C.transparent===!1&&C.blending===Xo&&C.alphaToCoverage===!1,alphaMap:xt,alphaTest:Ut,alphaHash:Lt,combine:C.combine,mapUv:Ke&&A(C.map.channel),aoMapUv:Z&&A(C.aoMap.channel),lightMapUv:Kn&&A(C.lightMap.channel),bumpMapUv:Ee&&A(C.bumpMap.channel),normalMapUv:Ce&&A(C.normalMap.channel),displacementMapUv:te&&A(C.displacementMap.channel),emissiveMapUv:je&&A(C.emissiveMap.channel),metalnessMapUv:Jt&&A(C.metalnessMap.channel),roughnessMapUv:N&&A(C.roughnessMap.channel),anisotropyMapUv:Ct&&A(C.anisotropyMap.channel),clearcoatMapUv:Ft&&A(C.clearcoatMap.channel),clearcoatNormalMapUv:ye&&A(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&A(C.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&A(C.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&A(C.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&A(C.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&A(C.sheenRoughnessMap.channel),specularMapUv:ae&&A(C.specularMap.channel),specularColorMapUv:he&&A(C.specularColorMap.channel),specularIntensityMapUv:en&&A(C.specularIntensityMap.channel),transmissionMapUv:X&&A(C.transmissionMap.channel),thicknessMapUv:Dt&&A(C.thicknessMap.channel),alphaMapUv:xt&&A(C.alphaMap.channel),vertexTangents:!!gt.attributes.tangent&&(Ce||T),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!gt.attributes.uv&&(Ke||xt),fog:!!ft,useFog:C.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Pt,skinning:K.isSkinnedMesh===!0,morphTargets:gt.morphAttributes.position!==void 0,morphNormals:gt.morphAttributes.normal!==void 0,morphColors:gt.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:mn,decodeVideoTexture:Ke&&C.map.isVideoTexture===!0&&Ze.getTransfer(C.map.colorSpace)===un,decodeVideoTextureEmissive:je&&C.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(C.emissiveMap.colorSpace)===un,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Di,flipSided:C.side===ni,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:oe&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&C.extensions.multiDraw===!0||ue)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return gn.vertexUv1s=m.has(1),gn.vertexUv2s=m.has(2),gn.vertexUv3s=m.has(3),m.clear(),gn}function _(C){const w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(const H in C.defines)w.push(H),w.push(C.defines[H]);return C.isRawShaderMaterial===!1&&(P(w,C),O(w,C),w.push(s.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function P(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function O(C,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),C.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),C.push(h.mask)}function D(C){const w=E[C.type];let H;if(w){const B=Xa[w];H=m1.clone(B.uniforms)}else H=C.uniforms;return H}function k(C,w){let H;for(let B=0,K=g.length;B<K;B++){const ft=g[B];if(ft.cacheKey===w){H=ft,++H.usedTimes;break}}return H===void 0&&(H=new C2(s,w,C,c),g.push(H)),H}function L(C){if(--C.usedTimes===0){const w=g.indexOf(C);g[w]=g[g.length-1],g.pop(),C.destroy()}}function U(C){p.remove(C)}function G(){p.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:D,acquireProgram:k,releaseProgram:L,releaseShaderCache:U,programs:g,dispose:G}}function O2(){let s=new WeakMap;function t(d){return s.has(d)}function i(d){let h=s.get(d);return h===void 0&&(h={},s.set(d,h)),h}function r(d){s.delete(d)}function l(d,h,p){s.get(d)[h]=p}function c(){s=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:c}}function z2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function A_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function w_(){const s=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function d(v,y,M,E,A,S){let _=s[t];return _===void 0?(_={id:v.id,object:v,geometry:y,material:M,groupOrder:E,renderOrder:v.renderOrder,z:A,group:S},s[t]=_):(_.id=v.id,_.object=v,_.geometry=y,_.material=M,_.groupOrder=E,_.renderOrder=v.renderOrder,_.z=A,_.group=S),t++,_}function h(v,y,M,E,A,S){const _=d(v,y,M,E,A,S);M.transmission>0?r.push(_):M.transparent===!0?l.push(_):i.push(_)}function p(v,y,M,E,A,S){const _=d(v,y,M,E,A,S);M.transmission>0?r.unshift(_):M.transparent===!0?l.unshift(_):i.unshift(_)}function m(v,y){i.length>1&&i.sort(v||z2),r.length>1&&r.sort(y||A_),l.length>1&&l.sort(y||A_)}function g(){for(let v=t,y=s.length;v<y;v++){const M=s[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function P2(){let s=new WeakMap;function t(r,l){const c=s.get(r);let d;return c===void 0?(d=new w_,s.set(r,[d])):l>=c.length?(d=new w_,c.push(d)):d=c[l],d}function i(){s=new WeakMap}return{get:t,dispose:i}}function I2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new W,color:new Be};break;case"SpotLight":i={position:new W,direction:new W,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new W,color:new Be,distance:0,decay:0};break;case"HemisphereLight":i={direction:new W,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":i={color:new Be,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=i,i}}}function B2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=i,i}}}let F2=0;function H2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function G2(s){const t=new I2,i=B2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new W);const l=new W,c=new Rn,d=new Rn;function h(m){let g=0,v=0,y=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let M=0,E=0,A=0,S=0,_=0,P=0,O=0,D=0,k=0,L=0,U=0;m.sort(H2);for(let C=0,w=m.length;C<w;C++){const H=m[C],B=H.color,K=H.intensity,ft=H.distance,gt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=B.r*K,v+=B.g*K,y+=B.b*K;else if(H.isLightProbe){for(let I=0;I<9;I++)r.probe[I].addScaledVector(H.sh.coefficients[I],K);U++}else if(H.isDirectionalLight){const I=t.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Y=H.shadow,$=i.get(H);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,r.directionalShadow[M]=$,r.directionalShadowMap[M]=gt,r.directionalShadowMatrix[M]=H.shadow.matrix,P++}r.directional[M]=I,M++}else if(H.isSpotLight){const I=t.get(H);I.position.setFromMatrixPosition(H.matrixWorld),I.color.copy(B).multiplyScalar(K),I.distance=ft,I.coneCos=Math.cos(H.angle),I.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),I.decay=H.decay,r.spot[A]=I;const Y=H.shadow;if(H.map&&(r.spotLightMap[k]=H.map,k++,Y.updateMatrices(H),H.castShadow&&L++),r.spotLightMatrix[A]=Y.matrix,H.castShadow){const $=i.get(H);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,r.spotShadow[A]=$,r.spotShadowMap[A]=gt,D++}A++}else if(H.isRectAreaLight){const I=t.get(H);I.color.copy(B).multiplyScalar(K),I.halfWidth.set(H.width*.5,0,0),I.halfHeight.set(0,H.height*.5,0),r.rectArea[S]=I,S++}else if(H.isPointLight){const I=t.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),I.distance=H.distance,I.decay=H.decay,H.castShadow){const Y=H.shadow,$=i.get(H);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,r.pointShadow[E]=$,r.pointShadowMap[E]=gt,r.pointShadowMatrix[E]=H.shadow.matrix,O++}r.point[E]=I,E++}else if(H.isHemisphereLight){const I=t.get(H);I.skyColor.copy(H.color).multiplyScalar(K),I.groundColor.copy(H.groundColor).multiplyScalar(K),r.hemi[_]=I,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ot.LTC_FLOAT_1,r.rectAreaLTC2=Ot.LTC_FLOAT_2):(r.rectAreaLTC1=Ot.LTC_HALF_1,r.rectAreaLTC2=Ot.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=y;const G=r.hash;(G.directionalLength!==M||G.pointLength!==E||G.spotLength!==A||G.rectAreaLength!==S||G.hemiLength!==_||G.numDirectionalShadows!==P||G.numPointShadows!==O||G.numSpotShadows!==D||G.numSpotMaps!==k||G.numLightProbes!==U)&&(r.directional.length=M,r.spot.length=A,r.rectArea.length=S,r.point.length=E,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=O,r.pointShadowMap.length=O,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=O,r.spotLightMatrix.length=D+k-L,r.spotLightMap.length=k,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=U,G.directionalLength=M,G.pointLength=E,G.spotLength=A,G.rectAreaLength=S,G.hemiLength=_,G.numDirectionalShadows=P,G.numPointShadows=O,G.numSpotShadows=D,G.numSpotMaps=k,G.numLightProbes=U,r.version=F2++)}function p(m,g){let v=0,y=0,M=0,E=0,A=0;const S=g.matrixWorldInverse;for(let _=0,P=m.length;_<P;_++){const O=m[_];if(O.isDirectionalLight){const D=r.directional[v];D.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),v++}else if(O.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),M++}else if(O.isRectAreaLight){const D=r.rectArea[E];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),d.identity(),c.copy(O.matrixWorld),c.premultiply(S),d.extractRotation(c),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),E++}else if(O.isPointLight){const D=r.point[y];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),y++}else if(O.isHemisphereLight){const D=r.hemi[A];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(S),A++}}}return{setup:h,setupView:p,state:r}}function R_(s){const t=new G2(s),i=[],r=[];function l(g){m.camera=g,i.length=0,r.length=0}function c(g){i.push(g)}function d(g){r.push(g)}function h(){t.setup(i)}function p(g){t.setupView(i,g)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function V2(s){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let h;return d===void 0?(h=new R_(s),t.set(l,[h])):c>=d.length?(h=new R_(s),d.push(h)):h=d[c],h}function r(){t=new WeakMap}return{get:i,dispose:r}}class k2 extends ol{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_M,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class W2 extends ol{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const X2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q2=`uniform sampler2D shadow_pass;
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
}`;function Y2(s,t,i){let r=new Dx;const l=new Fe,c=new Fe,d=new fn,h=new k2({depthPacking:xM}),p=new W2,m={},g=i.maxTextureSize,v={[Ar]:ni,[ni]:Ar,[Di]:Di},y=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:X2,fragmentShader:q2}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const E=new ki;E.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Zn(E,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sx;let _=this.type;this.render=function(L,U,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||L.length===0)return;const C=s.getRenderTarget(),w=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),B=s.state;B.setBlending(as),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const K=_!==vr&&this.type===vr,ft=_===vr&&this.type!==vr;for(let gt=0,I=L.length;gt<I;gt++){const Y=L[gt],$=Y.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;l.copy($.mapSize);const St=$.getFrameExtents();if(l.multiply(St),c.copy($.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/St.x),l.x=c.x*St.x,$.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/St.y),l.y=c.y*St.y,$.mapSize.y=c.y)),$.map===null||K===!0||ft===!0){const z=this.type!==vr?{minFilter:ra,magFilter:ra}:{};$.map!==null&&$.map.dispose(),$.map=new Rr(l.x,l.y,z),$.map.texture.name=Y.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();const Tt=$.getViewportCount();for(let z=0;z<Tt;z++){const rt=$.getViewport(z);d.set(c.x*rt.x,c.y*rt.y,c.x*rt.z,c.y*rt.w),B.viewport(d),$.updateMatrices(Y,z),r=$.getFrustum(),D(U,G,$.camera,Y,this.type)}$.isPointLightShadow!==!0&&this.type===vr&&P($,G),$.needsUpdate=!1}_=this.type,S.needsUpdate=!1,s.setRenderTarget(C,w,H)};function P(L,U){const G=t.update(A);y.defines.VSM_SAMPLES!==L.blurSamples&&(y.defines.VSM_SAMPLES=L.blurSamples,M.defines.VSM_SAMPLES=L.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Rr(l.x,l.y)),y.uniforms.shadow_pass.value=L.map.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(U,null,G,y,A,null),M.uniforms.shadow_pass.value=L.mapPass.texture,M.uniforms.resolution.value=L.mapSize,M.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(U,null,G,M,A,null)}function O(L,U,G,C){let w=null;const H=G.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(H!==void 0)w=H;else if(w=G.isPointLight===!0?p:h,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const B=w.uuid,K=U.uuid;let ft=m[B];ft===void 0&&(ft={},m[B]=ft);let gt=ft[K];gt===void 0&&(gt=w.clone(),ft[K]=gt,U.addEventListener("dispose",k)),w=gt}if(w.visible=U.visible,w.wireframe=U.wireframe,C===vr?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:v[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,G.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=s.properties.get(w);B.light=G}return w}function D(L,U,G,C,w){if(L.visible===!1)return;if(L.layers.test(U.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===vr)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,L.matrixWorld);const K=t.update(L),ft=L.material;if(Array.isArray(ft)){const gt=K.groups;for(let I=0,Y=gt.length;I<Y;I++){const $=gt[I],St=ft[$.materialIndex];if(St&&St.visible){const Tt=O(L,St,C,w);L.onBeforeShadow(s,L,U,G,K,Tt,$),s.renderBufferDirect(G,null,K,Tt,L,$),L.onAfterShadow(s,L,U,G,K,Tt,$)}}}else if(ft.visible){const gt=O(L,ft,C,w);L.onBeforeShadow(s,L,U,G,K,gt,null),s.renderBufferDirect(G,null,K,gt,L,null),L.onAfterShadow(s,L,U,G,K,gt,null)}}const B=L.children;for(let K=0,ft=B.length;K<ft;K++)D(B[K],U,G,C,w)}function k(L){L.target.removeEventListener("dispose",k);for(const G in m){const C=m[G],w=L.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}const j2={[jd]:Zd,[Kd]:$d,[Qd]:tp,[Zo]:Jd,[Zd]:jd,[$d]:Kd,[tp]:Qd,[Jd]:Zo};function Z2(s,t){function i(){let X=!1;const Dt=new fn;let ut=null;const xt=new fn(0,0,0,0);return{setMask:function(Ut){ut!==Ut&&!X&&(s.colorMask(Ut,Ut,Ut,Ut),ut=Ut)},setLocked:function(Ut){X=Ut},setClear:function(Ut,Lt,oe,mn,gn){gn===!0&&(Ut*=mn,Lt*=mn,oe*=mn),Dt.set(Ut,Lt,oe,mn),xt.equals(Dt)===!1&&(s.clearColor(Ut,Lt,oe,mn),xt.copy(Dt))},reset:function(){X=!1,ut=null,xt.set(-1,0,0,0)}}}function r(){let X=!1,Dt=!1,ut=null,xt=null,Ut=null;return{setReversed:function(Lt){if(Dt!==Lt){const oe=t.get("EXT_clip_control");Dt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const mn=Ut;Ut=null,this.setClear(mn)}Dt=Lt},getReversed:function(){return Dt},setTest:function(Lt){Lt?pt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(Lt){ut!==Lt&&!X&&(s.depthMask(Lt),ut=Lt)},setFunc:function(Lt){if(Dt&&(Lt=j2[Lt]),xt!==Lt){switch(Lt){case jd:s.depthFunc(s.NEVER);break;case Zd:s.depthFunc(s.ALWAYS);break;case Kd:s.depthFunc(s.LESS);break;case Zo:s.depthFunc(s.LEQUAL);break;case Qd:s.depthFunc(s.EQUAL);break;case Jd:s.depthFunc(s.GEQUAL);break;case $d:s.depthFunc(s.GREATER);break;case tp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=Lt}},setLocked:function(Lt){X=Lt},setClear:function(Lt){Ut!==Lt&&(Dt&&(Lt=1-Lt),s.clearDepth(Lt),Ut=Lt)},reset:function(){X=!1,ut=null,xt=null,Ut=null,Dt=!1}}}function l(){let X=!1,Dt=null,ut=null,xt=null,Ut=null,Lt=null,oe=null,mn=null,gn=null;return{setTest:function(Ve){X||(Ve?pt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(Ve){Dt!==Ve&&!X&&(s.stencilMask(Ve),Dt=Ve)},setFunc:function(Ve,In,Qn){(ut!==Ve||xt!==In||Ut!==Qn)&&(s.stencilFunc(Ve,In,Qn),ut=Ve,xt=In,Ut=Qn)},setOp:function(Ve,In,Qn){(Lt!==Ve||oe!==In||mn!==Qn)&&(s.stencilOp(Ve,In,Qn),Lt=Ve,oe=In,mn=Qn)},setLocked:function(Ve){X=Ve},setClear:function(Ve){gn!==Ve&&(s.clearStencil(Ve),gn=Ve)},reset:function(){X=!1,Dt=null,ut=null,xt=null,Ut=null,Lt=null,oe=null,mn=null,gn=null}}}const c=new i,d=new r,h=new l,p=new WeakMap,m=new WeakMap;let g={},v={},y=new WeakMap,M=[],E=null,A=!1,S=null,_=null,P=null,O=null,D=null,k=null,L=null,U=new Be(0,0,0),G=0,C=!1,w=null,H=null,B=null,K=null,ft=null;const gt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,Y=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),I=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),I=Y>=2);let St=null,Tt={};const z=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),yt=new fn().fromArray(z),Q=new fn().fromArray(rt);function ht(X,Dt,ut,xt){const Ut=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(X,Lt),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let oe=0;oe<ut;oe++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Dt,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,Ut):s.texImage2D(Dt+oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ut);return Lt}const Et={};Et[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),pt(s.DEPTH_TEST),d.setFunc(Zo),Ee(!1),Ce(Nv),pt(s.CULL_FACE),Z(as);function pt(X){g[X]!==!0&&(s.enable(X),g[X]=!0)}function Pt(X){g[X]!==!1&&(s.disable(X),g[X]=!1)}function Gt(X,Dt){return v[X]!==Dt?(s.bindFramebuffer(X,Dt),v[X]=Dt,X===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Dt),X===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Dt),!0):!1}function ue(X,Dt){let ut=M,xt=!1;if(X){ut=y.get(Dt),ut===void 0&&(ut=[],y.set(Dt,ut));const Ut=X.textures;if(ut.length!==Ut.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let Lt=0,oe=Ut.length;Lt<oe;Lt++)ut[Lt]=s.COLOR_ATTACHMENT0+Lt;ut.length=Ut.length,xt=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,xt=!0);xt&&s.drawBuffers(ut)}function Ke(X){return E!==X?(s.useProgram(X),E=X,!0):!1}const fe={[Is]:s.FUNC_ADD,[XS]:s.FUNC_SUBTRACT,[qS]:s.FUNC_REVERSE_SUBTRACT};fe[YS]=s.MIN,fe[jS]=s.MAX;const tn={[ZS]:s.ZERO,[KS]:s.ONE,[QS]:s.SRC_COLOR,[qd]:s.SRC_ALPHA,[iM]:s.SRC_ALPHA_SATURATE,[eM]:s.DST_COLOR,[$S]:s.DST_ALPHA,[JS]:s.ONE_MINUS_SRC_COLOR,[Yd]:s.ONE_MINUS_SRC_ALPHA,[nM]:s.ONE_MINUS_DST_COLOR,[tM]:s.ONE_MINUS_DST_ALPHA,[aM]:s.CONSTANT_COLOR,[rM]:s.ONE_MINUS_CONSTANT_COLOR,[sM]:s.CONSTANT_ALPHA,[oM]:s.ONE_MINUS_CONSTANT_ALPHA};function Z(X,Dt,ut,xt,Ut,Lt,oe,mn,gn,Ve){if(X===as){A===!0&&(Pt(s.BLEND),A=!1);return}if(A===!1&&(pt(s.BLEND),A=!0),X!==WS){if(X!==S||Ve!==C){if((_!==Is||D!==Is)&&(s.blendEquation(s.FUNC_ADD),_=Is,D=Is),Ve)switch(X){case Xo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.ONE,s.ONE);break;case Ov:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zv:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Xo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ov:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zv:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}P=null,O=null,k=null,L=null,U.set(0,0,0),G=0,S=X,C=Ve}return}Ut=Ut||Dt,Lt=Lt||ut,oe=oe||xt,(Dt!==_||Ut!==D)&&(s.blendEquationSeparate(fe[Dt],fe[Ut]),_=Dt,D=Ut),(ut!==P||xt!==O||Lt!==k||oe!==L)&&(s.blendFuncSeparate(tn[ut],tn[xt],tn[Lt],tn[oe]),P=ut,O=xt,k=Lt,L=oe),(mn.equals(U)===!1||gn!==G)&&(s.blendColor(mn.r,mn.g,mn.b,gn),U.copy(mn),G=gn),S=X,C=!1}function Kn(X,Dt){X.side===Di?Pt(s.CULL_FACE):pt(s.CULL_FACE);let ut=X.side===ni;Dt&&(ut=!ut),Ee(ut),X.blending===Xo&&X.transparent===!1?Z(as):Z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),c.setMask(X.colorWrite);const xt=X.stencilWrite;h.setTest(xt),xt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),je(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(X){w!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),w=X)}function Ce(X){X!==GS?(pt(s.CULL_FACE),X!==H&&(X===Nv?s.cullFace(s.BACK):X===VS?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),H=X}function te(X){X!==B&&(I&&s.lineWidth(X),B=X)}function je(X,Dt,ut){X?(pt(s.POLYGON_OFFSET_FILL),(K!==Dt||ft!==ut)&&(s.polygonOffset(Dt,ut),K=Dt,ft=ut)):Pt(s.POLYGON_OFFSET_FILL)}function Jt(X){X?pt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function N(X){X===void 0&&(X=s.TEXTURE0+gt-1),St!==X&&(s.activeTexture(X),St=X)}function T(X,Dt,ut){ut===void 0&&(St===null?ut=s.TEXTURE0+gt-1:ut=St);let xt=Tt[ut];xt===void 0&&(xt={type:void 0,texture:void 0},Tt[ut]=xt),(xt.type!==X||xt.texture!==Dt)&&(St!==ut&&(s.activeTexture(ut),St=ut),s.bindTexture(X,Dt||Et[X]),xt.type=X,xt.texture=Dt)}function at(){const X=Tt[St];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function mt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function It(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $t(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(X){yt.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),yt.copy(X))}function Nt(X){Q.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),Q.copy(X))}function ae(X,Dt){let ut=m.get(Dt);ut===void 0&&(ut=new WeakMap,m.set(Dt,ut));let xt=ut.get(X);xt===void 0&&(xt=s.getUniformBlockIndex(Dt,X.name),ut.set(X,xt))}function he(X,Dt){const xt=m.get(Dt).get(X);p.get(Dt)!==xt&&(s.uniformBlockBinding(Dt,xt,X.__bindingPointIndex),p.set(Dt,xt))}function en(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},St=null,Tt={},v={},y=new WeakMap,M=[],E=null,A=!1,S=null,_=null,P=null,O=null,D=null,k=null,L=null,U=new Be(0,0,0),G=0,C=!1,w=null,H=null,B=null,K=null,ft=null,yt.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:pt,disable:Pt,bindFramebuffer:Gt,drawBuffers:ue,useProgram:Ke,setBlending:Z,setMaterial:Kn,setFlipSided:Ee,setCullFace:Ce,setLineWidth:te,setPolygonOffset:je,setScissorTest:Jt,activeTexture:N,bindTexture:T,unbindTexture:at,compressedTexImage2D:mt,compressedTexImage3D:Mt,texImage2D:It,texImage3D:$t,updateUBOMapping:ae,uniformBlockBinding:he,texStorage2D:ye,texStorage3D:bt,texSubImage2D:et,texSubImage3D:Zt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ft,scissor:Yt,viewport:Nt,reset:en}}function C_(s,t,i,r){const l=K2(r);switch(i){case hx:return s*t;case px:return s*t;case mx:return s*t*2;case gx:return s*t/l.components*l.byteLength;case Vp:return s*t/l.components*l.byteLength;case vx:return s*t*2/l.components*l.byteLength;case kp:return s*t*2/l.components*l.byteLength;case dx:return s*t*3/l.components*l.byteLength;case aa:return s*t*4/l.components*l.byteLength;case Wp:return s*t*4/l.components*l.byteLength;case Ku:case Qu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ju:case $u:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rp:case op:return Math.max(s,16)*Math.max(t,8)/4;case ap:case sp:return Math.max(s,8)*Math.max(t,8)/2;case lp:case cp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case up:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hp:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case dp:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pp:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case mp:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case gp:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vp:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _p:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xp:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case yp:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sp:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Mp:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ep:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case bp:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case tf:case Tp:case Ap:return Math.ceil(s/4)*Math.ceil(t/4)*16;case _x:case wp:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Rp:case Cp:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function K2(s){switch(s){case wr:case cx:return{byteLength:1,components:1};case pc:case ux:case il:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case Gs:case Fp:case qa:return{byteLength:4,components:1};case fx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Q2(s,t,i,r,l,c,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Fe,g=new WeakMap;let v;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,T){return M?new OffscreenCanvas(N,T):gc("canvas")}function A(N,T,at){let mt=1;const Mt=Jt(N);if((Mt.width>at||Mt.height>at)&&(mt=at/Math.max(Mt.width,Mt.height)),mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const et=Math.floor(mt*Mt.width),Zt=Math.floor(mt*Mt.height);v===void 0&&(v=E(et,Zt));const Ct=T?E(et,Zt):v;return Ct.width=et,Ct.height=Zt,Ct.getContext("2d").drawImage(N,0,0,et,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+et+"x"+Zt+")."),Ct}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),N;return N}function S(N){return N.generateMipmaps}function _(N){s.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function O(N,T,at,mt,Mt=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let et=T;if(T===s.RED&&(at===s.FLOAT&&(et=s.R32F),at===s.HALF_FLOAT&&(et=s.R16F),at===s.UNSIGNED_BYTE&&(et=s.R8)),T===s.RED_INTEGER&&(at===s.UNSIGNED_BYTE&&(et=s.R8UI),at===s.UNSIGNED_SHORT&&(et=s.R16UI),at===s.UNSIGNED_INT&&(et=s.R32UI),at===s.BYTE&&(et=s.R8I),at===s.SHORT&&(et=s.R16I),at===s.INT&&(et=s.R32I)),T===s.RG&&(at===s.FLOAT&&(et=s.RG32F),at===s.HALF_FLOAT&&(et=s.RG16F),at===s.UNSIGNED_BYTE&&(et=s.RG8)),T===s.RG_INTEGER&&(at===s.UNSIGNED_BYTE&&(et=s.RG8UI),at===s.UNSIGNED_SHORT&&(et=s.RG16UI),at===s.UNSIGNED_INT&&(et=s.RG32UI),at===s.BYTE&&(et=s.RG8I),at===s.SHORT&&(et=s.RG16I),at===s.INT&&(et=s.RG32I)),T===s.RGB_INTEGER&&(at===s.UNSIGNED_BYTE&&(et=s.RGB8UI),at===s.UNSIGNED_SHORT&&(et=s.RGB16UI),at===s.UNSIGNED_INT&&(et=s.RGB32UI),at===s.BYTE&&(et=s.RGB8I),at===s.SHORT&&(et=s.RGB16I),at===s.INT&&(et=s.RGB32I)),T===s.RGBA_INTEGER&&(at===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),at===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),at===s.UNSIGNED_INT&&(et=s.RGBA32UI),at===s.BYTE&&(et=s.RGBA8I),at===s.SHORT&&(et=s.RGBA16I),at===s.INT&&(et=s.RGBA32I)),T===s.RGB&&at===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),T===s.RGBA){const Zt=Mt?sf:Ze.getTransfer(mt);at===s.FLOAT&&(et=s.RGBA32F),at===s.HALF_FLOAT&&(et=s.RGBA16F),at===s.UNSIGNED_BYTE&&(et=Zt===un?s.SRGB8_ALPHA8:s.RGBA8),at===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),at===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function D(N,T){let at;return N?T===null||T===Gs||T===Jo?at=s.DEPTH24_STENCIL8:T===qa?at=s.DEPTH32F_STENCIL8:T===pc&&(at=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gs||T===Jo?at=s.DEPTH_COMPONENT24:T===qa?at=s.DEPTH_COMPONENT32F:T===pc&&(at=s.DEPTH_COMPONENT16),at}function k(N,T){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==ra&&N.minFilter!==Vi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function L(N){const T=N.target;T.removeEventListener("dispose",L),G(T),T.isVideoTexture&&g.delete(T)}function U(N){const T=N.target;T.removeEventListener("dispose",U),w(T)}function G(N){const T=r.get(N);if(T.__webglInit===void 0)return;const at=N.source,mt=y.get(at);if(mt){const Mt=mt[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&C(N),Object.keys(mt).length===0&&y.delete(at)}r.remove(N)}function C(N){const T=r.get(N);s.deleteTexture(T.__webglTexture);const at=N.source,mt=y.get(at);delete mt[T.__cacheKey],d.memory.textures--}function w(N){const T=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let Mt=0;Mt<T.__webglFramebuffer[mt].length;Mt++)s.deleteFramebuffer(T.__webglFramebuffer[mt][Mt]);else s.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)s.deleteFramebuffer(T.__webglFramebuffer[mt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const at=N.textures;for(let mt=0,Mt=at.length;mt<Mt;mt++){const et=r.get(at[mt]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),d.memory.textures--),r.remove(at[mt])}r.remove(N)}let H=0;function B(){H=0}function K(){const N=H;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),H+=1,N}function ft(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function gt(N,T){const at=r.get(N);if(N.isVideoTexture&&te(N),N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){const mt=N.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(at,N,T);return}}i.bindTexture(s.TEXTURE_2D,at.__webglTexture,s.TEXTURE0+T)}function I(N,T){const at=r.get(N);if(N.version>0&&at.__version!==N.version){Q(at,N,T);return}i.bindTexture(s.TEXTURE_2D_ARRAY,at.__webglTexture,s.TEXTURE0+T)}function Y(N,T){const at=r.get(N);if(N.version>0&&at.__version!==N.version){Q(at,N,T);return}i.bindTexture(s.TEXTURE_3D,at.__webglTexture,s.TEXTURE0+T)}function $(N,T){const at=r.get(N);if(N.version>0&&at.__version!==N.version){ht(at,N,T);return}i.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture,s.TEXTURE0+T)}const St={[dc]:s.REPEAT,[Oa]:s.CLAMP_TO_EDGE,[ip]:s.MIRRORED_REPEAT},Tt={[ra]:s.NEAREST,[vM]:s.NEAREST_MIPMAP_NEAREST,[bu]:s.NEAREST_MIPMAP_LINEAR,[Vi]:s.LINEAR,[fd]:s.LINEAR_MIPMAP_NEAREST,[Sr]:s.LINEAR_MIPMAP_LINEAR},z={[MM]:s.NEVER,[RM]:s.ALWAYS,[EM]:s.LESS,[xx]:s.LEQUAL,[bM]:s.EQUAL,[wM]:s.GEQUAL,[TM]:s.GREATER,[AM]:s.NOTEQUAL};function rt(N,T){if(T.type===qa&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Vi||T.magFilter===fd||T.magFilter===bu||T.magFilter===Sr||T.minFilter===Vi||T.minFilter===fd||T.minFilter===bu||T.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,St[T.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,St[T.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,St[T.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Tt[T.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ra||T.minFilter!==bu&&T.minFilter!==Sr||T.type===qa&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function yt(N,T){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",L));const mt=T.source;let Mt=y.get(mt);Mt===void 0&&(Mt={},y.set(mt,Mt));const et=ft(T);if(et!==N.__cacheKey){Mt[et]===void 0&&(Mt[et]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,at=!0),Mt[et].usedTimes++;const Zt=Mt[N.__cacheKey];Zt!==void 0&&(Mt[N.__cacheKey].usedTimes--,Zt.usedTimes===0&&C(T)),N.__cacheKey=et,N.__webglTexture=Mt[et].texture}return at}function Q(N,T,at){let mt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=s.TEXTURE_3D);const Mt=yt(N,T),et=T.source;i.bindTexture(mt,N.__webglTexture,s.TEXTURE0+at);const Zt=r.get(et);if(et.version!==Zt.__version||Mt===!0){i.activeTexture(s.TEXTURE0+at);const Ct=Ze.getPrimaries(Ze.workingColorSpace),Ft=T.colorSpace===xr?null:Ze.getPrimaries(T.colorSpace),ye=T.colorSpace===xr||Ct===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let bt=A(T.image,!1,l.maxTextureSize);bt=je(T,bt);const It=c.convert(T.format,T.colorSpace),$t=c.convert(T.type);let Yt=O(T.internalFormat,It,$t,T.colorSpace,T.isVideoTexture);rt(mt,T);let Nt;const ae=T.mipmaps,he=T.isVideoTexture!==!0,en=Zt.__version===void 0||Mt===!0,X=et.dataReady,Dt=k(T,bt);if(T.isDepthTexture)Yt=D(T.format===$o,T.type),en&&(he?i.texStorage2D(s.TEXTURE_2D,1,Yt,bt.width,bt.height):i.texImage2D(s.TEXTURE_2D,0,Yt,bt.width,bt.height,0,It,$t,null));else if(T.isDataTexture)if(ae.length>0){he&&en&&i.texStorage2D(s.TEXTURE_2D,Dt,Yt,ae[0].width,ae[0].height);for(let ut=0,xt=ae.length;ut<xt;ut++)Nt=ae[ut],he?X&&i.texSubImage2D(s.TEXTURE_2D,ut,0,0,Nt.width,Nt.height,It,$t,Nt.data):i.texImage2D(s.TEXTURE_2D,ut,Yt,Nt.width,Nt.height,0,It,$t,Nt.data);T.generateMipmaps=!1}else he?(en&&i.texStorage2D(s.TEXTURE_2D,Dt,Yt,bt.width,bt.height),X&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,bt.width,bt.height,It,$t,bt.data)):i.texImage2D(s.TEXTURE_2D,0,Yt,bt.width,bt.height,0,It,$t,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&en&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Yt,ae[0].width,ae[0].height,bt.depth);for(let ut=0,xt=ae.length;ut<xt;ut++)if(Nt=ae[ut],T.format!==aa)if(It!==null)if(he){if(X)if(T.layerUpdates.size>0){const Ut=C_(Nt.width,Nt.height,T.format,T.type);for(const Lt of T.layerUpdates){const oe=Nt.data.subarray(Lt*Ut/Nt.data.BYTES_PER_ELEMENT,(Lt+1)*Ut/Nt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,Lt,Nt.width,Nt.height,1,It,oe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,Nt.width,Nt.height,bt.depth,It,Nt.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,Yt,Nt.width,Nt.height,bt.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?X&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,Nt.width,Nt.height,bt.depth,It,$t,Nt.data):i.texImage3D(s.TEXTURE_2D_ARRAY,ut,Yt,Nt.width,Nt.height,bt.depth,0,It,$t,Nt.data)}else{he&&en&&i.texStorage2D(s.TEXTURE_2D,Dt,Yt,ae[0].width,ae[0].height);for(let ut=0,xt=ae.length;ut<xt;ut++)Nt=ae[ut],T.format!==aa?It!==null?he?X&&i.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,Nt.width,Nt.height,It,Nt.data):i.compressedTexImage2D(s.TEXTURE_2D,ut,Yt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?X&&i.texSubImage2D(s.TEXTURE_2D,ut,0,0,Nt.width,Nt.height,It,$t,Nt.data):i.texImage2D(s.TEXTURE_2D,ut,Yt,Nt.width,Nt.height,0,It,$t,Nt.data)}else if(T.isDataArrayTexture)if(he){if(en&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Yt,bt.width,bt.height,bt.depth),X)if(T.layerUpdates.size>0){const ut=C_(bt.width,bt.height,T.format,T.type);for(const xt of T.layerUpdates){const Ut=bt.data.subarray(xt*ut/bt.data.BYTES_PER_ELEMENT,(xt+1)*ut/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xt,bt.width,bt.height,1,It,$t,Ut)}T.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,It,$t,bt.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Yt,bt.width,bt.height,bt.depth,0,It,$t,bt.data);else if(T.isData3DTexture)he?(en&&i.texStorage3D(s.TEXTURE_3D,Dt,Yt,bt.width,bt.height,bt.depth),X&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,It,$t,bt.data)):i.texImage3D(s.TEXTURE_3D,0,Yt,bt.width,bt.height,bt.depth,0,It,$t,bt.data);else if(T.isFramebufferTexture){if(en)if(he)i.texStorage2D(s.TEXTURE_2D,Dt,Yt,bt.width,bt.height);else{let ut=bt.width,xt=bt.height;for(let Ut=0;Ut<Dt;Ut++)i.texImage2D(s.TEXTURE_2D,Ut,Yt,ut,xt,0,It,$t,null),ut>>=1,xt>>=1}}else if(ae.length>0){if(he&&en){const ut=Jt(ae[0]);i.texStorage2D(s.TEXTURE_2D,Dt,Yt,ut.width,ut.height)}for(let ut=0,xt=ae.length;ut<xt;ut++)Nt=ae[ut],he?X&&i.texSubImage2D(s.TEXTURE_2D,ut,0,0,It,$t,Nt):i.texImage2D(s.TEXTURE_2D,ut,Yt,It,$t,Nt);T.generateMipmaps=!1}else if(he){if(en){const ut=Jt(bt);i.texStorage2D(s.TEXTURE_2D,Dt,Yt,ut.width,ut.height)}X&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,It,$t,bt)}else i.texImage2D(s.TEXTURE_2D,0,Yt,It,$t,bt);S(T)&&_(mt),Zt.__version=et.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ht(N,T,at){if(T.image.length!==6)return;const mt=yt(N,T),Mt=T.source;i.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+at);const et=r.get(Mt);if(Mt.version!==et.__version||mt===!0){i.activeTexture(s.TEXTURE0+at);const Zt=Ze.getPrimaries(Ze.workingColorSpace),Ct=T.colorSpace===xr?null:Ze.getPrimaries(T.colorSpace),Ft=T.colorSpace===xr||Zt===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const ye=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,It=[];for(let xt=0;xt<6;xt++)!ye&&!bt?It[xt]=A(T.image[xt],!0,l.maxCubemapSize):It[xt]=bt?T.image[xt].image:T.image[xt],It[xt]=je(T,It[xt]);const $t=It[0],Yt=c.convert(T.format,T.colorSpace),Nt=c.convert(T.type),ae=O(T.internalFormat,Yt,Nt,T.colorSpace),he=T.isVideoTexture!==!0,en=et.__version===void 0||mt===!0,X=Mt.dataReady;let Dt=k(T,$t);rt(s.TEXTURE_CUBE_MAP,T);let ut;if(ye){he&&en&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,ae,$t.width,$t.height);for(let xt=0;xt<6;xt++){ut=It[xt].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){const Lt=ut[Ut];T.format!==aa?Yt!==null?he?X&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut,0,0,Lt.width,Lt.height,Yt,Lt.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut,ae,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?X&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut,0,0,Lt.width,Lt.height,Yt,Nt,Lt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut,ae,Lt.width,Lt.height,0,Yt,Nt,Lt.data)}}}else{if(ut=T.mipmaps,he&&en){ut.length>0&&Dt++;const xt=Jt(It[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,ae,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){he?X&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,It[xt].width,It[xt].height,Yt,Nt,It[xt].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ae,It[xt].width,It[xt].height,0,Yt,Nt,It[xt].data);for(let Ut=0;Ut<ut.length;Ut++){const oe=ut[Ut].image[xt].image;he?X&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut+1,0,0,oe.width,oe.height,Yt,Nt,oe.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut+1,ae,oe.width,oe.height,0,Yt,Nt,oe.data)}}else{he?X&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Yt,Nt,It[xt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ae,Yt,Nt,It[xt]);for(let Ut=0;Ut<ut.length;Ut++){const Lt=ut[Ut];he?X&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut+1,0,0,Yt,Nt,Lt.image[xt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ut+1,ae,Yt,Nt,Lt.image[xt])}}}S(T)&&_(s.TEXTURE_CUBE_MAP),et.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Et(N,T,at,mt,Mt,et){const Zt=c.convert(at.format,at.colorSpace),Ct=c.convert(at.type),Ft=O(at.internalFormat,Zt,Ct,at.colorSpace),ye=r.get(T),bt=r.get(at);if(bt.__renderTarget=T,!ye.__hasExternalTextures){const It=Math.max(1,T.width>>et),$t=Math.max(1,T.height>>et);Mt===s.TEXTURE_3D||Mt===s.TEXTURE_2D_ARRAY?i.texImage3D(Mt,et,Ft,It,$t,T.depth,0,Zt,Ct,null):i.texImage2D(Mt,et,Ft,It,$t,0,Zt,Ct,null)}i.bindFramebuffer(s.FRAMEBUFFER,N),Ce(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,Mt,bt.__webglTexture,0,Ee(T)):(Mt===s.TEXTURE_2D||Mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,Mt,bt.__webglTexture,et),i.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(N,T,at){if(s.bindRenderbuffer(s.RENDERBUFFER,N),T.depthBuffer){const mt=T.depthTexture,Mt=mt&&mt.isDepthTexture?mt.type:null,et=D(T.stencilBuffer,Mt),Zt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=Ee(T);Ce(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct,et,T.width,T.height):at?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,et,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,et,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Zt,s.RENDERBUFFER,N)}else{const mt=T.textures;for(let Mt=0;Mt<mt.length;Mt++){const et=mt[Mt],Zt=c.convert(et.format,et.colorSpace),Ct=c.convert(et.type),Ft=O(et.internalFormat,Zt,Ct,et.colorSpace),ye=Ee(T);at&&Ce(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,Ft,T.width,T.height):Ce(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,Ft,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ft,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(s.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=r.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),gt(T.depthTexture,0);const Mt=mt.__webglTexture,et=Ee(T);if(T.depthTexture.format===qo)Ce(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Mt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===$o)Ce(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Mt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Gt(N){const T=r.get(N),at=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const mt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",Mt)};mt.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=mt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Pt(T.__webglFramebuffer,N)}else if(at){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=s.createRenderbuffer(),pt(T.__webglDepthbuffer[mt],N,!1);else{const Mt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,et)}}else if(i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),pt(T.__webglDepthbuffer,N,!1);else{const mt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,Mt)}i.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(N,T,at){const mt=r.get(N);T!==void 0&&Et(mt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),at!==void 0&&Gt(N)}function Ke(N){const T=N.texture,at=r.get(N),mt=r.get(T);N.addEventListener("dispose",U);const Mt=N.textures,et=N.isWebGLCubeRenderTarget===!0,Zt=Mt.length>1;if(Zt||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=T.version,d.memory.textures++),et){at.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer[Ct]=[];for(let Ft=0;Ft<T.mipmaps.length;Ft++)at.__webglFramebuffer[Ct][Ft]=s.createFramebuffer()}else at.__webglFramebuffer[Ct]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)at.__webglFramebuffer[Ct]=s.createFramebuffer()}else at.__webglFramebuffer=s.createFramebuffer();if(Zt)for(let Ct=0,Ft=Mt.length;Ct<Ft;Ct++){const ye=r.get(Mt[Ct]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),d.memory.textures++)}if(N.samples>0&&Ce(N)===!1){at.__webglMultisampledFramebuffer=s.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ct=0;Ct<Mt.length;Ct++){const Ft=Mt[Ct];at.__webglColorRenderbuffer[Ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,at.__webglColorRenderbuffer[Ct]);const ye=c.convert(Ft.format,Ft.colorSpace),bt=c.convert(Ft.type),It=O(Ft.internalFormat,ye,bt,Ft.colorSpace,N.isXRRenderTarget===!0),$t=Ee(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,$t,It,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,at.__webglColorRenderbuffer[Ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=s.createRenderbuffer(),pt(at.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){i.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),rt(s.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)Et(at.__webglFramebuffer[Ct][Ft],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ft);else Et(at.__webglFramebuffer[Ct],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);S(T)&&_(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let Ct=0,Ft=Mt.length;Ct<Ft;Ct++){const ye=Mt[Ct],bt=r.get(ye);i.bindTexture(s.TEXTURE_2D,bt.__webglTexture),rt(s.TEXTURE_2D,ye),Et(at.__webglFramebuffer,N,ye,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,0),S(ye)&&_(s.TEXTURE_2D)}i.unbindTexture()}else{let Ct=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ct=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Ct,mt.__webglTexture),rt(Ct,T),T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)Et(at.__webglFramebuffer[Ft],N,T,s.COLOR_ATTACHMENT0,Ct,Ft);else Et(at.__webglFramebuffer,N,T,s.COLOR_ATTACHMENT0,Ct,0);S(T)&&_(Ct),i.unbindTexture()}N.depthBuffer&&Gt(N)}function fe(N){const T=N.textures;for(let at=0,mt=T.length;at<mt;at++){const Mt=T[at];if(S(Mt)){const et=P(N),Zt=r.get(Mt).__webglTexture;i.bindTexture(et,Zt),_(et),i.unbindTexture()}}}const tn=[],Z=[];function Kn(N){if(N.samples>0){if(Ce(N)===!1){const T=N.textures,at=N.width,mt=N.height;let Mt=s.COLOR_BUFFER_BIT;const et=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Zt=r.get(N),Ct=T.length>1;if(Ct)for(let Ft=0;Ft<T.length;Ft++)i.bindFramebuffer(s.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Ft=0;Ft<T.length;Ft++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Mt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Mt|=s.STENCIL_BUFFER_BIT)),Ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Zt.__webglColorRenderbuffer[Ft]);const ye=r.get(T[Ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ye,0)}s.blitFramebuffer(0,0,at,mt,0,0,at,mt,Mt,s.NEAREST),p===!0&&(tn.length=0,Z.length=0,tn.push(s.COLOR_ATTACHMENT0+Ft),N.depthBuffer&&N.resolveDepthBuffer===!1&&(tn.push(et),Z.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tn))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ct)for(let Ft=0;Ft<T.length;Ft++){i.bindFramebuffer(s.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,Zt.__webglColorRenderbuffer[Ft]);const ye=r.get(T[Ft]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,ye,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const T=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ee(N){return Math.min(l.maxSamples,N.samples)}function Ce(N){const T=r.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function te(N){const T=d.render.frame;g.get(N)!==T&&(g.set(N,T),N.update())}function je(N,T){const at=N.colorSpace,mt=N.format,Mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||at!==al&&at!==xr&&(Ze.getTransfer(at)===un?(mt!==aa||Mt!==wr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),T}function Jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=K,this.resetTextureUnits=B,this.setTexture2D=gt,this.setTexture2DArray=I,this.setTexture3D=Y,this.setTextureCube=$,this.rebindTextures=ue,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Kn,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Ce}function J2(s,t){function i(r,l=xr){let c;const d=Ze.getTransfer(l);if(r===wr)return s.UNSIGNED_BYTE;if(r===Hp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Gp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===fx)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===cx)return s.BYTE;if(r===ux)return s.SHORT;if(r===pc)return s.UNSIGNED_SHORT;if(r===Fp)return s.INT;if(r===Gs)return s.UNSIGNED_INT;if(r===qa)return s.FLOAT;if(r===il)return s.HALF_FLOAT;if(r===hx)return s.ALPHA;if(r===dx)return s.RGB;if(r===aa)return s.RGBA;if(r===px)return s.LUMINANCE;if(r===mx)return s.LUMINANCE_ALPHA;if(r===qo)return s.DEPTH_COMPONENT;if(r===$o)return s.DEPTH_STENCIL;if(r===gx)return s.RED;if(r===Vp)return s.RED_INTEGER;if(r===vx)return s.RG;if(r===kp)return s.RG_INTEGER;if(r===Wp)return s.RGBA_INTEGER;if(r===Ku||r===Qu||r===Ju||r===$u)if(d===un)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Ku)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ju)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$u)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Ku)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ju)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$u)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ap||r===rp||r===sp||r===op)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===ap)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===rp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===op)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===lp||r===cp||r===up)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===lp||r===cp)return d===un?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===up)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===fp||r===hp||r===dp||r===pp||r===mp||r===gp||r===vp||r===_p||r===xp||r===yp||r===Sp||r===Mp||r===Ep||r===bp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===fp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===dp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===pp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===mp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_p)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Sp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Mp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ep)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bp)return d===un?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===tf||r===Tp||r===Ap)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===tf)return d===un?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Tp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ap)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===_x||r===wp||r===Rp||r===Cp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===tf)return c.COMPRESSED_RED_RGTC1_EXT;if(r===wp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Jo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}class $2 extends ya{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class uc extends Ui{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tA={type:"move"};class Bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){d=!0;for(const A of t.hand.values()){const S=i.getJointPose(A,r),_=this._getHandJoint(m,A);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],y=g.position.distanceTo(v.position),M=.02,E=.005;m.inputState.pinching&&y>M+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&y<=M-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(tA)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new uc;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const eA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nA=`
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

}`;class iA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,r){if(this.texture===null){const l=new pi,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new jn({vertexShader:eA,fragmentShader:nA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Zn(new el(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aA extends rl{constructor(t,i){super();const r=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,g=null,v=null,y=null,M=null,E=null;const A=new iA,S=i.getContextAttributes();let _=null,P=null;const O=[],D=[],k=new Fe;let L=null;const U=new ya;U.viewport=new fn;const G=new ya;G.viewport=new fn;const C=[U,G],w=new $2;let H=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ht=O[Q];return ht===void 0&&(ht=new Bd,O[Q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Q){let ht=O[Q];return ht===void 0&&(ht=new Bd,O[Q]=ht),ht.getGripSpace()},this.getHand=function(Q){let ht=O[Q];return ht===void 0&&(ht=new Bd,O[Q]=ht),ht.getHandSpace()};function K(Q){const ht=D.indexOf(Q.inputSource);if(ht===-1)return;const Et=O[ht];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,m||d),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function ft(){l.removeEventListener("select",K),l.removeEventListener("selectstart",K),l.removeEventListener("selectend",K),l.removeEventListener("squeeze",K),l.removeEventListener("squeezestart",K),l.removeEventListener("squeezeend",K),l.removeEventListener("end",ft),l.removeEventListener("inputsourceschange",gt);for(let Q=0;Q<O.length;Q++){const ht=D[Q];ht!==null&&(D[Q]=null,O[Q].disconnect(ht))}H=null,B=null,A.reset(),t.setRenderTarget(_),M=null,y=null,v=null,l=null,P=null,yt.stop(),r.isPresenting=!1,t.setPixelRatio(L),t.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){c=Q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){h=Q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(Q){m=Q},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(Q){if(l=Q,l!==null){if(_=t.getRenderTarget(),l.addEventListener("select",K),l.addEventListener("selectstart",K),l.addEventListener("selectend",K),l.addEventListener("squeeze",K),l.addEventListener("squeezestart",K),l.addEventListener("squeezeend",K),l.addEventListener("end",ft),l.addEventListener("inputsourceschange",gt),S.xrCompatible!==!0&&await i.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(k),l.renderState.layers===void 0){const ht={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,ht),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new Rr(M.framebufferWidth,M.framebufferHeight,{format:aa,type:wr,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil})}else{let ht=null,Et=null,pt=null;S.depth&&(pt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ht=S.stencil?$o:qo,Et=S.stencil?Jo:Gs);const Pt={colorFormat:i.RGBA8,depthFormat:pt,scaleFactor:c};v=new XRWebGLBinding(l,i),y=v.createProjectionLayer(Pt),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),P=new Rr(y.textureWidth,y.textureHeight,{format:aa,type:wr,depthTexture:new Lx(y.textureWidth,y.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),yt.setContext(l),yt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function gt(Q){for(let ht=0;ht<Q.removed.length;ht++){const Et=Q.removed[ht],pt=D.indexOf(Et);pt>=0&&(D[pt]=null,O[pt].disconnect(Et))}for(let ht=0;ht<Q.added.length;ht++){const Et=Q.added[ht];let pt=D.indexOf(Et);if(pt===-1){for(let Gt=0;Gt<O.length;Gt++)if(Gt>=D.length){D.push(Et),pt=Gt;break}else if(D[Gt]===null){D[Gt]=Et,pt=Gt;break}if(pt===-1)break}const Pt=O[pt];Pt&&Pt.connect(Et)}}const I=new W,Y=new W;function $(Q,ht,Et){I.setFromMatrixPosition(ht.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);const pt=I.distanceTo(Y),Pt=ht.projectionMatrix.elements,Gt=Et.projectionMatrix.elements,ue=Pt[14]/(Pt[10]-1),Ke=Pt[14]/(Pt[10]+1),fe=(Pt[9]+1)/Pt[5],tn=(Pt[9]-1)/Pt[5],Z=(Pt[8]-1)/Pt[0],Kn=(Gt[8]+1)/Gt[0],Ee=ue*Z,Ce=ue*Kn,te=pt/(-Z+Kn),je=te*-Z;if(ht.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(je),Q.translateZ(te),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Pt[10]===-1)Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Jt=ue+te,N=Ke+te,T=Ee-je,at=Ce+(pt-je),mt=fe*Ke/N*Jt,Mt=tn*Ke/N*Jt;Q.projectionMatrix.makePerspective(T,at,mt,Mt,Jt,N),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function St(Q,ht){ht===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ht.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(l===null)return;let ht=Q.near,Et=Q.far;A.texture!==null&&(A.depthNear>0&&(ht=A.depthNear),A.depthFar>0&&(Et=A.depthFar)),w.near=G.near=U.near=ht,w.far=G.far=U.far=Et,(H!==w.near||B!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,B=w.far),U.layers.mask=Q.layers.mask|2,G.layers.mask=Q.layers.mask|4,w.layers.mask=U.layers.mask|G.layers.mask;const pt=Q.parent,Pt=w.cameras;St(w,pt);for(let Gt=0;Gt<Pt.length;Gt++)St(Pt[Gt],pt);Pt.length===2?$(w,U,G):w.projectionMatrix.copy(U.projectionMatrix),Tt(Q,w,pt)};function Tt(Q,ht,Et){Et===null?Q.matrix.copy(ht.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ht.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=mc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(Q){p=Q,y!==null&&(y.fixedFoveation=Q),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Q)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(w)};let z=null;function rt(Q,ht){if(g=ht.getViewerPose(m||d),E=ht,g!==null){const Et=g.views;M!==null&&(t.setRenderTargetFramebuffer(P,M.framebuffer),t.setRenderTarget(P));let pt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,pt=!0);for(let Gt=0;Gt<Et.length;Gt++){const ue=Et[Gt];let Ke=null;if(M!==null)Ke=M.getViewport(ue);else{const tn=v.getViewSubImage(y,ue);Ke=tn.viewport,Gt===0&&(t.setRenderTargetTextures(P,tn.colorTexture,y.ignoreDepthValues?void 0:tn.depthStencilTexture),t.setRenderTarget(P))}let fe=C[Gt];fe===void 0&&(fe=new ya,fe.layers.enable(Gt),fe.viewport=new fn,C[Gt]=fe),fe.matrix.fromArray(ue.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ue.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Gt===0&&(w.matrix.copy(fe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),pt===!0&&w.cameras.push(fe)}const Pt=l.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Gt=v.getDepthInformation(Et[0]);Gt&&Gt.isValid&&Gt.texture&&A.init(t,Gt,l.renderState)}}for(let Et=0;Et<O.length;Et++){const pt=D[Et],Pt=O[Et];pt!==null&&Pt!==void 0&&Pt.update(pt,ht,m||d)}z&&z(Q,ht),ht.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ht}),E=null}const yt=new Ux;yt.setAnimationLoop(rt),this.setAnimationLoop=function(Q){z=Q},this.dispose=function(){}}}const Us=new Cr,rA=new Rn;function sA(s,t){function i(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,wx(s)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function l(S,_,P,O,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(S,_):_.isMeshToonMaterial?(c(S,_),v(S,_)):_.isMeshPhongMaterial?(c(S,_),g(S,_)):_.isMeshStandardMaterial?(c(S,_),y(S,_),_.isMeshPhysicalMaterial&&M(S,_,D)):_.isMeshMatcapMaterial?(c(S,_),E(S,_)):_.isMeshDepthMaterial?c(S,_):_.isMeshDistanceMaterial?(c(S,_),A(S,_)):_.isMeshNormalMaterial?c(S,_):_.isLineBasicMaterial?(d(S,_),_.isLineDashedMaterial&&h(S,_)):_.isPointsMaterial?p(S,_,P,O):_.isSpriteMaterial?m(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,i(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===ni&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,i(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===ni&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,i(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,i(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const P=t.get(_),O=P.envMap,D=P.envMapRotation;O&&(S.envMap.value=O,Us.copy(D),Us.x*=-1,Us.y*=-1,Us.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),S.envMapRotation.value.setFromMatrix4(rA.makeRotationFromEuler(Us)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,S.aoMapTransform))}function d(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform))}function h(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function p(S,_,P,O){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*P,S.scale.value=O*.5,_.map&&(S.map.value=_.map,i(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function m(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function g(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function v(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function y(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function M(S,_,P){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ni&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,_){_.matcap&&(S.matcap.value=_.matcap)}function A(S,_){const P=t.get(_).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function oA(s,t,i,r){let l={},c={},d=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,O){const D=O.program;r.uniformBlockBinding(P,D)}function m(P,O){let D=l[P.id];D===void 0&&(E(P),D=g(P),l[P.id]=D,P.addEventListener("dispose",S));const k=O.program;r.updateUBOMapping(P,k);const L=t.render.frame;c[P.id]!==L&&(y(P),c[P.id]=L)}function g(P){const O=v();P.__bindingPointIndex=O;const D=s.createBuffer(),k=P.__size,L=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,k,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,O,D),D}function v(){for(let P=0;P<h;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(P){const O=l[P.id],D=P.uniforms,k=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,O);for(let L=0,U=D.length;L<U;L++){const G=Array.isArray(D[L])?D[L]:[D[L]];for(let C=0,w=G.length;C<w;C++){const H=G[C];if(M(H,L,C,k)===!0){const B=H.__offset,K=Array.isArray(H.value)?H.value:[H.value];let ft=0;for(let gt=0;gt<K.length;gt++){const I=K[gt],Y=A(I);typeof I=="number"||typeof I=="boolean"?(H.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,B+ft,H.__data)):I.isMatrix3?(H.__data[0]=I.elements[0],H.__data[1]=I.elements[1],H.__data[2]=I.elements[2],H.__data[3]=0,H.__data[4]=I.elements[3],H.__data[5]=I.elements[4],H.__data[6]=I.elements[5],H.__data[7]=0,H.__data[8]=I.elements[6],H.__data[9]=I.elements[7],H.__data[10]=I.elements[8],H.__data[11]=0):(I.toArray(H.__data,ft),ft+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(P,O,D,k){const L=P.value,U=O+"_"+D;if(k[U]===void 0)return typeof L=="number"||typeof L=="boolean"?k[U]=L:k[U]=L.clone(),!0;{const G=k[U];if(typeof L=="number"||typeof L=="boolean"){if(G!==L)return k[U]=L,!0}else if(G.equals(L)===!1)return G.copy(L),!0}return!1}function E(P){const O=P.uniforms;let D=0;const k=16;for(let U=0,G=O.length;U<G;U++){const C=Array.isArray(O[U])?O[U]:[O[U]];for(let w=0,H=C.length;w<H;w++){const B=C[w],K=Array.isArray(B.value)?B.value:[B.value];for(let ft=0,gt=K.length;ft<gt;ft++){const I=K[ft],Y=A(I),$=D%k,St=$%Y.boundary,Tt=$+St;D+=St,Tt!==0&&k-Tt<Y.storage&&(D+=k-Tt),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=D,D+=Y.storage}}}const L=D%k;return L>0&&(D+=k-L),P.__size=D,P.__cache={},this}function A(P){const O={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(O.boundary=4,O.storage=4):P.isVector2?(O.boundary=8,O.storage=8):P.isVector3||P.isColor?(O.boundary=16,O.storage=12):P.isVector4?(O.boundary=16,O.storage=16):P.isMatrix3?(O.boundary=48,O.storage=48):P.isMatrix4?(O.boundary=64,O.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),O}function S(P){const O=P.target;O.removeEventListener("dispose",S);const D=d.indexOf(O.__bindingPointIndex);d.splice(D,1),s.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function _(){for(const P in l)s.deleteBuffer(l[P]);d=[],l={},c={}}return{bind:p,update:m,dispose:_}}class lA{constructor(t={}){const{canvas:i=XM(),context:r=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const E=new Uint32Array(4),A=new Int32Array(4);let S=null,_=null;const P=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yi,this.toneMapping=Er,this.toneMappingExposure=1;const D=this;let k=!1,L=0,U=0,G=null,C=-1,w=null;const H=new fn,B=new fn;let K=null;const ft=new Be(0);let gt=0,I=i.width,Y=i.height,$=1,St=null,Tt=null;const z=new fn(0,0,I,Y),rt=new fn(0,0,I,Y);let yt=!1;const Q=new Dx;let ht=!1,Et=!1;const pt=new Rn,Pt=new Rn,Gt=new W,ue=new fn,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function tn(){return G===null?$:1}let Z=r;function Kn(R,j){return i.getContext(R,j)}try{const R={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bp}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",Ut,!1),i.addEventListener("webglcontextcreationerror",Lt,!1),Z===null){const j="webgl2";if(Z=Kn(j,R),Z===null)throw Kn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ee,Ce,te,je,Jt,N,T,at,mt,Mt,et,Zt,Ct,Ft,ye,bt,It,$t,Yt,Nt,ae,he,en,X;function Dt(){Ee=new dT(Z),Ee.init(),he=new J2(Z,Ee),Ce=new sT(Z,Ee,t,he),te=new Z2(Z,Ee),Ce.reverseDepthBuffer&&y&&te.buffers.depth.setReversed(!0),je=new gT(Z),Jt=new O2,N=new Q2(Z,Ee,te,Jt,Ce,he,je),T=new lT(D),at=new hT(D),mt=new M1(Z),en=new aT(Z,mt),Mt=new pT(Z,mt,je,en),et=new _T(Z,Mt,mt,je),Yt=new vT(Z,Ce,N),bt=new oT(Jt),Zt=new N2(D,T,at,Ee,Ce,en,bt),Ct=new sA(D,Jt),Ft=new P2,ye=new V2(Ee),$t=new iT(D,T,at,te,et,M,p),It=new Y2(D,et,Ce),X=new oA(Z,je,Ce,te),Nt=new rT(Z,Ee,je),ae=new mT(Z,Ee,je),je.programs=Zt.programs,D.capabilities=Ce,D.extensions=Ee,D.properties=Jt,D.renderLists=Ft,D.shadowMap=It,D.state=te,D.info=je}Dt();const ut=new aA(D,Z);this.xr=ut,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const R=Ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(I,Y,!1))},this.getSize=function(R){return R.set(I,Y)},this.setSize=function(R,j,lt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=R,Y=j,i.width=Math.floor(R*$),i.height=Math.floor(j*$),lt===!0&&(i.style.width=R+"px",i.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(I*$,Y*$).floor()},this.setDrawingBufferSize=function(R,j,lt){I=R,Y=j,$=lt,i.width=Math.floor(R*lt),i.height=Math.floor(j*lt),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,j,lt,st){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,j,lt,st),te.viewport(H.copy(z).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,j,lt,st){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,j,lt,st),te.scissor(B.copy(rt).multiplyScalar($).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){te.setScissorTest(yt=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){Tt=R},this.getClearColor=function(R){return R.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(R=!0,j=!0,lt=!0){let st=0;if(R){let q=!1;if(G!==null){const At=G.texture.format;q=At===Wp||At===kp||At===Vp}if(q){const At=G.texture.type,wt=At===wr||At===Gs||At===pc||At===Jo||At===Hp||At===Gp,Rt=$t.getClearColor(),kt=$t.getClearAlpha(),re=Rt.r,ie=Rt.g,Vt=Rt.b;wt?(E[0]=re,E[1]=ie,E[2]=Vt,E[3]=kt,Z.clearBufferuiv(Z.COLOR,0,E)):(A[0]=re,A[1]=ie,A[2]=Vt,A[3]=kt,Z.clearBufferiv(Z.COLOR,0,A))}else st|=Z.COLOR_BUFFER_BIT}j&&(st|=Z.DEPTH_BUFFER_BIT),lt&&(st|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",Ut,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),Ft.dispose(),ye.dispose(),Jt.dispose(),T.dispose(),at.dispose(),et.dispose(),en.dispose(),X.dispose(),Zt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ma),ut.removeEventListener("sessionend",Ya),Jn.stop()};function xt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const R=je.autoReset,j=It.enabled,lt=It.autoUpdate,st=It.needsUpdate,q=It.type;Dt(),je.autoReset=R,It.enabled=j,It.autoUpdate=lt,It.needsUpdate=st,It.type=q}function Lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const j=R.target;j.removeEventListener("dispose",oe),mn(j)}function mn(R){gn(R),Jt.remove(R)}function gn(R){const j=Jt.get(R).programs;j!==void 0&&(j.forEach(function(lt){Zt.releaseProgram(lt)}),R.isShaderMaterial&&Zt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,lt,st,q,At){j===null&&(j=Ke);const wt=q.isMesh&&q.matrixWorld.determinant()<0,Rt=Oi(R,j,lt,st,q);te.setMaterial(st,wt);let kt=lt.index,re=1;if(st.wireframe===!0){if(kt=Mt.getWireframeAttribute(lt),kt===void 0)return;re=2}const ie=lt.drawRange,Vt=lt.attributes.position;let Ne=ie.start*re,Le=(ie.start+ie.count)*re;At!==null&&(Ne=Math.max(Ne,At.start*re),Le=Math.min(Le,(At.start+At.count)*re)),kt!==null?(Ne=Math.max(Ne,0),Le=Math.min(Le,kt.count)):Vt!=null&&(Ne=Math.max(Ne,0),Le=Math.min(Le,Vt.count));const zt=Le-Ne;if(zt<0||zt===1/0)return;en.setup(q,st,Rt,lt,kt);let ke,le=Nt;if(kt!==null&&(ke=mt.get(kt),le=ae,le.setIndex(ke)),q.isMesh)st.wireframe===!0?(te.setLineWidth(st.wireframeLinewidth*tn()),le.setMode(Z.LINES)):le.setMode(Z.TRIANGLES);else if(q.isLine){let Bt=st.linewidth;Bt===void 0&&(Bt=1),te.setLineWidth(Bt*tn()),q.isLineSegments?le.setMode(Z.LINES):q.isLineLoop?le.setMode(Z.LINE_LOOP):le.setMode(Z.LINE_STRIP)}else q.isPoints?le.setMode(Z.POINTS):q.isSprite&&le.setMode(Z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)le.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))le.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Bt=q._multiDrawStarts,dn=q._multiDrawCounts,ce=q._multiDrawCount,ri=kt?mt.get(kt).bytesPerElement:1,Xi=Jt.get(st).currentProgram.getUniforms();for(let Dn=0;Dn<ce;Dn++)Xi.setValue(Z,"_gl_DrawID",Dn),le.render(Bt[Dn]/ri,dn[Dn])}else if(q.isInstancedMesh)le.renderInstances(Ne,zt,q.count);else if(lt.isInstancedBufferGeometry){const Bt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,dn=Math.min(lt.instanceCount,Bt);le.renderInstances(Ne,zt,dn)}else le.render(Ne,zt)};function Ve(R,j,lt){R.transparent===!0&&R.side===Di&&R.forceSinglePass===!1?(R.side=ni,R.needsUpdate=!0,hn(R,j,lt),R.side=Ar,R.needsUpdate=!0,hn(R,j,lt),R.side=Di):hn(R,j,lt)}this.compile=function(R,j,lt=null){lt===null&&(lt=R),_=ye.get(lt),_.init(j),O.push(_),lt.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),R!==lt&&R.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights();const st=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const At=q.material;if(At)if(Array.isArray(At))for(let wt=0;wt<At.length;wt++){const Rt=At[wt];Ve(Rt,lt,q),st.add(Rt)}else Ve(At,lt,q),st.add(At)}),O.pop(),_=null,st},this.compileAsync=function(R,j,lt=null){const st=this.compile(R,j,lt);return new Promise(q=>{function At(){if(st.forEach(function(wt){Jt.get(wt).currentProgram.isReady()&&st.delete(wt)}),st.size===0){q(R);return}setTimeout(At,10)}Ee.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let In=null;function Qn(R){In&&In(R)}function Ma(){Jn.stop()}function Ya(){Jn.start()}const Jn=new Ux;Jn.setAnimationLoop(Qn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){In=R,ut.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},ut.addEventListener("sessionstart",Ma),ut.addEventListener("sessionend",Ya),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(j),j=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,j,G),_=ye.get(R,O.length),_.init(j),O.push(_),Pt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Q.setFromProjectionMatrix(Pt),Et=this.localClippingEnabled,ht=bt.init(this.clippingPlanes,Et),S=Ft.get(R,P.length),S.init(),P.push(S),ut.enabled===!0&&ut.isPresenting===!0){const At=D.xr.getDepthSensingMesh();At!==null&&za(At,j,-1/0,D.sortObjects)}za(R,j,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(St,Tt),fe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,fe&&$t.addToRenderList(S,R),this.info.render.frame++,ht===!0&&bt.beginShadows();const lt=_.state.shadowsArray;It.render(lt,R,j),ht===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,q=S.transmissive;if(_.setupLights(),j.isArrayCamera){const At=j.cameras;if(q.length>0)for(let wt=0,Rt=At.length;wt<Rt;wt++){const kt=At[wt];Pa(st,q,R,kt)}fe&&$t.render(R);for(let wt=0,Rt=At.length;wt<Rt;wt++){const kt=At[wt];Li(S,R,kt,kt.viewport)}}else q.length>0&&Pa(st,q,R,j),fe&&$t.render(R),Li(S,R,j);G!==null&&(N.updateMultisampleRenderTarget(G),N.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(D,R,j),en.resetDefaultState(),C=-1,w=null,O.pop(),O.length>0?(_=O[O.length-1],ht===!0&&bt.setGlobalState(D.clippingPlanes,_.state.camera)):_=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function za(R,j,lt,st){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){st&&ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pt);const wt=et.update(R),Rt=R.material;Rt.visible&&S.push(R,wt,Rt,lt,ue.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){const wt=et.update(R),Rt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ue.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ue.copy(wt.boundingSphere.center)),ue.applyMatrix4(R.matrixWorld).applyMatrix4(Pt)),Array.isArray(Rt)){const kt=wt.groups;for(let re=0,ie=kt.length;re<ie;re++){const Vt=kt[re],Ne=Rt[Vt.materialIndex];Ne&&Ne.visible&&S.push(R,wt,Ne,lt,ue.z,Vt)}}else Rt.visible&&S.push(R,wt,Rt,lt,ue.z,null)}}const At=R.children;for(let wt=0,Rt=At.length;wt<Rt;wt++)za(At[wt],j,lt,st)}function Li(R,j,lt,st){const q=R.opaque,At=R.transmissive,wt=R.transparent;_.setupLightsView(lt),ht===!0&&bt.setGlobalState(D.clippingPlanes,lt),st&&te.viewport(H.copy(st)),q.length>0&&Wi(q,j,lt),At.length>0&&Wi(At,j,lt),wt.length>0&&Wi(wt,j,lt),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Pa(R,j,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[st.id]===void 0&&(_.state.transmissionRenderTarget[st.id]=new Rr(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?il:wr,minFilter:Sr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const At=_.state.transmissionRenderTarget[st.id],wt=st.viewport||H;At.setSize(wt.z,wt.w);const Rt=D.getRenderTarget();D.setRenderTarget(At),D.getClearColor(ft),gt=D.getClearAlpha(),gt<1&&D.setClearColor(16777215,.5),D.clear(),fe&&$t.render(lt);const kt=D.toneMapping;D.toneMapping=Er;const re=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),_.setupLightsView(st),ht===!0&&bt.setGlobalState(D.clippingPlanes,st),Wi(R,lt,st),N.updateMultisampleRenderTarget(At),N.updateRenderTargetMipmap(At),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Vt=0,Ne=j.length;Vt<Ne;Vt++){const Le=j[Vt],zt=Le.object,ke=Le.geometry,le=Le.material,Bt=Le.group;if(le.side===Di&&zt.layers.test(st.layers)){const dn=le.side;le.side=ni,le.needsUpdate=!0,Ei(zt,lt,st,ke,le,Bt),le.side=dn,le.needsUpdate=!0,ie=!0}}ie===!0&&(N.updateMultisampleRenderTarget(At),N.updateRenderTargetMipmap(At))}D.setRenderTarget(Rt),D.setClearColor(ft,gt),re!==void 0&&(st.viewport=re),D.toneMapping=kt}function Wi(R,j,lt){const st=j.isScene===!0?j.overrideMaterial:null;for(let q=0,At=R.length;q<At;q++){const wt=R[q],Rt=wt.object,kt=wt.geometry,re=st===null?wt.material:st,ie=wt.group;Rt.layers.test(lt.layers)&&Ei(Rt,j,lt,kt,re,ie)}}function Ei(R,j,lt,st,q,At){R.onBeforeRender(D,j,lt,st,q,At),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(D,j,lt,st,R,At),q.transparent===!0&&q.side===Di&&q.forceSinglePass===!1?(q.side=ni,q.needsUpdate=!0,D.renderBufferDirect(lt,j,st,q,R,At),q.side=Ar,q.needsUpdate=!0,D.renderBufferDirect(lt,j,st,q,R,At),q.side=Di):D.renderBufferDirect(lt,j,st,q,R,At),R.onAfterRender(D,j,lt,st,q,At)}function hn(R,j,lt){j.isScene!==!0&&(j=Ke);const st=Jt.get(R),q=_.state.lights,At=_.state.shadowsArray,wt=q.state.version,Rt=Zt.getParameters(R,q.state,At,j,lt),kt=Zt.getProgramCacheKey(Rt);let re=st.programs;st.environment=R.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(R.isMeshStandardMaterial?at:T).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,re===void 0&&(R.addEventListener("dispose",oe),re=new Map,st.programs=re);let ie=re.get(kt);if(ie!==void 0){if(st.currentProgram===ie&&st.lightsStateVersion===wt)return Ni(R,Rt),ie}else Rt.uniforms=Zt.getUniforms(R),R.onBeforeCompile(Rt,D),ie=Zt.acquireProgram(Rt,kt),re.set(kt,ie),st.uniforms=Rt.uniforms;const Vt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=bt.uniform),Ni(R,Rt),st.needsLights=Vs(R),st.lightsStateVersion=wt,st.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.lightProbe.value=q.state.probe,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.directionalShadowMap.value=q.state.directionalShadowMap,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotShadowMap.value=q.state.spotShadowMap,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMap.value=q.state.pointShadowMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),st.currentProgram=ie,st.uniformsList=null,ie}function Cn(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=ef.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Ni(R,j){const lt=Jt.get(R);lt.outputColorSpace=j.outputColorSpace,lt.batching=j.batching,lt.batchingColor=j.batchingColor,lt.instancing=j.instancing,lt.instancingColor=j.instancingColor,lt.instancingMorph=j.instancingMorph,lt.skinning=j.skinning,lt.morphTargets=j.morphTargets,lt.morphNormals=j.morphNormals,lt.morphColors=j.morphColors,lt.morphTargetsCount=j.morphTargetsCount,lt.numClippingPlanes=j.numClippingPlanes,lt.numIntersection=j.numClipIntersection,lt.vertexAlphas=j.vertexAlphas,lt.vertexTangents=j.vertexTangents,lt.toneMapping=j.toneMapping}function Oi(R,j,lt,st,q){j.isScene!==!0&&(j=Ke),N.resetTextureUnits();const At=j.fog,wt=st.isMeshStandardMaterial?j.environment:null,Rt=G===null?D.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:al,kt=(st.isMeshStandardMaterial?at:T).get(st.envMap||wt),re=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ie=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Vt=!!lt.morphAttributes.position,Ne=!!lt.morphAttributes.normal,Le=!!lt.morphAttributes.color;let zt=Er;st.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(zt=D.toneMapping);const ke=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,le=ke!==void 0?ke.length:0,Bt=Jt.get(st),dn=_.state.lights;if(ht===!0&&(Et===!0||R!==w)){const _n=R===w&&st.id===C;bt.setState(st,R,_n)}let ce=!1;st.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==dn.state.version||Bt.outputColorSpace!==Rt||q.isBatchedMesh&&Bt.batching===!1||!q.isBatchedMesh&&Bt.batching===!0||q.isBatchedMesh&&Bt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Bt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Bt.instancing===!1||!q.isInstancedMesh&&Bt.instancing===!0||q.isSkinnedMesh&&Bt.skinning===!1||!q.isSkinnedMesh&&Bt.skinning===!0||q.isInstancedMesh&&Bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Bt.instancingMorph===!1&&q.morphTexture!==null||Bt.envMap!==kt||st.fog===!0&&Bt.fog!==At||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==bt.numPlanes||Bt.numIntersection!==bt.numIntersection)||Bt.vertexAlphas!==re||Bt.vertexTangents!==ie||Bt.morphTargets!==Vt||Bt.morphNormals!==Ne||Bt.morphColors!==Le||Bt.toneMapping!==zt||Bt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Bt.__version=st.version);let ri=Bt.currentProgram;ce===!0&&(ri=hn(st,j,q));let Xi=!1,Dn=!1,Ea=!1;const Oe=ri.getUniforms(),mi=Bt.uniforms;if(te.useProgram(ri.program)&&(Xi=!0,Dn=!0,Ea=!0),st.id!==C&&(C=st.id,Dn=!0),Xi||w!==R){te.buffers.depth.getReversed()?(pt.copy(R.projectionMatrix),YM(pt),jM(pt),Oe.setValue(Z,"projectionMatrix",pt)):Oe.setValue(Z,"projectionMatrix",R.projectionMatrix),Oe.setValue(Z,"viewMatrix",R.matrixWorldInverse);const zi=Oe.map.cameraPosition;zi!==void 0&&zi.setValue(Z,Gt.setFromMatrixPosition(R.matrixWorld)),Ce.logarithmicDepthBuffer&&Oe.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Oe.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Dn=!0,Ea=!0)}if(q.isSkinnedMesh){Oe.setOptional(Z,q,"bindMatrix"),Oe.setOptional(Z,q,"bindMatrixInverse");const _n=q.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Oe.setValue(Z,"boneTexture",_n.boneTexture,N))}q.isBatchedMesh&&(Oe.setOptional(Z,q,"batchingTexture"),Oe.setValue(Z,"batchingTexture",q._matricesTexture,N),Oe.setOptional(Z,q,"batchingIdTexture"),Oe.setValue(Z,"batchingIdTexture",q._indirectTexture,N),Oe.setOptional(Z,q,"batchingColorTexture"),q._colorsTexture!==null&&Oe.setValue(Z,"batchingColorTexture",q._colorsTexture,N));const Un=lt.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&Yt.update(q,lt,ri),(Dn||Bt.receiveShadow!==q.receiveShadow)&&(Bt.receiveShadow=q.receiveShadow,Oe.setValue(Z,"receiveShadow",q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(mi.envMap.value=kt,mi.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(mi.envMapIntensity.value=j.environmentIntensity),Dn&&(Oe.setValue(Z,"toneMappingExposure",D.toneMappingExposure),Bt.needsLights&&rs(mi,Ea),At&&st.fog===!0&&Ct.refreshFogUniforms(mi,At),Ct.refreshMaterialUniforms(mi,st,$,Y,_.state.transmissionRenderTarget[R.id]),ef.upload(Z,Cn(Bt),mi,N)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(ef.upload(Z,Cn(Bt),mi,N),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Oe.setValue(Z,"center",q.center),Oe.setValue(Z,"modelViewMatrix",q.modelViewMatrix),Oe.setValue(Z,"normalMatrix",q.normalMatrix),Oe.setValue(Z,"modelMatrix",q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const _n=st.uniformsGroups;for(let zi=0,Bn=_n.length;zi<Bn;zi++){const xn=_n[zi];X.update(xn,ri),X.bind(xn,ri)}}return ri}function rs(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Vs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,j,lt){Jt.get(R.texture).__webglTexture=j,Jt.get(R.depthTexture).__webglTexture=lt;const st=Jt.get(R);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=lt===void 0,st.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){const lt=Jt.get(R);lt.__webglFramebuffer=j,lt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,lt=0){G=R,L=j,U=lt;let st=!0,q=null,At=!1,wt=!1;if(R){const kt=Jt.get(R);if(kt.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(Z.FRAMEBUFFER,null),st=!1;else if(kt.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(kt.__hasExternalTextures)N.rebindTextures(R,Jt.get(R.texture).__webglTexture,Jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Vt=R.depthTexture;if(kt.__boundDepthTexture!==Vt){if(Vt!==null&&Jt.has(Vt)&&(R.width!==Vt.image.width||R.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const re=R.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(wt=!0);const ie=Jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[j])?q=ie[j][lt]:q=ie[j],At=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?q=Jt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?q=ie[lt]:q=ie,H.copy(R.viewport),B.copy(R.scissor),K=R.scissorTest}else H.copy(z).multiplyScalar($).floor(),B.copy(rt).multiplyScalar($).floor(),K=yt;if(te.bindFramebuffer(Z.FRAMEBUFFER,q)&&st&&te.drawBuffers(R,q),te.viewport(H),te.scissor(B),te.setScissorTest(K),At){const kt=Jt.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+j,kt.__webglTexture,lt)}else if(wt){const kt=Jt.get(R.texture),re=j||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,kt.__webglTexture,lt||0,re)}C=-1},this.readRenderTargetPixels=function(R,j,lt,st,q,At,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){te.bindFramebuffer(Z.FRAMEBUFFER,Rt);try{const kt=R.texture,re=kt.format,ie=kt.type;if(!Ce.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-st&&lt>=0&&lt<=R.height-q&&Z.readPixels(j,lt,st,q,he.convert(re),he.convert(ie),At)}finally{const kt=G!==null?Jt.get(G).__webglFramebuffer:null;te.bindFramebuffer(Z.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,j,lt,st,q,At,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){const kt=R.texture,re=kt.format,ie=kt.type;if(!Ce.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-st&&lt>=0&&lt<=R.height-q){te.bindFramebuffer(Z.FRAMEBUFFER,Rt);const Vt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Vt),Z.bufferData(Z.PIXEL_PACK_BUFFER,At.byteLength,Z.STREAM_READ),Z.readPixels(j,lt,st,q,he.convert(re),he.convert(ie),0);const Ne=G!==null?Jt.get(G).__webglFramebuffer:null;te.bindFramebuffer(Z.FRAMEBUFFER,Ne);const Le=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await qM(Z,Le,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Vt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,At),Z.deleteBuffer(Vt),Z.deleteSync(Le),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,lt=0){R.isTexture!==!0&&(lc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);const st=Math.pow(2,-lt),q=Math.floor(R.image.width*st),At=Math.floor(R.image.height*st),wt=j!==null?j.x:0,Rt=j!==null?j.y:0;N.setTexture2D(R,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,lt,0,0,wt,Rt,q,At),te.unbindTexture()},this.copyTextureToTexture=function(R,j,lt=null,st=null,q=0){R.isTexture!==!0&&(lc("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,R=arguments[1],j=arguments[2],q=arguments[3]||0,lt=null);let At,wt,Rt,kt,re,ie,Vt,Ne,Le;const zt=R.isCompressedTexture?R.mipmaps[q]:R.image;lt!==null?(At=lt.max.x-lt.min.x,wt=lt.max.y-lt.min.y,Rt=lt.isBox3?lt.max.z-lt.min.z:1,kt=lt.min.x,re=lt.min.y,ie=lt.isBox3?lt.min.z:0):(At=zt.width,wt=zt.height,Rt=zt.depth||1,kt=0,re=0,ie=0),st!==null?(Vt=st.x,Ne=st.y,Le=st.z):(Vt=0,Ne=0,Le=0);const ke=he.convert(j.format),le=he.convert(j.type);let Bt;j.isData3DTexture?(N.setTexture3D(j,0),Bt=Z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(N.setTexture2DArray(j,0),Bt=Z.TEXTURE_2D_ARRAY):(N.setTexture2D(j,0),Bt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,j.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,j.unpackAlignment);const dn=Z.getParameter(Z.UNPACK_ROW_LENGTH),ce=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),ri=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Xi=Z.getParameter(Z.UNPACK_SKIP_ROWS),Dn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,zt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,zt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,kt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,re),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,ie);const Ea=R.isDataArrayTexture||R.isData3DTexture,Oe=j.isDataArrayTexture||j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const mi=Jt.get(R),Un=Jt.get(j),_n=Jt.get(mi.__renderTarget),zi=Jt.get(Un.__renderTarget);te.bindFramebuffer(Z.READ_FRAMEBUFFER,_n.__webglFramebuffer),te.bindFramebuffer(Z.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Bn=0;Bn<Rt;Bn++)Ea&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.get(R).__webglTexture,q,ie+Bn),R.isDepthTexture?(Oe&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.get(j).__webglTexture,q,Le+Bn),Z.blitFramebuffer(kt,re,At,wt,Vt,Ne,At,wt,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):Oe?Z.copyTexSubImage3D(Bt,q,Vt,Ne,Le+Bn,kt,re,At,wt):Z.copyTexSubImage2D(Bt,q,Vt,Ne,Le+Bn,kt,re,At,wt);te.bindFramebuffer(Z.READ_FRAMEBUFFER,null),te.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Oe?R.isDataTexture||R.isData3DTexture?Z.texSubImage3D(Bt,q,Vt,Ne,Le,At,wt,Rt,ke,le,zt.data):j.isCompressedArrayTexture?Z.compressedTexSubImage3D(Bt,q,Vt,Ne,Le,At,wt,Rt,ke,zt.data):Z.texSubImage3D(Bt,q,Vt,Ne,Le,At,wt,Rt,ke,le,zt):R.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,q,Vt,Ne,At,wt,ke,le,zt.data):R.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,q,Vt,Ne,zt.width,zt.height,ke,zt.data):Z.texSubImage2D(Z.TEXTURE_2D,q,Vt,Ne,At,wt,ke,le,zt);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,dn),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ce),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,ri),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Xi),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Dn),q===0&&j.generateMipmaps&&Z.generateMipmap(Bt),te.unbindTexture()},this.copyTextureToTexture3D=function(R,j,lt=null,st=null,q=0){return R.isTexture!==!0&&(lc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,st=arguments[1]||null,R=arguments[2],j=arguments[3],q=arguments[4]||0),lc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,lt,st,q)},this.initRenderTarget=function(R){Jt.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),te.unbindTexture()},this.resetState=function(){L=0,U=0,G=null,te.reset(),en.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ze._getUnpackColorSpace()}}class D_ extends Ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class cA{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=Dp,this.updateRanges=[],this.version=0,this.uuid=br()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,r){t*=this.stride,r*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[r+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=br()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=br()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const wi=new W;class af{constructor(t,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)wi.fromBufferAttribute(this,i),wi.applyMatrix4(t),this.setXYZ(i,wi.x,wi.y,wi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)wi.fromBufferAttribute(this,i),wi.applyNormalMatrix(t),this.setXYZ(i,wi.x,wi.y,wi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)wi.fromBufferAttribute(this,i),wi.transformDirection(t),this.setXYZ(i,wi.x,wi.y,wi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Na(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=rn(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Na(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Na(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Na(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Na(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=rn(i,this.array),r=rn(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=rn(i,this.array),r=rn(r,this.array),l=rn(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=rn(i,this.array),r=rn(r,this.array),l=rn(l,this.array),c=rn(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new Mi(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new af(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ix extends ol{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Po;const tc=new W,Io=new W,Bo=new W,Fo=new Fe,ec=new Fe,Bx=new Rn,Xu=new W,nc=new W,qu=new W,U_=new Fe,Fd=new Fe,L_=new Fe;class uA extends Ui{constructor(t=new Ix){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new ki;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new cA(i,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new af(r,3,0,!1)),Po.setAttribute("uv",new af(r,2,3,!1))}this.geometry=Po,this.material=t,this.center=new Fe(.5,.5)}raycast(t,i){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),Bx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Bo.z);const r=this.material.rotation;let l,c;r!==0&&(c=Math.cos(r),l=Math.sin(r));const d=this.center;Yu(Xu.set(-.5,-.5,0),Bo,d,Io,l,c),Yu(nc.set(.5,-.5,0),Bo,d,Io,l,c),Yu(qu.set(.5,.5,0),Bo,d,Io,l,c),U_.set(0,0),Fd.set(1,0),L_.set(1,1);let h=t.ray.intersectTriangle(Xu,nc,qu,!1,tc);if(h===null&&(Yu(nc.set(-.5,.5,0),Bo,d,Io,l,c),Fd.set(0,1),h=t.ray.intersectTriangle(Xu,qu,nc,!1,tc),h===null))return;const p=t.ray.origin.distanceTo(tc);p<t.near||p>t.far||i.push({distance:p,point:tc.clone(),uv:Sa.getInterpolation(tc,Xu,nc,qu,U_,Fd,L_,new Fe),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Yu(s,t,i,r,l,c){Fo.subVectors(s,i).addScalar(.5).multiply(r),l!==void 0?(ec.x=c*Fo.x-l*Fo.y,ec.y=l*Fo.x+c*Fo.y):ec.copy(Fo),s.copy(t),s.x+=ec.x,s.y+=ec.y,s.applyMatrix4(Bx)}class Lp extends pi{constructor(t=null,i=1,r=1,l,c,d,h,p,m=ra,g=ra,v,y){super(null,d,h,p,m,g,l,c,v,y),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fA extends ol{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const N_=new Rn,Np=new qp,ju=new sl,Zu=new W;class hA extends Ui{constructor(t=new ki,i=new fA){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ju.copy(r.boundingSphere),ju.applyMatrix4(l),ju.radius+=c,t.ray.intersectsSphere(ju)===!1)return;N_.copy(l).invert(),Np.copy(t.ray).applyMatrix4(N_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=r.index,v=r.attributes.position;if(m!==null){const y=Math.max(0,d.start),M=Math.min(m.count,d.start+d.count);for(let E=y,A=M;E<A;E++){const S=m.getX(E);Zu.fromBufferAttribute(v,S),O_(Zu,S,p,l,t,i,this)}}else{const y=Math.max(0,d.start),M=Math.min(v.count,d.start+d.count);for(let E=y,A=M;E<A;E++)Zu.fromBufferAttribute(v,E),O_(Zu,E,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function O_(s,t,i,r,l,c,d){const h=Np.distanceSqToPoint(s);if(h<i){const p=new W;Np.closestPointToPoint(s,p),p.applyMatrix4(r);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class Fx extends pi{constructor(t,i,r,l,c,d,h,p,m){super(t,i,r,l,c,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zp extends ki{constructor(t=1,i=1,r=1,l=32,c=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:d,thetaStart:h,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const g=[],v=[],y=[],M=[];let E=0;const A=[],S=r/2;let _=0;P(),d===!1&&(t>0&&O(!0),i>0&&O(!1)),this.setIndex(g),this.setAttribute("position",new di(v,3)),this.setAttribute("normal",new di(y,3)),this.setAttribute("uv",new di(M,2));function P(){const D=new W,k=new W;let L=0;const U=(i-t)/r;for(let G=0;G<=c;G++){const C=[],w=G/c,H=w*(i-t)+t;for(let B=0;B<=l;B++){const K=B/l,ft=K*p+h,gt=Math.sin(ft),I=Math.cos(ft);k.x=H*gt,k.y=-w*r+S,k.z=H*I,v.push(k.x,k.y,k.z),D.set(gt,U,I).normalize(),y.push(D.x,D.y,D.z),M.push(K,1-w),C.push(E++)}A.push(C)}for(let G=0;G<l;G++)for(let C=0;C<c;C++){const w=A[C][G],H=A[C+1][G],B=A[C+1][G+1],K=A[C][G+1];(t>0||C!==0)&&(g.push(w,H,K),L+=3),(i>0||C!==c-1)&&(g.push(H,B,K),L+=3)}m.addGroup(_,L,0),_+=L}function O(D){const k=E,L=new Fe,U=new W;let G=0;const C=D===!0?t:i,w=D===!0?1:-1;for(let B=1;B<=l;B++)v.push(0,S*w,0),y.push(0,w,0),M.push(.5,.5),E++;const H=E;for(let B=0;B<=l;B++){const ft=B/l*p+h,gt=Math.cos(ft),I=Math.sin(ft);U.x=C*I,U.y=S*w,U.z=C*gt,v.push(U.x,U.y,U.z),y.push(0,w,0),L.x=gt*.5+.5,L.y=I*.5*w+.5,M.push(L.x,L.y),E++}for(let B=0;B<l;B++){const K=k+B,ft=H+B;D===!0?g.push(ft,ft+1,K):g.push(ft+1,ft,K),G+=3}m.addGroup(_,G,D===!0?1:2),_+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wo extends ki{constructor(t=1,i=32,r=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(d+h,Math.PI);let m=0;const g=[],v=new W,y=new W,M=[],E=[],A=[],S=[];for(let _=0;_<=r;_++){const P=[],O=_/r;let D=0;_===0&&d===0?D=.5/i:_===r&&p===Math.PI&&(D=-.5/i);for(let k=0;k<=i;k++){const L=k/i;v.x=-t*Math.cos(l+L*c)*Math.sin(d+O*h),v.y=t*Math.cos(d+O*h),v.z=t*Math.sin(l+L*c)*Math.sin(d+O*h),E.push(v.x,v.y,v.z),y.copy(v).normalize(),A.push(y.x,y.y,y.z),S.push(L+D,1-O),P.push(m++)}g.push(P)}for(let _=0;_<r;_++)for(let P=0;P<i;P++){const O=g[_][P+1],D=g[_][P],k=g[_+1][P],L=g[_+1][P+1];(_!==0||d>0)&&M.push(O,D,L),(_!==r-1||p<Math.PI)&&M.push(D,k,L)}this.setIndex(M),this.setAttribute("position",new di(E,3)),this.setAttribute("normal",new di(A,3)),this.setAttribute("uv",new di(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}const z_={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class dA{constructor(t,i,r){const l=this;let c=!1,d=0,h=0,p;const m=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=r,this.itemStart=function(g){h++,c===!1&&l.onStart!==void 0&&l.onStart(g,d,h),c=!0},this.itemEnd=function(g){d++,l.onProgress!==void 0&&l.onProgress(g,d,h),d===h&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(g){l.onError!==void 0&&l.onError(g)},this.resolveURL=function(g){return p?p(g):g},this.setURLModifier=function(g){return p=g,this},this.addHandler=function(g,v){return m.push(g,v),this},this.removeHandler=function(g){const v=m.indexOf(g);return v!==-1&&m.splice(v,2),this},this.getHandler=function(g){for(let v=0,y=m.length;v<y;v+=2){const M=m[v],E=m[v+1];if(M.global&&(M.lastIndex=0),M.test(g))return E}return null}}}const pA=new dA;class Kp{constructor(t){this.manager=t!==void 0?t:pA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){const r=this;return new Promise(function(l,c){r.load(t,l,i,c)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Kp.DEFAULT_MATERIAL_NAME="__DEFAULT";class mA extends Kp{constructor(t){super(t)}load(t,i,r,l){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const c=this,d=z_.get(t);if(d!==void 0)return c.manager.itemStart(t),setTimeout(function(){i&&i(d),c.manager.itemEnd(t)},0),d;const h=gc("img");function p(){g(),z_.add(t,this),i&&i(this),c.manager.itemEnd(t)}function m(v){g(),l&&l(v),c.manager.itemError(t),c.manager.itemEnd(t)}function g(){h.removeEventListener("load",p,!1),h.removeEventListener("error",m,!1)}return h.addEventListener("load",p,!1),h.addEventListener("error",m,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),c.manager.itemStart(t),h.src=t,h}}class gA extends Kp{constructor(t){super(t)}load(t,i,r,l){const c=new pi,d=new mA(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(t,function(h){c.image=h,c.needsUpdate=!0,i!==void 0&&i(c)},r,l),c}}const P_=new Rn;class Hx{constructor(t,i,r=0,l=1/0){this.ray=new qp(t,i),this.near=r,this.far=l,this.camera=null,this.layers=new Yp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return P_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(P_),this}intersectObject(t,i=!0,r=[]){return Op(t,this,r,i),r.sort(I_),r}intersectObjects(t,i=!0,r=[]){for(let l=0,c=t.length;l<c;l++)Op(t[l],this,r,i);return r.sort(I_),r}}function I_(s,t){return s.distance-t.distance}function Op(s,t,i,r){let l=!0;if(s.layers.test(t.layers)&&s.raycast(t,i)===!1&&(l=!1),l===!0&&r===!0){const c=s.children;for(let d=0,h=c.length;d<h;d++)Op(c[d],t,i,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);const Ci={text:"OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},Wa={url:"https://www.esri.com/en-us/legal/terms/data-attributions"},B_={BLUE_MARBLE:{text:"Imagery: ",links:[{text:"NASA Blue Marble",url:"https://visibleearth.nasa.gov/collection/1484/blue-marble"},{text:"Esri, Maxar, Earthstar Geographics, GIS User Community",url:"https://www.esri.com/en-us/legal/terms/data-attributions"}]},NASA_VIIRS:{text:"Imagery: ",links:[{text:"NASA EOSDIS GIBS",url:"https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/gibs"},{text:"VIIRS (NOAA-20)",url:"https://www.earthdata.nasa.gov/data/instruments/viirs"}]},OPENTOPOMAP:{text:"© ",links:[Ci,{text:"SRTM",url:"https://www2.jpl.nasa.gov/srtm/"},{text:"OpenTopoMap (CC-BY-SA)",url:"https://opentopomap.org/"}]},STANDARD:{text:"© ",links:[Ci]},ESRI_TOPO:{text:"Map: ",links:[{text:"Esri, HERE, Garmin, FAO, NOAA, USGS",url:Wa.url},Ci]},DARK:{text:"Map: ",links:[{text:"Esri, HERE, Garmin",url:Wa.url},Ci]},SENTINEL2:{text:"Imagery: ",links:[{text:"Sentinel-2 cloudless 2016 by EOX IT Services GmbH (Copernicus Sentinel data 2016)",url:"https://s2maps.eu"}]},NASA_RELIEF:{text:"Imagery: ",links:[{text:"NASA Blue Marble shaded relief and bathymetry",url:"https://visibleearth.nasa.gov/collection/1484/blue-marble"}]},OSM_DE:{text:"© ",links:[Ci,{text:"OpenStreetMap Deutschland",url:"https://www.openstreetmap.de/"}]},ESRI_STREET:{text:"Map: ",links:[{text:"Esri, HERE, Garmin, USGS, METI/NASA, EPA, USDA",url:Wa.url},Ci]},NATGEO:{text:"Map: ",links:[{text:"National Geographic, Esri, Garmin, HERE, UNEP-WCMC, USGS, NASA, ESA, METI, NRCAN, GEBCO, NOAA, iPC",url:Wa.url}]},PHYSICAL:{text:"Map: ",links:[{text:"US National Park Service, Esri",url:Wa.url}]},SHADED_RELIEF:{text:"Map: ",links:[{text:"Esri",url:Wa.url}]},OCEAN:{text:"Map: ",links:[{text:"Esri, Garmin, GEBCO, NOAA NGDC and other contributors",url:Wa.url}]},LIGHT:{text:"Map: ",links:[{text:"Esri, HERE, Garmin",url:Wa.url},Ci]}},vA={HIKING_TRAILS:{text:"Trails: © ",links:[{text:"Waymarked Trails",url:"https://waymarkedtrails.org/"},Ci]},CYCLING_ROUTES:{text:"Routes: © ",links:[{text:"Waymarked Trails",url:"https://waymarkedtrails.org/"},Ci]},MTB_TRAILS:{text:"Trails: © ",links:[{text:"Waymarked Trails",url:"https://waymarkedtrails.org/"},Ci]},OPEN_RAILWAY_MAP:{text:"Railways: © ",links:[{text:"OpenRailwayMap",url:"https://www.openrailwaymap.org/"},Ci]},PLACE_LABELS:{text:"Places: ",links:[{text:"Esri, HERE, Garmin",url:Wa.url}]},ROADS:{text:"Roads: ",links:[{text:"Esri, HERE, Garmin",url:Wa.url},Ci]},BORDERS:{text:"Coastlines: ",links:[{text:"NASA GIBS, Natural Earth",url:"https://www.naturalearthdata.com/"}]},SEAMARKS:{text:"Sea marks: © ",links:[{text:"OpenSeaMap",url:"https://www.openseamap.org/"},Ci]},PISTES:{text:"Pistes: © ",links:[{text:"OpenSnowMap",url:"https://www.opensnowmap.org/"},{text:"OpenSkiMap",url:"https://openskimap.org/"},Ci]}},_A={text:"Night lights: ",links:[{text:"NASA Black Marble",url:"https://earthobservatory.nasa.gov/features/NightLights"}]},xA={text:"Water: © ",links:[Ci]},yA={text:"Terrain: ",links:[{text:"AWS Terrain Tiles (SRTM, GMTED, ETOPO1 and others)",url:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md"}]},Ls=({a:s})=>tt.jsxs("div",{className:"whitespace-nowrap",children:[tt.jsx("span",{children:s.text}),s.links.map((t,i)=>tt.jsxs(rx.Fragment,{children:[i>0&&tt.jsx("span",{className:"mx-1 text-zinc-600",children:"·"}),tt.jsx("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:"hover:text-white hover:underline transition-colors",children:t.text})]},t.url+i))]}),SA=({mapLayer:s,overlayLayer:t,sidebarOffset:i,showNightLights:r,showWaterCredit:l,showTerrain:c,showClouds:d,showAurora:h})=>{const p=t!=="NONE"?vA[t]:null;return tt.jsxs("div",{className:"fixed bottom-3 z-30 text-right text-[11px] leading-[1.5] text-zinc-400 [text-shadow:0_1px_3px_rgba(0,0,0,0.9)] transition-[right] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] max-w-[calc(100vw-28px)]",style:{right:`${i+14}px`},children:[tt.jsx(Ls,{a:B_[s]??B_.BLUE_MARBLE}),p&&tt.jsx(Ls,{a:p}),c&&tt.jsx(Ls,{a:yA}),d&&tt.jsx(Ls,{a:{text:"Clouds: ",links:[{text:"Open-Meteo.com (current weather)",url:"https://open-meteo.com/"}]}}),h&&tt.jsx(Ls,{a:{text:"Aurora activity: ",links:[{text:"NOAA Space Weather Prediction Center",url:"https://www.swpc.noaa.gov/"}]}}),(r||l)&&tt.jsxs("div",{className:"whitespace-nowrap flex justify-end gap-3",children:[r&&tt.jsx(Ls,{a:_A}),l&&tt.jsx(Ls,{a:xA})]})]})},Me=256;class MA{constructor(){this.cache=new Map,this.failed=new Set,this.pending=new Map,this.queue=[],this.active=0,this.maxActive=18,this.maxCache=1200,this.checkCanvas=null}get busy(){return this.active+this.queue.length}peek(t){return this.cache.get(t)??null}request(t,i,r,l,c){const d=this.cache.get(t);if(d){this.cache.delete(t),this.cache.set(t,d),l(d);return}if(this.failed.has(t)){l(null);return}const h=this.pending.get(t);if(h){h.cbs.push(l),h.priority=Math.min(h.priority,r);return}const p={url:t,priority:r,cbs:[l],validate:c,z:i};this.pending.set(t,p),this.queue.push(p),this.pump()}prune(t){this.queue=this.queue.filter(i=>t(i.url)?!0:(this.pending.delete(i.url),!1))}isPlaceholder(t){this.checkCanvas||(this.checkCanvas=document.createElement("canvas"),this.checkCanvas.width=16,this.checkCanvas.height=16);const i=this.checkCanvas.getContext("2d",{willReadFrequently:!0});i.clearRect(0,0,16,16),i.drawImage(t,0,0,16,16);const r=i.getImageData(0,0,16,16).data;let l=0;for(let c=0;c<r.length;c+=4){const d=r[c],h=r[c+1],p=r[c+2];Math.abs(d-h)<8&&Math.abs(h-p)<8&&d>185&&d<240&&l++}return l>200}pump(){for(this.queue.length>1&&this.queue.sort((t,i)=>t.priority-i.priority);this.active<this.maxActive&&this.queue.length;){const t=this.queue.shift();this.active++;const i=new Image;i.crossOrigin="anonymous",i.decoding="async";let r=!1;const l=d=>{r||(r=!0,clearTimeout(c),this.active--,this.pending.delete(t.url),d&&t.validate&&!t.validate(i,t.z)&&(d=!1),d?(this.cache.set(t.url,i),this.cache.size>this.maxCache&&this.cache.delete(this.cache.keys().next().value)):this.failed.add(t.url),t.cbs.forEach(h=>h(d?i:null)),this.pump())},c=setTimeout(()=>l(!1),15e3);i.onload=()=>l(!0),i.onerror=()=>l(!1),i.src=t.url}}}const nl=new MA,ic=(s,t)=>t<9||!nl.isPlaceholder(s),zp=new Map,Gx=s=>{const t=zp.get(s),i=t&&t.pop();if(i)return i;const r=document.createElement("canvas");return r.width=s,r.height=s,r},Vx=s=>{const t=zp.get(s.width)||[];t.length<2&&t.push(s),zp.set(s.width,t)};class EA{constructor(t,i,r){this.spec=t,this.isData=i,this.canvas=null,this.texture=null,this.z=-1,this.ox=0,this.oy=0,this.w=0,this.active=!1,this.dirty=!1,this.lastUpload=0,this.gen=0,this.wanted=new Set,this.uL={value:new fn},this.uLn={value:new fn},this.uTex={value:r}}ensureTexture(){if(this.texture&&this.canvas)return;this.canvas=Gx(this.spec.N*Me),this.canvas.getContext("2d").clearRect(0,0,this.canvas.width,this.canvas.height);const t=new Fx(this.canvas);t.colorSpace=this.isData?xr:yi,t.wrapS=Oa,t.wrapT=Oa,t.minFilter=Sr,t.magFilter=Vi,t.anisotropy=8,this.texture=t}dispose(t){var i;(i=this.texture)==null||i.dispose(),this.canvas&&Vx(this.canvas),this.texture=null,this.canvas=null,this.uTex.value=t,this.uLn.value.z=0,this.active=!1,this.gen++,this.wanted.clear()}}const Pp=new Set;class ac{constructor(t,i){this.specs=t,this.isData=i,this.source=null,this.enabled=!1,this.empty=new Lp(new Uint8Array([0,0,0,0]),1,1),this.empty.needsUpdate=!0,this.levels=t.map(r=>new EA(r,i,this.empty)),Pp.add(this)}setSource(t){this.source=t,this.enabled=!!t,this.levels.forEach(i=>i.dispose(this.empty)),F_()}update(t,i){const r=this.source;r&&this.levels.forEach((l,c)=>{const d=l.spec;let h;if(d.fixedZ!==void 0){if(d.fixedZ<r.minZoom)return;h=Math.min(d.fixedZ,r.maxZoom)}else if(h=Math.min(r.maxZoom,Math.floor(i)+(d.dz??0)),h<r.minZoom||h<0){l.active&&(l.active=!1,l.gen++,l.wanted.clear(),l.uLn.value.z=0);return}const p=2**h,m=d.N,[g,v]=t(h);let y=0,M=0,E=p;if(p>m){if(E=m,l.active&&l.z===h){let A=g*p-(l.ox+m/2);A-=p*Math.round(A/p);const S=v*p-(l.oy+m/2),_=l.oy===0&&S<0||l.oy===p-m&&S>0;if(Math.abs(A)<m*.2&&(Math.abs(S)<m*.2||_))return}y=Math.floor(g*p-m/2+.5),y=(y%p+p)%p,M=Math.min(Math.max(Math.round(v*p-m/2),0),p-m)}else if(l.active&&l.z===h)return;this.relayout(l,c,h,y,M,E)})}relayout(t,i,r,l,c,d){const h=this.source,p=t.active&&!!t.canvas;t.ensureTexture();const m=t.canvas.width,g=Gx(m),v=g.getContext("2d");if(v.clearRect(0,0,m,m),v.imageSmoothingEnabled=!0,p){const S=2**(r-t.z),_=2**r;let P=t.ox*S-l;P-=_*Math.round(P/_);const O=t.oy*S-c,D=t.w*Me;for(const k of[0,-_,_]){const L=(P+k)*Me;L+D*S<0||L>m||v.drawImage(t.canvas,0,0,D,D,L,O*Me,D*S,D*S)}}Vx(t.canvas),t.canvas=g,t.texture.image=g,t.z=r,t.ox=l,t.oy=c,t.w=d,t.active=!0,t.dirty=!0,t.lastUpload=0;const y=++t.gen;t.uLn.value.set(2**r,t.spec.N,1,r),t.uTex.value=t.texture;const M=2**r,E=[];for(let S=0;S<d;S++)for(let _=0;_<d;_++)E.push({tx:_,ty:S,d:Math.hypot(_-d/2+.5,S-d/2+.5)});E.sort((S,_)=>S.d-_.d),t.wanted.clear();const A=t.spec.fixedZ!==void 0?-500:0;for(const S of E){const _=(l+S.tx)%M,P=c+S.ty,O=h.render?h.render(r,_,P):null;if(O){const k=t.canvas.getContext("2d");k.clearRect(S.tx*Me,S.ty*Me,Me,Me),k.drawImage(O,S.tx*Me,S.ty*Me,Me,Me),t.dirty=!0;continue}const D=h.url(r,_,P);t.wanted.add(D),nl.request(D,r,A+i*100+S.d,k=>{if(t.gen!==y||!t.canvas)return;const L=t.canvas.getContext("2d");if(!k){for(let U=1;U<=6&&r-U>=0;U++){const G=r-U,C=2**U,w=nl.peek(h.url(G,Math.floor(_/C),Math.floor(P/C)));if(!w)continue;const H=Me/C;L.clearRect(S.tx*Me,S.ty*Me,Me,Me),L.drawImage(w,_%C*H,P%C*H,H,H,S.tx*Me,S.ty*Me,Me,Me),t.dirty=!0;break}return}L.clearRect(S.tx*Me,S.ty*Me,Me,Me),L.drawImage(k,S.tx*Me,S.ty*Me,Me,Me),t.dirty=!0},h.validate)}F_()}sync(t,i,r,l){for(const c of this.levels){if(!c.active){c.uLn.value.z=0;continue}const d=2**c.z,h=2**(c.z-t);let p=i*h-c.ox;p-=d*Math.round(p/d),c.uL.value.set(h,p,r*h-c.oy,c.w),c.dirty&&c.texture&&l-c.lastUpload>140&&(c.texture.needsUpdate=!0,c.dirty=!1,c.lastUpload=l)}}wants(t){return this.levels.some(i=>i.wanted.has(t))}dispose(){this.levels.forEach(t=>t.dispose(this.empty)),Pp.delete(this)}}function F_(){nl.prune(s=>{for(const t of Pp)if(t.wants(s))return!0;return!1})}const bA=`
  // Sample one tile window. tRef: position in reference tile units.
  // Returns the colour; w = how much to trust it (inside the window, tile loaded, away from the edge).
  vec4 clipSample(sampler2D tex, vec2 tRef, vec2 dRx, vec2 dRy, vec4 L, vec4 Ln, out float w, out float inside) {
    w = 0.0; inside = 0.0;
    if (Ln.z < 0.5) return vec4(0.0);
    vec2 t = tRef * L.x + L.yz;
    float n = Ln.x;
    float N = Ln.y;
    float ww = L.w;
    t.x -= n * floor(t.x / n);
    if (t.x >= ww || t.y < 0.0 || t.y >= ww) return vec4(0.0);
    vec2 uv = vec2(t.x / N, 1.0 - t.y / N);
    vec4 c = textureGrad(tex, uv, dRx * (L.x / N), dRy * (L.x / N));
    inside = ww < n ? clamp(min(min(t.x, ww - t.x), min(t.y, ww - t.y)) * 2.0, 0.0, 1.0) : 1.0;
    w = c.a * inside;
    return c;
  }

  // Same, for the vertex shader (no derivatives): fixed mip level
  vec4 clipSampleLod(sampler2D tex, vec2 tRef, vec4 L, vec4 Ln, float lod, out float w) {
    w = 0.0;
    if (Ln.z < 0.5) return vec4(0.0);
    vec2 t = tRef * L.x + L.yz;
    float n = Ln.x;
    float N = Ln.y;
    float ww = L.w;
    t.x -= n * floor(t.x / n);
    if (t.x >= ww || t.y < 0.0 || t.y >= ww) return vec4(0.0);
    vec4 c = textureLod(tex, vec2(t.x / N, 1.0 - t.y / N), lod);
    w = c.a;
    return c;
  }
`,rc=new Map;let sc=null;function H_(s,t,i){const r=Math.max(Math.min(i,85),-85)*Math.PI/180,l=(t+180)/360%1,c=(1-Math.log(Math.tan(Math.PI/4+r/2))/Math.PI)/2;for(let d=s.maxZoom;d>=0;d--){const h=2**d,p=Math.floor((l%1+1)%1*h),m=Math.floor(c*h),g=s.url(d,p,m);let v=rc.get(g);if(!v){const A=nl.peek(g);if(!A)continue;sc||(sc=document.createElement("canvas"),sc.width=Me,sc.height=Me);const S=sc.getContext("2d",{willReadFrequently:!0});S.clearRect(0,0,Me,Me),S.drawImage(A,0,0,Me,Me),v=S.getImageData(0,0,Me,Me).data,rc.set(g,v),rc.size>48&&rc.delete(rc.keys().next().value)}const y=Math.min(Me-1,Math.floor((l*h-p)*Me)),E=(Math.min(Me-1,Math.floor((c*h-m)*Me))*Me+y)*4;return v[E]*256+v[E+1]+v[E+2]/256-32768}return null}const Va=(s,t,i)=>Math.min(i,Math.max(t,s)),Ho=s=>s-2*Math.PI*Math.round(s/(2*Math.PI)),TA=new W(0,1,0);class AA{constructor(t,i){this.camera=t,this.dom=i,this.target=new W,this.base=new W(0,0,250),this.tilt=0,this.heading=0,this.pivotRadius=50,this.maxTilt=xa.degToRad(80),this.autoRotate=!1,this.minGap=.003,this.maxDistance=2500,this.onStart=()=>{},this.pickWorld=()=>null,this.is3D=()=>!0,this.pointers=new Map,this.mode="none",this.grabPoint=null,this.last={x:0,y:0},this.pinchStart=[],this.pinchDist=0,this.pinchAngle=0,this.samples=[],this.fling=null,this.tiltGoal=null,this.raycaster=new Hx,this.ndc=new Fe,this.onContext=r=>r.preventDefault(),this.onDown=r=>{try{this.dom.setPointerCapture(r.pointerId)}catch{}if(this.pointers.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.fling=null,this.samples=[],this.onStart(),this.pointers.size===2){const[l,c]=[...this.pointers.values()];this.pinchStart=[{...l},{...c}],this.pinchDist=Math.hypot(l.x-c.x,l.y-c.y),this.pinchAngle=Math.atan2(c.y-l.y,c.x-l.x),this.last={x:(l.x+c.x)/2,y:(l.y+c.y)/2},this.grabPoint=this.pickWorld(this.last.x,this.last.y),this.mode="pinch?";return}if(this.last={x:r.clientX,y:r.clientY},r.button===2||r.button===1||r.shiftKey||r.ctrlKey||r.metaKey){this.mode="tilt";return}this.grabPoint=this.pickWorld(r.clientX,r.clientY),!this.grabPoint&&!this.is3D()&&(this.grabPoint=this.ray(r.clientX,r.clientY).intersectPlane(new _r(new W(0,0,1),0),new W)),this.mode=this.grabPoint?"grab":"turn"},this.onMove=r=>{if(!this.pointers.has(r.pointerId))return;this.pointers.set(r.pointerId,{x:r.clientX,y:r.clientY});const l=performance.now();if((this.mode==="pinch?"||this.mode==="pinch"||this.mode==="tilt2")&&this.pointers.size>=2){const[h,p]=[...this.pointers.values()],m=Math.hypot(h.x-p.x,h.y-p.y),g=Math.atan2(p.y-h.y,p.x-h.x),v={x:(h.x+p.x)/2,y:(h.y+p.y)/2};if(this.mode==="pinch?"){const[y,M]=this.pinchStart,E={x:h.x-y.x,y:h.y-y.y},A={x:p.x-M.x,y:p.y-M.y};if(Math.hypot(E.x,E.y)+Math.hypot(A.x,A.y)<12)return;const S=Math.abs(E.y)>2*Math.abs(E.x)&&Math.abs(A.y)>2*Math.abs(A.x)&&Math.sign(E.y)===Math.sign(A.y),_=Math.abs(m-this.pinchDist)<.15*this.pinchDist;this.mode=S&&_?"tilt2":"pinch"}if(this.mode==="tilt2")this.tiltTurn(0,v.y-this.last.y);else{this.pinchDist>0&&m>0&&this.zoomAt(v.x,v.y,this.pinchDist/m);const y=Ho(g-this.pinchAngle);Math.abs(y)>1e-4&&(this.heading=Ho(this.heading+y),this.apply()),this.grabPoint&&this.solveGrab(this.grabPoint,v.x,v.y)}this.pinchDist=m,this.pinchAngle=g,this.last=v;return}const c=r.clientX-this.last.x,d=r.clientY-this.last.y;if(this.mode==="grab"&&this.grabPoint){const h=this.solveGrab(this.grabPoint,r.clientX,r.clientY);h&&this.samples.push({t:l,a:h.x,b:h.y})}else if(this.mode==="tilt")this.tiltTurn(c,d);else if(this.mode==="turn"&&this.is3D()){const h=this.getAngles(),p=-c*.006,m=d*.006;this.setAngles(h.theta+p,h.elev+m,h.dist),this.samples.push({t:l,a:p,b:m})}this.last={x:r.clientX,y:r.clientY},this.samples=this.samples.filter(h=>l-h.t<100)},this.onUp=r=>{this.pointers.delete(r.pointerId);try{this.dom.hasPointerCapture(r.pointerId)&&this.dom.releasePointerCapture(r.pointerId)}catch{}if(this.pointers.size===1&&(this.mode==="pinch"||this.mode==="pinch?"||this.mode==="tilt2")){const[d]=[...this.pointers.values()];this.last={x:d.x,y:d.y},this.grabPoint=this.pickWorld(d.x,d.y),this.mode=this.grabPoint?"grab":"none",this.samples=[];return}if(this.pointers.size>0)return;const l=performance.now(),c=this.samples.filter(d=>l-d.t<80);if(c.length>=2&&(this.mode==="grab"||this.mode==="turn")){const d=Math.max((l-c[0].t)/1e3,.016),h=c.reduce((g,v)=>g+v.a,0)/d,p=c.reduce((g,v)=>g+v.b,0)/d,m=!this.is3D()&&this.mode==="grab";Math.hypot(h,p)>(m?.5:.08)&&(this.fling={a:h,b:p,plane:m})}this.mode="none",this.grabPoint=null,this.samples=[]},this.onWheel=r=>{r.preventDefault(),this.fling=null,this.onStart();let l=r.deltaY;r.deltaMode===1?l*=16:r.deltaMode===2&&(l*=400),r.ctrlKey&&Math.abs(l)<30&&!Number.isInteger(r.deltaY)&&(l*=4);const c=Va(Math.exp(l*.0016),.4,2.5);this.zoomAt(r.clientX,r.clientY,c)},this.base.copy(t.position),i.addEventListener("pointerdown",this.onDown),i.addEventListener("pointermove",this.onMove),i.addEventListener("pointerup",this.onUp),i.addEventListener("pointercancel",this.onUp),i.addEventListener("wheel",this.onWheel,{passive:!1}),i.addEventListener("contextmenu",this.onContext)}dispose(){this.dom.removeEventListener("pointerdown",this.onDown),this.dom.removeEventListener("pointermove",this.onMove),this.dom.removeEventListener("pointerup",this.onUp),this.dom.removeEventListener("pointercancel",this.onUp),this.dom.removeEventListener("wheel",this.onWheel),this.dom.removeEventListener("contextmenu",this.onContext)}get interacting(){return this.mode!=="none"}resetTilt(){this.tiltGoal={tilt:0,heading:0}}apply(){const t=this.camera;let i,r,l;if(this.is3D()){const m=this.base.clone().sub(this.target),g=Math.max(m.length(),1e-6);i=m.divideScalar(g);const v=Math.min(this.pivotRadius,g-1e-5);r=this.target.clone().addScaledVector(i,v),l=g-v}else i=new W(0,0,1),r=this.target.clone(),l=Math.max(this.base.z-this.target.z,1e-5);let c=new W().crossVectors(TA,i);c.lengthSq()<1e-10&&c.set(1,0,0),c.normalize();const h=new W().crossVectors(i,c).multiplyScalar(Math.cos(this.heading)).addScaledVector(c,Math.sin(this.heading)),p=this.tilt;t.position.copy(r).addScaledVector(i,Math.cos(p)*l).addScaledVector(h,-Math.sin(p)*l),t.up.copy(h).multiplyScalar(Math.cos(p)).addScaledVector(i,Math.sin(p)).normalize(),t.lookAt(r),t.updateMatrixWorld()}getAngles(){const t=this.base.clone().sub(this.target),i=t.length();return{theta:Math.atan2(t.x,t.z),elev:Math.asin(Va(t.y/Math.max(i,1e-9),-1,1)),dist:i}}setAngles(t,i,r){r=Va(r,1e-4,this.maxDistance),this.is3D()?(i=Va(i,-1.553,1.553),this.base.set(this.target.x+r*Math.cos(i)*Math.sin(t),this.target.y+r*Math.sin(i),this.target.z+r*Math.cos(i)*Math.cos(t))):this.base.set(this.target.x,this.target.y,this.target.z+r),this.apply()}ray(t,i){const r=this.dom.getBoundingClientRect();return this.ndc.set((t-r.left)/r.width*2-1,-((i-r.top)/r.height)*2+1),this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray}solveGrab(t,i,r){if(!this.is3D()){const g=this.ray(i,r).intersectPlane(new _r(new W(0,0,1),-t.z),new W);if(!g)return null;const v=t.clone().sub(g);return v.z=0,this.base.add(v),this.target.add(v),this.apply(),v}const l=t.clone().sub(this.target),c=l.length();if(c<1e-6)return null;const d=Math.atan2(l.x,l.z),h=Math.asin(Va(l.y/c,-1,1));let p=0,m=0;for(let g=0;g<5;g++){const v=this.ray(i,r);let y=v.intersectSphere(new sl(this.target,c),new W);y||(y=v.closestPointToPoint(this.target,new W).sub(this.target).setLength(c).add(this.target));const M=y.sub(this.target),E=Va(Ho(d-Math.atan2(M.x,M.z)),-.35,.35),A=Va(h-Math.asin(Va(M.y/c,-1,1)),-.35,.35),S=this.getAngles();if(this.setAngles(S.theta+E,S.elev+A,S.dist),p+=E,m+=A,Math.abs(E)+Math.abs(A)<1e-8)break}return new W(p,m,0)}zoomAt(t,i,r){const l=this.pickWorld(t,i);if(!this.is3D()){const m=l??this.target.clone(),g=Math.max(this.base.z-this.target.z,1e-5),v=this.camera.position.distanceTo(m),y=Va(v*r,this.minGap,this.maxDistance)/Math.max(v,1e-9),M=this.target.clone().sub(m);this.target.copy(m).addScaledVector(M,y),this.target.z=0,this.base.set(this.target.x,this.target.y,g*y),this.apply();return}const c=this.getAngles(),d=l?this.camera.position.distanceTo(l):Math.max(c.dist*.5,1),h=Math.max(d*r,this.minGap),p=this.pivotRadius+this.minGap;this.setAngles(c.theta,c.elev,Math.max(c.dist-(d-h),p)),l&&this.solveGrab(l,t,i)}tiltTurn(t,i){this.tiltGoal=null,this.heading=Ho(this.heading-t*.006),this.tilt=Va(this.tilt-i*.006,0,this.maxTilt),this.apply()}update(t){if(this.fling&&this.mode==="none"){const i=this.fling;if(i.plane){const l=new W(i.a*t,i.b*t,0);this.base.add(l),this.target.add(l)}else{const l=this.getAngles();this.setAngles(l.theta+i.a*t,l.elev+i.b*t,l.dist)}const r=Math.exp(-3.2*t);i.a*=r,i.b*=r,Math.hypot(i.a,i.b)<(i.plane?.02:5e-4)&&(this.fling=null)}if(this.autoRotate&&this.mode==="none"&&!this.fling&&this.is3D()){const i=this.getAngles(),r=Math.max(i.dist-this.pivotRadius,0);this.setAngles(i.theta+t*.12*Math.min(1,r/150),i.elev,i.dist)}if(this.tiltGoal){const i=Math.min(t*5,1);this.tilt+=(this.tiltGoal.tilt-this.tilt)*i,this.heading+=Ho(this.tiltGoal.heading-this.heading)*i,Math.abs(this.tilt-this.tiltGoal.tilt)<1e-4&&Math.abs(Ho(this.heading-this.tiltGoal.heading))<1e-4&&(this.tilt=this.tiltGoal.tilt,this.heading=this.tiltGoal.heading,this.tiltGoal=null)}}stopFling(){this.fling=null}}const ei="https://server.arcgisonline.com/ArcGIS/rest/services",Fs="https://gibs.earthdata.nasa.gov/wmts/epsg3857/best",kx=(s,t)=>"abc"[(s+t)%3],G_=()=>{const s=new Date;return s.setDate(s.getDate()-1),s.toISOString().split("T")[0]},jo={BLUE_MARBLE:{name:"Satellite",staticUrl:"/Projection-lab/blue-marble.jpg",source:{url:(s,t,i)=>`${ei}/World_Imagery/MapServer/tile/${s}/${i}/${t}`,minZoom:5,maxZoom:19,validate:ic},imagery:!0,thumb:"/Projection-lab/blue-marble.jpg"},NASA_VIIRS:{name:"NASA daily",source:{url:(s,t,i)=>`${Fs}/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/${G_()}/GoogleMapsCompatible_Level9/${s}/${i}/${t}.jpg`,minZoom:0,maxZoom:9},imagery:!0,thumb:`${Fs}/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/${G_()}/GoogleMapsCompatible_Level9/0/0/0.jpg`},SENTINEL2:{name:"Sentinel-2",source:{url:(s,t,i)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${s}/${i}/${t}.jpg`,minZoom:0,maxZoom:14},imagery:!0,thumb:"https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/0/0/0.jpg"},NASA_RELIEF:{name:"Relief and sea floor",source:{url:(s,t,i)=>`${Fs}/BlueMarble_ShadedRelief_Bathymetry/default/2004-08-01/GoogleMapsCompatible_Level8/${s}/${i}/${t}.jpeg`,minZoom:0,maxZoom:8},imagery:!0,thumb:`${Fs}/BlueMarble_ShadedRelief_Bathymetry/default/2004-08-01/GoogleMapsCompatible_Level8/0/0/0.jpeg`},OPENTOPOMAP:{name:"Topographic",source:{url:(s,t,i)=>`https://${kx(t,i)}.tile.opentopomap.org/${s}/${t}/${i}.png`,minZoom:0,maxZoom:17},imagery:!1,thumb:"https://a.tile.opentopomap.org/0/0/0.png"},STANDARD:{name:"OpenStreetMap",source:{url:(s,t,i)=>`https://tile.openstreetmap.org/${s}/${t}/${i}.png`,minZoom:0,maxZoom:19},imagery:!1,thumb:"https://tile.openstreetmap.org/0/0/0.png"},OSM_DE:{name:"OSM Germany",source:{url:(s,t,i)=>`https://tile.openstreetmap.de/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},imagery:!1,thumb:"https://tile.openstreetmap.de/0/0/0.png"},ESRI_STREET:{name:"Esri Streets",source:{url:(s,t,i)=>`${ei}/World_Street_Map/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:19,validate:ic},imagery:!1,thumb:`${ei}/World_Street_Map/MapServer/tile/0/0/0`},ESRI_TOPO:{name:"Esri Topo",source:{url:(s,t,i)=>`${ei}/World_Topo_Map/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:19,validate:ic},imagery:!1,thumb:`${ei}/World_Topo_Map/MapServer/tile/0/0/0`},NATGEO:{name:"National Geographic",source:{url:(s,t,i)=>`${ei}/NatGeo_World_Map/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:16,validate:ic},imagery:!1,thumb:`${ei}/NatGeo_World_Map/MapServer/tile/0/0/0`},PHYSICAL:{name:"Physical",source:{url:(s,t,i)=>`${ei}/World_Physical_Map/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:8},imagery:!1,thumb:`${ei}/World_Physical_Map/MapServer/tile/0/0/0`},SHADED_RELIEF:{name:"Shaded relief",source:{url:(s,t,i)=>`${ei}/World_Shaded_Relief/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:13},imagery:!1,thumb:`${ei}/World_Shaded_Relief/MapServer/tile/0/0/0`},OCEAN:{name:"Ocean",source:{url:(s,t,i)=>`${ei}/Ocean/World_Ocean_Base/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:13,validate:ic},imagery:!1,thumb:`${ei}/Ocean/World_Ocean_Base/MapServer/tile/0/0/0`},LIGHT:{name:"Light grey",source:{url:(s,t,i)=>`${ei}/Canvas/World_Light_Gray_Base/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:16},imagery:!1,thumb:`${ei}/Canvas/World_Light_Gray_Base/MapServer/tile/0/0/0`},DARK:{name:"Dark",source:{url:(s,t,i)=>`${ei}/Canvas/World_Dark_Gray_Base/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:16},imagery:!1,thumb:`${ei}/Canvas/World_Dark_Gray_Base/MapServer/tile/0/0/0`}},Wx={PLACE_LABELS:{url:(s,t,i)=>`${ei}/Reference/World_Boundaries_and_Places/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:19},ROADS:{url:(s,t,i)=>`${ei}/Reference/World_Transportation/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:19},BORDERS:{url:(s,t,i)=>`${Fs}/Coastlines_15m/default/GoogleMapsCompatible_Level13/${s}/${i}/${t}.png`,minZoom:0,maxZoom:13},SEAMARKS:{url:(s,t,i)=>`https://tiles.openseamap.org/seamark/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},PISTES:{url:(s,t,i)=>`https://tiles.opensnowmap.org/pistes/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},HIKING_TRAILS:{url:(s,t,i)=>`https://tile.waymarkedtrails.org/hiking/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},CYCLING_ROUTES:{url:(s,t,i)=>`https://tile.waymarkedtrails.org/cycling/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},MTB_TRAILS:{url:(s,t,i)=>`https://tile.waymarkedtrails.org/mtb/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},OPEN_RAILWAY_MAP:{url:(s,t,i)=>`https://${kx(t,i)}.tiles.openrailwaymap.org/standard/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18}},Hd={url:(s,t,i)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${s}/${t}/${i}.png`,minZoom:0,maxZoom:15},wA={url:(s,t,i)=>`${Fs}/OSM_Land_Water_Map/default/GoogleMapsCompatible_Level9/${s}/${i}/${t}.png`,minZoom:0,maxZoom:9},RA=["BLUE_MARBLE","SENTINEL2","NASA_VIIRS","NASA_RELIEF","OPENTOPOMAP","STANDARD","OSM_DE","ESRI_STREET","ESRI_TOPO","NATGEO","PHYSICAL","SHADED_RELIEF","OCEAN","LIGHT","DARK"],CA={url:(s,t,i)=>`${Fs}/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${s}/${i}/${t}.png`,minZoom:0,maxZoom:8},DA=10;let Hs=null,Gd=!1;const V_=[];function UA(s){s&&V_.push(s),!(Hs||Gd)&&(Gd=!0,fetch("https://tiles.openskimap.org/geojson/ski_areas.geojson").then(t=>t.json()).then(t=>{var i,r,l,c;Hs=[];for(const d of t.features||[]){const h=d.geometry,p=d.properties||{};if(!h||h.type!=="Point"||p.status==="abandoned"||p.status==="disused"||!(p.activities||[]).includes("downhill"))continue;const g=((c=(l=(r=(i=p.statistics)==null?void 0:i.runs)==null?void 0:r.byActivity)==null?void 0:l.downhill)==null?void 0:c.byDifficulty)||{};let v=0;for(const y of Object.values(g))v+=y.lengthInKm||0;Hs.push({lon:h.coordinates[0],lat:h.coordinates[1],name:p.name||"",km:v})}Hs.sort((d,h)=>h.km-d.km),V_.splice(0).forEach(d=>d())}).catch(t=>console.warn("Ski areas unavailable:",t)).finally(()=>{Gd=!1}))}function LA(s,t,i){if(s>=DA)return null;const r=document.createElement("canvas");if(r.width=256,r.height=256,!Hs)return r;const l=r.getContext("2d"),c=2**s,d=[],h=s<=3?40:s<=5?15:s<=7?3:0;l.font="600 10px system-ui, sans-serif",l.textAlign="center";for(const p of Hs){if(p.km<h)continue;const m=Math.max(Math.min(p.lat,85),-85)*Math.PI/180,g=((p.lon+180)/360*c-t)*256,v=((1-Math.log(Math.tan(Math.PI/4+m/2))/Math.PI)/2*c-i)*256;if(g<-40||g>296||v<-20||v>276||d.some(([E,A])=>Math.abs(E-g)<13&&Math.abs(A-v)<13))continue;d.push([g,v]);const y=p.km>=60,M=y?6:4.5;l.beginPath(),l.arc(g,v,M+1.5,0,Math.PI*2),l.fillStyle="rgba(255,255,255,0.95)",l.fill(),l.beginPath(),l.arc(g,v,M,0,Math.PI*2),l.fillStyle=y?"#1d6fe0":"#3b8cf0",l.fill(),l.strokeStyle="#fff",l.lineWidth=1;for(let E=0;E<3;E++){const A=E*Math.PI/3;l.beginPath(),l.moveTo(g-Math.cos(A)*(M-1.5),v-Math.sin(A)*(M-1.5)),l.lineTo(g+Math.cos(A)*(M-1.5),v+Math.sin(A)*(M-1.5)),l.stroke()}s>=7&&p.name&&(l.lineWidth=3,l.strokeStyle="rgba(0,0,0,0.7)",l.strokeText(p.name,g,v-M-4),l.fillStyle="#fff",l.fillText(p.name,g,v-M-4))}return r}function k_(s){return Hs||UA(s),{...Wx.PISTES,render:LA}}const Go=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,NA=s=>s*s*(3-2*s),Vd=["sphere","cylinder","cone","disc"],OA={SPHERE:"sphere",CYLINDER:"cylinder",CONE:"cone",DISC:"disc"},kd=["mercator","gallPeters","sinusoidal","robinson","infinite"],W_=["SPHERE","TORUS","CYLINDER","CONE","DISC"],La=5,cn=10*La,X_=6371e3,Xx=400750167e-1,q_=(s,t)=>{const i=xa.degToRad(52);return new W(s.x,s.y+t*Math.sin(i),s.z+t*Math.cos(i))},zA=s=>{const t=(Math.min(Math.max(s,.005),.995)-.5)*Math.PI;return(Math.log(Math.tan(Math.PI/4+t/2))/Math.PI+1)/2},Ns=(()=>{const s=parseFloat(new URLSearchParams(window.location.search).get("morphspeed")||"1");return Number.isFinite(s)&&s>0?s:1})(),Y_=[2400,700,210,64,20],Vo=(s,t)=>Array.from({length:t},(i,r)=>`uniform sampler2D ${s}${r}T; uniform vec4 ${s}${r}L; uniform vec4 ${s}${r}N;`).join(`
`),Qp=`
  #define PI 3.14159265359
  uniform float uMercatorT;
  uniform float uGallPetersT;
  uniform float uInfiniteT;
  uniform vec4 uRef; // tiles at reference zoom, origin x, origin y, zoom

  float mercV(float v) {
    float latRad = (clamp(v, 0.005, 0.995) - 0.5) * PI;
    return (log(tan(PI / 4.0 + latRad / 2.0)) / PI + 1.0) / 2.0;
  }

  // Geographic (equirectangular) coordinates of a map point, for the current projection
  vec2 geoUv(vec2 uv) {
    float phiT = (uv.y - 0.5) * 2.0 * PI;
    float thT = (uv.x - 0.5) * PI;
    vec3 p = vec3(sin(thT), cos(thT) * sin(phiT), cos(thT) * cos(phiT));
    vec2 uvInf = vec2(atan(p.x, p.z) / (2.0 * PI) + 0.5, asin(clamp(p.y, -1.0, 1.0)) / PI + 0.5);
    float mLat = 2.0 * atan(exp((uv.y - 0.5) * 2.0 * PI)) - PI / 2.0;
    vec2 uvMerc = vec2(uv.x, mLat / PI + 0.5);
    vec2 uvGP = vec2(uv.x, asin(clamp((uv.y - 0.5) * 2.0, -1.0, 1.0)) / PI + 0.5);
    vec2 g = uv;
    g = mix(g, uvInf, uInfiniteT);
    g = mix(g, uvMerc, uMercatorT);
    g = mix(g, uvGP, uGallPetersT);
    return g;
  }

  // Position in reference tile units (Web Mercator), wrapped around the view
  vec2 refTile(vec2 g) {
    float tx = g.x * uRef.x - uRef.y;
    tx -= uRef.x * floor(tx / uRef.x + 0.5);
    return vec2(tx, (1.0 - mercV(g.y)) * uRef.x - uRef.z);
  }

  // Terrarium PNG -> metres
  float decodeH(vec4 c) {
    vec3 r = c.rgb / max(c.a, 1e-4);
    return r.r * 65280.0 + r.g * 255.0 + r.b * (255.0 / 256.0) - 32768.0;
  }

  ${bA}
`,oc=`
  ${Qp}
  ${Vo("uE",4)}

  varying vec2 vUv;
  varying vec2 vT0;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vShape3D;

  uniform float uRevT;
  uniform float uSphereW;
  uniform float uCylinderW;
  uniform float uConeW;
  uniform float uDiscW;
  uniform float uTorusT;
  uniform float uSinusoidalT;
  uniform float uRobinsonT;
  uniform float uRelief; // local units per metre of height (0 = off)
  uniform float uInflate; // push outwards along the surface normal (glow shell)
  uniform vec4 uUvRect;   // the part of the map this mesh covers (detail mesh) 
  uniform float uVertSpacing; // map width between neighbouring vertices

  float ease(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }
  // 1 - cos(x), without precision loss for small x
  float omc(float x) { float s = sin(0.5 * x); return 2.0 * s * s; }
  uniform float uWarp;      // >1: vertices bunch up in the middle of the mesh (detail mesh)
  float lodFor(vec4 Ln, float spacing) { return max(0.0, log2(Ln.x * 256.0 * spacing)); }

  const float robX[19] = float[19](1.0, 0.9986, 0.9954, 0.99, 0.9822, 0.973, 0.963, 0.951, 0.9394, 0.9264, 0.911, 0.8935, 0.8735, 0.85, 0.8235, 0.793, 0.758, 0.7185, 0.5322);
  const float robY[19] = float[19](0.0, 0.062, 0.124, 0.186, 0.248, 0.31, 0.372, 0.434, 0.4958, 0.5571, 0.6176, 0.6769, 0.7346, 0.7903, 0.8435, 0.8936, 0.9394, 0.9761, 1.0);

  vec2 robinson(float latDeg) {
    float f = abs(latDeg) / 5.0;
    int i = clamp(int(floor(f)), 0, 17);
    float t = fract(f);
    float x = mix(robX[i], robX[i + 1], t);
    float y = mix(robY[i], robY[i + 1], t);
    return vec2(x, latDeg < 0.0 ? -y : y);
  }

  void main() {
    vec2 uvw;
    float spacing = uVertSpacing;
    if (uWarp > 1.0) {
      vec2 cc = uv * 2.0 - 1.0;
      vec2 wv = sign(cc) * pow(abs(cc), vec2(uWarp));
      uvw = uUvRect.xy + (wv * 0.5 + 0.5) * uUvRect.zw;
      spacing = uVertSpacing * (uWarp * pow(max(abs(cc.x), abs(cc.y)), uWarp - 1.0) + 0.02);
    } else {
      uvw = uUvRect.xy + uv * uUvRect.zw;
    }
    vUv = uvw;
    float R = 10.0;
    float W = 2.0 * PI * R;

    float H = PI * R;
    H = mix(H, W, uMercatorT);
    H = mix(H, 2.0 * R, uGallPetersT);
    H = mix(H, W, uInfiniteT);
    H = mix(H, W / 1.97, uRobinsonT);

    float lat = (uvw.y - 0.5) * PI;
    float lon = (uvw.x - 0.5) * 2.0 * PI;

    // ---------- flat map ----------
    float widthF = mix(1.0, cos(lat), uSinusoidalT);
    vec3 flatPos = vec3((uvw.x - 0.5) * W * widthF, (uvw.y - 0.5) * H, 0.0);
    vec2 rp = robinson(lat * 180.0 / PI);
    vec3 robPos = vec3((uvw.x - 0.5) * W * 0.8487 * rp.x, 1.3523 * rp.y * R, 0.0);
    flatPos = mix(flatPos, robPos, uRobinsonT);

    vec3 pos = flatPos;
    vec3 nrm = vec3(0.0, 0.0, 1.0);

    // ---------- globe, cylinder, cone, disc ----------
    // All four wrap the map around the same vertical axis. uRevT bends them out
    // of the flat map; the weights blend directly from one finished shape to another.
    if (uRevT > 0.0) {
      float t = max(uRevT, 1e-5);
      float a = lon * t;
      vec3 P = vec3(0.0);
      vec3 Nn = vec3(0.0);
      if (uSphereW > 0.0) {
        float Rs = R / t;
        float la = lat * t;
        vec3 d = vec3(cos(la) * sin(a), sin(la), cos(la) * cos(a));
        vec3 p = vec3(Rs * cos(la) * sin(a), Rs * sin(la), -Rs * (omc(la) + cos(la) * omc(a)) + R * t);
        P += p * uSphereW; Nn += d * uSphereW;
      }
      if (uCylinderW > 0.0) {
        float Rc = R / t;
        vec3 p = vec3(Rc * sin(a), flatPos.y, -Rc * omc(a) + R * t);
        P += p * uCylinderW; Nn += vec3(sin(a), 0.0, cos(a)) * uCylinderW;
      }
      if (uConeW > 0.0) {
        float r = R * (1.1 - uvw.y);
        float rho = mix(R, r, t) / t;
        vec3 p = vec3(rho * sin(a), flatPos.y, -rho * omc(a) + r * t);
        P += p * uConeW; Nn += normalize(vec3(sin(a), (R / H) * t, cos(a))) * uConeW;
      }
      if (uDiscW > 0.0) {
        float rho = mix((1.0 - uvw.y) * H, 2.0 * R * (1.0 - uvw.y), t);
        float L = R * (1.0 - t) / t;
        float x = (rho + L) * sin(a);
        float y = mix(H * 0.5, 0.0, t) - rho + (rho + L) * omc(a);
        float th = -0.5 * PI * ease(t);
        P += vec3(x, y * cos(th), y * sin(th)) * uDiscW;
        Nn += vec3(0.0, -sin(th), cos(th)) * uDiscW;
      }
      pos = P;
      nrm = length(Nn) > 1e-5 ? normalize(Nn) : vec3(0.0, 0.0, 1.0);
    }

    // ---------- torus: roll into a tube, then bend the tube into a ring ----------
    if (uTorusT > 0.0) {
      vec3 rect = vec3((uvw.x - 0.5) * W, (uvw.y - 0.5) * H, 0.0);
      float rTube = H / (2.0 * PI);
      float RHole = 14.0; // equator on the outside, both poles meet on the inside
      float tRoll = ease(clamp(uTorusT * 2.0, 0.0, 1.0));
      float tWrap = ease(clamp(uTorusT * 2.0 - 1.0, 0.0, 1.0));
      float phi = (uvw.y - 0.5) * 2.0 * PI;
      vec3 rolled = vec3(rect.x, mix(rect.y, rTube * sin(phi), tRoll), mix(0.0, rTube * (cos(phi) - 1.0), tRoll));
      vec3 nRoll = normalize(mix(vec3(0.0, 0.0, 1.0), vec3(0.0, sin(phi), cos(phi)), tRoll));
      float xs = mix(rolled.x, (uvw.x - 0.5) * 2.0 * PI * RHole, tWrap);
      float w = xs / RHole;
      float dist = RHole + rolled.z;
      vec3 ring = vec3(dist * sin(w), rolled.y, dist * cos(w) - RHole);
      pos = mix(rolled, ring, tWrap);
      vec3 nRing = vec3(nRoll.z * sin(w), nRoll.y, nRoll.z * cos(w));
      nrm = normalize(mix(nRoll, nRing, tWrap));
    }

    vec2 g = geoUv(uvw);
    vT0 = refTile(g);

    // ---------- terrain relief ----------
    if (uRelief > 0.0) {
      float w;
      float h = 0.0;
      vec4 c = clipSampleLod(uE3T, vT0, uE3L, uE3N, lodFor(uE3N, spacing), w); h = mix(h, decodeH(c), w);
      c = clipSampleLod(uE2T, vT0, uE2L, uE2N, lodFor(uE2N, spacing), w); h = mix(h, decodeH(c), w);
      c = clipSampleLod(uE1T, vT0, uE1L, uE1N, lodFor(uE1N, spacing), w); h = mix(h, decodeH(c), w);
      c = clipSampleLod(uE0T, vT0, uE0L, uE0N, lodFor(uE0N, spacing), w); h = mix(h, decodeH(c), w);
      pos += nrm * max(h, 0.0) * uRelief;
    }
    pos += nrm * uInflate;

    vShape3D = clamp(uRevT + uTorusT, 0.0, 1.0);
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorldPos = world.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * nrm);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,j_=`
  ${Qp}
  ${Vo("uB",4)}
  ${Vo("uO",2)}
  ${Vo("uE",4)}
  ${Vo("uW",2)}
  ${Vo("uN",2)}

  varying vec2 vUv;
  varying vec2 vT0;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vShape3D;

  uniform sampler2D uTexture;   // whole-world picture (Blue Marble)
  uniform float uUseStatic;
  uniform float uOverlayOn;
  uniform float uShowGrid;
  uniform float uShowDayNight;
  uniform float uIsImagery;
  uniform float uAtmosphere;
  uniform float uHaze;          // edge haze, only when looking at the globe from afar
  uniform float uWaterFx;
  uniform float uReliefShade;   // 0..1 fade of hillshading
  uniform float uShadeZ;        // hillshade exaggeration
  uniform float uHeightColors;  // 0..1
  uniform float uTerrainOn;
  uniform float uShadows;       // 0..1
  uniform float uTime;
  uniform vec4 uWave[5];        // per octave: scale, unused, offset x, offset y
  uniform vec3 uSunDirection;
  uniform vec3 uFogColor;     // haze far away when low down (linear)
  uniform float uFogAmount;
  uniform float uFogDist;     // distance at which about 63% of the haze shows
  uniform vec4 uDetailRect;   // x0, y0, x1, y1 in map uv
  uniform float uDetailOn;
  uniform float uIsDetail;

  vec4 sampleWrapped(sampler2D tex, vec2 uv) {
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    vec2 uv2 = vec2(fract(uv.x + 0.5), uv.y);
    vec2 dx2 = dFdx(uv2), dy2 = dFdy(uv2);
    if (dot(dx2, dx2) + dot(dy2, dy2) < dot(dx, dx) + dot(dy, dy)) { dx = dx2; dy = dy2; }
    return textureGrad(tex, uv, dx, dy);
  }

  float elevAt(vec2 t, vec2 dx, vec2 dy) {
    float w, ins;
    float h = 0.0;
    vec4 c = clipSample(uE3T, t, dx, dy, uE3L, uE3N, w, ins); h = mix(h, decodeH(c), w);
    c = clipSample(uE2T, t, dx, dy, uE2L, uE2N, w, ins); h = mix(h, decodeH(c), w);
    c = clipSample(uE1T, t, dx, dy, uE1L, uE1N, w, ins); h = mix(h, decodeH(c), w);
    c = clipSample(uE0T, t, dx, dy, uE0L, uE0N, w, ins); h = mix(h, decodeH(c), w);
    return h;
  }

  // Height at a point, from the finest tile window that has it, blurred to match the step size
  float elevLod(vec2 t, float stepTiles) {
    float w;
    vec4 c = clipSampleLod(uE0T, t, uE0L, uE0N, max(0.0, log2(max(stepTiles * 256.0 * uE0L.x, 1e-6))), w);
    if (w > 0.98) return decodeH(c);
    c = clipSampleLod(uE1T, t, uE1L, uE1N, max(0.0, log2(max(stepTiles * 256.0 * uE1L.x, 1e-6))), w);
    if (w > 0.98) return decodeH(c);
    c = clipSampleLod(uE2T, t, uE2L, uE2N, max(0.0, log2(max(stepTiles * 256.0 * uE2L.x, 1e-6))), w);
    if (w > 0.98) return decodeH(c);
    c = clipSampleLod(uE3T, t, uE3L, uE3N, max(0.0, log2(max(stepTiles * 256.0 * uE3L.x, 1e-6))), w);
    return w > 0.01 ? decodeH(c) : -1e5;
  }

  // Terrain shadow: walk from this point towards the sun and see if the ground rises above the ray.
  // Uses true heights (no exaggeration), the Earth's curvature and the size of the sun's disc.
  float terrainShadow(vec2 t, float h0, vec3 S, vec3 geoN, vec3 east, vec3 north, float lat, float pixTiles) {
    float sUp = dot(S, geoN);
    if (sUp <= -0.015) return 1.0;
    vec2 horiz = vec2(dot(S, east), dot(S, north));
    float hl = length(horiz);
    if (hl < 1e-5) return 0.0;
    vec2 dirT = vec2(horiz.x, -horiz.y) / hl;  // tile y grows southwards
    float tanE = sUp / hl;
    float mPerTile = EQUATOR / uRef.x * max(cos(lat), 0.02);
    float startM = max(pixTiles * mPerTile * 1.5, 3.0);
    float maxM = clamp(9000.0 / max(tanE, 0.015), startM * 8.0, 300000.0);
    const int STEPS = 56;
    float r = pow(maxM / startM, 1.0 / float(STEPS));
    float distM = startM;
    float occl = 0.0;
    h0 = max(h0, 0.0) + 1.5;
    for (int i = 0; i < STEPS; i++) {
      vec2 p = t + dirT * (distM / mPerTile);
      float hT = max(elevLod(p, distM * (r - 1.0) / mPerTile), 0.0) - distM * distM / 12742000.0;
      float hR = h0 + distM * tanE;
      float pen = distM * 0.0093 + 1.0; // the sun's disc is about half a degree wide
      occl = max(occl, clamp((hT - hR) / pen + 0.5, 0.0, 1.0));
      if (occl >= 0.999) break;
      distM *= r;
    }
    return max(occl, smoothstep(0.02, -0.015, sUp));
  }

  // Colour by height (sRGB stops, converted to linear)
  vec3 hyps(float h) {
    vec3 c;
    if (h < 0.0) {
      float d = -h;
      c = d < 200.0 ? mix(vec3(0.62, 0.84, 0.93), vec3(0.36, 0.64, 0.85), d / 200.0)
        : d < 2000.0 ? mix(vec3(0.36, 0.64, 0.85), vec3(0.16, 0.42, 0.70), (d - 200.0) / 1800.0)
        : mix(vec3(0.16, 0.42, 0.70), vec3(0.05, 0.13, 0.32), clamp((d - 2000.0) / 6000.0, 0.0, 1.0));
    } else {
      c = h < 300.0 ? mix(vec3(0.24, 0.52, 0.26), vec3(0.50, 0.70, 0.36), h / 300.0)
        : h < 1000.0 ? mix(vec3(0.50, 0.70, 0.36), vec3(0.85, 0.80, 0.50), (h - 300.0) / 700.0)
        : h < 2000.0 ? mix(vec3(0.85, 0.80, 0.50), vec3(0.72, 0.52, 0.32), (h - 1000.0) / 1000.0)
        : h < 3500.0 ? mix(vec3(0.72, 0.52, 0.32), vec3(0.55, 0.50, 0.48), (h - 2000.0) / 1500.0)
        : mix(vec3(0.55, 0.50, 0.48), vec3(0.97, 0.97, 0.98), clamp((h - 3500.0) / 2000.0, 0.0, 1.0));
    }
    return pow(c, vec3(2.2));
  }

  // Periodic value noise with derivatives (period 256)
  float hash2(vec2 p) { p = mod(p, 256.0); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  vec3 noised(vec2 x) {
    vec2 i = floor(x);
    vec2 f = fract(x);
    vec2 u = f * f * (3.0 - 2.0 * f);
    vec2 du = 6.0 * f * (1.0 - f);
    float a = hash2(i), b = hash2(i + vec2(1.0, 0.0)), c = hash2(i + vec2(0.0, 1.0)), d = hash2(i + vec2(1.0, 1.0));
    float k = a - b - c + d;
    return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * vec2(b - a + k * u.y, c - a + k * u.x));
  }

  // Wave slope in tile directions (x east, y south); octaves smaller than a pixel fade out
  vec2 waveSlope(vec2 t, float pix) {
    vec2 grad = vec2(0.0);
    for (int i = 0; i < 5; i++) {
      float s = uWave[i].x;
      float fade = 1.0 - smoothstep(0.2, 0.8, pix * s);
      if (fade <= 0.0) continue;
      vec2 q = t * s + uWave[i].zw;
      float tt = uTime * (0.30 + 0.07 * float(i));
      vec3 n1 = noised(q + vec2(tt, tt * 0.55));
      vec3 n2 = noised(q * 1.37 + vec2(-tt * 0.8, tt * 0.9) + 17.0);
      grad += (n1.yz + n2.yz) * fade * 0.075;
    }
    return grad;
  }

  void main() {
    if (uDetailOn > 0.5 && uIsDetail < 0.5) {
      vec4 r = uDetailRect;
      vec2 m = (r.zw - r.xy) * 0.08; // overlap a little so no gap shows
      if (vUv.x > r.x + m.x && vUv.x < r.z - m.x && vUv.y > r.y + m.y && vUv.y < r.w - m.y) discard;
    }
    vec2 g = geoUv(vUv);

    // Precise tile position from the vertex shader, recomputed here across the date line
    vec2 tLow = refTile(g);
    vec2 dd = vT0 - tLow;
    dd.x -= uRef.x * floor(dd.x / uRef.x + 0.5);
    float thr = clamp(uRef.x * 0.02, 0.05, 2.0);
    vec2 t = (abs(dd.x) < thr && abs(dd.y) < thr) ? vT0 : tLow;
    vec2 dRx = dFdx(t), dRy = dFdy(t);
    dRx.x -= uRef.x * floor(dRx.x / uRef.x + 0.5);
    dRy.x -= uRef.x * floor(dRy.x / uRef.x + 0.5);
    float pix = max(length(dRx), length(dRy)); // reference tiles per screen pixel

    // ---------- base map: whole-world picture, then ever finer tile windows ----------
    vec3 col = vec3(0.03, 0.07, 0.12);
    if (uUseStatic > 0.5) col = sampleWrapped(uTexture, g).rgb;
    float w, ins;
    vec4 c;
    c = clipSample(uB3T, t, dRx, dRy, uB3L, uB3N, w, ins); col = mix(col, c.rgb / max(c.a, 1e-4), w);
    c = clipSample(uB2T, t, dRx, dRy, uB2L, uB2N, w, ins); col = mix(col, c.rgb / max(c.a, 1e-4), w);
    c = clipSample(uB1T, t, dRx, dRy, uB1L, uB1N, w, ins); col = mix(col, c.rgb / max(c.a, 1e-4), w);
    c = clipSample(uB0T, t, dRx, dRy, uB0L, uB0N, w, ins); col = mix(col, c.rgb / max(c.a, 1e-4), w);
    vec3 baseCol = col;

    // ---------- geography ----------
    float lon = (g.x - 0.5) * 2.0 * PI;
    float lat = (g.y - 0.5) * PI;
    vec3 geoN = vec3(cos(lat) * sin(lon), sin(lat), cos(lat) * cos(lon));
    vec3 east = vec3(cos(lon), 0.0, -sin(lon));
    vec3 north = cross(geoN, east);
    vec3 S = normalize(uSunDirection);
    float d = dot(geoN, S);
    float dayMix = smoothstep(-0.10, 0.10, d);
    vec3 lightFixed = normalize(-east * 0.5 + north * 0.55 + geoN * 0.7);
    vec3 L = normalize(mix(lightFixed, S, uShowDayNight));

    vec3 N = normalize(vWorldNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 V = normalize(cameraPosition - vWorldPos);

    // ---------- water ----------
    float lum = dot(baseCol, vec3(0.2126, 0.7152, 0.0722));
    float guess = smoothstep(0.07, 0.025, lum) * smoothstep(1.15, 1.8, baseCol.b / max(baseCol.r, 0.004)) * uIsImagery;
    float mv = 0.0, mw = 0.0;
    c = clipSample(uW1T, t, dRx, dRy, uW1L, uW1N, w, ins); mv = mix(mv, c.r / max(c.a, 1e-4), w); mw = max(mw, w);
    c = clipSample(uW0T, t, dRx, dRy, uW0L, uW0N, w, ins); mv = mix(mv, c.r / max(c.a, 1e-4), w); mw = max(mw, w);
    float water = mix(guess, smoothstep(0.36, 0.45, mv), mw);
    // the land/water map is only ~300 m detailed: when zoomed in further on imagery, also require water-like colour
    float maskCoarse = smoothstep(9.0, 12.0, uRef.w) * uIsImagery;
    float looksWet = smoothstep(0.12, 0.04, lum) * smoothstep(0.9, 1.4, (baseCol.b + baseCol.g * 0.5) / max(baseCol.r * 1.5, 0.004));
    water *= mix(1.0, looksWet, maskCoarse);

    // ---------- terrain: colour by height and hillshading ----------
    float shadow = 0.0;
    if (uTerrainOn > 0.5) {
      float h = elevAt(t, dRx, dRy);
      if (uShadows > 0.001) shadow = terrainShadow(t, h, S, geoN, east, north, lat, pix) * uShadows;
      if (uHeightColors > 0.001) {
        float shadeLum = mix(1.0, clamp(lum * 3.0 + 0.55, 0.6, 1.25), uIsImagery * 0.5);
        col = mix(col, hyps(h) * shadeLum, 0.85 * uHeightColors);
      }
      if (uReliefShade > 0.001) {
        float sFine = uE0N.z > 0.5 ? uE0L.x : (uE1N.z > 0.5 ? uE1L.x : (uE2N.z > 0.5 ? uE2L.x : uE3L.x));
        float dlt = max(pix * 1.2, 1.0 / (256.0 * sFine));
        float hE = elevAt(t + vec2(dlt, 0.0), dRx, dRy);
        float hW = elevAt(t - vec2(dlt, 0.0), dRx, dRy);
        float hN = elevAt(t - vec2(0.0, dlt), dRx, dRy);
        float hS = elevAt(t + vec2(0.0, dlt), dRx, dRy);
        float metres = dlt * EQUATOR / uRef.x * max(cos(lat), 0.02);
        float zf = uShadeZ * mix(1.0, 3.0, clamp((6.0 - uRef.w) / 6.0, 0.0, 1.0)); // stronger when zoomed out
        vec2 slope = vec2(hE - hW, hN - hS) / (2.0 * metres) * zf;
        vec3 nT = normalize(geoN - east * slope.x - north * slope.y);
        float ratio = clamp(max(dot(nT, L), 0.0) / max(dot(geoN, L), 0.2), 0.15, 1.9);
        float amt = uReliefShade * (h < 0.0 ? 0.45 : 1.0) * (1.0 - water * uWaterFx * 0.8);
        col *= mix(1.0, ratio, amt);
      }
    }

    // ---------- water effect: deeper colour, moving ripples, sky reflection ----------
    vec3 Nw = N;
    float wfx = water * uWaterFx;
    if (wfx > 0.001) {
      vec2 sl = waveSlope(t, pix);
      vec3 nGeo = normalize(geoN - east * sl.x + north * sl.y);
      // tangent directions of the actual surface (works on every shape)
      vec3 dp1 = dFdx(vWorldPos), dp2 = dFdy(vWorldPos);
      vec3 dp2perp = cross(dp2, N), dp1perp = cross(N, dp1);
      vec3 Tx = dp2perp * dRx.x + dp1perp * dRy.x;
      vec3 Ty = dp2perp * dRx.y + dp1perp * dRy.y;
      if (dot(Tx, Tx) > 1e-20 && dot(Ty, Ty) > 1e-20) {
        Nw = normalize(N - normalize(Tx) * sl.x * 1.2 - normalize(Ty) * sl.y * 1.2);
      }
      vec3 deep = vec3(0.006, 0.03, 0.065);
      vec3 waterCol = mix(col, deep, uIsImagery > 0.5 ? 0.5 : 0.3);
      float rip = clamp(0.8 + 1.4 * (dot(nGeo, L) - dot(geoN, L)), 0.55, 1.35);
      col = mix(col, waterCol * rip, wfx);
    }

    // ---------- shadows: like a shade map, cool and see-through ----------
    if (shadow > 0.001) {
      float dim = mix(1.0, 0.0, uShowDayNight * (1.0 - dayMix)); // no double darkening at night
      col = mix(col, col * vec3(0.16, 0.2, 0.32) + vec3(0.004, 0.008, 0.02), shadow * dim);
    }

    // ---------- day / night ----------
    if (uShowDayNight > 0.001) {
      float sunlight = mix(0.45, 1.0, smoothstep(-0.05, 0.45, d));
      float twilight = exp(-pow(d / 0.09, 2.0));
      vec3 day = col * sunlight * mix(vec3(1.0), vec3(1.0, 0.68, 0.45), twilight * 0.55);

      vec3 night = col * mix(0.045, 0.28, 1.0 - uIsImagery);
      float lw, lins;
      vec3 lrgb = vec3(0.0);
      vec4 lc = clipSample(uN1T, t, dRx, dRy, uN1L, uN1N, lw, lins); lrgb = mix(lrgb, lc.rgb / max(lc.a, 1e-4), lw);
      lc = clipSample(uN0T, t, dRx, dRy, uN0L, uN0N, lw, lins); lrgb = mix(lrgb, lc.rgb / max(lc.a, 1e-4), lw);
      // the lights data stops at ~1 km detail: let them fade back when zoomed in further
      float lightsZoomFade = mix(1.0, 0.25, smoothstep(9.0, 13.0, uRef.w));
      float lightLum = dot(lrgb, vec3(0.3, 0.5, 0.2));
      lrgb *= smoothstep(0.06, 0.25, lightLum);
      vec3 lights = pow(lrgb, vec3(1.15)) * vec3(1.0, 0.76, 0.45) * mix(0.9, 2.2, uIsImagery) * lightsZoomFade;
      night += lights;

      // Sun glint on water (3D shapes)
      vec3 Hv = normalize(S + V);
      float glintMask = max(water * uIsImagery, wfx) * (1.0 - 0.6 * smoothstep(0.25, 0.6, lum)) * (1.0 - shadow);
      if (wfx > 0.001) {
        float nh = max(dot(Nw, Hv), 0.0);
        // sharp sparkles only once the waves are big enough to see; from afar a soft sheen
        float waveVis = 1.0 - smoothstep(0.2, 0.8, pix * uWave[2].x);
        float sparkle = mix(pow(nh, 220.0) * 0.4, pow(nh, 600.0) * 3.0, waveVis);
        day += vec3(1.0, 0.9, 0.72) * (sparkle + pow(nh, 40.0) * 0.06) * glintMask * vShape3D * dayMix;
      } else {
        float nh = max(dot(N, Hv), 0.0);
        day += vec3(1.0, 0.88, 0.68) * (pow(nh, 220.0) * 0.4 + pow(nh, 30.0) * 0.05) * glintMask * vShape3D * dayMix;
      }
      vec3 lit = mix(night, day, dayMix);
      col = mix(col, lit, uShowDayNight);
    }

    // sky reflected in the water, strongest at grazing angles
    if (wfx > 0.001) {
      float fres = 0.02 + 0.98 * pow(1.0 - max(dot(Nw, V), 0.0), 5.0);
      vec3 sky = mix(vec3(0.20, 0.36, 0.62), vec3(0.55, 0.68, 0.85), fres);
      float skyLight = mix(1.0, 0.05 + 0.95 * dayMix, uShowDayNight);
      col += sky * min(fres, 0.6) * 0.35 * skyLight * wfx;
    }

    // ---------- overlay (trails, railways, place names) ----------
    if (uOverlayOn > 0.5) {
      vec3 orgb = vec3(0.0);
      float oa = 0.0;
      c = clipSample(uO1T, t, dRx, dRy, uO1L, uO1N, w, ins); orgb = mix(orgb, c.rgb / max(c.a, 1e-4), ins * step(1e-3, c.a)); oa = mix(oa, c.a, ins);
      c = clipSample(uO0T, t, dRx, dRy, uO0L, uO0N, w, ins); orgb = mix(orgb, c.rgb / max(c.a, 1e-4), ins * step(1e-3, c.a)); oa = mix(oa, c.a, ins);
      float keep = mix(1.0, 0.35 + 0.65 * dayMix, uShowDayNight * 0.5); // labels stay readable at night
      col = mix(col, orgb * keep, oa);
    }

    // ---------- atmosphere haze along the globe's edge ----------
    if (uAtmosphere > 0.001) {
      float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
      float light = mix(1.0, 0.15 + 0.85 * dayMix, uShowDayNight);
      col = mix(col, vec3(0.32, 0.58, 1.0) * light, rim * 0.6 * uAtmosphere * uHaze);
    }

    // ---------- haze: distant land fades into the sky colour when you are low down ----------
    if (uFogAmount > 0.001) {
      float fd = length(cameraPosition - vWorldPos);
      col = mix(col, uFogColor, uFogAmount * (1.0 - exp(-fd / uFogDist)));
    }

    // ---------- graticule: thin anti-aliased lines every 15 degrees ----------
    if (uShowGrid > 0.5) {
      vec2 gg = g * vec2(24.0, 12.0);
      vec2 fw = max(fwidth(gg), vec2(1e-6));
      vec2 dist = abs(fract(gg - 0.5) - 0.5) / fw;
      float line = 1.0 - min(min(dist.x, dist.y), 1.0);
      vec2 ge = abs(g - 0.5) / max(fwidth(g), vec2(1e-7));
      float equator = 1.0 - min(ge.y / 1.2, 1.0);
      float strength = max(line * 0.11, equator * 0.24);
      col = mix(col, vec3(0.85, 0.92, 1.0), strength);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`.replace(/EQUATOR/g,Xx.toFixed(1)),Z_=`
  ${Qp}
  varying vec2 vUv;
  varying vec2 vT0;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vShape3D;
  uniform float uPickMode;
  uniform vec4 uDetailRect;
  uniform float uDetailOn;
  uniform float uIsDetail;
  void main() {
    if (uDetailOn > 0.5 && uIsDetail < 0.5) {
      vec4 r = uDetailRect;
      vec2 m = (r.zw - r.xy) * 0.08;
      if (vUv.x > r.x + m.x && vUv.x < r.z - m.x && vUv.y > r.y + m.y && vUv.y < r.w - m.y) discard;
    }
    if (uPickMode < 0.5) gl_FragColor = vec4(geoUv(vUv), vUv.x, vUv.y + 10.0);
    else gl_FragColor = vec4(vWorldPos, 1.0);
  }
`,PA=`
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,IA=`
  varying vec3 vWorld;
  uniform float uIntensity;
  uniform float uRadius;
  uniform float uAtmoRadius;
  uniform float uDayNight;
  uniform vec3 uSunDir;
  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorld - ro);
    float tc = max(dot(-ro, rd), 0.0);
    vec3 cp = ro + rd * tc;
    float dist = length(cp);
    float h = clamp((dist - uRadius) / (uAtmoRadius - uRadius), 0.0, 1.0);
    // rays that would hit the ground are hidden by it; fading them avoids a flickering bright rim
    float glow = pow(1.0 - h, 3.2) * smoothstep(uRadius * 0.997, uRadius * 1.002, dist);
    float sunF = dot(normalize(cp), normalize(uSunDir));
    float lit = mix(1.0, smoothstep(-0.35, 0.25, sunF), uDayNight);
    float sunset = exp(-pow(sunF / 0.2, 2.0)) * uDayNight;
    vec3 col = mix(vec3(0.28, 0.56, 1.0), vec3(1.0, 0.5, 0.25), sunset * 0.55);
    float a = glow * (0.08 + 0.92 * lit) * uIntensity;
    gl_FragColor = vec4(col, a);
  }
`,BA=`
  attribute float aSize;
  attribute float aBright;
  attribute vec3 aColor;
  attribute float aPhase;
  uniform float uPixelRatio;
  uniform float uTime;
  varying vec3 vColor;
  varying float vBright;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.88 + 0.12 * sin(uTime * (0.6 + fract(aPhase) * 1.4) + aPhase * 6.283);
    vColor = aColor;
    vBright = aBright * twinkle;
    gl_PointSize = aSize * uPixelRatio;
  }
`,FA=`
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vBright;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r2 = dot(c, c) * 4.0;
    float a = exp(-r2 * 5.0) * vBright * uOpacity;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,HA=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,GA=`
  varying vec3 vDir;
  uniform vec3 uGalNormal;
  uniform vec3 uGalCenter;
  uniform float uOpacity;
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float v = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
  void main() {
    vec3 d = normalize(vDir);
    float h = dot(d, uGalNormal);
    float band = exp(-pow(h / 0.17, 2.0));
    float core = exp(-pow(distance(d, uGalCenter) / 0.55, 2.0));
    float clouds = fbm(d * 4.0);
    float dust = smoothstep(0.45, 0.75, fbm(d * 7.0 + 3.1)) * exp(-pow(h / 0.05, 2.0));
    float glow = band * (0.35 + 0.9 * clouds) * (0.55 + 0.9 * core) * (1.0 - 0.75 * dust);
    vec3 col = mix(vec3(0.42, 0.5, 0.75), vec3(0.95, 0.82, 0.68), core * 0.7) * glow * 0.085;
    col += vec3(0.35, 0.18, 0.45) * smoothstep(0.62, 0.85, fbm(d * 2.2 + 7.0)) * 0.02;
    gl_FragColor = vec4(col * uOpacity, 1.0);
  }
`,VA=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kA=`
  varying vec3 vDir;
  uniform vec3 uUp;
  uniform vec3 uSun;
  uniform float uAmount;
  uniform float uDay;
  uniform float uDip; // sine of how far the horizon sits below level
  void main() {
    vec3 d = normalize(vDir);
    float e = (dot(d, uUp) + uDip) / (1.0 + uDip);
    float sunE = dot(uSun, uUp);
    vec3 zenith = vec3(0.16, 0.38, 0.78);
    vec3 horizon = vec3(0.66, 0.80, 0.95);
    vec3 col = mix(horizon, zenith, pow(clamp(e, 0.0, 1.0), 0.45));
    // warm glow along the horizon on the side of a low sun
    vec3 hd = d - uUp * e;
    vec3 hs = uSun - uUp * sunE;
    float sunSide = (length(hd) > 1e-4 && length(hs) > 1e-4) ? max(dot(normalize(hd), normalize(hs)), 0.0) : 0.0;
    float low = 1.0 - smoothstep(0.0, 0.35, sunE);
    col = mix(col, vec3(1.0, 0.56, 0.30), low * pow(sunSide, 3.0) * exp(-max(e, 0.0) * 7.0) * 0.85);
    // the sun and the bright haze around it
    float cs = max(dot(d, uSun), 0.0);
    col += vec3(1.0, 0.92, 0.75) * (pow(cs, 900.0) * 6.0 + pow(cs, 14.0) * 0.22) * step(-0.02, sunE);
    col *= mix(0.03, 1.0, uDay);
    gl_FragColor = vec4(col, uAmount * uDay);
  }
`,WA=`
  varying vec2 vUv;
  varying vec2 vT0;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vShape3D;
  uniform float uHaloIntensity;
  uniform float uDayNight;
  uniform vec3 uSunDirection;
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float edge = clamp(-dot(N, V), 0.0, 1.0);    // 0 at the outer edge of the glow, rising inwards
    float glow = pow(edge, 1.6) * (1.0 - smoothstep(0.55, 1.0, edge) * 0.6);
    float lit = mix(1.0, smoothstep(-0.4, 0.3, dot(N, normalize(uSunDirection))), uDayNight);
    vec3 col = vec3(0.30, 0.56, 1.0);
    gl_FragColor = vec4(col, glow * (0.1 + 0.9 * lit) * uHaloIntensity * 0.9);
  }
`,XA=`
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,qA=`
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  uniform float uOpacity;
  uniform float uDayNight;
  uniform vec3 uSunDirection;
  float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
  float n1(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
  void main() {
    float a = vUv.x * 1440.0;
    // icicles: a thin sheet of ice everywhere, long spikes here and there
    float spike = pow(n1(a * 0.9), 3.0) * 0.85 + n1(a * 0.21) * 0.12;
    float tip = 0.06 + spike;
    float down = 1.0 - vUv.y;                       // 0 at the rim, 1 at the bottom of the band
    float width = fract(a * 0.9);
    float taper = 1.0 - abs(width - 0.5) * 2.0;     // icicles narrow towards their tips
    float len = mix(0.06, tip, smoothstep(0.0, 0.25, taper));
    if (down > len) discard;
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
    float fres = pow(1.0 - abs(dot(N, V)), 2.0);
    float light = mix(1.0, 0.25 + 0.75 * max(dot(N, normalize(uSunDirection)) * 0.5 + 0.5, 0.0), uDayNight);
    vec3 col = mix(vec3(0.62, 0.80, 0.95), vec3(0.92, 0.97, 1.0), fres) * light;
    col *= mix(1.0, 0.75, down / max(len, 1e-3));   // a little deeper blue towards the tips
    gl_FragColor = vec4(col, uOpacity * (0.82 + 0.18 * fres));
  }
`,YA=`
  attribute float aAngle;
  attribute float aHeight;
  attribute float aBand;
  varying float vAngle;
  varying float vHeight;
  varying float vBand;
  varying vec3 vWorld;
  void main() {
    vAngle = aAngle;
    vHeight = aHeight;
    vBand = aBand;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,jA=`
  varying float vAngle;
  varying float vHeight;
  varying float vBand;
  varying vec3 vWorld;
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uSun;
  float h1(float x) { return fract(sin(x * 91.7) * 43758.5453); }
  float n1(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
  void main() {
    float t = uTime;
    float a = vAngle;
    // bright folds that drift along the oval, with fine vertical rays
    float folds = n1(a * 9.0 + t * 0.05) * 0.7 + n1(a * 23.0 - t * 0.09) * 0.5;
    float rays = 0.55 + 0.45 * n1(a * 420.0 + n1(a * 30.0 + t * 0.2) * 8.0);
    float h = vHeight;
    float lower = smoothstep(0.0, 0.06, h) * exp(-h * 3.2);       // sharp bottom edge, fading upwards
    vec3 green = vec3(0.25, 1.0, 0.55) * lower;
    vec3 red = vec3(0.75, 0.15, 0.45) * smoothstep(0.25, 0.7, h) * (1.0 - h) * 0.6;
    if (vBand > 0.5) {
      // seen from above: a soft green ribbon, brightest in the middle
      float across = exp(-h * h * 3.0);
      green = vec3(0.25, 1.0, 0.55) * across * 0.55;
      red = vec3(0.6, 0.15, 0.4) * across * 0.12;
      rays = 1.0;
    }
    float glowAmt = (0.25 + smoothstep(0.35, 0.9, folds)) * rays;
    // only seen in a dark sky
    float sunUp = dot(normalize(vWorld), normalize(uSun));
    float dark = smoothstep(0.02, -0.18, sunUp);
    gl_FragColor = vec4((green + red) * glowAmt * uIntensity * dark * 2.2, 1.0);
  }
`,ZA=`
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,KA=`
  varying vec3 vWorld;
  uniform sampler2D uCover;     // r = low, g = mid, b = high cloud cover (0..1), equirectangular, 10 degree cells
  uniform float uOpacity;
  uniform float uR;             // ground
  uniform float uRb;            // cloud base
  uniform float uRt;            // cloud top
  uniform vec3 uSun;
  uniform float uDayNight;
  uniform float uTime;
  uniform float uPixelAngle;    // radians per screen pixel
  #define PI 3.14159265359

  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }

  vec3 coverAt(vec3 dir) {
    // wobble the lookup a little so the data grid never shows
    dir = normalize(dir + (vec3(noise(dir * 7.0), noise(dir * 7.0 + 11.0), noise(dir * 7.0 + 23.0)) - 0.5) * 0.07);
    float lat = asin(clamp(dir.y, -1.0, 1.0)) * 180.0 / PI;
    float lon = atan(dir.x, dir.z) * 180.0 / PI;
    vec2 uv = vec2((lon + 185.0) / 360.0, clamp((lat + 85.0) / 170.0, 0.0, 1.0));
    return texture2D(uCover, uv).rgb;
  }

  // density at a point; footprint = size of one pixel there (fades detail that would shimmer)
  float density(vec3 p, float footprint) {
    float r = length(p);
    float h = (r - uRb) / (uRt - uRb);              // 0 at cloud base, 1 at the top
    if (h < 0.0 || h > 1.0) return 0.0;
    vec3 cov = coverAt(p / r);
    // which layer we are in: low clouds are thick, high clouds thin streaks
    float low = cov.r * smoothstep(0.0, 0.05, h) * (1.0 - smoothstep(0.18, 0.3, h));
    float mid = cov.g * smoothstep(0.2, 0.3, h) * (1.0 - smoothstep(0.5, 0.62, h));
    float high = cov.b * smoothstep(0.62, 0.72, h) * (1.0 - smoothstep(0.92, 1.0, h)) * 0.6;
    float cover = max(max(low, mid), high);
    if (cover < 0.02) return 0.0;
    vec3 q = p + vec3(uTime * 0.0012, 0.0, uTime * 0.0007);   // slow drift
    // every octave fades to its average once it is smaller than a pixel (no sparkle from afar)
    float w0 = 1.0 - smoothstep(0.1, 0.35, footprint * 0.9);
    float w1 = 1.0 - smoothstep(0.1, 0.35, footprint * 3.2);
    float w2 = 1.0 - smoothstep(0.1, 0.35, footprint * 11.0);
    float w3 = 1.0 - smoothstep(0.1, 0.35, footprint * 37.0);
    float n = mix(0.5, noise(q * 0.9), w0) * 0.35
            + mix(0.5, noise(q * 3.2), w1) * 0.33
            + (w2 > 0.0 ? mix(0.5, noise(q * 11.0), w2) : 0.5) * 0.21
            + (w3 > 0.0 ? mix(0.5, noise(q * 37.0), w3) : 0.5) * 0.11;
    float soft = mix(0.5, 0.16, w1);
    return smoothstep(1.0 - cover - soft * 0.5, 1.0 - cover + soft * 0.5, n) * cover;
  }

  vec2 sphereHit(vec3 ro, vec3 rd, float R) {
    float b = dot(ro, rd);
    float c = dot(ro, ro) - R * R;
    float d = b * b - c;
    if (d < 0.0) return vec2(1e9, -1e9);
    float s = sqrt(d);
    return vec2(-b - s, -b + s);
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorld - ro);
    vec2 top = sphereHit(ro, rd, uRt);
    if (top.y < 0.0) discard;
    float t0 = max(top.x, 0.0);
    float t1 = top.y;
    vec2 ground = sphereHit(ro, rd, uR);
    if (ground.x > 0.0) t1 = min(t1, ground.x);           // stop at the ground
    vec2 base = sphereHit(ro, rd, uRb);
    // above the clouds looking down: march from the top to the cloud base only
    if (base.x > t0 && base.x < t1) t1 = base.x;
    if (t1 <= t0) discard;

    const int STEPS = 20;
    float dt = (t1 - t0) / float(STEPS);
    float trans = 1.0;
    vec3 col = vec3(0.0);
    vec3 S = normalize(uSun);
    for (int i = 0; i < STEPS; i++) {
      float t = t0 + (float(i) + 0.5) * dt;
      vec3 p = ro + rd * t;
      float foot = t * uPixelAngle;
      float d = density(p, foot);
      if (d <= 0.001) continue;
      // light: how much cloud lies towards the sun, and is the sun up here
      float toward = density(p + S * (uRt - uRb) * 0.6, foot);
      float sunUp = dot(normalize(p), S);
      float day = mix(1.0, smoothstep(-0.12, 0.08, sunUp), uDayNight);
      vec3 lightCol = mix(vec3(1.0, 0.62, 0.38), vec3(1.0, 0.98, 0.95), smoothstep(-0.05, 0.3, sunUp));
      float lit = exp(-toward * 3.0) * 0.85 + 0.15;
      vec3 c = lightCol * lit * day + vec3(0.35, 0.45, 0.6) * 0.12 * day + vec3(0.02, 0.025, 0.04);
      float a = 1.0 - exp(-d * dt * 260.0);
      col += trans * a * c;
      trans *= 1.0 - a;
      if (trans < 0.02) break;
    }
    float alpha = (1.0 - trans) * uOpacity;
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col / max(1.0 - trans, 1e-4), alpha);
  }
`;function QA(s){const i=document.createElement("canvas");i.width=256,i.height=256;const r=i.getContext("2d"),l=r.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.forEach(([d,h])=>l.addColorStop(d,h)),r.fillStyle=l,r.fillRect(0,0,256,256);const c=new Fx(i);return c.colorSpace=yi,c}function JA(s){return new Promise((t,i)=>{new gA().load(s,r=>{r.colorSpace=yi,r.wrapS=dc,r.wrapT=Oa,r.minFilter=Sr,r.magFilter=Vi,r.anisotropy=8,t(r)},void 0,i)})}const $A=({settings:s,sidebarOffset:t,resetOrbitTrigger:i})=>{const r=Ye.useRef(null),l=Ye.useRef(null),c=Ye.useRef(null),d=Ye.useRef(null),h=Ye.useRef(null),p=Ye.useRef(s),m=Ye.useRef(t),g=Ye.useRef(t),v=Ye.useRef(null),y=Ye.useRef(0),M=Ye.useRef(!1),E=Ye.useRef(0),[A,S]=Ye.useState(0),_=Ye.useRef(null),P=Ye.useRef(null);Ye.useEffect(()=>{p.current=s,m.current=t,y.current++},[s,t]),Ye.useEffect(()=>{if(i>0&&d.current){const k=d.current;if(!(l.current?k.camera:null))return;const U=k.target.clone(),G=k.base.distanceTo(U);k.resetTilt(),v.current=p.current.viewMode==="DISC"?q_(U,G):new W(U.x,U.y,U.z+G)}},[i]),Ye.useEffect(()=>{let k=!1;const L=h.current,U=c.current;if(!L||!U)return;const G=jo[s.mapLayer]??jo.BLUE_MARBLE;return L.base.setSource(G.source),E.current=performance.now(),U.uniforms.uIsImagery.value=G.imagery?1:0,y.current++,G.staticUrl?(M.current=!0,JA(G.staticUrl).then(C=>{var H;if(k||!c.current){C.dispose();return}const w=c.current.uniforms;(H=w.uTexture.value)==null||H.dispose(),w.uTexture.value=C,w.uUseStatic.value=1,M.current=!1}).catch(()=>{M.current=!1})):U.uniforms.uUseStatic.value=0,()=>{k=!0}},[s.mapLayer,A]),Ye.useEffect(()=>{const k=h.current,L=c.current;if(!k||!L)return;const U=s.overlayLayer==="NONE"?null:s.overlayLayer==="PISTES"?k_(()=>{var G;(G=h.current)==null||G.overlay.setSource(k_()),y.current++}):Wx[s.overlayLayer];k.overlay.setSource(U),E.current=performance.now(),L.uniforms.uOverlayOn.value=U?1:0,y.current++},[s.overlayLayer,A]);const O=s.showRelief||s.showHeightColors||s.shading!=="NONE";Ye.useEffect(()=>{const k=h.current;k&&(k.elev.setSource(O?Hd:null),y.current++)},[O,A]);const D=s.showDayNight||s.showWater;return Ye.useEffect(()=>{const k=h.current;!k||!D||k.water.enabled||(k.water.setSource(wA),k.night.setSource(CA),y.current++)},[D,A]),Ye.useEffect(()=>{var Ws;if(!r.current||l.current)return;const k=new D_;k.background=new Be(66058);const L=new ya(45,window.innerWidth/window.innerHeight,.1,2e4);{const Wt=Math.tan(xa.degToRad(22.5));L.position.set(0,0,Math.max(250,cn*1.3/(Wt*L.aspect)))}const U=new lA({antialias:!0});U.setSize(window.innerWidth,window.innerHeight),U.setPixelRatio(Math.min(window.devicePixelRatio,2)),U.outputColorSpace=yi,U.toneMapping=Er,r.current.appendChild(U.domElement),l.current=U;const G=U.extensions.has("EXT_color_buffer_float"),C={base:new ac([{N:8,dz:0},{N:8,dz:-2},{N:8,dz:-4},{N:8,fixedZ:3}],!1),overlay:new ac([{N:8,dz:0},{N:8,dz:-2}],!1),elev:new ac([{N:8,dz:0},{N:8,dz:-2},{N:8,dz:-4},{N:8,fixedZ:3}],!0),water:new ac([{N:4,dz:-1},{N:8,fixedZ:3}],!0),night:new ac([{N:8,dz:-1},{N:8,fixedZ:3}],!1)};h.current=C;const w=(Wt,de)=>{const Kt={};return de.levels.forEach((jt,Ht)=>{Kt[`${Wt}${Ht}T`]=jt.uTex,Kt[`${Wt}${Ht}L`]=jt.uL,Kt[`${Wt}${Ht}N`]=jt.uLn}),Kt},H=new Lp(new Uint8Array([10,20,35,255]),1,1);H.needsUpdate=!0;const B={uRevT:{value:0},uSphereW:{value:0},uCylinderW:{value:0},uConeW:{value:0},uDiscW:{value:0},uTorusT:{value:0},uMercatorT:{value:0},uGallPetersT:{value:0},uSinusoidalT:{value:0},uRobinsonT:{value:0},uInfiniteT:{value:0},uRef:{value:new fn(1,0,0,0)},uRelief:{value:0},uTexture:{value:H},uUseStatic:{value:0},uOverlayOn:{value:0},uShowGrid:{value:p.current.showGrid?1:0},uShowDayNight:{value:p.current.showDayNight?1:0},uIsImagery:{value:(Ws=jo[p.current.mapLayer])!=null&&Ws.imagery?1:0},uAtmosphere:{value:0},uHaze:{value:1},uWaterFx:{value:0},uReliefShade:{value:0},uShadeZ:{value:2},uHeightColors:{value:0},uTerrainOn:{value:0},uShadows:{value:0},uInflate:{value:0},uWarp:{value:1},uUvRect:{value:new fn(0,0,1,1)},uVertSpacing:{value:1/720},uDetailRect:{value:new fn(0,0,0,0)},uFogColor:{value:new W(.35,.58,.89)},uFogAmount:{value:0},uFogDist:{value:1.5},uDetailOn:{value:0},uIsDetail:{value:0},uTime:{value:0},uWave:{value:Y_.map(()=>new fn)},uSunDirection:{value:new W(1,0,0)},...w("uB",C.base),...w("uO",C.overlay),...w("uE",C.elev),...w("uW",C.water),...w("uN",C.night)},K=new jn({vertexShader:oc,fragmentShader:j_,uniforms:B,side:Di});c.current=K;const ft=new el(1,1,720,360),gt=new Zn(ft,K);gt.scale.setScalar(La),gt.frustumCulled=!1,k.add(gt);const I=384,Y=new fn(0,0,1,1),$={uUvRect:{value:Y},uVertSpacing:{value:1/I},uIsDetail:{value:1},uWarp:{value:2.6}},St=new el(1,1,I,I),Tt=new jn({vertexShader:oc,fragmentShader:j_,uniforms:{...B,...$},side:Di}),z=new Zn(St,Tt);z.scale.setScalar(La),z.frustumCulled=!1,z.visible=!1,k.add(z);const rt=new D_,yt=new jn({vertexShader:oc,fragmentShader:Z_,uniforms:{...B,uPickMode:{value:0}},side:Di}),Q=new Zn(ft,yt);Q.scale.setScalar(La),Q.frustumCulled=!1,rt.add(Q);const ht=new jn({vertexShader:oc,fragmentShader:Z_,uniforms:{...B,...$,uPickMode:yt.uniforms.uPickMode},side:Di}),Et=new Zn(St,ht);Et.scale.setScalar(La),Et.frustumCulled=!1,Et.visible=!1,rt.add(Et);const pt=48,Pt=28,Gt=G?qa:il,ue=new Rr(pt,Pt,{type:Gt,format:aa,depthBuffer:!0}),Ke=new Rr(1,1,{type:Gt,format:aa,depthBuffer:!0}),fe=new Float32Array(pt*Pt*4),tn=new Float32Array(4),Z=new Uint16Array(pt*Pt*4),Kn=new Be,Ee=(Wt,de)=>{yt.uniforms.uPickMode.value=de;const Kt=L.near,jt=L.far;L.near=T(),L.updateProjectionMatrix();const Ht=U.getRenderTarget();U.getClearColor(Kn);const ge=U.getClearAlpha();U.setRenderTarget(Wt),U.setClearColor(0,0),U.clear(),U.render(rt,L),U.setRenderTarget(Ht),U.setClearColor(Kn,ge),L.near=Kt,L.far=jt,L.updateProjectionMatrix()},Ce=(Wt,de,Kt,jt)=>{if(G){U.readRenderTargetPixels(Wt,0,0,de,Kt,jt);return}const Ht=de*Kt*4===Z.length?Z:new Uint16Array(de*Kt*4);U.readRenderTargetPixels(Wt,0,0,de,Kt,Ht);for(let ge=0;ge<de*Kt*4;ge++)jt[ge]=f1.fromHalfFloat(Ht[ge])},te=()=>g.current/2,je=()=>K.uniforms.uRelief.value*9e3*La,Jt=()=>zt.rev>.99&&ke.sphere>.99,N=()=>zt.rev<1e-4&&zt.torus<1e-4,T=()=>{let Wt=L.near*2;return Jt()?Wt=L.position.length()-cn-je():N()&&(Wt=L.position.z-je()),Math.max(Wt*.5,1e-5)},at=new Hx,mt=new Fe,Mt=(Wt,de)=>{const Kt=window.innerWidth,jt=window.innerHeight,Ht=te();L.setViewOffset(Kt,jt,Ht+Wt,de,1,1),Ee(Ke,1),L.setViewOffset(Kt,jt,Ht,0,Kt,jt),Ce(Ke,1,1,tn);let ge=tn[3]<.5?null:new W(tn[0],tn[1],tn[2]);if(Jt()){L.updateMatrixWorld(),mt.set(Wt/Kt*2-1,-(de/jt)*2+1),at.setFromCamera(mt,L);const pe=at.ray.intersectSphere(new sl(new W,cn),new W),We=je()*2+cn*.002;(ge&&(ge.dot(L.position)<=0||pe&&ge.distanceTo(L.position)>pe.distanceTo(L.position)+We)||!ge&&pe)&&(ge=pe)}return ge},et=new AA(L,U.domElement);et.camera=L,d.current=et,et.pickWorld=Mt,et.onStart=()=>{v.current=null};const Zt=cn*1.14,Ct=new jn({vertexShader:PA,fragmentShader:IA,uniforms:{uIntensity:{value:0},uRadius:{value:cn},uAtmoRadius:{value:Zt},uDayNight:{value:1},uSunDir:{value:new W(1,0,0)}},transparent:!0,side:ni,blending:Ps,depthWrite:!1}),Ft=new Wo(Zt,96,64),ye=new Zn(Ft,Ct);ye.visible=!1,k.add(ye);const bt=new uc;k.add(bt);const It=new W(.35,.86,.38).normalize(),$t=new W(.82,-.2,-.53).normalize().projectOnPlane(It).normalize(),Yt=new jn({vertexShader:HA,fragmentShader:GA,uniforms:{uGalNormal:{value:It},uGalCenter:{value:$t},uOpacity:{value:1}},side:ni,depthWrite:!1,depthTest:!1}),Nt=new Wo(5050,64,32),ae=new Zn(Nt,Yt);ae.renderOrder=-2,bt.add(ae);const he=9e3,X=he+9e3,Dt=new Float32Array(X*3),ut=new Float32Array(X),xt=new Float32Array(X),Ut=new Float32Array(X*3),Lt=new Float32Array(X),oe=new W().crossVectors(It,new W(0,0,1)).normalize(),mn=new W().crossVectors(It,oe).normalize(),gn=new W,Ve=()=>{let Wt=0;for(let de=0;de<4;de++)Wt+=Math.random();return(Wt-2)/.577},In=[new Be(.68,.78,1),new Be(.85,.9,1),new Be(1,1,1),new Be(1,.93,.8),new Be(1,.8,.6)];for(let Wt=0;Wt<X;Wt++){const de=Wt>=he;if(de){const Ht=Math.random()*Math.PI*2;gn.copy(oe).multiplyScalar(Math.cos(Ht)).addScaledVector(mn,Math.sin(Ht)).addScaledVector(It,Ve()*.07).normalize()}else{const Ht=2*Math.PI*Math.random(),ge=Math.acos(2*Math.random()-1);gn.set(Math.sin(ge)*Math.cos(Ht),Math.sin(ge)*Math.sin(Ht),Math.cos(ge))}gn.multiplyScalar(5e3),Dt.set([gn.x,gn.y,gn.z],Wt*3);const Kt=Math.pow(Math.random(),de?9:6);ut[Wt]=(de?1.6:2)+Kt*7,xt[Wt]=(de?.22:.3)+Kt*.9+Math.random()*.2;const jt=In[Math.min(In.length-1,Math.floor(Math.pow(Math.random(),1.4)*In.length))];Ut.set([jt.r,jt.g,jt.b],Wt*3),Lt[Wt]=Math.random()*10}const Qn=new ki;Qn.setAttribute("position",new Mi(Dt,3)),Qn.setAttribute("aSize",new Mi(ut,1)),Qn.setAttribute("aBright",new Mi(xt,1)),Qn.setAttribute("aColor",new Mi(Ut,3)),Qn.setAttribute("aPhase",new Mi(Lt,1));const Ma=new jn({vertexShader:BA,fragmentShader:FA,uniforms:{uPixelRatio:{value:U.getPixelRatio()},uTime:{value:0},uOpacity:{value:1}},transparent:!0,blending:Ps,depthWrite:!1}),Ya=new hA(Qn,Ma);Ya.renderOrder=-1,Ya.frustumCulled=!1,bt.add(Ya);const Jn=new jn({vertexShader:VA,fragmentShader:kA,uniforms:{uUp:{value:new W(0,1,0)},uSun:{value:new W(1,0,0)},uAmount:{value:0},uDay:{value:1},uDip:{value:0}},side:ni,transparent:!0,depthWrite:!1}),za=new Wo(1,64,32),Li=new Zn(za,Jn);Li.renderOrder=1,Li.frustumCulled=!1,Li.visible=!1,k.add(Li);const Pa=new jn({vertexShader:oc,fragmentShader:WA,uniforms:{...B,uInflate:{value:.55},uRelief:{value:0},uHaloIntensity:{value:0},uDayNight:{value:1}},transparent:!0,side:ni,blending:Ps,depthWrite:!1}),Wi=new Zn(ft,Pa);Wi.scale.setScalar(La),Wi.frustumCulled=!1,Wi.visible=!1,k.add(Wi);const Ei=new Zp(1,1,1,1440,24,!0);Ei.translate(0,-.5,0);const hn=new jn({vertexShader:XA,fragmentShader:qA,uniforms:{uOpacity:{value:0},uSunDirection:B.uSunDirection,uDayNight:{value:1}},transparent:!0,side:Di,depthWrite:!0}),Cn=new Zn(Ei,hn);Cn.scale.set(2*cn,22,2*cn),Cn.visible=!1,k.add(Cn);const Ni=new jn({vertexShader:YA,fragmentShader:jA,uniforms:{uTime:B.uTime,uSun:{value:new W(1,0,0)},uIntensity:{value:0}},transparent:!0,side:Di,blending:Ps,depthWrite:!1}),Oi=new Zn(new ki,Ni);Oi.frustumCulled=!1,Oi.visible=!1,Oi.renderOrder=3,k.add(Oi);let rs=3;const Vs=Wt=>{const de=[[80.8,-72.6],[-80.8,107.4]],Kt=67-1.8*Math.max(Wt-3,0),jt=900,Ht=[],ge=[],be=[],pe=[],We=[],En=(li,ve)=>{const me=li*Math.PI/180,De=ve*Math.PI/180;return new W(Math.cos(me)*Math.sin(De),Math.sin(me),Math.cos(me)*Math.cos(De))};de.forEach(([li,ve],me)=>{const De=En(li,ve),ze=new W().crossVectors(De,new W(0,1,0)).normalize(),bn=new W().crossVectors(De,ze).normalize(),vn=Ht.length/3;for(let Ln=0;Ln<=jt;Ln++){const Nn=Ln/jt*Math.PI*2,$n=(90-(Kt+2.2*Math.sin(3*Nn+me)+1.1*Math.sin(7*Nn+2*me)+.5*Math.sin(17*Nn)))*Math.PI/180,Tn=De.clone().multiplyScalar(Math.cos($n)).add(ze.clone().multiplyScalar(Math.sin($n)*Math.cos(Nn))).add(bn.clone().multiplyScalar(Math.sin($n)*Math.sin(Nn))).normalize();for(const[Ue,wn]of[[0,95],[1,330]]){const bi=cn*(1+wn/6371);Ht.push(Tn.x*bi,Tn.y*bi,Tn.z*bi),ge.push(Nn+me*10),be.push(Ue),pe.push(0)}if(Ln<jt){const Ue=vn+Ln*2;We.push(Ue,Ue+1,Ue+2,Ue+1,Ue+3,Ue+2)}}const Fn=Ht.length/3,Pi=[-1,-.5,0,.5,1];for(let Ln=0;Ln<=jt;Ln++){const Nn=Ln/jt*Math.PI*2,_e=Kt+2.2*Math.sin(3*Nn+me)+1.1*Math.sin(7*Nn+2*me)+.5*Math.sin(17*Nn);for(const $n of Pi){const Tn=(90-(_e+$n*2.4))*Math.PI/180,Ue=De.clone().multiplyScalar(Math.cos(Tn)).add(ze.clone().multiplyScalar(Math.sin(Tn)*Math.cos(Nn))).add(bn.clone().multiplyScalar(Math.sin(Tn)*Math.sin(Nn))).normalize(),wn=cn*(1+110/6371);Ht.push(Ue.x*wn,Ue.y*wn,Ue.z*wn),ge.push(Nn+me*10),be.push($n),pe.push(1)}if(Ln<jt)for(let $n=0;$n<Pi.length-1;$n++){const Tn=Fn+Ln*Pi.length+$n,Ue=Tn+Pi.length;We.push(Tn,Tn+1,Ue,Tn+1,Ue+1,Ue)}}});const Xe=new ki;Xe.setAttribute("position",new di(Ht,3)),Xe.setAttribute("aAngle",new di(ge,1)),Xe.setAttribute("aHeight",new di(be,1)),Xe.setAttribute("aBand",new di(pe,1)),Xe.setIndex(We),Oi.geometry.dispose(),Oi.geometry=Xe};Vs(rs),fetch("https://services.swpc.noaa.gov/json/planetary_k_index_1m.json").then(Wt=>Wt.json()).then(Wt=>{const de=Wt[Wt.length-1],Kt=(de==null?void 0:de.estimated_kp)??(de==null?void 0:de.kp_index);typeof Kt=="number"&&isFinite(Kt)&&(rs=Kt,Vs(Kt))}).catch(()=>{});const R=144,j=68,lt=new Float32Array(612*3),st=new Uint8Array(R*j*4),q=new Lp(st,R,j);q.wrapS=dc,q.wrapT=Oa,q.magFilter=Vi,q.minFilter=Vi,q.needsUpdate=!0;const At=cn*(1+12/6371),wt=new jn({vertexShader:ZA,fragmentShader:KA,uniforms:{uCover:{value:q},uOpacity:{value:0},uR:{value:cn},uRb:{value:cn*(1+1.5/6371)},uRt:{value:At},uSun:{value:new W(1,0,0)},uDayNight:{value:1},uTime:B.uTime,uPixelAngle:{value:.001}},transparent:!0,depthWrite:!1}),Rt=new Zn(new Wo(At,160,80),wt);Rt.visible=!1,Rt.renderOrder=2,k.add(Rt);let kt=!1,re=!1,ie=0;const Vt=()=>{if(re)return;re=!0;const Wt=[],de=[];for(let jt=0;jt<17;jt++)for(let Ht=0;Ht<36;Ht++)Wt.push(-80+jt*10),de.push(-180+Ht*10);const Kt=`https://api.open-meteo.com/v1/forecast?latitude=${Wt.join(",")}&longitude=${de.join(",")}&current=cloud_cover_low,cloud_cover_mid,cloud_cover_high`;fetch(Kt).then(jt=>jt.json()).then(jt=>{if(!Array.isArray(jt))throw new Error("unexpected reply");jt.forEach((be,pe)=>{const We=be.current||{};lt[pe*3]=(We.cloud_cover_low??0)/100,lt[pe*3+1]=(We.cloud_cover_mid??0)/100,lt[pe*3+2]=(We.cloud_cover_high??0)/100});const Ht=(be,pe,We,En,Xe)=>.5*(2*pe+(-be+We)*Xe+(2*be-5*pe+4*We-En)*Xe*Xe+(-be+3*pe-3*We+En)*Xe*Xe*Xe),ge=(be,pe,We)=>lt[(Math.min(Math.max(pe,0),16)*36+(be%36+36)%36)*3+We];for(let be=0;be<j;be++)for(let pe=0;pe<R;pe++){const We=(pe+.5)/4-.5,En=(be+.5)/4-.5,Xe=Math.floor(We),li=Math.floor(En),ve=We-Xe,me=En-li;for(let De=0;De<3;De++){const ze=[-1,0,1,2].map(vn=>Ht(ge(Xe-1,li+vn,De),ge(Xe,li+vn,De),ge(Xe+1,li+vn,De),ge(Xe+2,li+vn,De),ve)),bn=Ht(ze[0],ze[1],ze[2],ze[3],me);st[(be*R+pe)*4+De]=Math.round(Math.min(Math.max(bn,0),1)*255)}st[(be*R+pe)*4+3]=255}q.needsUpdate=!0,kt=!0,ie=performance.now()}).catch(jt=>console.warn("Cloud data unavailable:",jt)).finally(()=>{re=!1})},Ne=QA([[0,"rgba(255,255,245,1)"],[.06,"rgba(255,246,215,1)"],[.14,"rgba(255,214,140,0.55)"],[.35,"rgba(255,170,80,0.16)"],[1,"rgba(255,140,60,0)"]]),Le=new uA(new Ix({map:Ne,blending:Ps,depthWrite:!1,transparent:!0}));Le.scale.setScalar(150),Le.visible=!1,k.add(Le);const zt={rev:0,torus:0,mercator:0,gallPeters:0,sinusoidal:0,robinson:0,infinite:0},ke={sphere:1,cylinder:0,cone:0,disc:0};let le=0,Bt=p.current.showDayNight?1:0,dn=0,ce=0,ri=0,Xi=0,Dn=0,Ea=0,Oe="",mi=0,Un=0,_n=null;et.onStart=()=>{v.current=null,et.is3D()||(_n=null)};const zi=new W,Bn=new W,xn={z:0,x:0,y:0};let ks=0,cl=-1;const ja=new W,yc=new W;let ss=200,qi=2,Za=!1;const os=new Float32Array(pt*Pt),lf=Wt=>{const de=window.innerWidth;Ee(ue,0),Ce(ue,pt,Pt,fe);const Kt=(ve,me)=>ve>=0&&me>=0&&ve<pt&&me<Pt&&fe[(me*pt+ve)*4+3]>=5,jt=(ve,me)=>(fe[(me*pt+ve)*4]%1+1)%1,Ht=(ve,me)=>1-zA(fe[(me*pt+ve)*4+1]),ge=de/pt*U.getPixelRatio(),be=(ve,me,De,ze)=>{if(!Kt(De,ze))return 1/0;let bn=Math.abs(jt(ve,me)-jt(De,ze));return bn=Math.min(bn,1-bn),Math.max(bn,Math.abs(Ht(ve,me)-Ht(De,ze)))},pe=[];for(let ve=0;ve<Pt;ve++)for(let me=0;me<pt;me++){const De=ve*pt+me;if(os[De]=-1,!Kt(me,ve))continue;const ze=Math.min(be(me,ve,me+1,ve),be(me,ve,me-1,ve)),bn=Math.min(be(me,ve,me,ve+1),be(me,ve,me,ve-1));!isFinite(ze)||!isFinite(bn)||ze<=0||bn<=0||(os[De]=Math.log2(ge/(Math.sqrt(ze*bn)*256)),pe.push(De))}if(pe.length){const ve=pe.map(Ue=>os[Ue]).sort((Ue,wn)=>Ue-wn);qi=Math.min(Math.max(ve[Math.floor((ve.length-1)*.95)]+.3,0),21);const me=new Map,De=Ue=>{const wn=Math.floor(Ue),bi=me.get(wn);if(bi)return bi;let Ia=0,gi=0,Yi=0,oa=0;for(const ji of pe){if(os[ji]<wn-1)continue;const Ti=ji%pt,Ka=Math.floor(ji/pt),ba=jt(Ti,Ka)*2*Math.PI;Ia+=Math.cos(ba),gi+=Math.sin(ba),Yi+=Ht(Ti,Ka),oa++}let la;if(oa)la=[(Math.atan2(gi,Ia)/(2*Math.PI)%1+1)%1,Yi/oa];else{const ji=(de-m.current)/2/de*pt;let Ti=pe[0],Ka=1/0;for(const ba of pe){const cs=(ba%pt+.5-ji)**2+(Math.floor(ba/pt)+.5-Pt/2)**2;cs<Ka&&(Ka=cs,Ti=ba)}la=[jt(Ti%pt,Math.floor(Ti/pt)),Ht(Ti%pt,Math.floor(Ti/pt))]}return me.set(wn,la),la},ze=Math.min(Math.max(Math.floor(qi),0),20),[bn,vn]=De(ze),Fn=2**ze;let Pi=bn*Fn-xn.x;Pi-=Fn*Math.round(Pi/Fn),(ze!==xn.z||Math.abs(Pi)>256||Math.abs(vn*Fn-xn.y)>256)&&(xn.z=ze,xn.x=Math.floor(bn*Fn),xn.y=Math.floor(vn*Fn)),C.base.update(De,qi),C.overlay.update(De,qi),C.elev.update(De,qi),C.water.update(De,qi),C.night.update(De,qi);let Ln=0,Nn=0,_e=0,$n=0;for(const Ue of pe)os[Ue]<qi-2||(Ln+=fe[Ue*4+2],Nn+=fe[Ue*4+3]-10,$n+=fe[Ue*4+1],_e++);const Tn=dn>.001&&qi>=6&&_e>0;if(Tn){const Ue=[Ln/_e,Nn/_e],wn=Math.min(1,120/2**(qi-1)),bi=($n/_e-.5)*Math.PI,Ia=Math.min(1,wn*2*Math.max(Math.cos(bi),.05)),gi=Y.x+Y.z/2,Yi=Y.y+Y.w/2;if(Math.abs(Ue[0]-gi)>Y.z*.03||Math.abs(Ue[1]-Yi)>Y.w*.03||Math.abs(Math.log2(Y.z/wn))>.6||!z.visible){const la=Math.min(Math.max(Ue[0]-wn/2,0),1-wn),ji=Math.min(Math.max(Ue[1]-Ia/2,0),1-Ia);Y.set(la,ji,wn,Ia),$.uVertSpacing.value=wn/I}}z.visible=Et.visible=Tn,K.uniforms.uDetailOn.value=Tn?1:0,K.uniforms.uDetailRect.value.set(Y.x,Y.y,Y.x+Y.z,Y.y+Y.w)}const We=window.innerWidth,En=window.innerHeight,Xe=Mt((We-m.current)/2,En/2),li=Mt((We-m.current)/2,En-4);ss=Xe?L.position.distanceTo(Xe):L.position.distanceTo(et.target)*.5,li&&(ss=Math.min(ss,L.position.distanceTo(li))),Jt()?et.pivotRadius=cn:Xe&&et.tilt<.01&&(et.pivotRadius=Xe.distanceTo(et.target)),ks=Wt},ls=(Wt,de=!1)=>{const Kt=mi===0?.016:Math.min(Math.max((Wt-mi)/1e3,0),.1);mi=Wt;const jt=p.current,Ht=jt.viewMode,ge=W_.includes(Ht),be=5e-4;if(g.current+=(m.current-g.current)*Math.min(Kt*5,1),L.setViewOffset(window.innerWidth,window.innerHeight,te(),0,window.innerWidth,window.innerHeight),Ht!==Oe){const qt=W_.includes(Oe);if(ge)Oe!==""&&qt!==ge&&(_n=new W(0,0,0));else{const ne=Math.max(200,window.innerWidth-m.current)/window.innerHeight,yn=Math.tan(xa.degToRad(L.fov/2)),On=2*Math.PI*cn,ca=Ht==="MERCATOR"||Ht==="INFINITE"?On:Ht==="GALL_PETERS"?2*cn:Math.PI*cn,Ta=Math.max(ca/2/yn,On/2/(yn*ne))*1.08;_n=new W(0,0,0),v.current=new W(0,0,Ta)}Ht==="DISC"?v.current=q_(new W(0,0,0),Math.max(280,et.base.distanceTo(et.target))):Oe==="DISC"&&ge&&(v.current=new W(0,0,Math.max(250,et.base.distanceTo(et.target)))),et.stopFling(),Oe!==""&&et.resetTilt(),Oe=Ht,y.current++}const pe=kd.some(qt=>zt[qt]>be),We=OA[Ht];for(const qt of kd){const we=qt==="infinite"?Ht==="INFINITE"?1:0:qt==="mercator"&&Ht==="MERCATOR"||qt==="gallPeters"&&Ht==="GALL_PETERS"||qt==="sinusoidal"&&Ht==="SINUSOIDAL"||qt==="robinson"&&Ht==="ROBINSON"?1:0,ne=zt[qt];we>ne?zt.rev>be||zt.torus>be||(zt[qt]=Math.min(1,ne+Kt*1.5*Ns)):we<ne&&(zt[qt]=Math.max(0,ne-Kt*1.6*Ns))}if(Ht==="TORUS"?zt.rev>be||kd.some(we=>zt[we]>be)||(zt.torus=Math.min(1,zt.torus+Kt*.45*Ns)):le<=.02&&(zt.torus=Math.max(0,zt.torus-Kt*.6*Ns)),We){if(zt.rev<=be)Vd.forEach(we=>{ke[we]=we===We?1:0});else if(ke[We]<1&&le<=.02){const we=ke[We],ne=Math.min(1,we+Kt*.9*Ns),yn=1-we;Vd.forEach(On=>{On===We?ke[On]=ne:ke[On]=yn>1e-6?ke[On]*(1-ne)/yn:0})}zt.torus>be||pe||(zt.rev=Math.min(1,zt.rev+Kt*1.1*Ns))}else le>.02||(zt.rev=Math.max(0,zt.rev-Kt*1.6*Ns));const En=zt.rev>be||zt.torus>be;et.is3D=()=>ge||En;const Xe=We&&zt.rev>.995&&ke[We]>.995||Ht==="TORUS"&&zt.torus>.995;le=(jt.showAtmosphere&&Xe?1:0)>le?Math.min(1,le+Kt*2.5):Math.max(0,le-Kt*6);const ve=(qt,we,ne)=>qt+Math.sign(we-qt)*Math.min(Math.abs(we-qt),Kt*ne);Bt=ve(Bt,jt.showDayNight?1:0,2.5),dn=ve(dn,jt.showRelief?1:0,2.5),ce=ve(ce,jt.showHeightColors?1:0,2.5),ri=ve(ri,jt.showWater?1:0,2.5),Xi=ve(Xi,jt.shading==="SHADOWS"?1:0,2.5),Dn=ve(Dn,jt.shading==="HILLSHADE"?1:0,2.5);const me=jt.timeOfDay??12,De=jt.dayOfYear??1,ze=2*Math.PI/365*(De-1+(me-12)/24),bn=.006918-.399912*Math.cos(ze)+.070257*Math.sin(ze)-.006758*Math.cos(2*ze)+907e-6*Math.sin(2*ze)-.002697*Math.cos(3*ze)+.00148*Math.sin(3*ze),vn=229.18*(75e-6+.001868*Math.cos(ze)-.032077*Math.sin(ze)-.014615*Math.cos(2*ze)-.040849*Math.sin(2*ze)),Fn=-15*(me-12+vn/60)*(Math.PI/180);Bn.set(Math.cos(bn)*Math.sin(Fn),Math.sin(bn),Math.cos(bn)*Math.cos(Fn)).normalize();const Ln=We&&zt.rev>.98&&ke[We]>.98&&(Ht==="SPHERE"||Ht==="CYLINDER"||Ht==="CONE"),Nn=Le.material;Nn.opacity+=((Ln?Bt:0)-Nn.opacity)*Math.min(Kt*4,1),Le.visible=Nn.opacity>.01,Ht==="SPHERE"?Le.position.copy(Bn).multiplyScalar(420):(Ht==="CYLINDER"||Ht==="CONE")&&Le.position.set(Math.sin(Fn)*420,Math.sin(bn)*cn*.5,Math.cos(Fn)*420);const _e=K.uniforms;_e.uInfiniteT.value=Go(zt.infinite),_e.uMercatorT.value=Go(zt.mercator),_e.uGallPetersT.value=Go(zt.gallPeters),_e.uSinusoidalT.value=Go(zt.sinusoidal),_e.uRobinsonT.value=Go(zt.robinson),_e.uRevT.value=Go(zt.rev);{const qt=Vd.map(ne=>NA(ke[ne])),we=qt.reduce((ne,yn)=>ne+yn,0)||1;_e.uSphereW.value=qt[0]/we,_e.uCylinderW.value=qt[1]/we,_e.uConeW.value=qt[2]/we,_e.uDiscW.value=qt[3]/we}_e.uTorusT.value=zt.torus,_e.uShowGrid.value=jt.showGrid?1:0,_e.uShowDayNight.value=Bt,_e.uAtmosphere.value=le,_e.uSunDirection.value.copy(Bn),_e.uWaterFx.value=ri,_e.uReliefShade.value=Dn,_e.uHeightColors.value=ce,_e.uTerrainOn.value=(dn>.001||ce>.001||Xi>.001||Dn>.001)&&C.elev.enabled?1:0,_e.uShadows.value=Xi,_e.uShadeZ.value=Math.min(Math.max((jt.reliefScale??15)/6,1.2),6);const $n=Math.max(et.base.distanceTo(et.target)-et.pivotRadius,0),Tn=xa.smoothstep($n,.4,12),Ue=1+((jt.reliefScale??15)-1)*Tn;_e.uRelief.value=dn>.001&&C.elev.enabled?dn*Ue*(10/X_):0,_e.uHaze.value=Ht==="SPHERE"?xa.smoothstep(Math.max(L.position.length()-cn,0),2,20):1,_e.uTime.value=Wt/1e3;const wn=Math.max(L.position.length()-cn,0);Ct.uniforms.uIntensity.value=le*1.15*xa.smoothstep(wn,.5,2.5),Ct.uniforms.uDayNight.value=Bt,Ct.uniforms.uSunDir.value.copy(Bn),ye.visible=le>.005&&Ht==="SPHERE",ye.material.visible=ye.visible,Wi.visible=le>.005&&Ht!=="SPHERE"&&ge,Pa.uniforms.uHaloIntensity.value=le,Pa.uniforms.uDayNight.value=Bt;{const we=zt.rev>.99&&ke.disc>.99&&Ht==="DISC"?1:0,ne=hn.uniforms.uOpacity;ne.value+=(we-ne.value)*Math.min(Kt*3,1),Cn.visible=ne.value>.01,hn.uniforms.uDayNight.value=Bt}{const qt=Ht==="SPHERE"&&zt.rev>.99&&ke.sphere>.99,we=1+.3*Math.abs(Math.cos(2*Math.PI*(De-80)/182.6)),ne=(.35+.13*rs)*we,yn=qt&&jt.showAurora?ne:0,On=Ni.uniforms.uIntensity;On.value+=(yn-On.value)*Math.min(Kt*2,1),Oi.visible=On.value>.01,Ni.uniforms.uSun.value.copy(Bn)}{const qt=Ht==="SPHERE"&&zt.rev>.99&&ke.sphere>.99;jt.showClouds&&(!kt||performance.now()-ie>1800*1e3)&&Vt();const we=qt&&jt.showClouds&&kt?1:0,ne=wt.uniforms.uOpacity;ne.value+=(we-ne.value)*Math.min(Kt*2,1),Rt.visible=ne.value>.01,Rt.visible&&(wt.uniforms.uSun.value.copy(Bn),wt.uniforms.uDayNight.value=Bt,wt.uniforms.uPixelAngle.value=2*Math.tan(xa.degToRad(L.fov/2))/(window.innerHeight*U.getPixelRatio()),wt.side=L.position.length()<At?ni:Ar)}Ma.uniforms.uTime.value=Wt/1e3;const bi=Ma.uniforms.uOpacity,Ia=jt.showStars?1-xa.smoothstep(Ea,.02,.35):0;if(bi.value+=(Ia-bi.value)*Math.min(Kt*4,1),Yt.uniforms.uOpacity.value=bi.value,bt.visible=bi.value>.01,bt.rotation.y+=Kt*.004,v.current&&(et.base.lerp(v.current,Math.min(Kt*4,1)),et.base.distanceTo(v.current)<.05&&(v.current=null)),ge||En){const qt=Math.max(0,Math.min(1,zt.torus*2-1)),we=qt<.5?4*qt*qt*qt:1-Math.pow(-2*qt+2,3)/2;zi.set(0,0,-14*La*we),_n=zi.clone()}if(_n){const qt=_n.clone().sub(et.target).multiplyScalar(Math.min(Kt*5,1));et.target.add(qt),et.base.add(qt),et.target.distanceTo(_n)<5e-4&&!ge&&!En&&(_n=null)}et.autoRotate=jt.autoRotate,et.update(Kt);const gi=et.base,Yi=et.minGap;if(zt.rev>.5&&ke.sphere>.5){const qt=cn*(zt.rev>.99&&ke.sphere>.99?1:1.1)+Yi;gi.length()<qt&&gi.setLength(qt)}else if(zt.torus>.5){const qt=14*La,we=5*La,ne=gi.clone().sub(new W(0,0,-qt)),yn=Math.abs(Math.hypot(ne.x,ne.z)-qt),On=Math.hypot(yn,ne.y)-we;On<.05&&gi.add(ne.normalize().multiplyScalar(.05-On))}else!ge&&!En&&(et.target.z!==0&&(et.target.z=0),gi.z<Yi&&(gi.z=Yi));if(et.apply(),_e.uRelief.value>0){const qt=Math.min(_e.uRelief.value,dn*1.5*(10/X_))*La,we=Math.max(Yi*2,.0015);if(zt.rev>.99&&ke.sphere>.99){const ne=L.position,yn=ne.length(),On=Math.asin(ne.y/yn)*180/Math.PI,ca=Math.atan2(ne.x,ne.z)*180/Math.PI,Ta=H_(Hd,ca,On);if(Ta!==null){const Xs=cn+Math.max(Ta,0)*qt+we;yn<Xs&&(gi.setLength(gi.length()+(Xs-yn)/Math.max(Math.cos(et.tilt),.2)),et.apply())}}else if(!ge&&!En&&Ht==="STANDARD"){const ne=L.position,yn=ne.x/(2*Math.PI*cn)*360,On=ne.y/(Math.PI*cn)*180,ca=H_(Hd,yn,On);if(ca!==null){const Ta=Math.max(ca,0)*qt+we;ne.z<Ta&&(gi.z+=(Ta-ne.z)/Math.max(Math.cos(et.tilt),.2),et.apply())}}}if(_.current){_.current.style.transform=`rotate(${et.heading*180/Math.PI}deg)`;const qt=Math.round(et.tilt*180/Math.PI),we=_.current.parentElement;we.dataset.active=qt>0||Math.abs(et.heading)>.01?"1":"0",P.current&&(P.current.textContent=qt>0?`${qt}°`:"")}let oa=ss;zt.rev>.99&&ke.sphere>.99?oa=Math.min(oa,L.position.length()-cn):!ge&&!En&&(oa=Math.min(oa,Math.max(L.position.z,0)));const la=Math.min(Math.max(oa*.25,2e-4),2),ji=!(L.near>0)||la<L.near?la:L.near+(la-L.near)*Math.min(Kt*3,1),Ti=L.position.distanceTo(et.target)+800;(Math.abs(L.near-ji)/ji>.05||L.far!==Ti)&&(L.near=ji,L.far=Ti,L.updateProjectionMatrix()),bt.position.copy(L.position),bt.scale.setScalar(Ti*.88/5e3);{const qt=zt.rev>.99&&ke.sphere>.99,we=!ge&&!En;let ne=0;const yn=Jn.uniforms.uUp.value;if(qt){yn.copy(L.position).normalize();const Xs=L.position.length();Jn.uniforms.uDip.value=Math.sqrt(Math.max(0,1-(cn/Xs)**2)),ne=1-xa.smoothstep(L.position.length()-cn,.5,2.5)}else we&&(yn.set(0,0,1),Jn.uniforms.uDip.value=0,ne=1-xa.smoothstep(L.position.z,.5,2.5));const On=Bn.dot(qt?yn:new W(0,0,1)),ca=jt.showDayNight?xa.smoothstep(On,-.12,.1):1;Jn.uniforms.uSun.value.copy(Bn),Jn.uniforms.uAmount.value=ne,Jn.uniforms.uDay.value=ca,Li.visible=ne>.001,Ea=ne*ca,Li.position.copy(L.position),Li.scale.setScalar(Ti*.85);const Ta=Math.max(qt?L.position.length()-cn:L.position.z,0);_e.uFogAmount.value=ne*.7,_e.uFogColor.value.set(.35,.58,.89).multiplyScalar(Math.max(ca,.03)),_e.uFogDist.value=1.6+Ta*10}const Ka=L.position.distanceToSquared(ja)>1e-10||et.target.distanceToSquared(yc)>1e-10,ba=zt.rev>be&&zt.rev<1-be;(Ka||ba||y.current!==cl?Wt-ks>120:Wt-ks>1e3)&&(lf(Wt),ja.copy(L.position),yc.copy(et.target),cl=y.current);const cs=2**xn.z;_e.uRef.value.set(cs,xn.x,xn.y,xn.z);for(const qt of Object.values(C))qt.sync(xn.z,xn.x,xn.y,Wt);const cf=Xx/cs;_e.uWave.value.forEach((qt,we)=>{const ne=cf/Y_[we];qt.set(ne,0,(xn.x*ne%256+256)%256,(xn.y*ne%256+256)%256)});const ul=nl.busy>0||M.current,uf=Wt-E.current<600||Za&&ul,us=window.Loading;us&&r.current&&(uf&&ul&&!Za?(us.spinner(r.current),Za=!0):Za&&!ul&&(us.spinnerDone(r.current),Za=!1)),U.render(k,L),de||(Un=requestAnimationFrame(qt=>ls(qt)))};Un=requestAnimationFrame(Wt=>ls(Wt)),S(Wt=>Wt+1);const sa=()=>{L.aspect=window.innerWidth/window.innerHeight,L.updateProjectionMatrix(),U.setSize(window.innerWidth,window.innerHeight),Ma.uniforms.uPixelRatio.value=U.getPixelRatio(),y.current++};return window.addEventListener("resize",sa),()=>{cancelAnimationFrame(Un),window.removeEventListener("resize",sa),et.dispose(),Object.values(C).forEach(Wt=>Wt.dispose()),U.dispose(),ue.dispose(),Ke.dispose(),[ft,St,za,Ei,Oi.geometry,Rt.geometry,Ft,Nt,Qn].forEach(Wt=>Wt.dispose()),[K,Tt,Jn,Pa,hn,Ni,wt,ht,yt,Ct,Yt,Ma,Le.material].forEach(Wt=>Wt.dispose()),Ne.dispose(),q.dispose(),U.domElement.remove(),l.current=null,c.current=null,h.current=null}},[]),tt.jsxs("div",{ref:r,className:"relative w-full h-full bg-[#01020a] cursor-grab active:cursor-grabbing",style:{touchAction:"none"},children:[tt.jsxs("button",{type:"button","data-active":"0",onClick:()=>{var k;return(k=d.current)==null?void 0:k.resetTilt()},title:"Compass: click to face north and look straight down. Tilt: Shift, Ctrl or right-drag; two fingers up/down on touch.",className:"group absolute bottom-4 left-4 z-20 flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-zinc-900/70 backdrop-blur-md border border-white/10 text-zinc-300 hover:bg-zinc-800/90 transition-[opacity,background] duration-300 data-[active='0']:opacity-60 hover:opacity-100",children:[tt.jsx("span",{className:"relative w-8 h-8 rounded-full border border-white/15 bg-zinc-950/60 grid place-items-center",children:tt.jsx("div",{ref:_,className:"w-8 h-8 grid place-items-center",children:tt.jsxs("svg",{viewBox:"0 0 32 32",width:"30",height:"30","aria-hidden":!0,children:[tt.jsx("path",{d:"M16 4 L20 16 L16 14.5 L12 16 Z",fill:"#f87171"}),tt.jsx("path",{d:"M16 28 L12 16 L16 17.5 L20 16 Z",fill:"#a1a1aa"}),tt.jsx("text",{x:"16",y:"10.5",textAnchor:"middle",fontSize:"0",fill:"white",children:"N"})]})})}),tt.jsx("span",{className:"text-[11px] tabular-nums min-w-[2.2em]",children:tt.jsx("span",{ref:P})})]}),tt.jsx(SA,{mapLayer:s.mapLayer,overlayLayer:s.overlayLayer,sidebarOffset:t,showNightLights:s.showDayNight,showWaterCredit:s.showDayNight||s.showWater,showTerrain:s.showRelief||s.showHeightColors||s.shading!=="NONE",showClouds:s.showClouds&&s.viewMode==="SPHERE",showAurora:s.showAurora&&s.viewMode==="SPHERE"})]})};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=(...s)=>s.filter((t,i,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,r)=>r?r.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=s=>{const t=ew(s);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=s=>{for(const t in s)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=Ye.forwardRef(({color:s="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:d,...h},p)=>Ye.createElement("svg",{ref:p,...nw,width:t,height:t,stroke:s,strokeWidth:r?Number(i)*24/Number(t):i,className:qx("lucide",l),...!c&&!iw(h)&&{"aria-hidden":"true"},...h},[...d.map(([m,g])=>Ye.createElement(m,g)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=(s,t)=>{const i=Ye.forwardRef(({className:r,...l},c)=>Ye.createElement(aw,{ref:c,iconNode:t,className:qx(`lucide-${tw(K_(s))}`,`lucide-${s}`,r),...l}));return i.displayName=K_(s),i};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["path",{d:"M12 6v16",key:"nqf5sj"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1",key:"y7qv08"}],["path",{d:"M9 11h6",key:"1fldmi"}],["circle",{cx:"12",cy:"4",r:"2",key:"muu5ef"}]],sw=Vn("anchor",rw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["path",{d:"M4.929 4.929 19.07 19.071",key:"196cmz"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],lw=Vn("ban",ow);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],uw=Vn("bike",cw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],hw=Vn("box",fw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],pw=Vn("chevron-down",dw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],gw=Vn("chevron-left",mw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],_w=Vn("chevron-right",vw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",key:"1jaruq"}]],yw=Vn("flag",xw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],Mw=Vn("footprints",Sw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],bw=Vn("github",Ew);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Aw=Vn("globe",Tw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Rw=Vn("layers",ww);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],Dw=Vn("map",Cw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]],Q_=Vn("mountain",Uw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],J_=Vn("rotate-ccw",Lw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Ow=Vn("route",Nw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],Pw=Vn("sliders-horizontal",zw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],Bw=Vn("snowflake",Iw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Hw=Vn("sun",Fw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],Vw=Vn("tag",Gw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2",key:"1wxw4b"}],["path",{d:"M4 11h16",key:"mpoxn0"}],["path",{d:"M12 3v8",key:"1h2ygw"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m18 22-2-3",key:"1p0ohu"}],["path",{d:"M8 15h.01",key:"a7atzg"}],["path",{d:"M16 15h.01",key:"rnfrdf"}]],Ww=Vn("tram-front",kw),$_="projection-lab-settings-v1",tx="projection-lab-ui-v1",ex=()=>{const s=new Date;return{timeOfDay:s.getUTCHours()+s.getUTCMinutes()/60,dayOfYear:Math.floor((s.getTime()-new Date(s.getFullYear(),0,0).getTime())/864e5)}},nx=s=>{try{return JSON.parse(localStorage.getItem(s)||"{}")}catch{return{}}},ix=(s,t)=>{try{localStorage.setItem(s,JSON.stringify(t))}catch{}},Xw=s=>{const t={...s},i={HOT:"ESRI_TOPO",CARTODARK:"DARK",CARTOVOYAGER:"STANDARD"};t.mapLayer&&i[t.mapLayer]&&(t.mapLayer=i[t.mapLayer]),t.mapLayer&&!(t.mapLayer in jo)&&delete t.mapLayer;const r=s;return t.shading||(t.shading=r.showShadows?"SHADOWS":"HILLSHADE"),t},Wd=["SPHERE","TORUS","CYLINDER","CONE","DISC"],qw=({shape:s})=>{const t={fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round"};return tt.jsxs("svg",{viewBox:"0 0 32 32",width:"26",height:"26","aria-hidden":!0,children:[s==="SPHERE"&&tt.jsxs("g",{...t,children:[tt.jsx("circle",{cx:"16",cy:"16",r:"11"}),tt.jsx("ellipse",{cx:"16",cy:"16",rx:"4.5",ry:"11"}),tt.jsx("path",{d:"M5 16h22M7 10.5h18M7 21.5h18",opacity:".6"})]}),s==="CYLINDER"&&tt.jsxs("g",{...t,children:[tt.jsx("ellipse",{cx:"16",cy:"7.5",rx:"9",ry:"3"}),tt.jsx("path",{d:"M7 7.5v17M25 7.5v17"}),tt.jsx("path",{d:"M7 24.5a9 3 0 0 0 18 0"}),tt.jsx("path",{d:"M7 16a9 3 0 0 0 18 0",opacity:".5"})]}),s==="CONE"&&tt.jsxs("g",{...t,children:[tt.jsx("path",{d:"M16 4 6.5 24.5M16 4l9.5 20.5"}),tt.jsx("ellipse",{cx:"16",cy:"24.5",rx:"9.5",ry:"3"}),tt.jsx("path",{d:"M10.6 15.5a5.4 1.8 0 0 0 10.8 0",opacity:".5"})]}),s==="DISC"&&tt.jsxs("g",{...t,children:[tt.jsx("ellipse",{cx:"16",cy:"17",rx:"12",ry:"6"}),tt.jsx("ellipse",{cx:"16",cy:"17",rx:"6.5",ry:"3.2",opacity:".55"}),tt.jsx("circle",{cx:"16",cy:"17",r:"1",fill:"currentColor"})]}),s==="TORUS"&&tt.jsxs("g",{...t,children:[tt.jsx("ellipse",{cx:"16",cy:"16",rx:"12",ry:"7"}),tt.jsx("path",{d:"M10 15.5c3.5 3 8.5 3 12 0"}),tt.jsx("path",{d:"M11.5 17c3 -2 6 -2 9 0"})]})]})},Yw=({id:s})=>{const t={fill:"none",stroke:"currentColor",strokeWidth:1.4};return tt.jsxs("svg",{viewBox:"0 0 36 22",width:"34",height:"21","aria-hidden":!0,className:"shrink-0",children:[s==="STANDARD"&&tt.jsx("rect",{x:"2",y:"3",width:"32",height:"16",rx:"1",...t}),s==="GALL_PETERS"&&tt.jsx("rect",{x:"2",y:"5",width:"32",height:"12",rx:"1",...t}),s==="MERCATOR"&&tt.jsxs(tt.Fragment,{children:[tt.jsx("rect",{x:"5",y:"1",width:"26",height:"20",rx:"1",...t}),tt.jsx("path",{d:"M5 11h26",...t,opacity:".4"})]}),s==="ROBINSON"&&tt.jsx("path",{d:"M5 3h26c2.5 4 3.5 6 3.5 8s-1 4-3.5 8H5c-2.5-4-3.5-6-3.5-8S2.5 7 5 3Z",...t}),s==="SINUSOIDAL"&&tt.jsx("path",{d:"M18 2C9 6 2 9 2 11s7 5 16 9c9-4 16-7 16-9s-7-5-16-9Z",...t}),s==="INFINITE"&&tt.jsxs(tt.Fragment,{children:[tt.jsx("rect",{x:"8",y:"1",width:"20",height:"20",rx:"1",...t}),tt.jsx("path",{d:"M8 7c4 3 16 3 20 0M8 15c4-3 16-3 20 0",...t,opacity:".5"})]})]})},Os=({title:s,icon:t,open:i,onToggle:r,hint:l,children:c})=>tt.jsxs("section",{className:"border-b border-white/[0.06] last:border-b-0",children:[tt.jsxs("button",{onClick:r,className:"w-full flex items-center gap-2.5 py-3 text-left group",children:[tt.jsx("span",{className:"text-zinc-500 group-hover:text-zinc-300 transition-colors",children:t}),tt.jsx("span",{className:"text-[13px] font-semibold text-zinc-200",children:s}),l&&!i&&tt.jsx("span",{className:"text-[11px] text-zinc-500 truncate",children:l}),tt.jsx(pw,{size:15,className:`ml-auto text-zinc-500 transition-transform duration-300 ${i?"rotate-180":""}`})]}),tt.jsx("div",{className:`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${i?"grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0"}`,children:tt.jsx("div",{className:"overflow-hidden",children:tt.jsx("div",{className:"pb-4",children:c})})})]}),ka=({label:s,on:t,onChange:i,note:r,disabled:l,why:c})=>tt.jsxs("button",{onClick:i,disabled:l,title:l?c:void 0,className:`w-full flex items-center justify-between py-1.5 group transition-opacity ${l?"opacity-35 cursor-not-allowed":""}`,role:"switch","aria-checked":t,children:[tt.jsxs("span",{className:"text-[13px] text-zinc-300 group-hover:text-white transition-colors",children:[s,r&&tt.jsx("span",{className:"ml-1.5 text-[11px] text-zinc-500",children:r})]}),tt.jsx("span",{className:`relative w-9 h-5 rounded-full transition-colors duration-300 ${t?"bg-sky-500":"bg-zinc-700"}`,children:tt.jsx("span",{className:`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${t?"translate-x-4":""}`})})]}),Xd=({label:s,value:t,min:i,max:r,step:l,display:c,onChange:d})=>tt.jsxs("label",{className:"block py-1.5",children:[tt.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[tt.jsx("span",{className:"text-[13px] text-zinc-300",children:s}),tt.jsx("span",{className:"text-xs font-mono text-amber-300 tabular-nums",children:c})]}),tt.jsx("input",{type:"range",min:i,max:r,step:l,value:t,onChange:h=>d(parseFloat(h.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]}),jw=()=>{var U,G,C,w,H;const[s,t]=Ye.useState(()=>({zoom:1,rotation:{x:0,y:0},showGrid:!0,showAtmosphere:!0,showStars:!0,showDayNight:!0,showWater:!1,showRelief:!1,showHeightColors:!1,shading:"HILLSHADE",showClouds:!1,showAurora:!1,reliefScale:15,autoRotate:!1,viewMode:"SPHERE",mapLayer:"BLUE_MARBLE",overlayLayer:"NONE",...Xw(nx($_)),...ex()})),[i,r]=Ye.useState(()=>({sidebar:typeof window>"u"||window.innerWidth>=640,shape:!0,flat:!0,base:!0,overlay:!1,terrain:!1,display:!1,sun:!1,...nx(tx)})),l=B=>r(K=>({...K,[B]:!K[B]})),[c,d]=Ye.useState(0),h=Ye.useRef(Wd.includes(s.viewMode)?"STANDARD":s.viewMode);Ye.useEffect(()=>{const{timeOfDay:B,dayOfYear:K,...ft}=s;ix($_,ft)},[s]),Ye.useEffect(()=>{const{sidebar:B,...K}=i;ix(tx,K)},[i]);const p=(B,K)=>t(ft=>({...ft,[B]:K})),m=B=>t(K=>({...K,[B]:!K[B]})),g=Ye.useCallback(B=>{Wd.includes(B)||(h.current=B),t(K=>({...K,viewMode:B}))},[]),v=B=>g(s.viewMode===B?h.current:B),y=B=>`${String(Math.floor(B)).padStart(2,"0")}:${String(Math.floor(B%1*60)).padStart(2,"0")} UTC`,M=B=>new Date(new Date().getFullYear(),0,B).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),E=[{id:"SPHERE",name:"Globe"},{id:"CYLINDER",name:"Cylinder"},{id:"CONE",name:"Cone"},{id:"DISC",name:"Disc"},{id:"TORUS",name:"Torus"}],A=[{id:"STANDARD",name:"Plate Carrée",note:"Equirectangular, the simple grid"},{id:"GALL_PETERS",name:"Gall–Peters",note:"Equal area, stretched shapes"},{id:"MERCATOR",name:"Mercator",note:"True angles, for navigation"},{id:"ROBINSON",name:"Robinson",note:"A balanced compromise"},{id:"SINUSOIDAL",name:"Sinusoidal",note:"Equal area, true parallels"},{id:"INFINITE",name:"Transverse",note:"Rotated 90°, repeats endlessly"}],S=RA.map(B=>({id:B,name:jo[B].name,thumb:jo[B].thumb})),_=[{id:"NONE",name:"None",icon:lw},{id:"PLACE_LABELS",name:"Place names",icon:Vw},{id:"ROADS",name:"Roads",icon:Ow},{id:"BORDERS",name:"Coastlines",icon:yw},{id:"HIKING_TRAILS",name:"Hiking",icon:Mw},{id:"CYCLING_ROUTES",name:"Cycling",icon:uw},{id:"MTB_TRAILS",name:"Mountain bike",icon:Q_},{id:"OPEN_RAILWAY_MAP",name:"Railways",icon:Ww},{id:"SEAMARKS",name:"Sea marks",icon:sw},{id:"PISTES",name:"Ski pistes",icon:Bw}],P=Wd.includes(s.viewMode),O=s.viewMode==="SPHERE",D=s.showDayNight||s.shading==="SHADOWS"||s.showAurora,k=340,L=P?(U=E.find(B=>B.id===s.viewMode))==null?void 0:U.name:(G=A.find(B=>B.id===s.viewMode))==null?void 0:G.name;return tt.jsxs("div",{className:"flex h-screen w-screen bg-[#01020a] font-sans text-zinc-100 overflow-hidden antialiased",children:[tt.jsxs("div",{className:"relative flex-1 h-full",children:[tt.jsx($A,{settings:s,sidebarOffset:i.sidebar?k:0,resetOrbitTrigger:c}),!i.sidebar&&tt.jsxs("button",{onClick:()=>l("sidebar"),className:"absolute top-4 right-4 z-50 flex items-center gap-2 pl-3 pr-4 py-2 rounded-full bg-zinc-900/75 backdrop-blur-xl border border-white/10 hover:bg-zinc-800/90 transition-colors shadow-xl text-[13px] text-zinc-200",children:[tt.jsx(gw,{size:16})," ",L]})]}),tt.jsx("aside",{className:`fixed top-0 right-0 h-full z-40 w-full sm:w-[340px] bg-zinc-950/80 backdrop-blur-2xl border-l border-white/[0.07] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${i.sidebar?"translate-x-0":"translate-x-full"}`,children:tt.jsxs("div",{className:"h-full flex flex-col",children:[tt.jsxs("header",{className:"flex items-center gap-3 px-5 pt-5 pb-3",children:[tt.jsx("div",{className:"w-9 h-9 rounded-full shrink-0 shadow-[0_0_18px_rgba(56,189,248,0.35)]",style:{background:"radial-gradient(circle at 35% 30%, #7dd3fc, #0369a1 55%, #082f49)"}}),tt.jsxs("div",{className:"min-w-0",children:[tt.jsx("h1",{className:"text-[15px] font-semibold tracking-tight text-white leading-tight",children:"Projection Lab"}),tt.jsx("p",{className:"text-xs text-zinc-500 leading-tight",children:"How maps bend the world"})]}),tt.jsx("button",{onClick:()=>l("sidebar"),className:"ml-auto p-2 -mr-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-colors","aria-label":"Hide panel",children:tt.jsx(_w,{size:18})})]}),tt.jsxs("div",{className:"flex-1 overflow-y-auto px-5 pb-4 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.12)_transparent]",children:[tt.jsxs(Os,{title:"3D shape",icon:tt.jsx(hw,{size:16}),open:i.shape,onToggle:()=>l("shape"),hint:P?L:"Flat",children:[tt.jsx("div",{className:"grid grid-cols-5 gap-1.5",children:E.map(B=>{const K=s.viewMode===B.id;return tt.jsxs("button",{onClick:()=>v(B.id),title:K?"Click again to flatten":B.name,className:`flex flex-col items-center gap-1 pt-2 pb-1.5 rounded-lg border transition-all duration-200 ${K?"bg-sky-500/15 border-sky-400/60 text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.18)]":"bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.07]"}`,children:[tt.jsx(qw,{shape:B.id}),tt.jsx("span",{className:"text-[11px]",children:B.name})]},B.id)})}),P&&tt.jsxs("button",{onClick:()=>g(h.current),className:"mt-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors",children:["Flatten to ",(C=A.find(B=>B.id===h.current))==null?void 0:C.name]})]}),tt.jsx(Os,{title:"Flat map",icon:tt.jsx(Dw,{size:16}),open:i.flat,onToggle:()=>l("flat"),hint:P?void 0:L,children:tt.jsx("div",{className:"space-y-1",children:A.map(B=>{const K=s.viewMode===B.id;return tt.jsxs("button",{onClick:()=>g(B.id),className:`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-colors duration-200 ${K?"bg-white/[0.09] text-white":"text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"}`,children:[tt.jsx("span",{className:K?"text-sky-300":"text-zinc-500",children:tt.jsx(Yw,{id:B.id})}),tt.jsxs("span",{className:"min-w-0",children:[tt.jsx("span",{className:"block text-[13px] font-medium leading-tight",children:B.name}),tt.jsx("span",{className:"block text-[11px] text-zinc-500 leading-tight mt-0.5",children:B.note})]}),K&&tt.jsx("span",{className:"ml-auto w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"})]},B.id)})})}),tt.jsx(Os,{title:"Base map",icon:tt.jsx(Aw,{size:16}),open:i.base,onToggle:()=>l("base"),hint:(w=S.find(B=>B.id===s.mapLayer))==null?void 0:w.name,children:tt.jsx("div",{className:"grid grid-cols-3 gap-2",children:S.map(B=>{const K=s.mapLayer===B.id;return tt.jsxs("button",{onClick:()=>p("mapLayer",B.id),className:"group text-left",children:[tt.jsx("span",{className:`block aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all duration-200 ${K?"border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.3)]":"border-transparent opacity-70 group-hover:opacity-100"}`,children:tt.jsx("img",{src:B.thumb,alt:"",loading:"lazy",crossOrigin:"anonymous",className:"w-full h-full object-cover bg-zinc-800",style:{objectPosition:"50% 38%"}})}),tt.jsx("span",{className:`block mt-1 text-[11px] truncate ${K?"text-white":"text-zinc-400 group-hover:text-zinc-200"}`,children:B.name})]},B.id)})})}),tt.jsx(Os,{title:"Overlay",icon:tt.jsx(Rw,{size:16}),open:i.overlay,onToggle:()=>l("overlay"),hint:s.overlayLayer!=="NONE"?(H=_.find(B=>B.id===s.overlayLayer))==null?void 0:H.name:void 0,children:tt.jsx("div",{className:"flex flex-wrap gap-1.5",children:_.map(B=>{const K=s.overlayLayer===B.id;return tt.jsxs("button",{onClick:()=>p("overlayLayer",B.id),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-colors duration-200 ${K?"bg-sky-500/15 border-sky-400/60 text-sky-100":"border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05]"}`,children:[tt.jsx(B.icon,{size:13})," ",B.name]},B.id)})})}),tt.jsxs(Os,{title:"Terrain",icon:tt.jsx(Q_,{size:16}),open:i.terrain,onToggle:()=>l("terrain"),hint:s.showRelief||s.showHeightColors||s.shading!=="NONE"?"On":void 0,children:[tt.jsx(ka,{label:"3D heights",on:s.showRelief,onChange:()=>m("showRelief")}),tt.jsx("div",{className:`transition-opacity duration-300 ${s.showRelief?"":"opacity-35 pointer-events-none"}`,children:tt.jsx(Xd,{label:"Exaggeration (zoomed out)",value:s.reliefScale,min:1,max:60,step:1,display:`${s.reliefScale}×`,onChange:B=>p("reliefScale",B)})}),tt.jsxs("div",{className:"py-1.5",children:[tt.jsx("div",{className:"text-[13px] text-zinc-300 mb-1.5",children:"Shading"}),tt.jsx("div",{className:"grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06]",children:[["NONE","None"],["HILLSHADE","Hillshade"],["SHADOWS","Sun shadows"]].map(([B,K])=>tt.jsx("button",{onClick:()=>p("shading",B),className:`py-1.5 rounded-md text-xs transition-colors ${s.shading===B?"bg-sky-500/25 text-sky-100":"text-zinc-400 hover:text-zinc-100"}`,children:K},B))}),s.shading==="SHADOWS"&&tt.jsx("p",{className:"mt-1.5 text-[11px] text-zinc-500",children:"Shadows cast by the sun at the time and date set below."})]}),tt.jsx(ka,{label:"Colour by height",on:s.showHeightColors,onChange:()=>m("showHeightColors")}),s.showHeightColors&&tt.jsxs("div",{className:"mt-1.5",children:[tt.jsx("div",{className:"h-2.5 rounded-full",style:{background:"linear-gradient(90deg, #0d2152 0%, #296bb3 18%, #5ca3d9 30%, #9ed6ed 36%, #3d853f 38%, #80b35c 46%, #d9cc80 58%, #b8854f 70%, #8c807a 82%, #f7f7fa 100%)"}}),tt.jsxs("div",{className:"flex justify-between text-[10px] text-zinc-500 mt-1 tabular-nums",children:[tt.jsx("span",{children:"−6000 m"}),tt.jsx("span",{children:"0"}),tt.jsx("span",{children:"1000"}),tt.jsx("span",{children:"2000"}),tt.jsx("span",{children:"5500 m"})]})]})]}),tt.jsxs(Os,{title:"Sun and time",icon:tt.jsx(Hw,{size:16}),open:i.sun,onToggle:()=>l("sun"),hint:D?y(s.timeOfDay):"Off",children:[tt.jsx(ka,{label:"Day and night",on:s.showDayNight,onChange:()=>m("showDayNight")}),tt.jsxs("div",{className:`transition-opacity duration-300 ${D?"":"opacity-35 pointer-events-none"}`,children:[tt.jsx(Xd,{label:"Time",value:s.timeOfDay,min:0,max:24,step:.05,display:y(s.timeOfDay),onChange:B=>p("timeOfDay",B)}),tt.jsx(Xd,{label:"Date",value:s.dayOfYear,min:1,max:365,step:1,display:M(s.dayOfYear),onChange:B=>p("dayOfYear",B)}),tt.jsxs("button",{onClick:()=>t(B=>({...B,...ex()})),className:"mt-1 flex items-center gap-1.5 text-xs text-amber-300/80 hover:text-amber-200 transition-colors",children:[tt.jsx(J_,{size:12})," Back to now"]})]})]}),tt.jsxs(Os,{title:"Display",icon:tt.jsx(Pw,{size:16}),open:i.display,onToggle:()=>l("display"),children:[tt.jsx(ka,{label:"Grid lines",on:s.showGrid,onChange:()=>m("showGrid")}),tt.jsx(ka,{label:"Water effect",note:"waves and reflections",on:s.showWater,onChange:()=>m("showWater")}),tt.jsx(ka,{label:"Atmosphere",note:"3D shapes",on:s.showAtmosphere,onChange:()=>m("showAtmosphere"),disabled:!P,why:"Only on 3D shapes"}),tt.jsx(ka,{label:"Clouds",note:"live weather, globe",on:s.showClouds,onChange:()=>m("showClouds"),disabled:!O,why:"Only on the globe"}),tt.jsx(ka,{label:"Auroras",note:"live activity, globe",on:s.showAurora,onChange:()=>m("showAurora"),disabled:!O,why:"Only on the globe"}),tt.jsx(ka,{label:"Stars",on:s.showStars,onChange:()=>m("showStars")}),tt.jsx(ka,{label:"Spin slowly",on:s.autoRotate,onChange:()=>m("autoRotate"),disabled:!P,why:"Only on 3D shapes"}),tt.jsxs("p",{className:"mt-2 text-[11px] leading-relaxed text-zinc-500",children:["Drag to move · scroll or pinch to zoom · ",tt.jsx("span",{className:"text-zinc-300",children:"Shift"}),", ",tt.jsx("span",{className:"text-zinc-300",children:"Ctrl"})," or right-drag to tilt and turn (two fingers up/down on touch) · click the compass to reset."]})]})]}),tt.jsxs("footer",{className:"px-5 py-3 border-t border-white/[0.06] flex items-center gap-3",children:[tt.jsxs("button",{onClick:()=>d(B=>B+1),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs text-zinc-300 transition-colors",children:[tt.jsx(J_,{size:13})," Reset view"]}),tt.jsxs("a",{href:"https://github.com/arand4/Projection-lab",target:"_blank",rel:"noopener noreferrer",className:"ml-auto flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors",children:[tt.jsx(bw,{size:13})," Source · GPL v3"]})]})]})})]})},Yx=document.getElementById("root");if(!Yx)throw new Error("Could not find root element to mount to");const Zw=HS.createRoot(Yx);Zw.render(tt.jsx(rx.StrictMode,{children:tt.jsx(jw,{})}));
