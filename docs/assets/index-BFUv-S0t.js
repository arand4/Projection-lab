(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function lx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var ld={exports:{}},$l={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wv;function NS(){if(wv)return $l;wv=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:s,type:r,key:h,ref:l!==void 0?l:null,props:c}}return $l.Fragment=t,$l.jsx=i,$l.jsxs=i,$l}var Rv;function LS(){return Rv||(Rv=1,ld.exports=NS()),ld.exports}var tt=LS(),cd={exports:{}},ge={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cv;function OS(){if(Cv)return ge;Cv=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.iterator;function M(z){return z===null||typeof z!="object"?null:(z=x&&z[x]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,S={};function _(z,rt,yt){this.props=z,this.context=rt,this.refs=S,this.updater=yt||E}_.prototype.isReactComponent={},_.prototype.setState=function(z,rt){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,rt,"setState")},_.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function P(){}P.prototype=_.prototype;function O(z,rt,yt){this.props=z,this.context=rt,this.refs=S,this.updater=yt||E}var D=O.prototype=new P;D.constructor=O,A(D,_.prototype),D.isPureReactComponent=!0;var W=Array.isArray;function N(){}var U={H:null,A:null,T:null,S:null},G=Object.prototype.hasOwnProperty;function C(z,rt,yt){var Q=yt.ref;return{$$typeof:s,type:z,key:rt,ref:Q!==void 0?Q:null,props:yt}}function w(z,rt){return C(z.type,rt,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function B(z){var rt={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(yt){return rt[yt]})}var Z=/\/+/g;function ft(z,rt){return typeof z=="object"&&z!==null&&z.key!=null?B(""+z.key):rt.toString(36)}function gt(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(N,N):(z.status="pending",z.then(function(rt){z.status==="pending"&&(z.status="fulfilled",z.value=rt)},function(rt){z.status==="pending"&&(z.status="rejected",z.reason=rt)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function I(z,rt,yt,Q,ht){var Et=typeof z;(Et==="undefined"||Et==="boolean")&&(z=null);var pt=!1;if(z===null)pt=!0;else switch(Et){case"bigint":case"string":case"number":pt=!0;break;case"object":switch(z.$$typeof){case s:case t:pt=!0;break;case v:return pt=z._init,I(pt(z._payload),rt,yt,Q,ht)}}if(pt)return ht=ht(z),pt=Q===""?"."+ft(z,0):Q,W(ht)?(yt="",pt!=null&&(yt=pt.replace(Z,"$&/")+"/"),I(ht,rt,yt,"",function(de){return de})):ht!=null&&(H(ht)&&(ht=w(ht,yt+(ht.key==null||z&&z.key===ht.key?"":(""+ht.key).replace(Z,"$&/")+"/")+pt)),rt.push(ht)),1;pt=0;var Ht=Q===""?".":Q+":";if(W(z))for(var Wt=0;Wt<z.length;Wt++)Q=z[Wt],Et=Ht+ft(Q,Wt),pt+=I(Q,rt,yt,Et,ht);else if(Wt=M(z),typeof Wt=="function")for(z=Wt.call(z),Wt=0;!(Q=z.next()).done;)Q=Q.value,Et=Ht+ft(Q,Wt++),pt+=I(Q,rt,yt,Et,ht);else if(Et==="object"){if(typeof z.then=="function")return I(gt(z),rt,yt,Q,ht);throw rt=String(z),Error("Objects are not valid as a React child (found: "+(rt==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":rt)+"). If you meant to render a collection of children, use an array instead.")}return pt}function Y(z,rt,yt){if(z==null)return z;var Q=[],ht=0;return I(z,Q,"","",function(Et){return rt.call(yt,Et,ht++)}),Q}function $(z){if(z._status===-1){var rt=z._result;rt=rt(),rt.then(function(yt){(z._status===0||z._status===-1)&&(z._status=1,z._result=yt)},function(yt){(z._status===0||z._status===-1)&&(z._status=2,z._result=yt)}),z._status===-1&&(z._status=0,z._result=rt)}if(z._status===1)return z._result.default;throw z._result}var St=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var rt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(rt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},Tt={map:Y,forEach:function(z,rt,yt){Y(z,function(){rt.apply(this,arguments)},yt)},count:function(z){var rt=0;return Y(z,function(){rt++}),rt},toArray:function(z){return Y(z,function(rt){return rt})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return ge.Activity=g,ge.Children=Tt,ge.Component=_,ge.Fragment=i,ge.Profiler=l,ge.PureComponent=O,ge.StrictMode=r,ge.Suspense=p,ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=U,ge.__COMPILER_RUNTIME={__proto__:null,c:function(z){return U.H.useMemoCache(z)}},ge.cache=function(z){return function(){return z.apply(null,arguments)}},ge.cacheSignal=function(){return null},ge.cloneElement=function(z,rt,yt){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Q=A({},z.props),ht=z.key;if(rt!=null)for(Et in rt.key!==void 0&&(ht=""+rt.key),rt)!G.call(rt,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&rt.ref===void 0||(Q[Et]=rt[Et]);var Et=arguments.length-2;if(Et===1)Q.children=yt;else if(1<Et){for(var pt=Array(Et),Ht=0;Ht<Et;Ht++)pt[Ht]=arguments[Ht+2];Q.children=pt}return C(z.type,ht,Q)},ge.createContext=function(z){return z={$$typeof:h,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},ge.createElement=function(z,rt,yt){var Q,ht={},Et=null;if(rt!=null)for(Q in rt.key!==void 0&&(Et=""+rt.key),rt)G.call(rt,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(ht[Q]=rt[Q]);var pt=arguments.length-2;if(pt===1)ht.children=yt;else if(1<pt){for(var Ht=Array(pt),Wt=0;Wt<pt;Wt++)Ht[Wt]=arguments[Wt+2];ht.children=Ht}if(z&&z.defaultProps)for(Q in pt=z.defaultProps,pt)ht[Q]===void 0&&(ht[Q]=pt[Q]);return C(z,Et,ht)},ge.createRef=function(){return{current:null}},ge.forwardRef=function(z){return{$$typeof:d,render:z}},ge.isValidElement=H,ge.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:$}},ge.memo=function(z,rt){return{$$typeof:m,type:z,compare:rt===void 0?null:rt}},ge.startTransition=function(z){var rt=U.T,yt={};U.T=yt;try{var Q=z(),ht=U.S;ht!==null&&ht(yt,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(N,St)}catch(Et){St(Et)}finally{rt!==null&&yt.types!==null&&(rt.types=yt.types),U.T=rt}},ge.unstable_useCacheRefresh=function(){return U.H.useCacheRefresh()},ge.use=function(z){return U.H.use(z)},ge.useActionState=function(z,rt,yt){return U.H.useActionState(z,rt,yt)},ge.useCallback=function(z,rt){return U.H.useCallback(z,rt)},ge.useContext=function(z){return U.H.useContext(z)},ge.useDebugValue=function(){},ge.useDeferredValue=function(z,rt){return U.H.useDeferredValue(z,rt)},ge.useEffect=function(z,rt){return U.H.useEffect(z,rt)},ge.useEffectEvent=function(z){return U.H.useEffectEvent(z)},ge.useId=function(){return U.H.useId()},ge.useImperativeHandle=function(z,rt,yt){return U.H.useImperativeHandle(z,rt,yt)},ge.useInsertionEffect=function(z,rt){return U.H.useInsertionEffect(z,rt)},ge.useLayoutEffect=function(z,rt){return U.H.useLayoutEffect(z,rt)},ge.useMemo=function(z,rt){return U.H.useMemo(z,rt)},ge.useOptimistic=function(z,rt){return U.H.useOptimistic(z,rt)},ge.useReducer=function(z,rt,yt){return U.H.useReducer(z,rt,yt)},ge.useRef=function(z){return U.H.useRef(z)},ge.useState=function(z){return U.H.useState(z)},ge.useSyncExternalStore=function(z,rt,yt){return U.H.useSyncExternalStore(z,rt,yt)},ge.useTransition=function(){return U.H.useTransition()},ge.version="19.2.4",ge}var Dv;function Gp(){return Dv||(Dv=1,cd.exports=OS()),cd.exports}var Be=Gp();const cx=lx(Be);var ud={exports:{}},tc={},fd={exports:{}},hd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function zS(){return Uv||(Uv=1,(function(s){function t(I,Y){var $=I.length;I.push(Y);t:for(;0<$;){var St=$-1>>>1,Tt=I[St];if(0<l(Tt,Y))I[St]=Y,I[$]=Tt,$=St;else break t}}function i(I){return I.length===0?null:I[0]}function r(I){if(I.length===0)return null;var Y=I[0],$=I.pop();if($!==Y){I[0]=$;t:for(var St=0,Tt=I.length,z=Tt>>>1;St<z;){var rt=2*(St+1)-1,yt=I[rt],Q=rt+1,ht=I[Q];if(0>l(yt,$))Q<Tt&&0>l(ht,yt)?(I[St]=ht,I[Q]=$,St=Q):(I[St]=yt,I[rt]=$,St=rt);else if(Q<Tt&&0>l(ht,$))I[St]=ht,I[Q]=$,St=Q;else break t}}return Y}function l(I,Y){var $=I.sortIndex-Y.sortIndex;return $!==0?$:I.id-Y.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();s.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,g=null,x=3,M=!1,E=!1,A=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(I){for(var Y=i(m);Y!==null;){if(Y.callback===null)r(m);else if(Y.startTime<=I)r(m),Y.sortIndex=Y.expirationTime,t(p,Y);else break;Y=i(m)}}function W(I){if(A=!1,D(I),!E)if(i(p)!==null)E=!0,N||(N=!0,B());else{var Y=i(m);Y!==null&&gt(W,Y.startTime-I)}}var N=!1,U=-1,G=5,C=-1;function w(){return S?!0:!(s.unstable_now()-C<G)}function H(){if(S=!1,N){var I=s.unstable_now();C=I;var Y=!0;try{t:{E=!1,A&&(A=!1,P(U),U=-1),M=!0;var $=x;try{e:{for(D(I),g=i(p);g!==null&&!(g.expirationTime>I&&w());){var St=g.callback;if(typeof St=="function"){g.callback=null,x=g.priorityLevel;var Tt=St(g.expirationTime<=I);if(I=s.unstable_now(),typeof Tt=="function"){g.callback=Tt,D(I),Y=!0;break e}g===i(p)&&r(p),D(I)}else r(p);g=i(p)}if(g!==null)Y=!0;else{var z=i(m);z!==null&&gt(W,z.startTime-I),Y=!1}}break t}finally{g=null,x=$,M=!1}Y=void 0}}finally{Y?B():N=!1}}}var B;if(typeof O=="function")B=function(){O(H)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,ft=Z.port2;Z.port1.onmessage=H,B=function(){ft.postMessage(null)}}else B=function(){_(H,0)};function gt(I,Y){U=_(function(){I(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(I){I.callback=null},s.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<I?Math.floor(1e3/I):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_next=function(I){switch(x){case 1:case 2:case 3:var Y=3;break;default:Y=x}var $=x;x=Y;try{return I()}finally{x=$}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(I,Y){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var $=x;x=I;try{return Y()}finally{x=$}},s.unstable_scheduleCallback=function(I,Y,$){var St=s.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?St+$:St):$=St,I){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=$+Tt,I={id:v++,callback:Y,priorityLevel:I,startTime:$,expirationTime:Tt,sortIndex:-1},$>St?(I.sortIndex=$,t(m,I),i(p)===null&&I===i(m)&&(A?(P(U),U=-1):A=!0,gt(W,$-St))):(I.sortIndex=Tt,t(p,I),E||M||(E=!0,N||(N=!0,B()))),I},s.unstable_shouldYield=w,s.unstable_wrapCallback=function(I){var Y=x;return function(){var $=x;x=Y;try{return I.apply(this,arguments)}finally{x=$}}}})(hd)),hd}var Nv;function PS(){return Nv||(Nv=1,fd.exports=zS()),fd.exports}var dd={exports:{}},_i={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function IS(){if(Lv)return _i;Lv=1;var s=Gp();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)m+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,v){var g=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:g==null?null:""+g,children:p,containerInfo:m,implementation:v}}var h=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return _i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,_i.createPortal=function(p,m){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,v)},_i.flushSync=function(p){var m=h.T,v=r.p;try{if(h.T=null,r.p=2,p)return p()}finally{h.T=m,r.p=v,r.d.f()}},_i.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(p,m))},_i.prefetchDNS=function(p){typeof p=="string"&&r.d.D(p)},_i.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var v=m.as,g=d(v,m.crossOrigin),x=typeof m.integrity=="string"?m.integrity:void 0,M=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;v==="style"?r.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:g,integrity:x,fetchPriority:M}):v==="script"&&r.d.X(p,{crossOrigin:g,integrity:x,fetchPriority:M,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},_i.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var v=d(m.as,m.crossOrigin);r.d.M(p,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(p)},_i.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var v=m.as,g=d(v,m.crossOrigin);r.d.L(p,v,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},_i.preloadModule=function(p,m){if(typeof p=="string")if(m){var v=d(m.as,m.crossOrigin);r.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(p)},_i.requestFormReset=function(p){r.d.r(p)},_i.unstable_batchedUpdates=function(p,m){return p(m)},_i.useFormState=function(p,m,v){return h.H.useFormState(p,m,v)},_i.useFormStatus=function(){return h.H.useHostTransitionStatus()},_i.version="19.2.4",_i}var Ov;function BS(){if(Ov)return dd.exports;Ov=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),dd.exports=IS(),dd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function FS(){if(zv)return tc;zv=1;var s=PS(),t=Gp(),i=BS();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(r(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===o)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==o.return)a=u,o=f;else{for(var y=!1,b=u.child;b;){if(b===a){y=!0,a=u,o=f;break}if(b===o){y=!0,o=u,a=f;break}b=b.sibling}if(!y){for(b=f.child;b;){if(b===a){y=!0,a=f,o=u;break}if(b===o){y=!0,o=f,a=u;break}b=b.sibling}if(!y)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}var g=Object.assign,x=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),P=Symbol.for("react.consumer"),O=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),N=Symbol.for("react.suspense_list"),U=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function B(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var Z=Symbol.for("react.client.reference");function ft(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Z?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case A:return"Fragment";case _:return"Profiler";case S:return"StrictMode";case W:return"Suspense";case N:return"SuspenseList";case C:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case O:return e.displayName||"Context";case P:return(e._context.displayName||"Context")+".Consumer";case D:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case U:return n=e.displayName||null,n!==null?n:ft(e.type)||"Memo";case G:n=e._payload,e=e._init;try{return ft(e(n))}catch{}}return null}var gt=Array.isArray,I=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$={pending:!1,data:null,method:null,action:null},St=[],Tt=-1;function z(e){return{current:e}}function rt(e){0>Tt||(e.current=St[Tt],St[Tt]=null,Tt--)}function yt(e,n){Tt++,St[Tt]=e.current,e.current=n}var Q=z(null),ht=z(null),Et=z(null),pt=z(null);function Ht(e,n){switch(yt(Et,n),yt(ht,e),yt(Q,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Kg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Kg(n),e=Qg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rt(Q),yt(Q,e)}function Wt(){rt(Q),rt(ht),rt(Et)}function de(e){e.memoizedState!==null&&yt(pt,e);var n=Q.current,a=Qg(n,e.type);n!==a&&(yt(ht,e),yt(Q,a))}function Ve(e){ht.current===e&&(rt(Q),rt(ht)),pt.current===e&&(rt(pt),Zl._currentValue=$)}var pe,Ye;function K(e){if(pe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);pe=n&&n[1]||"",Ye=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pe+e+Ye}var jn=!1;function Se(e,n){if(!e||jn)return"";jn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(ct){var ot=ct}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(ct){ot=ct}e.call(_t.prototype)}}else{try{throw Error()}catch(ct){ot=ct}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(ct){if(ct&&ot&&typeof ct.stack=="string")return[ct.stack,ot.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),y=f[0],b=f[1];if(y&&b){var F=y.split(`
`),it=b.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<it.length&&!it[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===it.length)for(o=F.length-1,u=it.length-1;1<=o&&0<=u&&F[o]!==it[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==it[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==it[u]){var dt=`
`+F[o].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=o&&0<=u);break}}}finally{jn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?K(a):""}function Ae(e,n){switch(e.tag){case 26:case 27:case 5:return K(e.type);case 16:return K("Lazy");case 13:return e.child!==n&&n!==null?K("Suspense Fallback"):K("Suspense");case 19:return K("SuspenseList");case 0:case 15:return Se(e.type,!1);case 11:return Se(e.type.render,!1);case 1:return Se(e.type,!0);case 31:return K("Activity");default:return""}}function te(e){try{var n="",a=null;do n+=Ae(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Fe=Object.prototype.hasOwnProperty,Jt=s.unstable_scheduleCallback,L=s.unstable_cancelCallback,T=s.unstable_shouldYield,at=s.unstable_requestPaint,mt=s.unstable_now,Mt=s.unstable_getCurrentPriorityLevel,et=s.unstable_ImmediatePriority,Kt=s.unstable_UserBlockingPriority,Dt=s.unstable_NormalPriority,Vt=s.unstable_LowPriority,ve=s.unstable_IdlePriority,bt=s.log,Gt=s.unstable_setDisableYieldValue,$t=null,Zt=null;function It(e){if(typeof bt=="function"&&Gt(e),Zt&&typeof Zt.setStrictMode=="function")try{Zt.setStrictMode($t,e)}catch{}}var ce=Math.clz32?Math.clz32:q,me=Math.log,Ke=Math.LN2;function q(e){return e>>>=0,e===0?32:31-(me(e)/Ke|0)|0}var Nt=256,ut=262144,xt=4194304;function Lt(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function zt(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var b=o&134217727;return b!==0?(o=b&~f,o!==0?u=Lt(o):(y&=b,y!==0?u=Lt(y):a||(a=b&~e,a!==0&&(u=Lt(a))))):(b=o&~f,b!==0?u=Lt(b):y!==0?u=Lt(y):a||(a=o&~e,a!==0&&(u=Lt(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function he(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function pn(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mn(){var e=xt;return xt<<=1,(xt&62914560)===0&&(xt=4194304),e}function ze(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Nn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Zn(e,n,a,o,u,f){var y=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var b=e.entanglements,F=e.expirationTimes,it=e.hiddenUpdates;for(a=y&~a;0<a;){var dt=31-ce(a),_t=1<<dt;b[dt]=0,F[dt]=-1;var ot=it[dt];if(ot!==null)for(it[dt]=null,dt=0;dt<ot.length;dt++){var ct=ot[dt];ct!==null&&(ct.lane&=-536870913)}a&=~_t}o!==0&&_a(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(y&~n))}function _a(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-ce(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Za(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-ce(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function Kn(e,n){var a=n&-n;return a=(a&42)!==0?1:za(a),(a&(e.suspendedLanes|n))!==0?0:a}function za(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ui(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Pa(){var e=Y.p;return e!==0?e:(e=window.event,e===void 0?32:yv(e.type))}function Wi(e,n){var a=Y.p;try{return Y.p=e,n()}finally{Y.p=a}}var bi=Math.random().toString(36).slice(2),fn="__reactFiber$"+bi,Rn="__reactProps$"+bi,Ni="__reactContainer$"+bi,Li="__reactEvents$"+bi,hs="__reactListeners$"+bi,Ws="__reactHandles$"+bi,R="__reactResources$"+bi,j="__reactMarker$"+bi;function lt(e){delete e[fn],delete e[Rn],delete e[Li],delete e[hs],delete e[Ws]}function st(e){var n=e[fn];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Ni]||a[fn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=av(e);e!==null;){if(a=e[fn])return a;e=av(e)}return n}e=a,a=e.parentNode}return null}function X(e){if(e=e[fn]||e[Ni]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function At(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function Rt(e){var n=e[R];return n||(n=e[R]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ct(e){e[j]=!0}var Xt=new Set,ue={};function ae(e,n){kt(e,n),kt(e+"Capture",n)}function kt(e,n){for(ue[e]=n,e=0;e<n.length;e++)Xt.add(n[e])}var Ne=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ke={},je={};function Qn(e){return Fe.call(je,e)?!0:Fe.call(ke,e)?!1:Ne.test(e)?je[e]=!0:(ke[e]=!0,!1)}function we(e,n,a){if(Qn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function jt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function an(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+o)}}function wt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function He(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function En(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){a=""+y,f.call(this,y)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function gn(e){if(!e._valueTracker){var n=He(e)?"checked":"value";e._valueTracker=En(e,n,""+e[n])}}function gi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=He(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}function Pe(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var vi=/[\n"\\]/g;function bn(e){return e.replace(vi,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ln(e,n,a,o,u,f,y,b){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),n!=null?y==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+wt(n)):e.value!==""+wt(n)&&(e.value=""+wt(n)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),n!=null?Jn(e,y,wt(n)):a!=null?Jn(e,y,wt(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+wt(b):e.removeAttribute("name")}function Oi(e,n,a,o,u,f,y,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){gn(e);return}a=a!=null?""+wt(a):"",n=n!=null?""+wt(n):a,b||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=b?e.checked:!!o,e.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),gn(e)}function Jn(e,n,a){n==="number"&&Pe(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Xi(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+wt(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Xs(e,n,a){if(n!=null&&(n=""+wt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+wt(a):""}function xa(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(gt(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=wt(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),gn(e)}function Ka(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Ia=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function oi(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Ia.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function qs(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&oi(e,u,o)}else for(var f in n)n.hasOwnProperty(f)&&oi(e,f,n[f])}function Ys(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tc=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ac=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qa(e){return Ac.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function On(){}var Ja=null;function $a(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Pr=null,tr=null;function pl(e){var n=X(e);if(n&&(e=n.stateNode)){var a=e[Rn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Ln(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[Rn]||null;if(!u)throw Error(r(90));Ln(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&gi(o)}break t;case"textarea":Xs(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Xi(e,!!a.multiple,n,!1)}}}var js=!1;function Bt(e,n,a){if(js)return e(n,a);js=!0;try{var o=e(n);return o}finally{if(js=!1,(Pr!==null||tr!==null)&&(lu(),Pr&&(n=Pr,e=tr,tr=Pr=null,pl(n),e)))for(n=0;n<e.length;n++)pl(e[n])}}function re(e,n){var a=e.stateNode;if(a===null)return null;var o=a[Rn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Ut=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pt=!1;if(Ut)try{var Ot={};Object.defineProperty(Ot,"passive",{get:function(){Pt=!0}}),window.addEventListener("test",Ot,Ot),window.removeEventListener("test",Ot,Ot)}catch{Pt=!1}var se=null,_e=null,Ze=null;function Tn(){if(Ze)return Ze;var e,n=_e,a=n.length,o,u="value"in se?se.value:se.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var y=a-e;for(o=1;o<=y&&n[a-o]===u[f-o];o++);return Ze=u.slice(e,1<o?1-o:void 0)}function $n(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function vn(){return!0}function ti(){return!1}function ne(e){function n(a,o,u,f,y){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=y,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(a=e[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?vn:ti,this.isPropagationStopped=ti,this}return g(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=vn)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=vn)},persist:function(){},isPersistent:vn}),n}var oe={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hn=ne(oe),Qe=g({},oe,{view:0,detail:0}),An=ne(Qe),er,Ba,zn,le=g({},Qe,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ba,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zn&&(zn&&e.type==="mousemove"?(er=e.screenX-zn.screenX,Ba=e.screenY-zn.screenY):Ba=er=0,zn=e),er)},movementY:function(e){return"movementY"in e?e.movementY:Ba}}),Pn=ne(le),nr=g({},le,{dataTransfer:0}),Hn=ne(nr),ei=g({},Qe,{relatedTarget:0}),Je=ne(ei),_n=g({},oe,{animationName:0,elapsedTime:0,pseudoElement:0}),rn=ne(_n),ya=g({},oe,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),zi=ne(ya),Fa=g({},oe,{data:0}),Sa=ne(Fa),Ma={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Pi={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ea={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qi(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Ea[e])?!!n[e]:!1}function ba(){return qi}var aa=g({},Qe,{key:function(e){if(e.key){var n=Ma[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=$n(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Pi[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ba,charCode:function(e){return e.type==="keypress"?$n(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$n(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Zs=ne(aa),ml=g({},le,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qt=ne(ml),be=g({},Qe,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ba}),ie=ne(be),Sn=g({},oe,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cn=ne(Sn),ra=g({},le,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ta=ne(ra),Ks=g({},oe,{newState:0,oldState:0}),$x=ne(Ks),ty=[9,13,27,32],pf=Ut&&"CompositionEvent"in window,gl=null;Ut&&"documentMode"in document&&(gl=document.documentMode);var ey=Ut&&"TextEvent"in window&&!gl,nm=Ut&&(!pf||gl&&8<gl&&11>=gl),im=" ",am=!1;function rm(e,n){switch(e){case"keyup":return ty.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Qs=!1;function ny(e,n){switch(e){case"compositionend":return sm(n);case"keypress":return n.which!==32?null:(am=!0,im);case"textInput":return e=n.data,e===im&&am?null:e;default:return null}}function iy(e,n){if(Qs)return e==="compositionend"||!pf&&rm(e,n)?(e=Tn(),Ze=_e=se=null,Qs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return nm&&n.locale!=="ko"?null:n.data;default:return null}}var ay={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function om(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ay[e.type]:n==="textarea"}function lm(e,n,a,o){Pr?tr?tr.push(o):tr=[o]:Pr=o,n=mu(n,"onChange"),0<n.length&&(a=new hn("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var vl=null,_l=null;function ry(e){Wg(e,0)}function wc(e){var n=At(e);if(gi(n))return e}function cm(e,n){if(e==="change")return n}var um=!1;if(Ut){var mf;if(Ut){var gf="oninput"in document;if(!gf){var fm=document.createElement("div");fm.setAttribute("oninput","return;"),gf=typeof fm.oninput=="function"}mf=gf}else mf=!1;um=mf&&(!document.documentMode||9<document.documentMode)}function hm(){vl&&(vl.detachEvent("onpropertychange",dm),_l=vl=null)}function dm(e){if(e.propertyName==="value"&&wc(_l)){var n=[];lm(n,_l,e,$a(e)),Bt(ry,n)}}function sy(e,n,a){e==="focusin"?(hm(),vl=n,_l=a,vl.attachEvent("onpropertychange",dm)):e==="focusout"&&hm()}function oy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wc(_l)}function ly(e,n){if(e==="click")return wc(n)}function cy(e,n){if(e==="input"||e==="change")return wc(n)}function uy(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Yi=typeof Object.is=="function"?Object.is:uy;function xl(e,n){if(Yi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Fe.call(n,u)||!Yi(e[u],n[u]))return!1}return!0}function pm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function mm(e,n){var a=pm(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=pm(a)}}function gm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?gm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function vm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Pe(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Pe(e.document)}return n}function vf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var fy=Ut&&"documentMode"in document&&11>=document.documentMode,Js=null,_f=null,yl=null,xf=!1;function _m(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;xf||Js==null||Js!==Pe(o)||(o=Js,"selectionStart"in o&&vf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),yl&&xl(yl,o)||(yl=o,o=mu(_f,"onSelect"),0<o.length&&(n=new hn("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Js)))}function ds(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var $s={animationend:ds("Animation","AnimationEnd"),animationiteration:ds("Animation","AnimationIteration"),animationstart:ds("Animation","AnimationStart"),transitionrun:ds("Transition","TransitionRun"),transitionstart:ds("Transition","TransitionStart"),transitioncancel:ds("Transition","TransitionCancel"),transitionend:ds("Transition","TransitionEnd")},yf={},xm={};Ut&&(xm=document.createElement("div").style,"AnimationEvent"in window||(delete $s.animationend.animation,delete $s.animationiteration.animation,delete $s.animationstart.animation),"TransitionEvent"in window||delete $s.transitionend.transition);function ps(e){if(yf[e])return yf[e];if(!$s[e])return e;var n=$s[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in xm)return yf[e]=n[a];return e}var ym=ps("animationend"),Sm=ps("animationiteration"),Mm=ps("animationstart"),hy=ps("transitionrun"),dy=ps("transitionstart"),py=ps("transitioncancel"),Em=ps("transitionend"),bm=new Map,Sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sf.push("scrollEnd");function Aa(e,n){bm.set(e,n),ae(n,[e])}var Rc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},sa=[],to=0,Mf=0;function Cc(){for(var e=to,n=Mf=to=0;n<e;){var a=sa[n];sa[n++]=null;var o=sa[n];sa[n++]=null;var u=sa[n];sa[n++]=null;var f=sa[n];if(sa[n++]=null,o!==null&&u!==null){var y=o.pending;y===null?u.next=u:(u.next=y.next,y.next=u),o.pending=u}f!==0&&Tm(a,u,f)}}function Dc(e,n,a,o){sa[to++]=e,sa[to++]=n,sa[to++]=a,sa[to++]=o,Mf|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Ef(e,n,a,o){return Dc(e,n,a,o),Uc(e)}function ms(e,n){return Dc(e,null,null,n),Uc(e)}function Tm(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-ce(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function Uc(e){if(50<Vl)throw Vl=0,Nh=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var eo={};function my(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ji(e,n,a,o){return new my(e,n,a,o)}function bf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ir(e,n){var a=e.alternate;return a===null?(a=ji(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Am(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Nc(e,n,a,o,u,f){var y=0;if(o=e,typeof e=="function")bf(e)&&(y=1);else if(typeof e=="string")y=yS(e,a,Q.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case C:return e=ji(31,a,n,u),e.elementType=C,e.lanes=f,e;case A:return gs(a.children,u,f,n);case S:y=8,u|=24;break;case _:return e=ji(12,a,n,u|2),e.elementType=_,e.lanes=f,e;case W:return e=ji(13,a,n,u),e.elementType=W,e.lanes=f,e;case N:return e=ji(19,a,n,u),e.elementType=N,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case O:y=10;break t;case P:y=9;break t;case D:y=11;break t;case U:y=14;break t;case G:y=16,o=null;break t}y=29,a=Error(r(130,e===null?"null":typeof e,"")),o=null}return n=ji(y,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function gs(e,n,a,o){return e=ji(7,e,o,n),e.lanes=a,e}function Tf(e,n,a){return e=ji(6,e,null,n),e.lanes=a,e}function wm(e){var n=ji(18,null,null,0);return n.stateNode=e,n}function Af(e,n,a){return n=ji(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Rm=new WeakMap;function oa(e,n){if(typeof e=="object"&&e!==null){var a=Rm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:te(n)},Rm.set(e,n),n)}return{value:e,source:n,stack:te(n)}}var no=[],io=0,Lc=null,Sl=0,la=[],ca=0,Ir=null,Ha=1,Ga="";function ar(e,n){no[io++]=Sl,no[io++]=Lc,Lc=e,Sl=n}function Cm(e,n,a){la[ca++]=Ha,la[ca++]=Ga,la[ca++]=Ir,Ir=e;var o=Ha;e=Ga;var u=32-ce(o)-1;o&=~(1<<u),a+=1;var f=32-ce(n)+u;if(30<f){var y=u-u%5;f=(o&(1<<y)-1).toString(32),o>>=y,u-=y,Ha=1<<32-ce(n)+u|a<<u|o,Ga=f+e}else Ha=1<<f|a<<u|o,Ga=e}function wf(e){e.return!==null&&(ar(e,1),Cm(e,1,0))}function Rf(e){for(;e===Lc;)Lc=no[--io],no[io]=null,Sl=no[--io],no[io]=null;for(;e===Ir;)Ir=la[--ca],la[ca]=null,Ga=la[--ca],la[ca]=null,Ha=la[--ca],la[ca]=null}function Dm(e,n){la[ca++]=Ha,la[ca++]=Ga,la[ca++]=Ir,Ha=n.id,Ga=n.overflow,Ir=e}var ui=null,xn=null,Ie=!1,Br=null,ua=!1,Cf=Error(r(519));function Fr(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ml(oa(n,e)),Cf}function Um(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[fn]=e,n[Rn]=o,a){case"dialog":Ce("cancel",n),Ce("close",n);break;case"iframe":case"object":case"embed":Ce("load",n);break;case"video":case"audio":for(a=0;a<Wl.length;a++)Ce(Wl[a],n);break;case"source":Ce("error",n);break;case"img":case"image":case"link":Ce("error",n),Ce("load",n);break;case"details":Ce("toggle",n);break;case"input":Ce("invalid",n),Oi(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Ce("invalid",n);break;case"textarea":Ce("invalid",n),xa(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||jg(n.textContent,a)?(o.popover!=null&&(Ce("beforetoggle",n),Ce("toggle",n)),o.onScroll!=null&&Ce("scroll",n),o.onScrollEnd!=null&&Ce("scrollend",n),o.onClick!=null&&(n.onclick=On),n=!0):n=!1,n||Fr(e,!0)}function Nm(e){for(ui=e.return;ui;)switch(ui.tag){case 5:case 31:case 13:ua=!1;return;case 27:case 3:ua=!0;return;default:ui=ui.return}}function ao(e){if(e!==ui)return!1;if(!Ie)return Nm(e),Ie=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Yh(e.type,e.memoizedProps)),a=!a),a&&xn&&Fr(e),Nm(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));xn=iv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));xn=iv(e)}else n===27?(n=xn,$r(e.type)?(e=Jh,Jh=null,xn=e):xn=n):xn=ui?ha(e.stateNode.nextSibling):null;return!0}function vs(){xn=ui=null,Ie=!1}function Df(){var e=Br;return e!==null&&(Hi===null?Hi=e:Hi.push.apply(Hi,e),Br=null),e}function Ml(e){Br===null?Br=[e]:Br.push(e)}var Uf=z(null),_s=null,rr=null;function Hr(e,n,a){yt(Uf,n._currentValue),n._currentValue=a}function sr(e){e._currentValue=Uf.current,rt(Uf)}function Nf(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Lf(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var y=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var F=0;F<n.length;F++)if(b.context===n[F]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),Nf(f.return,a,e),o||(y=null);break t}f=b.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(r(341));y.lanes|=a,f=y.alternate,f!==null&&(f.lanes|=a),Nf(y,a,e),y=null}else y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===e){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function ro(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(r(387));if(y=y.memoizedProps,y!==null){var b=u.type;Yi(u.pendingProps.value,y.value)||(e!==null?e.push(b):e=[b])}}else if(u===pt.current){if(y=u.alternate,y===null)throw Error(r(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Zl):e=[Zl])}u=u.return}e!==null&&Lf(n,e,a,o),n.flags|=262144}function Oc(e){for(e=e.firstContext;e!==null;){if(!Yi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function xs(e){_s=e,rr=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function fi(e){return Lm(_s,e)}function zc(e,n){return _s===null&&xs(e),Lm(e,n)}function Lm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},rr===null){if(e===null)throw Error(r(308));rr=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else rr=rr.next=n;return a}var gy=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},vy=s.unstable_scheduleCallback,_y=s.unstable_NormalPriority,Gn={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Of(){return{controller:new gy,data:new Map,refCount:0}}function El(e){e.refCount--,e.refCount===0&&vy(_y,function(){e.controller.abort()})}var bl=null,zf=0,so=0,oo=null;function xy(e,n){if(bl===null){var a=bl=[];zf=0,so=Bh(),oo={status:"pending",value:void 0,then:function(o){a.push(o)}}}return zf++,n.then(Om,Om),n}function Om(){if(--zf===0&&bl!==null){oo!==null&&(oo.status="fulfilled");var e=bl;bl=null,so=0,oo=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function yy(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var zm=I.S;I.S=function(e,n){_g=mt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&xy(e,n),zm!==null&&zm(e,n)};var ys=z(null);function Pf(){var e=ys.current;return e!==null?e:dn.pooledCache}function Pc(e,n){n===null?yt(ys,ys.current):yt(ys,n.pool)}function Pm(){var e=Pf();return e===null?null:{parent:Gn._currentValue,pool:e}}var lo=Error(r(460)),If=Error(r(474)),Ic=Error(r(542)),Bc={then:function(){}};function Im(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Bm(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(On,On),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Hm(e),e;default:if(typeof n.status=="string")n.then(On,On);else{if(e=dn,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Hm(e),e}throw Ms=n,lo}}function Ss(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ms=a,lo):a}}var Ms=null;function Fm(){if(Ms===null)throw Error(r(459));var e=Ms;return Ms=null,e}function Hm(e){if(e===lo||e===Ic)throw Error(r(483))}var co=null,Tl=0;function Fc(e){var n=Tl;return Tl+=1,co===null&&(co=[]),Bm(co,e,n)}function Al(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Hc(e,n){throw n.$$typeof===x?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Gm(e){function n(J,V){if(e){var nt=J.deletions;nt===null?(J.deletions=[V],J.flags|=16):nt.push(V)}}function a(J,V){if(!e)return null;for(;V!==null;)n(J,V),V=V.sibling;return null}function o(J){for(var V=new Map;J!==null;)J.key!==null?V.set(J.key,J):V.set(J.index,J),J=J.sibling;return V}function u(J,V){return J=ir(J,V),J.index=0,J.sibling=null,J}function f(J,V,nt){return J.index=nt,e?(nt=J.alternate,nt!==null?(nt=nt.index,nt<V?(J.flags|=67108866,V):nt):(J.flags|=67108866,V)):(J.flags|=1048576,V)}function y(J){return e&&J.alternate===null&&(J.flags|=67108866),J}function b(J,V,nt,vt){return V===null||V.tag!==6?(V=Tf(nt,J.mode,vt),V.return=J,V):(V=u(V,nt),V.return=J,V)}function F(J,V,nt,vt){var ee=nt.type;return ee===A?dt(J,V,nt.props.children,vt,nt.key):V!==null&&(V.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===G&&Ss(ee)===V.type)?(V=u(V,nt.props),Al(V,nt),V.return=J,V):(V=Nc(nt.type,nt.key,nt.props,null,J.mode,vt),Al(V,nt),V.return=J,V)}function it(J,V,nt,vt){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=Af(nt,J.mode,vt),V.return=J,V):(V=u(V,nt.children||[]),V.return=J,V)}function dt(J,V,nt,vt,ee){return V===null||V.tag!==7?(V=gs(nt,J.mode,vt,ee),V.return=J,V):(V=u(V,nt),V.return=J,V)}function _t(J,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Tf(""+V,J.mode,nt),V.return=J,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case M:return nt=Nc(V.type,V.key,V.props,null,J.mode,nt),Al(nt,V),nt.return=J,nt;case E:return V=Af(V,J.mode,nt),V.return=J,V;case G:return V=Ss(V),_t(J,V,nt)}if(gt(V)||B(V))return V=gs(V,J.mode,nt,null),V.return=J,V;if(typeof V.then=="function")return _t(J,Fc(V),nt);if(V.$$typeof===O)return _t(J,zc(J,V),nt);Hc(J,V)}return null}function ot(J,V,nt,vt){var ee=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return ee!==null?null:b(J,V,""+nt,vt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case M:return nt.key===ee?F(J,V,nt,vt):null;case E:return nt.key===ee?it(J,V,nt,vt):null;case G:return nt=Ss(nt),ot(J,V,nt,vt)}if(gt(nt)||B(nt))return ee!==null?null:dt(J,V,nt,vt,null);if(typeof nt.then=="function")return ot(J,V,Fc(nt),vt);if(nt.$$typeof===O)return ot(J,V,zc(J,nt),vt);Hc(J,nt)}return null}function ct(J,V,nt,vt,ee){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return J=J.get(nt)||null,b(V,J,""+vt,ee);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case M:return J=J.get(vt.key===null?nt:vt.key)||null,F(V,J,vt,ee);case E:return J=J.get(vt.key===null?nt:vt.key)||null,it(V,J,vt,ee);case G:return vt=Ss(vt),ct(J,V,nt,vt,ee)}if(gt(vt)||B(vt))return J=J.get(nt)||null,dt(V,J,vt,ee,null);if(typeof vt.then=="function")return ct(J,V,nt,Fc(vt),ee);if(vt.$$typeof===O)return ct(J,V,nt,zc(V,vt),ee);Hc(V,vt)}return null}function Yt(J,V,nt,vt){for(var ee=null,We=null,Qt=V,Me=V=0,Oe=null;Qt!==null&&Me<nt.length;Me++){Qt.index>Me?(Oe=Qt,Qt=null):Oe=Qt.sibling;var Xe=ot(J,Qt,nt[Me],vt);if(Xe===null){Qt===null&&(Qt=Oe);break}e&&Qt&&Xe.alternate===null&&n(J,Qt),V=f(Xe,V,Me),We===null?ee=Xe:We.sibling=Xe,We=Xe,Qt=Oe}if(Me===nt.length)return a(J,Qt),Ie&&ar(J,Me),ee;if(Qt===null){for(;Me<nt.length;Me++)Qt=_t(J,nt[Me],vt),Qt!==null&&(V=f(Qt,V,Me),We===null?ee=Qt:We.sibling=Qt,We=Qt);return Ie&&ar(J,Me),ee}for(Qt=o(Qt);Me<nt.length;Me++)Oe=ct(Qt,J,Me,nt[Me],vt),Oe!==null&&(e&&Oe.alternate!==null&&Qt.delete(Oe.key===null?Me:Oe.key),V=f(Oe,V,Me),We===null?ee=Oe:We.sibling=Oe,We=Oe);return e&&Qt.forEach(function(as){return n(J,as)}),Ie&&ar(J,Me),ee}function fe(J,V,nt,vt){if(nt==null)throw Error(r(151));for(var ee=null,We=null,Qt=V,Me=V=0,Oe=null,Xe=nt.next();Qt!==null&&!Xe.done;Me++,Xe=nt.next()){Qt.index>Me?(Oe=Qt,Qt=null):Oe=Qt.sibling;var as=ot(J,Qt,Xe.value,vt);if(as===null){Qt===null&&(Qt=Oe);break}e&&Qt&&as.alternate===null&&n(J,Qt),V=f(as,V,Me),We===null?ee=as:We.sibling=as,We=as,Qt=Oe}if(Xe.done)return a(J,Qt),Ie&&ar(J,Me),ee;if(Qt===null){for(;!Xe.done;Me++,Xe=nt.next())Xe=_t(J,Xe.value,vt),Xe!==null&&(V=f(Xe,V,Me),We===null?ee=Xe:We.sibling=Xe,We=Xe);return Ie&&ar(J,Me),ee}for(Qt=o(Qt);!Xe.done;Me++,Xe=nt.next())Xe=ct(Qt,J,Me,Xe.value,vt),Xe!==null&&(e&&Xe.alternate!==null&&Qt.delete(Xe.key===null?Me:Xe.key),V=f(Xe,V,Me),We===null?ee=Xe:We.sibling=Xe,We=Xe);return e&&Qt.forEach(function(US){return n(J,US)}),Ie&&ar(J,Me),ee}function ln(J,V,nt,vt){if(typeof nt=="object"&&nt!==null&&nt.type===A&&nt.key===null&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case M:t:{for(var ee=nt.key;V!==null;){if(V.key===ee){if(ee=nt.type,ee===A){if(V.tag===7){a(J,V.sibling),vt=u(V,nt.props.children),vt.return=J,J=vt;break t}}else if(V.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===G&&Ss(ee)===V.type){a(J,V.sibling),vt=u(V,nt.props),Al(vt,nt),vt.return=J,J=vt;break t}a(J,V);break}else n(J,V);V=V.sibling}nt.type===A?(vt=gs(nt.props.children,J.mode,vt,nt.key),vt.return=J,J=vt):(vt=Nc(nt.type,nt.key,nt.props,null,J.mode,vt),Al(vt,nt),vt.return=J,J=vt)}return y(J);case E:t:{for(ee=nt.key;V!==null;){if(V.key===ee)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(J,V.sibling),vt=u(V,nt.children||[]),vt.return=J,J=vt;break t}else{a(J,V);break}else n(J,V);V=V.sibling}vt=Af(nt,J.mode,vt),vt.return=J,J=vt}return y(J);case G:return nt=Ss(nt),ln(J,V,nt,vt)}if(gt(nt))return Yt(J,V,nt,vt);if(B(nt)){if(ee=B(nt),typeof ee!="function")throw Error(r(150));return nt=ee.call(nt),fe(J,V,nt,vt)}if(typeof nt.then=="function")return ln(J,V,Fc(nt),vt);if(nt.$$typeof===O)return ln(J,V,zc(J,nt),vt);Hc(J,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(J,V.sibling),vt=u(V,nt),vt.return=J,J=vt):(a(J,V),vt=Tf(nt,J.mode,vt),vt.return=J,J=vt),y(J)):a(J,V)}return function(J,V,nt,vt){try{Tl=0;var ee=ln(J,V,nt,vt);return co=null,ee}catch(Qt){if(Qt===lo||Qt===Ic)throw Qt;var We=ji(29,Qt,null,J.mode);return We.lanes=vt,We.return=J,We}finally{}}}var Es=Gm(!0),Vm=Gm(!1),Gr=!1;function Bf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ff(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Vr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function kr(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(qe&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Uc(e),Tm(e,null,a),n}return Dc(e,o,n,a),Uc(e)}function wl(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Za(e,a)}}function Hf(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=y:f=f.next=y,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Gf=!1;function Rl(){if(Gf){var e=oo;if(e!==null)throw e}}function Cl(e,n,a,o){Gf=!1;var u=e.updateQueue;Gr=!1;var f=u.firstBaseUpdate,y=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var F=b,it=F.next;F.next=null,y===null?f=it:y.next=it,y=F;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,b=dt.lastBaseUpdate,b!==y&&(b===null?dt.firstBaseUpdate=it:b.next=it,dt.lastBaseUpdate=F))}if(f!==null){var _t=u.baseState;y=0,dt=it=F=null,b=f;do{var ot=b.lane&-536870913,ct=ot!==b.lane;if(ct?(Le&ot)===ot:(o&ot)===ot){ot!==0&&ot===so&&(Gf=!0),dt!==null&&(dt=dt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Yt=e,fe=b;ot=n;var ln=a;switch(fe.tag){case 1:if(Yt=fe.payload,typeof Yt=="function"){_t=Yt.call(ln,_t,ot);break t}_t=Yt;break t;case 3:Yt.flags=Yt.flags&-65537|128;case 0:if(Yt=fe.payload,ot=typeof Yt=="function"?Yt.call(ln,_t,ot):Yt,ot==null)break t;_t=g({},_t,ot);break t;case 2:Gr=!0}}ot=b.callback,ot!==null&&(e.flags|=64,ct&&(e.flags|=8192),ct=u.callbacks,ct===null?u.callbacks=[ot]:ct.push(ot))}else ct={lane:ot,tag:b.tag,payload:b.payload,callback:b.callback,next:null},dt===null?(it=dt=ct,F=_t):dt=dt.next=ct,y|=ot;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;ct=b,b=ct.next,ct.next=null,u.lastBaseUpdate=ct,u.shared.pending=null}}while(!0);dt===null&&(F=_t),u.baseState=F,u.firstBaseUpdate=it,u.lastBaseUpdate=dt,f===null&&(u.shared.lanes=0),jr|=y,e.lanes=y,e.memoizedState=_t}}function km(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Wm(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)km(a[e],n)}var uo=z(null),Gc=z(0);function Xm(e,n){e=mr,yt(Gc,e),yt(uo,n),mr=e|n.baseLanes}function Vf(){yt(Gc,mr),yt(uo,uo.current)}function kf(){mr=Gc.current,rt(uo),rt(Gc)}var Zi=z(null),fa=null;function Wr(e){var n=e.alternate;yt(In,In.current&1),yt(Zi,e),fa===null&&(n===null||uo.current!==null||n.memoizedState!==null)&&(fa=e)}function Wf(e){yt(In,In.current),yt(Zi,e),fa===null&&(fa=e)}function qm(e){e.tag===22?(yt(In,In.current),yt(Zi,e),fa===null&&(fa=e)):Xr()}function Xr(){yt(In,In.current),yt(Zi,Zi.current)}function Ki(e){rt(Zi),fa===e&&(fa=null),rt(In)}var In=z(0);function Vc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Kh(a)||Qh(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var or=0,xe=null,sn=null,Vn=null,kc=!1,fo=!1,bs=!1,Wc=0,Dl=0,ho=null,Sy=0;function Dn(){throw Error(r(321))}function Xf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Yi(e[a],n[a]))return!1;return!0}function qf(e,n,a,o,u,f){return or=f,xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=e===null||e.memoizedState===null?C0:oh,bs=!1,f=a(o,u),bs=!1,fo&&(f=jm(n,a,o,u)),Ym(e),f}function Ym(e){I.H=Ll;var n=sn!==null&&sn.next!==null;if(or=0,Vn=sn=xe=null,kc=!1,Dl=0,ho=null,n)throw Error(r(300));e===null||kn||(e=e.dependencies,e!==null&&Oc(e)&&(kn=!0))}function jm(e,n,a,o){xe=e;var u=0;do{if(fo&&(ho=null),Dl=0,fo=!1,25<=u)throw Error(r(301));if(u+=1,Vn=sn=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}I.H=D0,f=n(a,o)}while(fo);return f}function My(){var e=I.H,n=e.useState()[0];return n=typeof n.then=="function"?Ul(n):n,e=e.useState()[0],(sn!==null?sn.memoizedState:null)!==e&&(xe.flags|=1024),n}function Yf(){var e=Wc!==0;return Wc=0,e}function jf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Zf(e){if(kc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}kc=!1}or=0,Vn=sn=xe=null,fo=!1,Dl=Wc=0,ho=null}function Ti(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vn===null?xe.memoizedState=Vn=e:Vn=Vn.next=e,Vn}function Bn(){if(sn===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=sn.next;var n=Vn===null?xe.memoizedState:Vn.next;if(n!==null)Vn=n,sn=e;else{if(e===null)throw xe.alternate===null?Error(r(467)):Error(r(310));sn=e,e={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},Vn===null?xe.memoizedState=Vn=e:Vn=Vn.next=e}return Vn}function Xc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ul(e){var n=Dl;return Dl+=1,ho===null&&(ho=[]),e=Bm(ho,e,n),n=xe,(Vn===null?n.memoizedState:Vn.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?C0:oh),e}function qc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ul(e);if(e.$$typeof===O)return fi(e)}throw Error(r(438,String(e)))}function Kf(e){var n=null,a=xe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=xe.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Xc(),xe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=w;return n.index++,a}function lr(e,n){return typeof n=="function"?n(e):n}function Yc(e){var n=Bn();return Qf(n,sn,e)}function Qf(e,n,a){var o=e.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var y=u.next;u.next=f.next,f.next=y}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var b=y=null,F=null,it=n,dt=!1;do{var _t=it.lane&-536870913;if(_t!==it.lane?(Le&_t)===_t:(or&_t)===_t){var ot=it.revertLane;if(ot===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null}),_t===so&&(dt=!0);else if((or&ot)===ot){it=it.next,ot===so&&(dt=!0);continue}else _t={lane:0,revertLane:it.revertLane,gesture:null,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},F===null?(b=F=_t,y=f):F=F.next=_t,xe.lanes|=ot,jr|=ot;_t=it.action,bs&&a(f,_t),f=it.hasEagerState?it.eagerState:a(f,_t)}else ot={lane:_t,revertLane:it.revertLane,gesture:it.gesture,action:it.action,hasEagerState:it.hasEagerState,eagerState:it.eagerState,next:null},F===null?(b=F=ot,y=f):F=F.next=ot,xe.lanes|=_t,jr|=_t;it=it.next}while(it!==null&&it!==n);if(F===null?y=f:F.next=b,!Yi(f,e.memoizedState)&&(kn=!0,dt&&(a=oo,a!==null)))throw a;e.memoizedState=f,e.baseState=y,e.baseQueue=F,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Jf(e){var n=Bn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var y=u=u.next;do f=e(f,y.action),y=y.next;while(y!==u);Yi(f,n.memoizedState)||(kn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Zm(e,n,a){var o=xe,u=Bn(),f=Ie;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var y=!Yi((sn||u).memoizedState,a);if(y&&(u.memoizedState=a,kn=!0),u=u.queue,eh(Jm.bind(null,o,u,e),[e]),u.getSnapshot!==n||y||Vn!==null&&Vn.memoizedState.tag&1){if(o.flags|=2048,po(9,{destroy:void 0},Qm.bind(null,o,u,a,n),null),dn===null)throw Error(r(349));f||(or&127)!==0||Km(o,n,a)}return a}function Km(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=xe.updateQueue,n===null?(n=Xc(),xe.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Qm(e,n,a,o){n.value=a,n.getSnapshot=o,$m(n)&&t0(e)}function Jm(e,n,a){return a(function(){$m(n)&&t0(e)})}function $m(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Yi(e,a)}catch{return!0}}function t0(e){var n=ms(e,2);n!==null&&Gi(n,e,2)}function $f(e){var n=Ti();if(typeof e=="function"){var a=e;if(e=a(),bs){It(!0);try{a()}finally{It(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:e},n}function e0(e,n,a,o){return e.baseState=a,Qf(e,sn,typeof o=="function"?o:lr)}function Ey(e,n,a,o,u){if(Kc(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){f.listeners.push(y)}};I.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,n0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function n0(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=I.T,y={};I.T=y;try{var b=a(u,o),F=I.S;F!==null&&F(y,b),i0(e,n,b)}catch(it){th(e,n,it)}finally{f!==null&&y.types!==null&&(f.types=y.types),I.T=f}}else try{f=a(u,o),i0(e,n,f)}catch(it){th(e,n,it)}}function i0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){a0(e,n,o)},function(o){return th(e,n,o)}):a0(e,n,a)}function a0(e,n,a){n.status="fulfilled",n.value=a,r0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,n0(e,a)))}function th(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,r0(n),n=n.next;while(n!==o)}e.action=null}function r0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function s0(e,n){return n}function o0(e,n){if(Ie){var a=dn.formState;if(a!==null){t:{var o=xe;if(Ie){if(xn){e:{for(var u=xn,f=ua;u.nodeType!==8;){if(!f){u=null;break e}if(u=ha(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){xn=ha(u.nextSibling),o=u.data==="F!";break t}}Fr(o)}o=!1}o&&(n=a[0])}}return a=Ti(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:s0,lastRenderedState:n},a.queue=o,a=A0.bind(null,xe,o),o.dispatch=a,o=$f(!1),f=sh.bind(null,xe,!1,o.queue),o=Ti(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=Ey.bind(null,xe,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function l0(e){var n=Bn();return c0(n,sn,e)}function c0(e,n,a){if(n=Qf(e,n,s0)[0],e=Yc(lr)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Ul(n)}catch(y){throw y===lo?Ic:y}else o=n;n=Bn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(xe.flags|=2048,po(9,{destroy:void 0},by.bind(null,u,a),null)),[o,f,e]}function by(e,n){e.action=n}function u0(e){var n=Bn(),a=sn;if(a!==null)return c0(n,a,e);Bn(),n=n.memoizedState,a=Bn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function po(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=xe.updateQueue,n===null&&(n=Xc(),xe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function f0(){return Bn().memoizedState}function jc(e,n,a,o){var u=Ti();xe.flags|=e,u.memoizedState=po(1|n,{destroy:void 0},a,o===void 0?null:o)}function Zc(e,n,a,o){var u=Bn();o=o===void 0?null:o;var f=u.memoizedState.inst;sn!==null&&o!==null&&Xf(o,sn.memoizedState.deps)?u.memoizedState=po(n,f,a,o):(xe.flags|=e,u.memoizedState=po(1|n,f,a,o))}function h0(e,n){jc(8390656,8,e,n)}function eh(e,n){Zc(2048,8,e,n)}function Ty(e){xe.flags|=4;var n=xe.updateQueue;if(n===null)n=Xc(),xe.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function d0(e){var n=Bn().memoizedState;return Ty({ref:n,nextImpl:e}),function(){if((qe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function p0(e,n){return Zc(4,2,e,n)}function m0(e,n){return Zc(4,4,e,n)}function g0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function v0(e,n,a){a=a!=null?a.concat([e]):null,Zc(4,4,g0.bind(null,n,e),a)}function nh(){}function _0(e,n){var a=Bn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Xf(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function x0(e,n){var a=Bn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Xf(n,o[1]))return o[0];if(o=e(),bs){It(!0);try{e()}finally{It(!1)}}return a.memoizedState=[o,n],o}function ih(e,n,a){return a===void 0||(or&1073741824)!==0&&(Le&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=yg(),xe.lanes|=e,jr|=e,a)}function y0(e,n,a,o){return Yi(a,n)?a:uo.current!==null?(e=ih(e,a,o),Yi(e,n)||(kn=!0),e):(or&42)===0||(or&1073741824)!==0&&(Le&261930)===0?(kn=!0,e.memoizedState=a):(e=yg(),xe.lanes|=e,jr|=e,n)}function S0(e,n,a,o,u){var f=Y.p;Y.p=f!==0&&8>f?f:8;var y=I.T,b={};I.T=b,sh(e,!1,n,a);try{var F=u(),it=I.S;if(it!==null&&it(b,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var dt=yy(F,o);Nl(e,n,dt,$i(e))}else Nl(e,n,o,$i(e))}catch(_t){Nl(e,n,{then:function(){},status:"rejected",reason:_t},$i())}finally{Y.p=f,y!==null&&b.types!==null&&(y.types=b.types),I.T=y}}function Ay(){}function ah(e,n,a,o){if(e.tag!==5)throw Error(r(476));var u=M0(e).queue;S0(e,u,n,$,a===null?Ay:function(){return E0(e),a(o)})}function M0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:$,baseState:$,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:$},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function E0(e){var n=M0(e);n.next===null&&(n=e.alternate.memoizedState),Nl(e,n.next.queue,{},$i())}function rh(){return fi(Zl)}function b0(){return Bn().memoizedState}function T0(){return Bn().memoizedState}function wy(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=$i();e=Vr(a);var o=kr(n,e,a);o!==null&&(Gi(o,n,a),wl(o,n,a)),n={cache:Of()},e.payload=n;return}n=n.return}}function Ry(e,n,a){var o=$i();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Kc(e)?w0(n,a):(a=Ef(e,n,a,o),a!==null&&(Gi(a,e,o),R0(a,n,o)))}function A0(e,n,a){var o=$i();Nl(e,n,a,o)}function Nl(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Kc(e))w0(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var y=n.lastRenderedState,b=f(y,a);if(u.hasEagerState=!0,u.eagerState=b,Yi(b,y))return Dc(e,n,u,0),dn===null&&Cc(),!1}catch{}finally{}if(a=Ef(e,n,u,o),a!==null)return Gi(a,e,o),R0(a,n,o),!0}return!1}function sh(e,n,a,o){if(o={lane:2,revertLane:Bh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Kc(e)){if(n)throw Error(r(479))}else n=Ef(e,a,o,2),n!==null&&Gi(n,e,2)}function Kc(e){var n=e.alternate;return e===xe||n!==null&&n===xe}function w0(e,n){fo=kc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function R0(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Za(e,a)}}var Ll={readContext:fi,use:qc,useCallback:Dn,useContext:Dn,useEffect:Dn,useImperativeHandle:Dn,useLayoutEffect:Dn,useInsertionEffect:Dn,useMemo:Dn,useReducer:Dn,useRef:Dn,useState:Dn,useDebugValue:Dn,useDeferredValue:Dn,useTransition:Dn,useSyncExternalStore:Dn,useId:Dn,useHostTransitionStatus:Dn,useFormState:Dn,useActionState:Dn,useOptimistic:Dn,useMemoCache:Dn,useCacheRefresh:Dn};Ll.useEffectEvent=Dn;var C0={readContext:fi,use:qc,useCallback:function(e,n){return Ti().memoizedState=[e,n===void 0?null:n],e},useContext:fi,useEffect:h0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,jc(4194308,4,g0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return jc(4194308,4,e,n)},useInsertionEffect:function(e,n){jc(4,2,e,n)},useMemo:function(e,n){var a=Ti();n=n===void 0?null:n;var o=e();if(bs){It(!0);try{e()}finally{It(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=Ti();if(a!==void 0){var u=a(n);if(bs){It(!0);try{a(n)}finally{It(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=Ry.bind(null,xe,e),[o.memoizedState,e]},useRef:function(e){var n=Ti();return e={current:e},n.memoizedState=e},useState:function(e){e=$f(e);var n=e.queue,a=A0.bind(null,xe,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:nh,useDeferredValue:function(e,n){var a=Ti();return ih(a,e,n)},useTransition:function(){var e=$f(!1);return e=S0.bind(null,xe,e.queue,!0,!1),Ti().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=xe,u=Ti();if(Ie){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),dn===null)throw Error(r(349));(Le&127)!==0||Km(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,h0(Jm.bind(null,o,f,e),[e]),o.flags|=2048,po(9,{destroy:void 0},Qm.bind(null,o,f,a,n),null),a},useId:function(){var e=Ti(),n=dn.identifierPrefix;if(Ie){var a=Ga,o=Ha;a=(o&~(1<<32-ce(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Wc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Sy++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:rh,useFormState:o0,useActionState:o0,useOptimistic:function(e){var n=Ti();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sh.bind(null,xe,!0,a),a.dispatch=n,[e,n]},useMemoCache:Kf,useCacheRefresh:function(){return Ti().memoizedState=wy.bind(null,xe)},useEffectEvent:function(e){var n=Ti(),a={impl:e};return n.memoizedState=a,function(){if((qe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},oh={readContext:fi,use:qc,useCallback:_0,useContext:fi,useEffect:eh,useImperativeHandle:v0,useInsertionEffect:p0,useLayoutEffect:m0,useMemo:x0,useReducer:Yc,useRef:f0,useState:function(){return Yc(lr)},useDebugValue:nh,useDeferredValue:function(e,n){var a=Bn();return y0(a,sn.memoizedState,e,n)},useTransition:function(){var e=Yc(lr)[0],n=Bn().memoizedState;return[typeof e=="boolean"?e:Ul(e),n]},useSyncExternalStore:Zm,useId:b0,useHostTransitionStatus:rh,useFormState:l0,useActionState:l0,useOptimistic:function(e,n){var a=Bn();return e0(a,sn,e,n)},useMemoCache:Kf,useCacheRefresh:T0};oh.useEffectEvent=d0;var D0={readContext:fi,use:qc,useCallback:_0,useContext:fi,useEffect:eh,useImperativeHandle:v0,useInsertionEffect:p0,useLayoutEffect:m0,useMemo:x0,useReducer:Jf,useRef:f0,useState:function(){return Jf(lr)},useDebugValue:nh,useDeferredValue:function(e,n){var a=Bn();return sn===null?ih(a,e,n):y0(a,sn.memoizedState,e,n)},useTransition:function(){var e=Jf(lr)[0],n=Bn().memoizedState;return[typeof e=="boolean"?e:Ul(e),n]},useSyncExternalStore:Zm,useId:b0,useHostTransitionStatus:rh,useFormState:u0,useActionState:u0,useOptimistic:function(e,n){var a=Bn();return sn!==null?e0(a,sn,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Kf,useCacheRefresh:T0};D0.useEffectEvent=d0;function lh(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:g({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ch={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=$i(),u=Vr(o);u.payload=n,a!=null&&(u.callback=a),n=kr(e,u,o),n!==null&&(Gi(n,e,o),wl(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=$i(),u=Vr(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=kr(e,u,o),n!==null&&(Gi(n,e,o),wl(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=$i(),o=Vr(a);o.tag=2,n!=null&&(o.callback=n),n=kr(e,o,a),n!==null&&(Gi(n,e,a),wl(n,e,a))}};function U0(e,n,a,o,u,f,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,y):n.prototype&&n.prototype.isPureReactComponent?!xl(a,o)||!xl(u,f):!0}function N0(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&ch.enqueueReplaceState(n,n.state,null)}function Ts(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=g({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function L0(e){Rc(e)}function O0(e){console.error(e)}function z0(e){Rc(e)}function Qc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function P0(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function uh(e,n,a){return a=Vr(a),a.tag=3,a.payload={element:null},a.callback=function(){Qc(e,n)},a}function I0(e){return e=Vr(e),e.tag=3,e}function B0(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){P0(n,a,o)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){P0(n,a,o),typeof u!="function"&&(Zr===null?Zr=new Set([this]):Zr.add(this));var b=o.stack;this.componentDidCatch(o.value,{componentStack:b!==null?b:""})})}function Cy(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&ro(n,a,u,!0),a=Zi.current,a!==null){switch(a.tag){case 31:case 13:return fa===null?cu():a.alternate===null&&Un===0&&(Un=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===Bc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),zh(e,o,u)),!1;case 22:return a.flags|=65536,o===Bc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),zh(e,o,u)),!1}throw Error(r(435,a.tag))}return zh(e,o,u),cu(),!1}if(Ie)return n=Zi.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Cf&&(e=Error(r(422),{cause:o}),Ml(oa(e,a)))):(o!==Cf&&(n=Error(r(423),{cause:o}),Ml(oa(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=oa(o,a),u=uh(e.stateNode,o,u),Hf(e,u),Un!==4&&(Un=2)),!1;var f=Error(r(520),{cause:o});if(f=oa(f,a),Gl===null?Gl=[f]:Gl.push(f),Un!==4&&(Un=2),n===null)return!0;o=oa(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=uh(a.stateNode,o,e),Hf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Zr===null||!Zr.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=I0(u),B0(u,e,a,o),Hf(a,u),!1}a=a.return}while(a!==null);return!1}var fh=Error(r(461)),kn=!1;function hi(e,n,a,o){n.child=e===null?Vm(n,null,a,o):Es(n,e.child,a,o)}function F0(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var y={};for(var b in o)b!=="ref"&&(y[b]=o[b])}else y=o;return xs(n),o=qf(e,n,a,y,f,u),b=Yf(),e!==null&&!kn?(jf(e,n,u),cr(e,n,u)):(Ie&&b&&wf(n),n.flags|=1,hi(e,n,o,u),n.child)}function H0(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!bf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,G0(e,n,f,o,u)):(e=Nc(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!xh(e,u)){var y=f.memoizedProps;if(a=a.compare,a=a!==null?a:xl,a(y,o)&&e.ref===n.ref)return cr(e,n,u)}return n.flags|=1,e=ir(f,o),e.ref=n.ref,e.return=n,n.child=e}function G0(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(xl(f,o)&&e.ref===n.ref)if(kn=!1,n.pendingProps=o=f,xh(e,u))(e.flags&131072)!==0&&(kn=!0);else return n.lanes=e.lanes,cr(e,n,u)}return hh(e,n,a,o,u)}function V0(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return k0(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Pc(n,f!==null?f.cachePool:null),f!==null?Xm(n,f):Vf(),qm(n);else return o=n.lanes=536870912,k0(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Pc(n,f.cachePool),Xm(n,f),Xr(),n.memoizedState=null):(e!==null&&Pc(n,null),Vf(),Xr());return hi(e,n,u,a),n.child}function Ol(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function k0(e,n,a,o,u){var f=Pf();return f=f===null?null:{parent:Gn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Pc(n,null),Vf(),qm(n),e!==null&&ro(e,n,o,!0),n.childLanes=u,null}function Jc(e,n){return n=tu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function W0(e,n,a){return Es(n,e.child,null,a),e=Jc(n,n.pendingProps),e.flags|=2,Ki(n),n.memoizedState=null,e}function Dy(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Ie){if(o.mode==="hidden")return e=Jc(n,o),n.lanes=536870912,Ol(null,e);if(Wf(n),(e=xn)?(e=nv(e,ua),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ir!==null?{id:Ha,overflow:Ga}:null,retryLane:536870912,hydrationErrors:null},a=wm(e),a.return=n,n.child=a,ui=n,xn=null)):e=null,e===null)throw Fr(n);return n.lanes=536870912,null}return Jc(n,o)}var f=e.memoizedState;if(f!==null){var y=f.dehydrated;if(Wf(n),u)if(n.flags&256)n.flags&=-257,n=W0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(kn||ro(e,n,a,!1),u=(a&e.childLanes)!==0,kn||u){if(o=dn,o!==null&&(y=Kn(o,a),y!==0&&y!==f.retryLane))throw f.retryLane=y,ms(e,y),Gi(o,e,y),fh;cu(),n=W0(e,n,a)}else e=f.treeContext,xn=ha(y.nextSibling),ui=n,Ie=!0,Br=null,ua=!1,e!==null&&Dm(n,e),n=Jc(n,o),n.flags|=4096;return n}return e=ir(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function $c(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function hh(e,n,a,o,u){return xs(n),a=qf(e,n,a,o,void 0,u),o=Yf(),e!==null&&!kn?(jf(e,n,u),cr(e,n,u)):(Ie&&o&&wf(n),n.flags|=1,hi(e,n,a,u),n.child)}function X0(e,n,a,o,u,f){return xs(n),n.updateQueue=null,a=jm(n,o,a,u),Ym(e),o=Yf(),e!==null&&!kn?(jf(e,n,f),cr(e,n,f)):(Ie&&o&&wf(n),n.flags|=1,hi(e,n,a,f),n.child)}function q0(e,n,a,o,u){if(xs(n),n.stateNode===null){var f=eo,y=a.contextType;typeof y=="object"&&y!==null&&(f=fi(y)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ch,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Bf(n),y=a.contextType,f.context=typeof y=="object"&&y!==null?fi(y):eo,f.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(lh(n,a,y,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(y=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),y!==f.state&&ch.enqueueReplaceState(f,f.state,null),Cl(n,o,f,u),Rl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var b=n.memoizedProps,F=Ts(a,b);f.props=F;var it=f.context,dt=a.contextType;y=eo,typeof dt=="object"&&dt!==null&&(y=fi(dt));var _t=a.getDerivedStateFromProps;dt=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||it!==y)&&N0(n,f,o,y),Gr=!1;var ot=n.memoizedState;f.state=ot,Cl(n,o,f,u),Rl(),it=n.memoizedState,b||ot!==it||Gr?(typeof _t=="function"&&(lh(n,a,_t,o),it=n.memoizedState),(F=Gr||U0(n,a,F,o,ot,it,y))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=it),f.props=o,f.state=it,f.context=y,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Ff(e,n),y=n.memoizedProps,dt=Ts(a,y),f.props=dt,_t=n.pendingProps,ot=f.context,it=a.contextType,F=eo,typeof it=="object"&&it!==null&&(F=fi(it)),b=a.getDerivedStateFromProps,(it=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(y!==_t||ot!==F)&&N0(n,f,o,F),Gr=!1,ot=n.memoizedState,f.state=ot,Cl(n,o,f,u),Rl();var ct=n.memoizedState;y!==_t||ot!==ct||Gr||e!==null&&e.dependencies!==null&&Oc(e.dependencies)?(typeof b=="function"&&(lh(n,a,b,o),ct=n.memoizedState),(dt=Gr||U0(n,a,dt,o,ot,ct,F)||e!==null&&e.dependencies!==null&&Oc(e.dependencies))?(it||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ct,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ct,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||y===e.memoizedProps&&ot===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&ot===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ct),f.props=o,f.state=ct,f.context=F,o=dt):(typeof f.componentDidUpdate!="function"||y===e.memoizedProps&&ot===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&ot===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,$c(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=Es(n,e.child,null,u),n.child=Es(n,null,a,u)):hi(e,n,a,u),n.memoizedState=f.state,e=n.child):e=cr(e,n,u),e}function Y0(e,n,a,o){return vs(),n.flags|=256,hi(e,n,a,o),n.child}var dh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ph(e){return{baseLanes:e,cachePool:Pm()}}function mh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Ji),e}function j0(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,y;if((y=f)||(y=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,e===null){if(Ie){if(u?Wr(n):Xr(),(e=xn)?(e=nv(e,ua),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ir!==null?{id:Ha,overflow:Ga}:null,retryLane:536870912,hydrationErrors:null},a=wm(e),a.return=n,n.child=a,ui=n,xn=null)):e=null,e===null)throw Fr(n);return Qh(e)?n.lanes=32:n.lanes=536870912,null}var b=o.children;return o=o.fallback,u?(Xr(),u=n.mode,b=tu({mode:"hidden",children:b},u),o=gs(o,u,a,null),b.return=n,o.return=n,b.sibling=o,n.child=b,o=n.child,o.memoizedState=ph(a),o.childLanes=mh(e,y,a),n.memoizedState=dh,Ol(null,o)):(Wr(n),gh(n,b))}var F=e.memoizedState;if(F!==null&&(b=F.dehydrated,b!==null)){if(f)n.flags&256?(Wr(n),n.flags&=-257,n=vh(e,n,a)):n.memoizedState!==null?(Xr(),n.child=e.child,n.flags|=128,n=null):(Xr(),b=o.fallback,u=n.mode,o=tu({mode:"visible",children:o.children},u),b=gs(b,u,a,null),b.flags|=2,o.return=n,b.return=n,o.sibling=b,n.child=o,Es(n,e.child,null,a),o=n.child,o.memoizedState=ph(a),o.childLanes=mh(e,y,a),n.memoizedState=dh,n=Ol(null,o));else if(Wr(n),Qh(b)){if(y=b.nextSibling&&b.nextSibling.dataset,y)var it=y.dgst;y=it,o=Error(r(419)),o.stack="",o.digest=y,Ml({value:o,source:null,stack:null}),n=vh(e,n,a)}else if(kn||ro(e,n,a,!1),y=(a&e.childLanes)!==0,kn||y){if(y=dn,y!==null&&(o=Kn(y,a),o!==0&&o!==F.retryLane))throw F.retryLane=o,ms(e,o),Gi(y,e,o),fh;Kh(b)||cu(),n=vh(e,n,a)}else Kh(b)?(n.flags|=192,n.child=e.child,n=null):(e=F.treeContext,xn=ha(b.nextSibling),ui=n,Ie=!0,Br=null,ua=!1,e!==null&&Dm(n,e),n=gh(n,o.children),n.flags|=4096);return n}return u?(Xr(),b=o.fallback,u=n.mode,F=e.child,it=F.sibling,o=ir(F,{mode:"hidden",children:o.children}),o.subtreeFlags=F.subtreeFlags&65011712,it!==null?b=ir(it,b):(b=gs(b,u,a,null),b.flags|=2),b.return=n,o.return=n,o.sibling=b,n.child=o,Ol(null,o),o=n.child,b=e.child.memoizedState,b===null?b=ph(a):(u=b.cachePool,u!==null?(F=Gn._currentValue,u=u.parent!==F?{parent:F,pool:F}:u):u=Pm(),b={baseLanes:b.baseLanes|a,cachePool:u}),o.memoizedState=b,o.childLanes=mh(e,y,a),n.memoizedState=dh,Ol(e.child,o)):(Wr(n),a=e.child,e=a.sibling,a=ir(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(y=n.deletions,y===null?(n.deletions=[e],n.flags|=16):y.push(e)),n.child=a,n.memoizedState=null,a)}function gh(e,n){return n=tu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function tu(e,n){return e=ji(22,e,null,n),e.lanes=0,e}function vh(e,n,a){return Es(n,e.child,null,a),e=gh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Z0(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Nf(e.return,n,a)}function _h(e,n,a,o,u,f){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=a,y.tailMode=u,y.treeForkCount=f)}function K0(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var y=In.current,b=(y&2)!==0;if(b?(y=y&1|2,n.flags|=128):y&=1,yt(In,y),hi(e,n,o,a),o=Ie?Sl:0,!b&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Z0(e,a,n);else if(e.tag===19)Z0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&Vc(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),_h(n,!1,u,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Vc(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}_h(n,!0,a,null,f,o);break;case"together":_h(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function cr(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),jr|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(ro(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=ir(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ir(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function xh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Oc(e)))}function Uy(e,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),Hr(n,Gn,e.memoizedState.cache),vs();break;case 27:case 5:de(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:Hr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Wf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Wr(n),n.flags|=128,null):(a&n.child.childLanes)!==0?j0(e,n,a):(Wr(n),e=cr(e,n,a),e!==null?e.sibling:null);Wr(n);break;case 19:var u=(e.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(ro(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return K0(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt(In,In.current),o)break;return null;case 22:return n.lanes=0,V0(e,n,a,n.pendingProps);case 24:Hr(n,Gn,e.memoizedState.cache)}return cr(e,n,a)}function Q0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)kn=!0;else{if(!xh(e,a)&&(n.flags&128)===0)return kn=!1,Uy(e,n,a);kn=(e.flags&131072)!==0}else kn=!1,Ie&&(n.flags&1048576)!==0&&Cm(n,Sl,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=Ss(n.elementType),n.type=e,typeof e=="function")bf(e)?(o=Ts(e,o),n.tag=1,n=q0(null,n,e,o,a)):(n.tag=0,n=hh(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===D){n.tag=11,n=F0(null,n,e,o,a);break t}else if(u===U){n.tag=14,n=H0(null,n,e,o,a);break t}}throw n=ft(e)||e,Error(r(306,n,""))}}return n;case 0:return hh(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Ts(o,n.pendingProps),q0(e,n,o,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),e===null)throw Error(r(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Ff(e,n),Cl(n,o,null,a);var y=n.memoizedState;if(o=y.cache,Hr(n,Gn,o),o!==f.cache&&Lf(n,[Gn],a,!0),Rl(),o=y.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Y0(e,n,o,a);break t}else if(o!==u){u=oa(Error(r(424)),n),Ml(u),n=Y0(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(xn=ha(e.firstChild),ui=n,Ie=!0,Br=null,ua=!0,a=Vm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(vs(),o===u){n=cr(e,n,a);break t}hi(e,n,o,a)}n=n.child}return n;case 26:return $c(e,n),e===null?(a=lv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ie||(a=n.type,e=n.pendingProps,o=gu(Et.current).createElement(a),o[fn]=n,o[Rn]=e,di(o,a,e),Ct(o),n.stateNode=o):n.memoizedState=lv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return de(n),e===null&&Ie&&(o=n.stateNode=rv(n.type,n.pendingProps,Et.current),ui=n,ua=!0,u=xn,$r(n.type)?(Jh=u,xn=ha(o.firstChild)):xn=u),hi(e,n,n.pendingProps.children,a),$c(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Ie&&((u=o=xn)&&(o=oS(o,n.type,n.pendingProps,ua),o!==null?(n.stateNode=o,ui=n,xn=ha(o.firstChild),ua=!1,u=!0):u=!1),u||Fr(n)),de(n),u=n.type,f=n.pendingProps,y=e!==null?e.memoizedProps:null,o=f.children,Yh(u,f)?o=null:y!==null&&Yh(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=qf(e,n,My,null,null,a),Zl._currentValue=u),$c(e,n),hi(e,n,o,a),n.child;case 6:return e===null&&Ie&&((e=a=xn)&&(a=lS(a,n.pendingProps,ua),a!==null?(n.stateNode=a,ui=n,xn=null,e=!0):e=!1),e||Fr(n)),null;case 13:return j0(e,n,a);case 4:return Ht(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Es(n,null,o,a):hi(e,n,o,a),n.child;case 11:return F0(e,n,n.type,n.pendingProps,a);case 7:return hi(e,n,n.pendingProps,a),n.child;case 8:return hi(e,n,n.pendingProps.children,a),n.child;case 12:return hi(e,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,Hr(n,n.type,o.value),hi(e,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,xs(n),u=fi(u),o=o(u),n.flags|=1,hi(e,n,o,a),n.child;case 14:return H0(e,n,n.type,n.pendingProps,a);case 15:return G0(e,n,n.type,n.pendingProps,a);case 19:return K0(e,n,a);case 31:return Dy(e,n,a);case 22:return V0(e,n,a,n.pendingProps);case 24:return xs(n),o=fi(Gn),e===null?(u=Pf(),u===null&&(u=dn,f=Of(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},Bf(n),Hr(n,Gn,u)):((e.lanes&a)!==0&&(Ff(e,n),Cl(n,null,null,a),Rl()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Hr(n,Gn,o)):(o=f.cache,Hr(n,Gn,o),o!==u.cache&&Lf(n,[Gn],a,!0))),hi(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ur(e){e.flags|=4}function yh(e,n,a,o,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(bg())e.flags|=8192;else throw Ms=Bc,If}else e.flags&=-16777217}function J0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!dv(n))if(bg())e.flags|=8192;else throw Ms=Bc,If}function eu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?mn():536870912,e.lanes|=n,_o|=n)}function zl(e,n){if(!Ie)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function yn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Ny(e,n,a){var o=n.pendingProps;switch(Rf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(n),null;case 1:return yn(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),sr(Gn),Wt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ao(n)?ur(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Df())),yn(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(ur(n),f!==null?(yn(n),J0(n,f)):(yn(n),yh(n,u,null,o,a))):f?f!==e.memoizedState?(ur(n),yn(n),J0(n,f)):(yn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&ur(n),yn(n),yh(n,u,e,o,a)),null;case 27:if(Ve(n),a=Et.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ur(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return yn(n),null}e=Q.current,ao(n)?Um(n):(e=rv(u,o,a),n.stateNode=e,ur(n))}return yn(n),null;case 5:if(Ve(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&ur(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return yn(n),null}if(f=Q.current,ao(n))Um(n);else{var y=gu(Et.current);switch(f){case 1:f=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=y.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?y.createElement(u,{is:o.is}):y.createElement(u)}}f[fn]=n,f[Rn]=o;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)f.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=f;t:switch(di(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&ur(n)}}return yn(n),yh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&ur(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(e=Et.current,ao(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=ui,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[fn]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||jg(e.nodeValue,a)),e||Fr(n,!0)}else e=gu(e).createTextNode(o),e[fn]=n,n.stateNode=e}return yn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=ao(n),a!==null){if(e===null){if(!o)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[fn]=n}else vs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;yn(n),e=!1}else a=Df(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Ki(n),n):(Ki(n),null);if((n.flags&128)!==0)throw Error(r(558))}return yn(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=ao(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[fn]=n}else vs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;yn(n),u=!1}else u=Df(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Ki(n),n):(Ki(n),null)}return Ki(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),eu(n,n.updateQueue),yn(n),null);case 4:return Wt(),e===null&&Vh(n.stateNode.containerInfo),yn(n),null;case 10:return sr(n.type),yn(n),null;case 19:if(rt(In),o=n.memoizedState,o===null)return yn(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)zl(o,!1);else{if(Un!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Vc(e),f!==null){for(n.flags|=128,zl(o,!1),e=f.updateQueue,n.updateQueue=e,eu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Am(a,e),a=a.sibling;return yt(In,In.current&1|2),Ie&&ar(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&mt()>su&&(n.flags|=128,u=!0,zl(o,!1),n.lanes=4194304)}else{if(!u)if(e=Vc(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,eu(n,e),zl(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!Ie)return yn(n),null}else 2*mt()-o.renderingStartTime>su&&a!==536870912&&(n.flags|=128,u=!0,zl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=mt(),e.sibling=null,a=In.current,yt(In,u?a&1|2:a&1),Ie&&ar(n,o.treeForkCount),e):(yn(n),null);case 22:case 23:return Ki(n),kf(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(yn(n),n.subtreeFlags&6&&(n.flags|=8192)):yn(n),a=n.updateQueue,a!==null&&eu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&rt(ys),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),sr(Gn),yn(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Ly(e,n){switch(Rf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return sr(Gn),Wt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ve(n),null;case 31:if(n.memoizedState!==null){if(Ki(n),n.alternate===null)throw Error(r(340));vs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Ki(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));vs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return rt(In),null;case 4:return Wt(),null;case 10:return sr(n.type),null;case 22:case 23:return Ki(n),kf(),e!==null&&rt(ys),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return sr(Gn),null;case 25:return null;default:return null}}function $0(e,n){switch(Rf(n),n.tag){case 3:sr(Gn),Wt();break;case 26:case 27:case 5:Ve(n);break;case 4:Wt();break;case 31:n.memoizedState!==null&&Ki(n);break;case 13:Ki(n);break;case 19:rt(In);break;case 10:sr(n.type);break;case 22:case 23:Ki(n),kf(),e!==null&&rt(ys);break;case 24:sr(Gn)}}function Pl(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,y=a.inst;o=f(),y.destroy=o}a=a.next}while(a!==u)}}catch(b){tn(n,n.return,b)}}function qr(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var y=o.inst,b=y.destroy;if(b!==void 0){y.destroy=void 0,u=n;var F=a,it=b;try{it()}catch(dt){tn(u,F,dt)}}}o=o.next}while(o!==f)}}catch(dt){tn(n,n.return,dt)}}function tg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Wm(n,a)}catch(o){tn(e,e.return,o)}}}function eg(e,n,a){a.props=Ts(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){tn(e,n,o)}}function Il(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){tn(e,n,u)}}function Va(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){tn(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){tn(e,n,u)}else a.current=null}function ng(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){tn(e,e.return,u)}}function Sh(e,n,a){try{var o=e.stateNode;eS(o,e.type,a,n),o[Rn]=n}catch(u){tn(e,e.return,u)}}function ig(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&$r(e.type)||e.tag===4}function Mh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||ig(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&$r(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Eh(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=On));else if(o!==4&&(o===27&&$r(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(Eh(e,n,a),e=e.sibling;e!==null;)Eh(e,n,a),e=e.sibling}function nu(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(o!==4&&(o===27&&$r(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(nu(e,n,a),e=e.sibling;e!==null;)nu(e,n,a),e=e.sibling}function ag(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);di(n,o,a),n[fn]=e,n[Rn]=a}catch(f){tn(e,e.return,f)}}var fr=!1,Wn=!1,bh=!1,rg=typeof WeakSet=="function"?WeakSet:Set,li=null;function Oy(e,n){if(e=e.containerInfo,Xh=Eu,e=vm(e),vf(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var y=0,b=-1,F=-1,it=0,dt=0,_t=e,ot=null;e:for(;;){for(var ct;_t!==a||u!==0&&_t.nodeType!==3||(b=y+u),_t!==f||o!==0&&_t.nodeType!==3||(F=y+o),_t.nodeType===3&&(y+=_t.nodeValue.length),(ct=_t.firstChild)!==null;)ot=_t,_t=ct;for(;;){if(_t===e)break e;if(ot===a&&++it===u&&(b=y),ot===f&&++dt===o&&(F=y),(ct=_t.nextSibling)!==null)break;_t=ot,ot=_t.parentNode}_t=ct}a=b===-1||F===-1?null:{start:b,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(qh={focusedElem:e,selectionRange:a},Eu=!1,li=n;li!==null;)if(n=li,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,li=e;else for(;li!==null;){switch(n=li,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var Yt=Ts(a.type,u);e=o.getSnapshotBeforeUpdate(Yt,f),o.__reactInternalSnapshotBeforeUpdate=e}catch(fe){tn(a,a.return,fe)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Zh(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Zh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,li=e;break}li=n.return}}function sg(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:dr(e,a),o&4&&Pl(5,a);break;case 1:if(dr(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(y){tn(a,a.return,y)}else{var u=Ts(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(y){tn(a,a.return,y)}}o&64&&tg(a),o&512&&Il(a,a.return);break;case 3:if(dr(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Wm(e,n)}catch(y){tn(a,a.return,y)}}break;case 27:n===null&&o&4&&ag(a);case 26:case 5:dr(e,a),n===null&&o&4&&ng(a),o&512&&Il(a,a.return);break;case 12:dr(e,a);break;case 31:dr(e,a),o&4&&cg(e,a);break;case 13:dr(e,a),o&4&&ug(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ky.bind(null,a),cS(e,a))));break;case 22:if(o=a.memoizedState!==null||fr,!o){n=n!==null&&n.memoizedState!==null||Wn,u=fr;var f=Wn;fr=o,(Wn=n)&&!f?pr(e,a,(a.subtreeFlags&8772)!==0):dr(e,a),fr=u,Wn=f}break;case 30:break;default:dr(e,a)}}function og(e){var n=e.alternate;n!==null&&(e.alternate=null,og(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&lt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Mn=null,Ii=!1;function hr(e,n,a){for(a=a.child;a!==null;)lg(e,n,a),a=a.sibling}function lg(e,n,a){if(Zt&&typeof Zt.onCommitFiberUnmount=="function")try{Zt.onCommitFiberUnmount($t,a)}catch{}switch(a.tag){case 26:Wn||Va(a,n),hr(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Wn||Va(a,n);var o=Mn,u=Ii;$r(a.type)&&(Mn=a.stateNode,Ii=!1),hr(e,n,a),ql(a.stateNode),Mn=o,Ii=u;break;case 5:Wn||Va(a,n);case 6:if(o=Mn,u=Ii,Mn=null,hr(e,n,a),Mn=o,Ii=u,Mn!==null)if(Ii)try{(Mn.nodeType===9?Mn.body:Mn.nodeName==="HTML"?Mn.ownerDocument.body:Mn).removeChild(a.stateNode)}catch(f){tn(a,n,f)}else try{Mn.removeChild(a.stateNode)}catch(f){tn(a,n,f)}break;case 18:Mn!==null&&(Ii?(e=Mn,tv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ao(e)):tv(Mn,a.stateNode));break;case 4:o=Mn,u=Ii,Mn=a.stateNode.containerInfo,Ii=!0,hr(e,n,a),Mn=o,Ii=u;break;case 0:case 11:case 14:case 15:qr(2,a,n),Wn||qr(4,a,n),hr(e,n,a);break;case 1:Wn||(Va(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&eg(a,n,o)),hr(e,n,a);break;case 21:hr(e,n,a);break;case 22:Wn=(o=Wn)||a.memoizedState!==null,hr(e,n,a),Wn=o;break;default:hr(e,n,a)}}function cg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ao(e)}catch(a){tn(n,n.return,a)}}}function ug(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ao(e)}catch(a){tn(n,n.return,a)}}function zy(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new rg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new rg),n;default:throw Error(r(435,e.tag))}}function iu(e,n){var a=zy(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Wy.bind(null,e,o);o.then(u,u)}})}function Bi(e,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],f=e,y=n,b=y;t:for(;b!==null;){switch(b.tag){case 27:if($r(b.type)){Mn=b.stateNode,Ii=!1;break t}break;case 5:Mn=b.stateNode,Ii=!1;break t;case 3:case 4:Mn=b.stateNode.containerInfo,Ii=!0;break t}b=b.return}if(Mn===null)throw Error(r(160));lg(f,y,u),Mn=null,Ii=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)fg(n,e),n=n.sibling}var wa=null;function fg(e,n){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bi(n,e),Fi(e),o&4&&(qr(3,e,e.return),Pl(3,e),qr(5,e,e.return));break;case 1:Bi(n,e),Fi(e),o&512&&(Wn||a===null||Va(a,a.return)),o&64&&fr&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=wa;if(Bi(n,e),Fi(e),o&512&&(Wn||a===null||Va(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){t:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":f=u.getElementsByTagName("title")[0],(!f||f[j]||f[fn]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(o),u.head.insertBefore(f,u.querySelector("head > title"))),di(f,o,a),f[fn]=e,Ct(f),o=f;break t;case"link":var y=fv("link","href",u).get(o+(a.href||""));if(y){for(var b=0;b<y.length;b++)if(f=y[b],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){y.splice(b,1);break e}}f=u.createElement(o),di(f,o,a),u.head.appendChild(f);break;case"meta":if(y=fv("meta","content",u).get(o+(a.content||""))){for(b=0;b<y.length;b++)if(f=y[b],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){y.splice(b,1);break e}}f=u.createElement(o),di(f,o,a),u.head.appendChild(f);break;default:throw Error(r(468,o))}f[fn]=e,Ct(f),o=f}e.stateNode=o}else hv(u,e.type,e.stateNode);else e.stateNode=uv(u,o,e.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?hv(u,e.type,e.stateNode):uv(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&Sh(e,e.memoizedProps,a.memoizedProps)}break;case 27:Bi(n,e),Fi(e),o&512&&(Wn||a===null||Va(a,a.return)),a!==null&&o&4&&Sh(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Bi(n,e),Fi(e),o&512&&(Wn||a===null||Va(a,a.return)),e.flags&32){u=e.stateNode;try{Ka(u,"")}catch(Yt){tn(e,e.return,Yt)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,Sh(e,u,a!==null?a.memoizedProps:u)),o&1024&&(bh=!0);break;case 6:if(Bi(n,e),Fi(e),o&4){if(e.stateNode===null)throw Error(r(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(Yt){tn(e,e.return,Yt)}}break;case 3:if(xu=null,u=wa,wa=vu(n.containerInfo),Bi(n,e),wa=u,Fi(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Ao(n.containerInfo)}catch(Yt){tn(e,e.return,Yt)}bh&&(bh=!1,hg(e));break;case 4:o=wa,wa=vu(e.stateNode.containerInfo),Bi(n,e),Fi(e),wa=o;break;case 12:Bi(n,e),Fi(e);break;case 31:Bi(n,e),Fi(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,iu(e,o)));break;case 13:Bi(n,e),Fi(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ru=mt()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,iu(e,o)));break;case 22:u=e.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,it=fr,dt=Wn;if(fr=it||u,Wn=dt||F,Bi(n,e),Wn=dt,fr=it,Fi(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||F||fr||Wn||As(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,u)y=f.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{b=F.stateNode;var _t=F.memoizedProps.style,ot=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;b.style.display=ot==null||typeof ot=="boolean"?"":(""+ot).trim()}}catch(Yt){tn(F,F.return,Yt)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=u?"":F.memoizedProps}catch(Yt){tn(F,F.return,Yt)}}}else if(n.tag===18){if(a===null){F=n;try{var ct=F.stateNode;u?ev(ct,!0):ev(F.stateNode,!1)}catch(Yt){tn(F,F.return,Yt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,iu(e,a))));break;case 19:Bi(n,e),Fi(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,iu(e,o)));break;case 30:break;case 21:break;default:Bi(n,e),Fi(e)}}function Fi(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(ig(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=Mh(e);nu(e,f,u);break;case 5:var y=a.stateNode;a.flags&32&&(Ka(y,""),a.flags&=-33);var b=Mh(e);nu(e,b,y);break;case 3:case 4:var F=a.stateNode.containerInfo,it=Mh(e);Eh(e,it,F);break;default:throw Error(r(161))}}catch(dt){tn(e,e.return,dt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function hg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;hg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function dr(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)sg(e,n.alternate,n),n=n.sibling}function As(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:qr(4,n,n.return),As(n);break;case 1:Va(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&eg(n,n.return,a),As(n);break;case 27:ql(n.stateNode);case 26:case 5:Va(n,n.return),As(n);break;case 22:n.memoizedState===null&&As(n);break;case 30:As(n);break;default:As(n)}e=e.sibling}}function pr(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,y=f.flags;switch(f.tag){case 0:case 11:case 15:pr(u,f,a),Pl(4,f);break;case 1:if(pr(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(it){tn(o,o.return,it)}if(o=f,u=o.updateQueue,u!==null){var b=o.stateNode;try{var F=u.shared.hiddenCallbacks;if(F!==null)for(u.shared.hiddenCallbacks=null,u=0;u<F.length;u++)km(F[u],b)}catch(it){tn(o,o.return,it)}}a&&y&64&&tg(f),Il(f,f.return);break;case 27:ag(f);case 26:case 5:pr(u,f,a),a&&o===null&&y&4&&ng(f),Il(f,f.return);break;case 12:pr(u,f,a);break;case 31:pr(u,f,a),a&&y&4&&cg(u,f);break;case 13:pr(u,f,a),a&&y&4&&ug(u,f);break;case 22:f.memoizedState===null&&pr(u,f,a),Il(f,f.return);break;case 30:break;default:pr(u,f,a)}n=n.sibling}}function Th(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&El(a))}function Ah(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&El(e))}function Ra(e,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)dg(e,n,a,o),n=n.sibling}function dg(e,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ra(e,n,a,o),u&2048&&Pl(9,n);break;case 1:Ra(e,n,a,o);break;case 3:Ra(e,n,a,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&El(e)));break;case 12:if(u&2048){Ra(e,n,a,o),e=n.stateNode;try{var f=n.memoizedProps,y=f.id,b=f.onPostCommit;typeof b=="function"&&b(y,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(F){tn(n,n.return,F)}}else Ra(e,n,a,o);break;case 31:Ra(e,n,a,o);break;case 13:Ra(e,n,a,o);break;case 23:break;case 22:f=n.stateNode,y=n.alternate,n.memoizedState!==null?f._visibility&2?Ra(e,n,a,o):Bl(e,n):f._visibility&2?Ra(e,n,a,o):(f._visibility|=2,mo(e,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Th(y,n);break;case 24:Ra(e,n,a,o),u&2048&&Ah(n.alternate,n);break;default:Ra(e,n,a,o)}}function mo(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,y=n,b=a,F=o,it=y.flags;switch(y.tag){case 0:case 11:case 15:mo(f,y,b,F,u),Pl(8,y);break;case 23:break;case 22:var dt=y.stateNode;y.memoizedState!==null?dt._visibility&2?mo(f,y,b,F,u):Bl(f,y):(dt._visibility|=2,mo(f,y,b,F,u)),u&&it&2048&&Th(y.alternate,y);break;case 24:mo(f,y,b,F,u),u&&it&2048&&Ah(y.alternate,y);break;default:mo(f,y,b,F,u)}n=n.sibling}}function Bl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:Bl(a,o),u&2048&&Th(o.alternate,o);break;case 24:Bl(a,o),u&2048&&Ah(o.alternate,o);break;default:Bl(a,o)}n=n.sibling}}var Fl=8192;function go(e,n,a){if(e.subtreeFlags&Fl)for(e=e.child;e!==null;)pg(e,n,a),e=e.sibling}function pg(e,n,a){switch(e.tag){case 26:go(e,n,a),e.flags&Fl&&e.memoizedState!==null&&SS(a,wa,e.memoizedState,e.memoizedProps);break;case 5:go(e,n,a);break;case 3:case 4:var o=wa;wa=vu(e.stateNode.containerInfo),go(e,n,a),wa=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Fl,Fl=16777216,go(e,n,a),Fl=o):go(e,n,a));break;default:go(e,n,a)}}function mg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Hl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];li=o,vg(o,e)}mg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)gg(e),e=e.sibling}function gg(e){switch(e.tag){case 0:case 11:case 15:Hl(e),e.flags&2048&&qr(9,e,e.return);break;case 3:Hl(e);break;case 12:Hl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,au(e)):Hl(e);break;default:Hl(e)}}function au(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];li=o,vg(o,e)}mg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:qr(8,n,n.return),au(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,au(n));break;default:au(n)}e=e.sibling}}function vg(e,n){for(;li!==null;){var a=li;switch(a.tag){case 0:case 11:case 15:qr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:El(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,li=o;else t:for(a=e;li!==null;){o=li;var u=o.sibling,f=o.return;if(og(o),o===a){li=null;break t}if(u!==null){u.return=f,li=u;break t}li=f}}}var Py={getCacheForType:function(e){var n=fi(Gn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return fi(Gn).controller.signal}},Iy=typeof WeakMap=="function"?WeakMap:Map,qe=0,dn=null,Re=null,Le=0,$e=0,Qi=null,Yr=!1,vo=!1,wh=!1,mr=0,Un=0,jr=0,ws=0,Rh=0,Ji=0,_o=0,Gl=null,Hi=null,Ch=!1,ru=0,_g=0,su=1/0,ou=null,Zr=null,ni=0,Kr=null,xo=null,gr=0,Dh=0,Uh=null,xg=null,Vl=0,Nh=null;function $i(){return(qe&2)!==0&&Le!==0?Le&-Le:I.T!==null?Bh():Pa()}function yg(){if(Ji===0)if((Le&536870912)===0||Ie){var e=ut;ut<<=1,(ut&3932160)===0&&(ut=262144),Ji=e}else Ji=536870912;return e=Zi.current,e!==null&&(e.flags|=32),Ji}function Gi(e,n,a){(e===dn&&($e===2||$e===9)||e.cancelPendingCommit!==null)&&(yo(e,0),Qr(e,Le,Ji,!1)),Nn(e,a),((qe&2)===0||e!==dn)&&(e===dn&&((qe&2)===0&&(ws|=a),Un===4&&Qr(e,Le,Ji,!1)),ka(e))}function Sg(e,n,a){if((qe&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||he(e,n),u=o?Hy(e,n):Oh(e,n,!0),f=o;do{if(u===0){vo&&!o&&Qr(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!By(a)){u=Oh(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var b=e;u=Gl;var F=b.current.memoizedState.isDehydrated;if(F&&(yo(b,y).flags|=256),y=Oh(b,y,!1),y!==2){if(wh&&!F){b.errorRecoveryDisabledLanes|=f,ws|=f,u=4;break t}f=Hi,Hi=u,f!==null&&(Hi===null?Hi=f:Hi.push.apply(Hi,f))}u=y}if(f=!1,u!==2)continue}}if(u===1){yo(e,0),Qr(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Qr(o,n,Ji,!Yr);break t;case 2:Hi=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=ru+300-mt(),10<u)){if(Qr(o,n,Ji,!Yr),zt(o,0,!0)!==0)break t;gr=n,o.timeoutHandle=Jg(Mg.bind(null,o,a,Hi,ou,Ch,n,Ji,ws,_o,Yr,f,"Throttled",-0,0),u);break t}Mg(o,a,Hi,ou,Ch,n,Ji,ws,_o,Yr,f,null,-0,0)}}break}while(!0);ka(e)}function Mg(e,n,a,o,u,f,y,b,F,it,dt,_t,ot,ct){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:On},pg(n,f,_t);var Yt=(f&62914560)===f?ru-mt():(f&4194048)===f?_g-mt():0;if(Yt=MS(_t,Yt),Yt!==null){gr=f,e.cancelPendingCommit=Yt(Dg.bind(null,e,n,f,a,o,u,y,b,F,dt,_t,null,ot,ct)),Qr(e,f,y,!it);return}}Dg(e,n,f,a,o,u,y,b,F)}function By(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!Yi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qr(e,n,a,o){n&=~Rh,n&=~ws,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-ce(u),y=1<<f;o[f]=-1,u&=~y}a!==0&&_a(e,a,n)}function lu(){return(qe&6)===0?(kl(0),!1):!0}function Lh(){if(Re!==null){if($e===0)var e=Re.return;else e=Re,rr=_s=null,Zf(e),co=null,Tl=0,e=Re;for(;e!==null;)$0(e.alternate,e),e=e.return;Re=null}}function yo(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,aS(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),gr=0,Lh(),dn=e,Re=a=ir(e.current,null),Le=n,$e=0,Qi=null,Yr=!1,vo=he(e,n),wh=!1,_o=Ji=Rh=ws=jr=Un=0,Hi=Gl=null,Ch=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-ce(o),f=1<<u;n|=e[u],o&=~f}return mr=n,Cc(),a}function Eg(e,n){xe=null,I.H=Ll,n===lo||n===Ic?(n=Fm(),$e=3):n===If?(n=Fm(),$e=4):$e=n===fh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Qi=n,Re===null&&(Un=1,Qc(e,oa(n,e.current)))}function bg(){var e=Zi.current;return e===null?!0:(Le&4194048)===Le?fa===null:(Le&62914560)===Le||(Le&536870912)!==0?e===fa:!1}function Tg(){var e=I.H;return I.H=Ll,e===null?Ll:e}function Ag(){var e=I.A;return I.A=Py,e}function cu(){Un=4,Yr||(Le&4194048)!==Le&&Zi.current!==null||(vo=!0),(jr&134217727)===0&&(ws&134217727)===0||dn===null||Qr(dn,Le,Ji,!1)}function Oh(e,n,a){var o=qe;qe|=2;var u=Tg(),f=Ag();(dn!==e||Le!==n)&&(ou=null,yo(e,n)),n=!1;var y=Un;t:do try{if($e!==0&&Re!==null){var b=Re,F=Qi;switch($e){case 8:Lh(),y=6;break t;case 3:case 2:case 9:case 6:Zi.current===null&&(n=!0);var it=$e;if($e=0,Qi=null,So(e,b,F,it),a&&vo){y=0;break t}break;default:it=$e,$e=0,Qi=null,So(e,b,F,it)}}Fy(),y=Un;break}catch(dt){Eg(e,dt)}while(!0);return n&&e.shellSuspendCounter++,rr=_s=null,qe=o,I.H=u,I.A=f,Re===null&&(dn=null,Le=0,Cc()),y}function Fy(){for(;Re!==null;)wg(Re)}function Hy(e,n){var a=qe;qe|=2;var o=Tg(),u=Ag();dn!==e||Le!==n?(ou=null,su=mt()+500,yo(e,n)):vo=he(e,n);t:do try{if($e!==0&&Re!==null){n=Re;var f=Qi;e:switch($e){case 1:$e=0,Qi=null,So(e,n,f,1);break;case 2:case 9:if(Im(f)){$e=0,Qi=null,Rg(n);break}n=function(){$e!==2&&$e!==9||dn!==e||($e=7),ka(e)},f.then(n,n);break t;case 3:$e=7;break t;case 4:$e=5;break t;case 7:Im(f)?($e=0,Qi=null,Rg(n)):($e=0,Qi=null,So(e,n,f,7));break;case 5:var y=null;switch(Re.tag){case 26:y=Re.memoizedState;case 5:case 27:var b=Re;if(y?dv(y):b.stateNode.complete){$e=0,Qi=null;var F=b.sibling;if(F!==null)Re=F;else{var it=b.return;it!==null?(Re=it,uu(it)):Re=null}break e}}$e=0,Qi=null,So(e,n,f,5);break;case 6:$e=0,Qi=null,So(e,n,f,6);break;case 8:Lh(),Un=6;break t;default:throw Error(r(462))}}Gy();break}catch(dt){Eg(e,dt)}while(!0);return rr=_s=null,I.H=o,I.A=u,qe=a,Re!==null?0:(dn=null,Le=0,Cc(),Un)}function Gy(){for(;Re!==null&&!T();)wg(Re)}function wg(e){var n=Q0(e.alternate,e,mr);e.memoizedProps=e.pendingProps,n===null?uu(e):Re=n}function Rg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=X0(a,n,n.pendingProps,n.type,void 0,Le);break;case 11:n=X0(a,n,n.pendingProps,n.type.render,n.ref,Le);break;case 5:Zf(n);default:$0(a,n),n=Re=Am(n,mr),n=Q0(a,n,mr)}e.memoizedProps=e.pendingProps,n===null?uu(e):Re=n}function So(e,n,a,o){rr=_s=null,Zf(n),co=null,Tl=0;var u=n.return;try{if(Cy(e,u,n,a,Le)){Un=1,Qc(e,oa(a,e.current)),Re=null;return}}catch(f){if(u!==null)throw Re=u,f;Un=1,Qc(e,oa(a,e.current)),Re=null;return}n.flags&32768?(Ie||o===1?e=!0:vo||(Le&536870912)!==0?e=!1:(Yr=e=!0,(o===2||o===9||o===3||o===6)&&(o=Zi.current,o!==null&&o.tag===13&&(o.flags|=16384))),Cg(n,e)):uu(n)}function uu(e){var n=e;do{if((n.flags&32768)!==0){Cg(n,Yr);return}e=n.return;var a=Ny(n.alternate,n,mr);if(a!==null){Re=a;return}if(n=n.sibling,n!==null){Re=n;return}Re=n=e}while(n!==null);Un===0&&(Un=5)}function Cg(e,n){do{var a=Ly(e.alternate,e);if(a!==null){a.flags&=32767,Re=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Re=e;return}Re=e=a}while(e!==null);Un=6,Re=null}function Dg(e,n,a,o,u,f,y,b,F){e.cancelPendingCommit=null;do fu();while(ni!==0);if((qe&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=Mf,Zn(e,a,f,y,b,F),e===dn&&(Re=dn=null,Le=0),xo=n,Kr=e,gr=a,Dh=f,Uh=u,xg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Xy(Dt,function(){return zg(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=I.T,I.T=null,u=Y.p,Y.p=2,y=qe,qe|=4;try{Oy(e,n,a)}finally{qe=y,Y.p=u,I.T=o}}ni=1,Ug(),Ng(),Lg()}}function Ug(){if(ni===1){ni=0;var e=Kr,n=xo,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var o=Y.p;Y.p=2;var u=qe;qe|=4;try{fg(n,e);var f=qh,y=vm(e.containerInfo),b=f.focusedElem,F=f.selectionRange;if(y!==b&&b&&b.ownerDocument&&gm(b.ownerDocument.documentElement,b)){if(F!==null&&vf(b)){var it=F.start,dt=F.end;if(dt===void 0&&(dt=it),"selectionStart"in b)b.selectionStart=it,b.selectionEnd=Math.min(dt,b.value.length);else{var _t=b.ownerDocument||document,ot=_t&&_t.defaultView||window;if(ot.getSelection){var ct=ot.getSelection(),Yt=b.textContent.length,fe=Math.min(F.start,Yt),ln=F.end===void 0?fe:Math.min(F.end,Yt);!ct.extend&&fe>ln&&(y=ln,ln=fe,fe=y);var J=mm(b,fe),V=mm(b,ln);if(J&&V&&(ct.rangeCount!==1||ct.anchorNode!==J.node||ct.anchorOffset!==J.offset||ct.focusNode!==V.node||ct.focusOffset!==V.offset)){var nt=_t.createRange();nt.setStart(J.node,J.offset),ct.removeAllRanges(),fe>ln?(ct.addRange(nt),ct.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),ct.addRange(nt))}}}}for(_t=[],ct=b;ct=ct.parentNode;)ct.nodeType===1&&_t.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<_t.length;b++){var vt=_t[b];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Eu=!!Xh,qh=Xh=null}finally{qe=u,Y.p=o,I.T=a}}e.current=n,ni=2}}function Ng(){if(ni===2){ni=0;var e=Kr,n=xo,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var o=Y.p;Y.p=2;var u=qe;qe|=4;try{sg(e,n.alternate,n)}finally{qe=u,Y.p=o,I.T=a}}ni=3}}function Lg(){if(ni===4||ni===3){ni=0,at();var e=Kr,n=xo,a=gr,o=xg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ni=5:(ni=0,xo=Kr=null,Og(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Zr=null),Ui(a),n=n.stateNode,Zt&&typeof Zt.onCommitFiberRoot=="function")try{Zt.onCommitFiberRoot($t,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=I.T,u=Y.p,Y.p=2,I.T=null;try{for(var f=e.onRecoverableError,y=0;y<o.length;y++){var b=o[y];f(b.value,{componentStack:b.stack})}}finally{I.T=n,Y.p=u}}(gr&3)!==0&&fu(),ka(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Nh?Vl++:(Vl=0,Nh=e):Vl=0,kl(0)}}function Og(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,El(n)))}function fu(){return Ug(),Ng(),Lg(),zg()}function zg(){if(ni!==5)return!1;var e=Kr,n=Dh;Dh=0;var a=Ui(gr),o=I.T,u=Y.p;try{Y.p=32>a?32:a,I.T=null,a=Uh,Uh=null;var f=Kr,y=gr;if(ni=0,xo=Kr=null,gr=0,(qe&6)!==0)throw Error(r(331));var b=qe;if(qe|=4,gg(f.current),dg(f,f.current,y,a),qe=b,kl(0,!1),Zt&&typeof Zt.onPostCommitFiberRoot=="function")try{Zt.onPostCommitFiberRoot($t,f)}catch{}return!0}finally{Y.p=u,I.T=o,Og(e,n)}}function Pg(e,n,a){n=oa(a,n),n=uh(e.stateNode,n,2),e=kr(e,n,2),e!==null&&(Nn(e,2),ka(e))}function tn(e,n,a){if(e.tag===3)Pg(e,e,a);else for(;n!==null;){if(n.tag===3){Pg(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Zr===null||!Zr.has(o))){e=oa(a,e),a=I0(2),o=kr(n,a,2),o!==null&&(B0(a,o,n,e),Nn(o,2),ka(o));break}}n=n.return}}function zh(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new Iy;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(wh=!0,u.add(a),e=Vy.bind(null,e,n,a),n.then(e,e))}function Vy(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,dn===e&&(Le&a)===a&&(Un===4||Un===3&&(Le&62914560)===Le&&300>mt()-ru?(qe&2)===0&&yo(e,0):Rh|=a,_o===Le&&(_o=0)),ka(e)}function Ig(e,n){n===0&&(n=mn()),e=ms(e,n),e!==null&&(Nn(e,n),ka(e))}function ky(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Ig(e,a)}function Wy(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),Ig(e,a)}function Xy(e,n){return Jt(e,n)}var hu=null,Mo=null,Ph=!1,du=!1,Ih=!1,Jr=0;function ka(e){e!==Mo&&e.next===null&&(Mo===null?hu=Mo=e:Mo=Mo.next=e),du=!0,Ph||(Ph=!0,Yy())}function kl(e,n){if(!Ih&&du){Ih=!0;do for(var a=!1,o=hu;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var y=o.suspendedLanes,b=o.pingedLanes;f=(1<<31-ce(42|e)+1)-1,f&=u&~(y&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Gg(o,f))}else f=Le,f=zt(o,o===dn?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||he(o,f)||(a=!0,Gg(o,f));o=o.next}while(a);Ih=!1}}function qy(){Bg()}function Bg(){du=Ph=!1;var e=0;Jr!==0&&iS()&&(e=Jr);for(var n=mt(),a=null,o=hu;o!==null;){var u=o.next,f=Fg(o,n);f===0?(o.next=null,a===null?hu=u:a.next=u,u===null&&(Mo=a)):(a=o,(e!==0||(f&3)!==0)&&(du=!0)),o=u}ni!==0&&ni!==5||kl(e),Jr!==0&&(Jr=0)}function Fg(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var y=31-ce(f),b=1<<y,F=u[y];F===-1?((b&a)===0||(b&o)!==0)&&(u[y]=pn(b,n)):F<=n&&(e.expiredLanes|=b),f&=~b}if(n=dn,a=Le,a=zt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&($e===2||$e===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&L(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||he(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&L(o),Ui(a)){case 2:case 8:a=Kt;break;case 32:a=Dt;break;case 268435456:a=ve;break;default:a=Dt}return o=Hg.bind(null,e),a=Jt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&L(o),e.callbackPriority=2,e.callbackNode=null,2}function Hg(e,n){if(ni!==0&&ni!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(fu()&&e.callbackNode!==a)return null;var o=Le;return o=zt(e,e===dn?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Sg(e,o,n),Fg(e,mt()),e.callbackNode!=null&&e.callbackNode===a?Hg.bind(null,e):null)}function Gg(e,n){if(fu())return null;Sg(e,n,!0)}function Yy(){rS(function(){(qe&6)!==0?Jt(et,qy):Bg()})}function Bh(){if(Jr===0){var e=so;e===0&&(e=Nt,Nt<<=1,(Nt&261888)===0&&(Nt=256)),Jr=e}return Jr}function Vg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Qa(""+e)}function kg(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function jy(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=Vg((u[Rn]||null).action),y=o.submitter;y&&(n=(n=y[Rn]||null)?Vg(n.formAction):y.getAttribute("formAction"),n!==null&&(f=n,y=null));var b=new hn("action","action",null,o,u);e.push({event:b,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Jr!==0){var F=y?kg(u,y):new FormData(u);ah(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(b.preventDefault(),F=y?kg(u,y):new FormData(u),ah(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var Fh=0;Fh<Sf.length;Fh++){var Hh=Sf[Fh],Zy=Hh.toLowerCase(),Ky=Hh[0].toUpperCase()+Hh.slice(1);Aa(Zy,"on"+Ky)}Aa(ym,"onAnimationEnd"),Aa(Sm,"onAnimationIteration"),Aa(Mm,"onAnimationStart"),Aa("dblclick","onDoubleClick"),Aa("focusin","onFocus"),Aa("focusout","onBlur"),Aa(hy,"onTransitionRun"),Aa(dy,"onTransitionStart"),Aa(py,"onTransitionCancel"),Aa(Em,"onTransitionEnd"),kt("onMouseEnter",["mouseout","mouseover"]),kt("onMouseLeave",["mouseout","mouseover"]),kt("onPointerEnter",["pointerout","pointerover"]),kt("onPointerLeave",["pointerout","pointerover"]),ae("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ae("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ae("onBeforeInput",["compositionend","keypress","textInput","paste"]),ae("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ae("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ae("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wl));function Wg(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var y=o.length-1;0<=y;y--){var b=o[y],F=b.instance,it=b.currentTarget;if(b=b.listener,F!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=it;try{f(u)}catch(dt){Rc(dt)}u.currentTarget=null,f=F}else for(y=0;y<o.length;y++){if(b=o[y],F=b.instance,it=b.currentTarget,b=b.listener,F!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=it;try{f(u)}catch(dt){Rc(dt)}u.currentTarget=null,f=F}}}}function Ce(e,n){var a=n[Li];a===void 0&&(a=n[Li]=new Set);var o=e+"__bubble";a.has(o)||(Xg(n,e,2,!1),a.add(o))}function Gh(e,n,a){var o=0;n&&(o|=4),Xg(a,e,o,n)}var pu="_reactListening"+Math.random().toString(36).slice(2);function Vh(e){if(!e[pu]){e[pu]=!0,Xt.forEach(function(a){a!=="selectionchange"&&(Qy.has(a)||Gh(a,!1,e),Gh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[pu]||(n[pu]=!0,Gh("selectionchange",!1,n))}}function Xg(e,n,a,o){switch(yv(n)){case 2:var u=TS;break;case 8:u=AS;break;default:u=id}a=u.bind(null,n,a,e),u=void 0,!Pt||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function kh(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var b=o.stateNode.containerInfo;if(b===u)break;if(y===4)for(y=o.return;y!==null;){var F=y.tag;if((F===3||F===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;b!==null;){if(y=st(b),y===null)return;if(F=y.tag,F===5||F===6||F===26||F===27){o=f=y;continue t}b=b.parentNode}}o=o.return}Bt(function(){var it=f,dt=$a(a),_t=[];t:{var ot=bm.get(e);if(ot!==void 0){var ct=hn,Yt=e;switch(e){case"keypress":if($n(a)===0)break t;case"keydown":case"keyup":ct=Zs;break;case"focusin":Yt="focus",ct=Je;break;case"focusout":Yt="blur",ct=Je;break;case"beforeblur":case"afterblur":ct=Je;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=Pn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=Hn;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=ie;break;case ym:case Sm:case Mm:ct=rn;break;case Em:ct=Cn;break;case"scroll":case"scrollend":ct=An;break;case"wheel":ct=Ta;break;case"copy":case"cut":case"paste":ct=zi;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=qt;break;case"toggle":case"beforetoggle":ct=$x}var fe=(n&4)!==0,ln=!fe&&(e==="scroll"||e==="scrollend"),J=fe?ot!==null?ot+"Capture":null:ot;fe=[];for(var V=it,nt;V!==null;){var vt=V;if(nt=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||nt===null||J===null||(vt=re(V,J),vt!=null&&fe.push(Xl(V,vt,nt))),ln)break;V=V.return}0<fe.length&&(ot=new ct(ot,Yt,null,a,dt),_t.push({event:ot,listeners:fe}))}}if((n&7)===0){t:{if(ot=e==="mouseover"||e==="pointerover",ct=e==="mouseout"||e==="pointerout",ot&&a!==Ja&&(Yt=a.relatedTarget||a.fromElement)&&(st(Yt)||Yt[Ni]))break t;if((ct||ot)&&(ot=dt.window===dt?dt:(ot=dt.ownerDocument)?ot.defaultView||ot.parentWindow:window,ct?(Yt=a.relatedTarget||a.toElement,ct=it,Yt=Yt?st(Yt):null,Yt!==null&&(ln=c(Yt),fe=Yt.tag,Yt!==ln||fe!==5&&fe!==27&&fe!==6)&&(Yt=null)):(ct=null,Yt=it),ct!==Yt)){if(fe=Pn,vt="onMouseLeave",J="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(fe=qt,vt="onPointerLeave",J="onPointerEnter",V="pointer"),ln=ct==null?ot:At(ct),nt=Yt==null?ot:At(Yt),ot=new fe(vt,V+"leave",ct,a,dt),ot.target=ln,ot.relatedTarget=nt,vt=null,st(dt)===it&&(fe=new fe(J,V+"enter",Yt,a,dt),fe.target=nt,fe.relatedTarget=ln,vt=fe),ln=vt,ct&&Yt)e:{for(fe=Jy,J=ct,V=Yt,nt=0,vt=J;vt;vt=fe(vt))nt++;vt=0;for(var ee=V;ee;ee=fe(ee))vt++;for(;0<nt-vt;)J=fe(J),nt--;for(;0<vt-nt;)V=fe(V),vt--;for(;nt--;){if(J===V||V!==null&&J===V.alternate){fe=J;break e}J=fe(J),V=fe(V)}fe=null}else fe=null;ct!==null&&qg(_t,ot,ct,fe,!1),Yt!==null&&ln!==null&&qg(_t,ln,Yt,fe,!0)}}t:{if(ot=it?At(it):window,ct=ot.nodeName&&ot.nodeName.toLowerCase(),ct==="select"||ct==="input"&&ot.type==="file")var We=cm;else if(om(ot))if(um)We=cy;else{We=oy;var Qt=sy}else ct=ot.nodeName,!ct||ct.toLowerCase()!=="input"||ot.type!=="checkbox"&&ot.type!=="radio"?it&&Ys(it.elementType)&&(We=cm):We=ly;if(We&&(We=We(e,it))){lm(_t,We,a,dt);break t}Qt&&Qt(e,ot,it),e==="focusout"&&it&&ot.type==="number"&&it.memoizedProps.value!=null&&Jn(ot,"number",ot.value)}switch(Qt=it?At(it):window,e){case"focusin":(om(Qt)||Qt.contentEditable==="true")&&(Js=Qt,_f=it,yl=null);break;case"focusout":yl=_f=Js=null;break;case"mousedown":xf=!0;break;case"contextmenu":case"mouseup":case"dragend":xf=!1,_m(_t,a,dt);break;case"selectionchange":if(fy)break;case"keydown":case"keyup":_m(_t,a,dt)}var Me;if(pf)t:{switch(e){case"compositionstart":var Oe="onCompositionStart";break t;case"compositionend":Oe="onCompositionEnd";break t;case"compositionupdate":Oe="onCompositionUpdate";break t}Oe=void 0}else Qs?rm(e,a)&&(Oe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Oe="onCompositionStart");Oe&&(nm&&a.locale!=="ko"&&(Qs||Oe!=="onCompositionStart"?Oe==="onCompositionEnd"&&Qs&&(Me=Tn()):(se=dt,_e="value"in se?se.value:se.textContent,Qs=!0)),Qt=mu(it,Oe),0<Qt.length&&(Oe=new Sa(Oe,e,null,a,dt),_t.push({event:Oe,listeners:Qt}),Me?Oe.data=Me:(Me=sm(a),Me!==null&&(Oe.data=Me)))),(Me=ey?ny(e,a):iy(e,a))&&(Oe=mu(it,"onBeforeInput"),0<Oe.length&&(Qt=new Sa("onBeforeInput","beforeinput",null,a,dt),_t.push({event:Qt,listeners:Oe}),Qt.data=Me)),jy(_t,e,it,a,dt)}Wg(_t,n)})}function Xl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function mu(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=re(e,a),u!=null&&o.unshift(Xl(e,u,f)),u=re(e,n),u!=null&&o.push(Xl(e,u,f))),e.tag===3)return o;e=e.return}return[]}function Jy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function qg(e,n,a,o,u){for(var f=n._reactName,y=[];a!==null&&a!==o;){var b=a,F=b.alternate,it=b.stateNode;if(b=b.tag,F!==null&&F===o)break;b!==5&&b!==26&&b!==27||it===null||(F=it,u?(it=re(a,f),it!=null&&y.unshift(Xl(a,it,F))):u||(it=re(a,f),it!=null&&y.push(Xl(a,it,F)))),a=a.return}y.length!==0&&e.push({event:n,listeners:y})}var $y=/\r\n?/g,tS=/\u0000|\uFFFD/g;function Yg(e){return(typeof e=="string"?e:""+e).replace($y,`
`).replace(tS,"")}function jg(e,n){return n=Yg(n),Yg(e)===n}function on(e,n,a,o,u,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Ka(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Ka(e,""+o);break;case"className":jt(e,"class",o);break;case"tabIndex":jt(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":jt(e,a,o);break;case"style":qs(e,o,f);break;case"data":if(n!=="object"){jt(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Qa(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&on(e,n,"name",u.name,u,null),on(e,n,"formEncType",u.formEncType,u,null),on(e,n,"formMethod",u.formMethod,u,null),on(e,n,"formTarget",u.formTarget,u,null)):(on(e,n,"encType",u.encType,u,null),on(e,n,"method",u.method,u,null),on(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Qa(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=On);break;case"onScroll":o!=null&&Ce("scroll",e);break;case"onScrollEnd":o!=null&&Ce("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Qa(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":Ce("beforetoggle",e),Ce("toggle",e),we(e,"popover",o);break;case"xlinkActuate":an(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":an(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":an(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":an(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":an(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":an(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":an(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":an(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":an(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":we(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Tc.get(a)||a,we(e,a,o))}}function Wh(e,n,a,o,u,f){switch(a){case"style":qs(e,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof o=="string"?Ka(e,o):(typeof o=="number"||typeof o=="bigint")&&Ka(e,""+o);break;case"onScroll":o!=null&&Ce("scroll",e);break;case"onScrollEnd":o!=null&&Ce("scrollend",e);break;case"onClick":o!=null&&(e.onclick=On);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ue.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Rn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof o=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,u);break t}a in e?e[a]=o:o===!0?e.setAttribute(a,""):we(e,a,o)}}}function di(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ce("error",e),Ce("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var y=a[f];if(y!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:on(e,n,f,y,a,null)}}u&&on(e,n,"srcSet",a.srcSet,a,null),o&&on(e,n,"src",a.src,a,null);return;case"input":Ce("invalid",e);var b=f=y=u=null,F=null,it=null;for(o in a)if(a.hasOwnProperty(o)){var dt=a[o];if(dt!=null)switch(o){case"name":u=dt;break;case"type":y=dt;break;case"checked":F=dt;break;case"defaultChecked":it=dt;break;case"value":f=dt;break;case"defaultValue":b=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(r(137,n));break;default:on(e,n,o,dt,a,null)}}Oi(e,f,b,F,it,y,u,!1);return;case"select":Ce("invalid",e),o=y=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":y=b;break;case"multiple":o=b;default:on(e,n,u,b,a,null)}n=f,a=y,e.multiple=!!o,n!=null?Xi(e,!!o,n,!1):a!=null&&Xi(e,!!o,a,!0);return;case"textarea":Ce("invalid",e),f=u=o=null;for(y in a)if(a.hasOwnProperty(y)&&(b=a[y],b!=null))switch(y){case"value":o=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:on(e,n,y,b,a,null)}xa(e,o,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(o=a[F],o!=null))switch(F){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:on(e,n,F,o,a,null)}return;case"dialog":Ce("beforetoggle",e),Ce("toggle",e),Ce("cancel",e),Ce("close",e);break;case"iframe":case"object":Ce("load",e);break;case"video":case"audio":for(o=0;o<Wl.length;o++)Ce(Wl[o],e);break;case"image":Ce("error",e),Ce("load",e);break;case"details":Ce("toggle",e);break;case"embed":case"source":case"link":Ce("error",e),Ce("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(it in a)if(a.hasOwnProperty(it)&&(o=a[it],o!=null))switch(it){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:on(e,n,it,o,a,null)}return;default:if(Ys(n)){for(dt in a)a.hasOwnProperty(dt)&&(o=a[dt],o!==void 0&&Wh(e,n,dt,o,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(o=a[b],o!=null&&on(e,n,b,o,a,null))}function eS(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,y=null,b=null,F=null,it=null,dt=null;for(ct in a){var _t=a[ct];if(a.hasOwnProperty(ct)&&_t!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":F=_t;default:o.hasOwnProperty(ct)||on(e,n,ct,null,o,_t)}}for(var ot in o){var ct=o[ot];if(_t=a[ot],o.hasOwnProperty(ot)&&(ct!=null||_t!=null))switch(ot){case"type":f=ct;break;case"name":u=ct;break;case"checked":it=ct;break;case"defaultChecked":dt=ct;break;case"value":y=ct;break;case"defaultValue":b=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(r(137,n));break;default:ct!==_t&&on(e,n,ot,ct,o,_t)}}Ln(e,y,b,F,it,dt,f,u);return;case"select":ct=y=b=ot=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":ct=F;default:o.hasOwnProperty(f)||on(e,n,f,null,o,F)}for(u in o)if(f=o[u],F=a[u],o.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":ot=f;break;case"defaultValue":b=f;break;case"multiple":y=f;default:f!==F&&on(e,n,u,f,o,F)}n=b,a=y,o=ct,ot!=null?Xi(e,!!a,ot,!1):!!o!=!!a&&(n!=null?Xi(e,!!a,n,!0):Xi(e,!!a,a?[]:"",!1));return;case"textarea":ct=ot=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!o.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:on(e,n,b,null,o,u)}for(y in o)if(u=o[y],f=a[y],o.hasOwnProperty(y)&&(u!=null||f!=null))switch(y){case"value":ot=u;break;case"defaultValue":ct=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&on(e,n,y,u,o,f)}Xs(e,ot,ct);return;case"option":for(var Yt in a)if(ot=a[Yt],a.hasOwnProperty(Yt)&&ot!=null&&!o.hasOwnProperty(Yt))switch(Yt){case"selected":e.selected=!1;break;default:on(e,n,Yt,null,o,ot)}for(F in o)if(ot=o[F],ct=a[F],o.hasOwnProperty(F)&&ot!==ct&&(ot!=null||ct!=null))switch(F){case"selected":e.selected=ot&&typeof ot!="function"&&typeof ot!="symbol";break;default:on(e,n,F,ot,o,ct)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var fe in a)ot=a[fe],a.hasOwnProperty(fe)&&ot!=null&&!o.hasOwnProperty(fe)&&on(e,n,fe,null,o,ot);for(it in o)if(ot=o[it],ct=a[it],o.hasOwnProperty(it)&&ot!==ct&&(ot!=null||ct!=null))switch(it){case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:on(e,n,it,ot,o,ct)}return;default:if(Ys(n)){for(var ln in a)ot=a[ln],a.hasOwnProperty(ln)&&ot!==void 0&&!o.hasOwnProperty(ln)&&Wh(e,n,ln,void 0,o,ot);for(dt in o)ot=o[dt],ct=a[dt],!o.hasOwnProperty(dt)||ot===ct||ot===void 0&&ct===void 0||Wh(e,n,dt,ot,o,ct);return}}for(var J in a)ot=a[J],a.hasOwnProperty(J)&&ot!=null&&!o.hasOwnProperty(J)&&on(e,n,J,null,o,ot);for(_t in o)ot=o[_t],ct=a[_t],!o.hasOwnProperty(_t)||ot===ct||ot==null&&ct==null||on(e,n,_t,ot,o,ct)}function Zg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function nS(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,y=u.initiatorType,b=u.duration;if(f&&b&&Zg(y)){for(y=0,b=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],it=F.startTime;if(it>b)break;var dt=F.transferSize,_t=F.initiatorType;dt&&Zg(_t)&&(F=F.responseEnd,y+=dt*(F<b?1:(b-it)/(F-it)))}if(--o,n+=8*(f+y)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Xh=null,qh=null;function gu(e){return e.nodeType===9?e:e.ownerDocument}function Kg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Qg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Yh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jh=null;function iS(){var e=window.event;return e&&e.type==="popstate"?e===jh?!1:(jh=e,!0):(jh=null,!1)}var Jg=typeof setTimeout=="function"?setTimeout:void 0,aS=typeof clearTimeout=="function"?clearTimeout:void 0,$g=typeof Promise=="function"?Promise:void 0,rS=typeof queueMicrotask=="function"?queueMicrotask:typeof $g<"u"?function(e){return $g.resolve(null).then(e).catch(sS)}:Jg;function sS(e){setTimeout(function(){throw e})}function $r(e){return e==="head"}function tv(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),Ao(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")ql(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ql(a);for(var f=a.firstChild;f;){var y=f.nextSibling,b=f.nodeName;f[j]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=y}}else a==="body"&&ql(e.ownerDocument.body);a=u}while(a);Ao(n)}function ev(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function Zh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Zh(a),lt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function oS(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[j])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=ha(e.nextSibling),e===null)break}return null}function lS(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ha(e.nextSibling),e===null))return null;return e}function nv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ha(e.nextSibling),e===null))return null;return e}function Kh(e){return e.data==="$?"||e.data==="$~"}function Qh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function cS(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function ha(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Jh=null;function iv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ha(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function av(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function rv(e,n,a){switch(n=gu(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function ql(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);lt(e)}var da=new Map,sv=new Set;function vu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var vr=Y.d;Y.d={f:uS,r:fS,D:hS,C:dS,L:pS,m:mS,X:vS,S:gS,M:_S};function uS(){var e=vr.f(),n=lu();return e||n}function fS(e){var n=X(e);n!==null&&n.tag===5&&n.type==="form"?E0(n):vr.r(e)}var Eo=typeof document>"u"?null:document;function ov(e,n,a){var o=Eo;if(o&&typeof n=="string"&&n){var u=bn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),sv.has(u)||(sv.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),di(n,"link",e),Ct(n),o.head.appendChild(n)))}}function hS(e){vr.D(e),ov("dns-prefetch",e,null)}function dS(e,n){vr.C(e,n),ov("preconnect",e,n)}function pS(e,n,a){vr.L(e,n,a);var o=Eo;if(o&&e&&n){var u='link[rel="preload"][as="'+bn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bn(a.imageSizes)+'"]')):u+='[href="'+bn(e)+'"]';var f=u;switch(n){case"style":f=bo(e);break;case"script":f=To(e)}da.has(f)||(e=g({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),da.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Yl(f))||n==="script"&&o.querySelector(jl(f))||(n=o.createElement("link"),di(n,"link",e),Ct(n),o.head.appendChild(n)))}}function mS(e,n){vr.m(e,n);var a=Eo;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bn(o)+'"][href="'+bn(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=To(e)}if(!da.has(f)&&(e=g({rel:"modulepreload",href:e},n),da.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(jl(f)))return}o=a.createElement("link"),di(o,"link",e),Ct(o),a.head.appendChild(o)}}}function gS(e,n,a){vr.S(e,n,a);var o=Eo;if(o&&e){var u=Rt(o).hoistableStyles,f=bo(e);n=n||"default";var y=u.get(f);if(!y){var b={loading:0,preload:null};if(y=o.querySelector(Yl(f)))b.loading=5;else{e=g({rel:"stylesheet",href:e,"data-precedence":n},a),(a=da.get(f))&&$h(e,a);var F=y=o.createElement("link");Ct(F),di(F,"link",e),F._p=new Promise(function(it,dt){F.onload=it,F.onerror=dt}),F.addEventListener("load",function(){b.loading|=1}),F.addEventListener("error",function(){b.loading|=2}),b.loading|=4,_u(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:b},u.set(f,y)}}}function vS(e,n){vr.X(e,n);var a=Eo;if(a&&e){var o=Rt(a).hoistableScripts,u=To(e),f=o.get(u);f||(f=a.querySelector(jl(u)),f||(e=g({src:e,async:!0},n),(n=da.get(u))&&td(e,n),f=a.createElement("script"),Ct(f),di(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function _S(e,n){vr.M(e,n);var a=Eo;if(a&&e){var o=Rt(a).hoistableScripts,u=To(e),f=o.get(u);f||(f=a.querySelector(jl(u)),f||(e=g({src:e,async:!0,type:"module"},n),(n=da.get(u))&&td(e,n),f=a.createElement("script"),Ct(f),di(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function lv(e,n,a,o){var u=(u=Et.current)?vu(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=bo(a.href),a=Rt(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=bo(a.href);var f=Rt(u).hoistableStyles,y=f.get(e);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,y),(f=u.querySelector(Yl(e)))&&!f._p&&(y.instance=f,y.state.loading=5),da.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},da.set(e,a),f||xS(u,e,a,y.state))),n&&o===null)throw Error(r(528,""));return y}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=To(a),a=Rt(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function bo(e){return'href="'+bn(e)+'"'}function Yl(e){return'link[rel="stylesheet"]['+e+"]"}function cv(e){return g({},e,{"data-precedence":e.precedence,precedence:null})}function xS(e,n,a,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),di(n,"link",a),Ct(n),e.head.appendChild(n))}function To(e){return'[src="'+bn(e)+'"]'}function jl(e){return"script[async]"+e}function uv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+bn(a.href)+'"]');if(o)return n.instance=o,Ct(o),o;var u=g({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Ct(o),di(o,"style",u),_u(o,a.precedence,e),n.instance=o;case"stylesheet":u=bo(a.href);var f=e.querySelector(Yl(u));if(f)return n.state.loading|=4,n.instance=f,Ct(f),f;o=cv(a),(u=da.get(u))&&$h(o,u),f=(e.ownerDocument||e).createElement("link"),Ct(f);var y=f;return y._p=new Promise(function(b,F){y.onload=b,y.onerror=F}),di(f,"link",o),n.state.loading|=4,_u(f,a.precedence,e),n.instance=f;case"script":return f=To(a.src),(u=e.querySelector(jl(f)))?(n.instance=u,Ct(u),u):(o=a,(u=da.get(f))&&(o=g({},a),td(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ct(u),di(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,_u(o,a.precedence,e));return n.instance}function _u(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,y=0;y<o.length;y++){var b=o[y];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function $h(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function td(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var xu=null;function fv(e,n,a){if(xu===null){var o=new Map,u=xu=new Map;u.set(a,o)}else u=xu,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[j]||f[fn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var y=f.getAttribute(n)||"";y=e+y;var b=o.get(y);b?b.push(f):o.set(y,[f])}}return o}function hv(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function yS(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function dv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function SS(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=bo(o.href),f=n.querySelector(Yl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=yu.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Ct(f);return}f=n.ownerDocument||n,o=cv(o),(u=da.get(u))&&$h(o,u),f=f.createElement("link"),Ct(f);var y=f;y._p=new Promise(function(b,F){y.onload=b,y.onerror=F}),di(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=yu.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var ed=0;function MS(e,n){return e.stylesheets&&e.count===0&&Mu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Mu(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&ed===0&&(ed=62500*nS());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Mu(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>ed?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function yu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Mu(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Su=null;function Mu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Su=new Map,n.forEach(ES,e),Su=null,yu.call(e))}function ES(e,n){if(!(n.state.loading&4)){var a=Su.get(e);if(a)var o=a.get(null);else{a=new Map,Su.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var y=u[f];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),o=y)}o&&a.set(null,o)}u=n.instance,y=u.getAttribute("data-precedence"),f=a.get(y)||o,f===o&&a.set(null,u),a.set(y,u),this.count++,o=yu.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Zl={$$typeof:O,Provider:null,Consumer:null,_currentValue:$,_currentValue2:$,_threadCount:0};function bS(e,n,a,o,u,f,y,b,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ze(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ze(0),this.hiddenUpdates=ze(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function pv(e,n,a,o,u,f,y,b,F,it,dt,_t){return e=new bS(e,n,a,y,F,it,dt,_t,b),n=1,f===!0&&(n|=24),f=ji(3,null,null,n),e.current=f,f.stateNode=e,n=Of(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Bf(f),e}function mv(e){return e?(e=eo,e):eo}function gv(e,n,a,o,u,f){u=mv(u),o.context===null?o.context=u:o.pendingContext=u,o=Vr(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=kr(e,o,n),a!==null&&(Gi(a,e,n),wl(a,e,n))}function vv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function nd(e,n){vv(e,n),(e=e.alternate)&&vv(e,n)}function _v(e){if(e.tag===13||e.tag===31){var n=ms(e,67108864);n!==null&&Gi(n,e,67108864),nd(e,67108864)}}function xv(e){if(e.tag===13||e.tag===31){var n=$i();n=za(n);var a=ms(e,n);a!==null&&Gi(a,e,n),nd(e,n)}}var Eu=!0;function TS(e,n,a,o){var u=I.T;I.T=null;var f=Y.p;try{Y.p=2,id(e,n,a,o)}finally{Y.p=f,I.T=u}}function AS(e,n,a,o){var u=I.T;I.T=null;var f=Y.p;try{Y.p=8,id(e,n,a,o)}finally{Y.p=f,I.T=u}}function id(e,n,a,o){if(Eu){var u=ad(o);if(u===null)kh(e,n,o,bu,a),Sv(e,o);else if(RS(u,e,n,a,o))o.stopPropagation();else if(Sv(e,o),n&4&&-1<wS.indexOf(e)){for(;u!==null;){var f=X(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var y=Lt(f.pendingLanes);if(y!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;y;){var F=1<<31-ce(y);b.entanglements[1]|=F,y&=~F}ka(f),(qe&6)===0&&(su=mt()+500,kl(0))}}break;case 31:case 13:b=ms(f,2),b!==null&&Gi(b,f,2),lu(),nd(f,2)}if(f=ad(o),f===null&&kh(e,n,o,bu,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else kh(e,n,o,null,a)}}function ad(e){return e=$a(e),rd(e)}var bu=null;function rd(e){if(bu=null,e=st(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return bu=e,null}function yv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case et:return 2;case Kt:return 8;case Dt:case Vt:return 32;case ve:return 268435456;default:return 32}default:return 32}}var sd=!1,ts=null,es=null,ns=null,Kl=new Map,Ql=new Map,is=[],wS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sv(e,n){switch(e){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":Kl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ql.delete(n.pointerId)}}function Jl(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=X(n),n!==null&&_v(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function RS(e,n,a,o,u){switch(n){case"focusin":return ts=Jl(ts,e,n,a,o,u),!0;case"dragenter":return es=Jl(es,e,n,a,o,u),!0;case"mouseover":return ns=Jl(ns,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return Kl.set(f,Jl(Kl.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,Ql.set(f,Jl(Ql.get(f)||null,e,n,a,o,u)),!0}return!1}function Mv(e){var n=st(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Wi(e.priority,function(){xv(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Wi(e.priority,function(){xv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Tu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=ad(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Ja=o,a.target.dispatchEvent(o),Ja=null}else return n=X(a),n!==null&&_v(n),e.blockedOn=a,!1;n.shift()}return!0}function Ev(e,n,a){Tu(e)&&a.delete(n)}function CS(){sd=!1,ts!==null&&Tu(ts)&&(ts=null),es!==null&&Tu(es)&&(es=null),ns!==null&&Tu(ns)&&(ns=null),Kl.forEach(Ev),Ql.forEach(Ev)}function Au(e,n){e.blockedOn===n&&(e.blockedOn=null,sd||(sd=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,CS)))}var wu=null;function bv(e){wu!==e&&(wu=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){wu===e&&(wu=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(rd(o||a)===null)continue;break}var f=X(a);f!==null&&(e.splice(n,3),n-=3,ah(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Ao(e){function n(F){return Au(F,e)}ts!==null&&Au(ts,e),es!==null&&Au(es,e),ns!==null&&Au(ns,e),Kl.forEach(n),Ql.forEach(n);for(var a=0;a<is.length;a++){var o=is[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)Mv(a),a.blockedOn===null&&is.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],y=u[Rn]||null;if(typeof f=="function")y||bv(a);else if(y){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,y=f[Rn]||null)b=y.formAction;else if(rd(u)!==null)continue}else b=y.action;typeof b=="function"?a[o+1]=b:(a.splice(o,3),o-=3),bv(a)}}}function Tv(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function od(e){this._internalRoot=e}Ru.prototype.render=od.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=$i();gv(a,o,e,n,null,null)},Ru.prototype.unmount=od.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;gv(e.current,2,null,e,null,null),lu(),n[Ni]=null}};function Ru(e){this._internalRoot=e}Ru.prototype.unstable_scheduleHydration=function(e){if(e){var n=Pa();e={blockedOn:null,target:e,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,e),a===0&&Mv(e)}};var Av=t.version;if(Av!=="19.2.4")throw Error(r(527,Av,"19.2.4"));Y.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var DS={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cu.isDisabled&&Cu.supportsFiber)try{$t=Cu.inject(DS),Zt=Cu}catch{}}return tc.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,o="",u=L0,f=O0,y=z0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=pv(e,1,!1,null,null,a,o,null,u,f,y,Tv),e[Ni]=n.current,Vh(e),new od(n)},tc.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var o=!1,u="",f=L0,y=O0,b=z0,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=pv(e,1,!0,n,a??null,o,u,F,f,y,b,Tv),n.context=mv(null),a=n.current,o=$i(),o=za(o),u=Vr(o),u.callback=null,kr(a,u,o),a=o,n.current.lanes=a,Nn(n,a),ka(n),e[Ni]=n.current,Vh(e),new Ru(n)},tc.version="19.2.4",tc}var Pv;function HS(){if(Pv)return ud.exports;Pv=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),ud.exports=FS(),ud.exports}var GS=HS();const VS=lx(GS);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="170",kS=0,Iv=1,WS=2,ux=1,XS=2,Er=3,Nr=0,ai=1,Ci=2,fs=0,Ko=1,Bs=2,Bv=3,Fv=4,qS=5,Fs=100,YS=101,jS=102,ZS=103,KS=104,QS=200,JS=201,$S=202,tM=203,Kd=204,Qd=205,eM=206,nM=207,iM=208,aM=209,rM=210,sM=211,oM=212,lM=213,cM=214,Jd=0,$d=1,tp=2,tl=3,ep=4,np=5,ip=6,ap=7,fx=0,uM=1,fM=2,Cr=0,hM=1,dM=2,pM=3,mM=4,gM=5,vM=6,_M=7,hx=300,el=301,nl=302,rp=303,sp=304,ff=306,xc=1e3,Oa=1001,op=1002,ia=1003,xM=1004,Du=1005,Vi=1006,pd=1007,wr=1008,Lr=1009,dx=1010,px=1011,yc=1012,kp=1013,ks=1014,ja=1015,ll=1016,Wp=1017,Xp=1018,il=1020,mx=35902,gx=1021,vx=1022,na=1023,_x=1024,xx=1025,Qo=1026,al=1027,yx=1028,qp=1029,Sx=1030,Yp=1031,jp=1033,nf=33776,af=33777,rf=33778,sf=33779,lp=35840,cp=35841,up=35842,fp=35843,hp=36196,dp=37492,pp=37496,mp=37808,gp=37809,vp=37810,_p=37811,xp=37812,yp=37813,Sp=37814,Mp=37815,Ep=37816,bp=37817,Tp=37818,Ap=37819,wp=37820,Rp=37821,of=36492,Cp=36494,Dp=36495,Mx=36283,Up=36284,Np=36285,Lp=36286,yM=3200,SM=3201,MM=0,EM=1,Tr="",Si="srgb",cl="srgb-linear",hf="linear",cn="srgb",wo=7680,Hv=519,bM=512,TM=513,AM=514,Ex=515,wM=516,RM=517,CM=518,DM=519,Op=35044,Gv="300 es",Rr=2e3,cf=2001;class ul{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vv=1234567;const vc=Math.PI/180,Sc=180/Math.PI;function Dr(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(xi[s&255]+xi[s>>8&255]+xi[s>>16&255]+xi[s>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[i&63|128]+xi[i>>8&255]+"-"+xi[i>>16&255]+xi[i>>24&255]+xi[r&255]+xi[r>>8&255]+xi[r>>16&255]+xi[r>>24&255]).toLowerCase()}function Mi(s,t,i){return Math.max(t,Math.min(i,s))}function Zp(s,t){return(s%t+t)%t}function UM(s,t,i,r,l){return r+(s-t)*(l-r)/(i-t)}function NM(s,t,i){return s!==t?(i-s)/(t-s):0}function _c(s,t,i){return(1-i)*s+i*t}function LM(s,t,i,r){return _c(s,t,1-Math.exp(-i*r))}function OM(s,t=1){return t-Math.abs(Zp(s,t*2)-t)}function zM(s,t,i){return s<=t?0:s>=i?1:(s=(s-t)/(i-t),s*s*(3-2*s))}function PM(s,t,i){return s<=t?0:s>=i?1:(s=(s-t)/(i-t),s*s*s*(s*(s*6-15)+10))}function IM(s,t){return s+Math.floor(Math.random()*(t-s+1))}function BM(s,t){return s+Math.random()*(t-s)}function FM(s){return s*(.5-Math.random())}function HM(s){s!==void 0&&(Vv=s);let t=Vv+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function GM(s){return s*vc}function VM(s){return s*Sc}function kM(s){return(s&s-1)===0&&s!==0}function WM(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function XM(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qM(s,t,i,r,l){const c=Math.cos,h=Math.sin,d=c(i/2),p=h(i/2),m=c((t+r)/2),v=h((t+r)/2),g=c((t-r)/2),x=h((t-r)/2),M=c((r-t)/2),E=h((r-t)/2);switch(l){case"XYX":s.set(d*v,p*g,p*x,d*m);break;case"YZY":s.set(p*x,d*v,p*g,d*m);break;case"ZXZ":s.set(p*g,p*x,d*v,d*m);break;case"XZX":s.set(d*v,p*E,p*M,d*m);break;case"YXY":s.set(p*M,d*v,p*E,d*m);break;case"ZYZ":s.set(p*E,p*M,d*v,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function La(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ma={DEG2RAD:vc,RAD2DEG:Sc,generateUUID:Dr,clamp:Mi,euclideanModulo:Zp,mapLinear:UM,inverseLerp:NM,lerp:_c,damp:LM,pingpong:OM,smoothstep:zM,smootherstep:PM,randInt:IM,randFloat:BM,randFloatSpread:FM,seededRandom:HM,degToRad:GM,radToDeg:VM,isPowerOfTwo:kM,ceilPowerOfTwo:WM,floorPowerOfTwo:XM,setQuaternionFromProperEuler:qM,normalize:nn,denormalize:La};class Ue{constructor(t=0,i=0){Ue.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Mi(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*r-h*l+t.x,this.y=c*l+h*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ee{constructor(t,i,r,l,c,h,d,p,m){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,h,d,p,m)}set(t,i,r,l,c,h,d,p,m){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=r,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],p=r[6],m=r[1],v=r[4],g=r[7],x=r[2],M=r[5],E=r[8],A=l[0],S=l[3],_=l[6],P=l[1],O=l[4],D=l[7],W=l[2],N=l[5],U=l[8];return c[0]=h*A+d*P+p*W,c[3]=h*S+d*O+p*N,c[6]=h*_+d*D+p*U,c[1]=m*A+v*P+g*W,c[4]=m*S+v*O+g*N,c[7]=m*_+v*D+g*U,c[2]=x*A+M*P+E*W,c[5]=x*S+M*O+E*N,c[8]=x*_+M*D+E*U,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8];return i*h*v-i*d*m-r*c*v+r*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=v*h-d*m,x=d*p-v*c,M=m*c-h*p,E=i*g+r*x+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=g*A,t[1]=(l*m-v*r)*A,t[2]=(d*r-l*h)*A,t[3]=x*A,t[4]=(v*i-l*p)*A,t[5]=(l*c-d*i)*A,t[6]=M*A,t[7]=(r*p-m*i)*A,t[8]=(h*i-r*c)*A,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(md.makeScale(t,i)),this}rotate(t){return this.premultiply(md.makeRotation(-t)),this}translate(t,i){return this.premultiply(md.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const md=new Ee;function bx(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Mc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function YM(){const s=Mc("canvas");return s.style.display="block",s}const kv={};function pc(s){s in kv||(kv[s]=!0,console.warn(s))}function jM(s,t,i){return new Promise(function(r,l){function c(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function ZM(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function KM(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ge={enabled:!0,workingColorSpace:cl,spaces:{},convert:function(s,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===cn&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===cn&&(s.r=Jo(s.r),s.g=Jo(s.g),s.b=Jo(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tr?hf:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,i){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ur(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Jo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Wv=[.64,.33,.3,.6,.15,.06],Xv=[.2126,.7152,.0722],qv=[.3127,.329],Yv=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jv=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ge.define({[cl]:{primaries:Wv,whitePoint:qv,transfer:hf,toXYZ:Yv,fromXYZ:jv,luminanceCoefficients:Xv,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:Wv,whitePoint:qv,transfer:cn,toXYZ:Yv,fromXYZ:jv,luminanceCoefficients:Xv,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}});let Ro;class QM{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ro===void 0&&(Ro=Mc("canvas")),Ro.width=t.width,Ro.height=t.height;const r=Ro.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ro}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Mc("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ur(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ur(i[r]/255)*255):i[r]=Ur(i[r]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let JM=0;class Tx{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:JM++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(gd(l[h].image)):c.push(gd(l[h]))}else c=gd(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function gd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?QM.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $M=0;class mi extends ul{constructor(t=mi.DEFAULT_IMAGE,i=mi.DEFAULT_MAPPING,r=Oa,l=Oa,c=Vi,h=wr,d=na,p=Lr,m=mi.DEFAULT_ANISOTROPY,v=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$M++}),this.uuid=Dr(),this.name="",this.source=new Tx(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xc:t.x=t.x-Math.floor(t.x);break;case Oa:t.x=t.x<0?0:1;break;case op:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xc:t.y=t.y-Math.floor(t.y);break;case Oa:t.y=t.y<0?0:1;break;case op:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=hx;mi.DEFAULT_ANISOTROPY=1;class un{constructor(t=0,i=0,r=0,l=1){un.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const p=t.elements,m=p[0],v=p[4],g=p[8],x=p[1],M=p[5],E=p[9],A=p[2],S=p[6],_=p[10];if(Math.abs(v-x)<.01&&Math.abs(g-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(g+A)<.1&&Math.abs(E+S)<.1&&Math.abs(m+M+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,D=(M+1)/2,W=(_+1)/2,N=(v+x)/4,U=(g+A)/4,G=(E+S)/4;return O>D&&O>W?O<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(O),l=N/r,c=U/r):D>W?D<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),r=N/l,c=G/l):W<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(W),r=U/c,l=G/c),this.set(r,l,c,i),this}let P=Math.sqrt((S-E)*(S-E)+(g-A)*(g-A)+(x-v)*(x-v));return Math.abs(P)<.001&&(P=1),this.x=(S-E)/P,this.y=(g-A)/P,this.z=(x-v)/P,this.w=Math.acos((m+M+_-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t1 extends ul{constructor(t=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new un(0,0,t,i),this.scissorTest=!1,this.viewport=new un(0,0,t,i);const l={width:t,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new mi(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let r=0,l=t.textures.length;r<l;r++)this.textures[r]=t.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new Tx(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Or extends t1{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class Ax extends mi{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=ia,this.minFilter=ia,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class e1 extends mi{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=ia,this.minFilter=ia,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ya{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,h,d){let p=r[l+0],m=r[l+1],v=r[l+2],g=r[l+3];const x=c[h+0],M=c[h+1],E=c[h+2],A=c[h+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=v,t[i+3]=g;return}if(d===1){t[i+0]=x,t[i+1]=M,t[i+2]=E,t[i+3]=A;return}if(g!==A||p!==x||m!==M||v!==E){let S=1-d;const _=p*x+m*M+v*E+g*A,P=_>=0?1:-1,O=1-_*_;if(O>Number.EPSILON){const W=Math.sqrt(O),N=Math.atan2(W,_*P);S=Math.sin(S*N)/W,d=Math.sin(d*N)/W}const D=d*P;if(p=p*S+x*D,m=m*S+M*D,v=v*S+E*D,g=g*S+A*D,S===1-d){const W=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=W,m*=W,v*=W,g*=W}}t[i]=p,t[i+1]=m,t[i+2]=v,t[i+3]=g}static multiplyQuaternionsFlat(t,i,r,l,c,h){const d=r[l],p=r[l+1],m=r[l+2],v=r[l+3],g=c[h],x=c[h+1],M=c[h+2],E=c[h+3];return t[i]=d*E+v*g+p*M-m*x,t[i+1]=p*E+v*x+m*g-d*M,t[i+2]=m*E+v*M+d*x-p*g,t[i+3]=v*E-d*g-p*x-m*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(r/2),v=d(l/2),g=d(c/2),x=p(r/2),M=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=x*v*g+m*M*E,this._y=m*M*g-x*v*E,this._z=m*v*E+x*M*g,this._w=m*v*g-x*M*E;break;case"YXZ":this._x=x*v*g+m*M*E,this._y=m*M*g-x*v*E,this._z=m*v*E-x*M*g,this._w=m*v*g+x*M*E;break;case"ZXY":this._x=x*v*g-m*M*E,this._y=m*M*g+x*v*E,this._z=m*v*E+x*M*g,this._w=m*v*g-x*M*E;break;case"ZYX":this._x=x*v*g-m*M*E,this._y=m*M*g+x*v*E,this._z=m*v*E-x*M*g,this._w=m*v*g+x*M*E;break;case"YZX":this._x=x*v*g+m*M*E,this._y=m*M*g+x*v*E,this._z=m*v*E-x*M*g,this._w=m*v*g-x*M*E;break;case"XZY":this._x=x*v*g-m*M*E,this._y=m*M*g-x*v*E,this._z=m*v*E+x*M*g,this._w=m*v*g+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],x=r+d+g;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(c-m)*M,this._z=(h-l)*M}else if(r>d&&r>g){const M=2*Math.sqrt(1+r-d-g);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(c+m)/M}else if(d>g){const M=2*Math.sqrt(1+d-r-g);this._w=(c-m)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+g-r-d);this._w=(h-l)/M,this._x=(c+m)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mi(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=r*v+h*d+l*m-c*p,this._y=l*v+h*p+c*d-r*m,this._z=c*v+h*m+r*p-l*d,this._w=h*v-r*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+r*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,d),g=Math.sin((1-i)*v)/m,x=Math.sin(i*v)/m;return this._w=h*g+this._w*x,this._x=r*g+this._x*x,this._y=l*g+this._y*x,this._z=c*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,i=0,r=0){k.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Zv.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Zv.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*r),v=2*(d*i-c*l),g=2*(c*r-h*i);return this.x=i+p*m+h*g-d*v,this.y=r+p*v+d*m-c*g,this.z=l+p*g+c*v-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-r*p,this.z=r*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return vd.copy(this).projectOnVector(t),this.sub(vd)}reflect(t){return this.sub(vd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Mi(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vd=new k,Zv=new Ya;class Ec{constructor(t=new k(1/0,1/0,1/0),i=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(Ca.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(Ca.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=Ca.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Ca):Ca.fromBufferAttribute(c,h),Ca.applyMatrix4(t.matrixWorld),this.expandByPoint(Ca);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uu.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Uu.copy(r.boundingBox)),Uu.applyMatrix4(t.matrixWorld),this.union(Uu)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ca),Ca.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ec),Nu.subVectors(this.max,ec),Co.subVectors(t.a,ec),Do.subVectors(t.b,ec),Uo.subVectors(t.c,ec),rs.subVectors(Do,Co),ss.subVectors(Uo,Do),Rs.subVectors(Co,Uo);let i=[0,-rs.z,rs.y,0,-ss.z,ss.y,0,-Rs.z,Rs.y,rs.z,0,-rs.x,ss.z,0,-ss.x,Rs.z,0,-Rs.x,-rs.y,rs.x,0,-ss.y,ss.x,0,-Rs.y,Rs.x,0];return!_d(i,Co,Do,Uo,Nu)||(i=[1,0,0,0,1,0,0,0,1],!_d(i,Co,Do,Uo,Nu))?!1:(Lu.crossVectors(rs,ss),i=[Lu.x,Lu.y,Lu.z],_d(i,Co,Do,Uo,Nu))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ca).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ca).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_r),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _r=[new k,new k,new k,new k,new k,new k,new k,new k],Ca=new k,Uu=new Ec,Co=new k,Do=new k,Uo=new k,rs=new k,ss=new k,Rs=new k,ec=new k,Nu=new k,Lu=new k,Cs=new k;function _d(s,t,i,r,l){for(let c=0,h=s.length-3;c<=h;c+=3){Cs.fromArray(s,c);const d=l.x*Math.abs(Cs.x)+l.y*Math.abs(Cs.y)+l.z*Math.abs(Cs.z),p=t.dot(Cs),m=i.dot(Cs),v=r.dot(Cs);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const n1=new Ec,nc=new k,xd=new k;class fl{constructor(t=new k,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):n1.setFromPoints(t).getCenter(r);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nc.subVectors(t,this.center);const i=nc.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(nc,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nc.copy(t.center).add(xd)),this.expandByPoint(nc.copy(t.center).sub(xd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xr=new k,yd=new k,Ou=new k,os=new k,Sd=new k,zu=new k,Md=new k;class Kp{constructor(t=new k,i=new k(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xr)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=xr.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(xr.copy(this.origin).addScaledVector(this.direction,i),xr.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){yd.copy(t).add(i).multiplyScalar(.5),Ou.copy(i).sub(t).normalize(),os.copy(this.origin).sub(yd);const c=t.distanceTo(i)*.5,h=-this.direction.dot(Ou),d=os.dot(this.direction),p=-os.dot(Ou),m=os.lengthSq(),v=Math.abs(1-h*h);let g,x,M,E;if(v>0)if(g=h*p-d,x=h*d-p,E=c*v,g>=0)if(x>=-E)if(x<=E){const A=1/v;g*=A,x*=A,M=g*(g+h*x+2*d)+x*(h*g+x+2*p)+m}else x=c,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+m;else x=-c,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+m;else x<=-E?(g=Math.max(0,-(-h*c+d)),x=g>0?-c:Math.min(Math.max(-c,-p),c),M=-g*g+x*(x+2*p)+m):x<=E?(g=0,x=Math.min(Math.max(-c,-p),c),M=x*(x+2*p)+m):(g=Math.max(0,-(h*c+d)),x=g>0?c:Math.min(Math.max(-c,-p),c),M=-g*g+x*(x+2*p)+m);else x=h>0?-c:c,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(yd).addScaledVector(Ou,x),M}intersectSphere(t,i){xr.subVectors(t.center,this.origin);const r=xr.dot(this.direction),l=xr.dot(xr)-r*r,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,x=this.origin;return m>=0?(r=(t.min.x-x.x)*m,l=(t.max.x-x.x)*m):(r=(t.max.x-x.x)*m,l=(t.min.x-x.x)*m),v>=0?(c=(t.min.y-x.y)*v,h=(t.max.y-x.y)*v):(c=(t.max.y-x.y)*v,h=(t.min.y-x.y)*v),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-x.z)*g,p=(t.max.z-x.z)*g):(d=(t.max.z-x.z)*g,p=(t.min.z-x.z)*g),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,xr)!==null}intersectTriangle(t,i,r,l,c){Sd.subVectors(i,t),zu.subVectors(r,t),Md.crossVectors(Sd,zu);let h=this.direction.dot(Md),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,t);const p=d*this.direction.dot(zu.crossVectors(os,zu));if(p<0)return null;const m=d*this.direction.dot(Sd.cross(os));if(m<0||p+m>h)return null;const v=-d*os.dot(Md);return v<0?null:this.at(v/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wn{constructor(t,i,r,l,c,h,d,p,m,v,g,x,M,E,A,S){wn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,h,d,p,m,v,g,x,M,E,A,S)}set(t,i,r,l,c,h,d,p,m,v,g,x,M,E,A,S){const _=this.elements;return _[0]=t,_[4]=i,_[8]=r,_[12]=l,_[1]=c,_[5]=h,_[9]=d,_[13]=p,_[2]=m,_[6]=v,_[10]=g,_[14]=x,_[3]=M,_[7]=E,_[11]=A,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wn().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,r=t.elements,l=1/No.setFromMatrixColumn(t,0).length(),c=1/No.setFromMatrixColumn(t,1).length(),h=1/No.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const x=h*v,M=h*g,E=d*v,A=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=M+E*m,i[5]=x-A*m,i[9]=-d*p,i[2]=A-x*m,i[6]=E+M*m,i[10]=h*p}else if(t.order==="YXZ"){const x=p*v,M=p*g,E=m*v,A=m*g;i[0]=x+A*d,i[4]=E*d-M,i[8]=h*m,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=A+x*d,i[10]=h*p}else if(t.order==="ZXY"){const x=p*v,M=p*g,E=m*v,A=m*g;i[0]=x-A*d,i[4]=-h*g,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=A-x*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const x=h*v,M=h*g,E=d*v,A=d*g;i[0]=p*v,i[4]=E*m-M,i[8]=x*m+A,i[1]=p*g,i[5]=A*m+x,i[9]=M*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const x=h*p,M=h*m,E=d*p,A=d*m;i[0]=p*v,i[4]=A-x*g,i[8]=E*g+M,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=M*g+E,i[10]=x-A*g}else if(t.order==="XZY"){const x=h*p,M=h*m,E=d*p,A=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=x*g+A,i[5]=h*v,i[9]=M*g-E,i[2]=E*g-M,i[6]=d*v,i[10]=A*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i1,t,a1)}lookAt(t,i,r){const l=this.elements;return ta.subVectors(t,i),ta.lengthSq()===0&&(ta.z=1),ta.normalize(),ls.crossVectors(r,ta),ls.lengthSq()===0&&(Math.abs(r.z)===1?ta.x+=1e-4:ta.z+=1e-4,ta.normalize(),ls.crossVectors(r,ta)),ls.normalize(),Pu.crossVectors(ta,ls),l[0]=ls.x,l[4]=Pu.x,l[8]=ta.x,l[1]=ls.y,l[5]=Pu.y,l[9]=ta.y,l[2]=ls.z,l[6]=Pu.z,l[10]=ta.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],p=r[8],m=r[12],v=r[1],g=r[5],x=r[9],M=r[13],E=r[2],A=r[6],S=r[10],_=r[14],P=r[3],O=r[7],D=r[11],W=r[15],N=l[0],U=l[4],G=l[8],C=l[12],w=l[1],H=l[5],B=l[9],Z=l[13],ft=l[2],gt=l[6],I=l[10],Y=l[14],$=l[3],St=l[7],Tt=l[11],z=l[15];return c[0]=h*N+d*w+p*ft+m*$,c[4]=h*U+d*H+p*gt+m*St,c[8]=h*G+d*B+p*I+m*Tt,c[12]=h*C+d*Z+p*Y+m*z,c[1]=v*N+g*w+x*ft+M*$,c[5]=v*U+g*H+x*gt+M*St,c[9]=v*G+g*B+x*I+M*Tt,c[13]=v*C+g*Z+x*Y+M*z,c[2]=E*N+A*w+S*ft+_*$,c[6]=E*U+A*H+S*gt+_*St,c[10]=E*G+A*B+S*I+_*Tt,c[14]=E*C+A*Z+S*Y+_*z,c[3]=P*N+O*w+D*ft+W*$,c[7]=P*U+O*H+D*gt+W*St,c[11]=P*G+O*B+D*I+W*Tt,c[15]=P*C+O*Z+D*Y+W*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],v=t[2],g=t[6],x=t[10],M=t[14],E=t[3],A=t[7],S=t[11],_=t[15];return E*(+c*p*g-l*m*g-c*d*x+r*m*x+l*d*M-r*p*M)+A*(+i*p*M-i*m*x+c*h*x-l*h*M+l*m*v-c*p*v)+S*(+i*m*g-i*d*M-c*h*g+r*h*M+c*d*v-r*m*v)+_*(-l*d*v-i*p*g+i*d*x+l*h*g-r*h*x+r*p*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],g=t[9],x=t[10],M=t[11],E=t[12],A=t[13],S=t[14],_=t[15],P=g*S*m-A*x*m+A*p*M-d*S*M-g*p*_+d*x*_,O=E*x*m-v*S*m-E*p*M+h*S*M+v*p*_-h*x*_,D=v*A*m-E*g*m+E*d*M-h*A*M-v*d*_+h*g*_,W=E*g*p-v*A*p-E*d*x+h*A*x+v*d*S-h*g*S,N=i*P+r*O+l*D+c*W;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return t[0]=P*U,t[1]=(A*x*c-g*S*c-A*l*M+r*S*M+g*l*_-r*x*_)*U,t[2]=(d*S*c-A*p*c+A*l*m-r*S*m-d*l*_+r*p*_)*U,t[3]=(g*p*c-d*x*c-g*l*m+r*x*m+d*l*M-r*p*M)*U,t[4]=O*U,t[5]=(v*S*c-E*x*c+E*l*M-i*S*M-v*l*_+i*x*_)*U,t[6]=(E*p*c-h*S*c-E*l*m+i*S*m+h*l*_-i*p*_)*U,t[7]=(h*x*c-v*p*c+v*l*m-i*x*m-h*l*M+i*p*M)*U,t[8]=D*U,t[9]=(E*g*c-v*A*c-E*r*M+i*A*M+v*r*_-i*g*_)*U,t[10]=(h*A*c-E*d*c+E*r*m-i*A*m-h*r*_+i*d*_)*U,t[11]=(v*d*c-h*g*c-v*r*m+i*g*m+h*r*M-i*d*M)*U,t[12]=W*U,t[13]=(v*A*l-E*g*l+E*r*x-i*A*x-v*r*S+i*g*S)*U,t[14]=(E*d*l-h*A*l-E*r*p+i*A*p+h*r*S-i*d*S)*U,t[15]=(h*g*l-v*d*l+v*r*p-i*g*p-h*r*x+i*d*x)*U,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=t.x,d=t.y,p=t.z,m=c*h,v=c*d;return this.set(m*h+r,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+r,v*p-l*h,0,m*p-l*d,v*p+l*h,c*p*p+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,h){return this.set(1,r,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,v=h+h,g=d+d,x=c*m,M=c*v,E=c*g,A=h*v,S=h*g,_=d*g,P=p*m,O=p*v,D=p*g,W=r.x,N=r.y,U=r.z;return l[0]=(1-(A+_))*W,l[1]=(M+D)*W,l[2]=(E-O)*W,l[3]=0,l[4]=(M-D)*N,l[5]=(1-(x+_))*N,l[6]=(S+P)*N,l[7]=0,l[8]=(E+O)*U,l[9]=(S-P)*U,l[10]=(1-(x+A))*U,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;let c=No.set(l[0],l[1],l[2]).length();const h=No.set(l[4],l[5],l[6]).length(),d=No.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Da.copy(this);const m=1/c,v=1/h,g=1/d;return Da.elements[0]*=m,Da.elements[1]*=m,Da.elements[2]*=m,Da.elements[4]*=v,Da.elements[5]*=v,Da.elements[6]*=v,Da.elements[8]*=g,Da.elements[9]*=g,Da.elements[10]*=g,i.setFromRotationMatrix(Da),r.x=c,r.y=h,r.z=d,this}makePerspective(t,i,r,l,c,h,d=Rr){const p=this.elements,m=2*c/(i-t),v=2*c/(r-l),g=(i+t)/(i-t),x=(r+l)/(r-l);let M,E;if(d===Rr)M=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(d===cf)M=-h/(h-c),E=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,r,l,c,h,d=Rr){const p=this.elements,m=1/(i-t),v=1/(r-l),g=1/(h-c),x=(i+t)*m,M=(r+l)*v;let E,A;if(d===Rr)E=(h+c)*g,A=-2*g;else if(d===cf)E=c*g,A=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=A,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}}const No=new k,Da=new wn,i1=new k(0,0,0),a1=new k(1,1,1),ls=new k,Pu=new k,ta=new k,Kv=new wn,Qv=new Ya;class zr{constructor(t=0,i=0,r=0,l=zr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Mi(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Mi(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Mi(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Mi(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Mi(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Mi(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Kv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kv,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Qv.setFromEuler(this),this.setFromQuaternion(Qv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zr.DEFAULT_ORDER="XYZ";let Qp=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r1=0;const Jv=new k,Lo=new Ya,yr=new wn,Iu=new k,ic=new k,s1=new k,o1=new Ya,$v=new k(1,0,0),t_=new k(0,1,0),e_=new k(0,0,1),n_={type:"added"},l1={type:"removed"},Oo={type:"childadded",child:null},Ed={type:"childremoved",child:null};class Di extends ul{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Di.DEFAULT_UP.clone();const t=new k,i=new zr,r=new Ya,l=new k(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new wn},normalMatrix:{value:new Ee}}),this.matrix=new wn,this.matrixWorld=new wn,this.matrixAutoUpdate=Di.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Lo.setFromAxisAngle(t,i),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(t,i){return Lo.setFromAxisAngle(t,i),this.quaternion.premultiply(Lo),this}rotateX(t){return this.rotateOnAxis($v,t)}rotateY(t){return this.rotateOnAxis(t_,t)}rotateZ(t){return this.rotateOnAxis(e_,t)}translateOnAxis(t,i){return Jv.copy(t).applyQuaternion(this.quaternion),this.position.add(Jv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis($v,t)}translateY(t){return this.translateOnAxis(t_,t)}translateZ(t){return this.translateOnAxis(e_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Iu.copy(t):Iu.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(ic,Iu,this.up):yr.lookAt(Iu,ic,this.up),this.quaternion.setFromRotationMatrix(yr),l&&(yr.extractRotation(l.matrixWorld),Lo.setFromRotationMatrix(yr),this.quaternion.premultiply(Lo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(n_),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(l1),Ed.child=t,this.dispatchEvent(Ed),Ed.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yr.multiply(t.parent.matrixWorld)),t.applyMatrix4(yr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(n_),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,t,s1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,o1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];c(t.shapes,g)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),v=h(t.images),g=h(t.shapes),x=h(t.skeletons),M=h(t.animations),E=h(t.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),g.length>0&&(r.shapes=g),x.length>0&&(r.skeletons=x),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=l,r;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}Di.DEFAULT_UP=new k(0,1,0);Di.DEFAULT_MATRIX_AUTO_UPDATE=!0;Di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ua=new k,Sr=new k,bd=new k,Mr=new k,zo=new k,Po=new k,i_=new k,Td=new k,Ad=new k,wd=new k,Rd=new un,Cd=new un,Dd=new un;class va{constructor(t=new k,i=new k,r=new k){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Ua.subVectors(t,i),l.cross(Ua);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){Ua.subVectors(l,i),Sr.subVectors(r,i),bd.subVectors(t,i);const h=Ua.dot(Ua),d=Ua.dot(Sr),p=Ua.dot(bd),m=Sr.dot(Sr),v=Sr.dot(bd),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const x=1/g,M=(m*p-d*v)*x,E=(h*v-d*p)*x;return c.set(1-M-E,E,M)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,Mr)===null?!1:Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(t,i,r,l,c,h,d,p){return this.getBarycoord(t,i,r,l,Mr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Mr.x),p.addScaledVector(h,Mr.y),p.addScaledVector(d,Mr.z),p)}static getInterpolatedAttribute(t,i,r,l,c,h){return Rd.setScalar(0),Cd.setScalar(0),Dd.setScalar(0),Rd.fromBufferAttribute(t,i),Cd.fromBufferAttribute(t,r),Dd.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Rd,c.x),h.addScaledVector(Cd,c.y),h.addScaledVector(Dd,c.z),h}static isFrontFacing(t,i,r,l){return Ua.subVectors(r,i),Sr.subVectors(t,i),Ua.cross(Sr).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ua.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Ua.cross(Sr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return va.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return va.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,c){return va.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return va.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return va.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let h,d;zo.subVectors(l,r),Po.subVectors(c,r),Td.subVectors(t,r);const p=zo.dot(Td),m=Po.dot(Td);if(p<=0&&m<=0)return i.copy(r);Ad.subVectors(t,l);const v=zo.dot(Ad),g=Po.dot(Ad);if(v>=0&&g<=v)return i.copy(l);const x=p*g-v*m;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(zo,h);wd.subVectors(t,c);const M=zo.dot(wd),E=Po.dot(wd);if(E>=0&&M<=E)return i.copy(c);const A=M*m-p*E;if(A<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(r).addScaledVector(Po,d);const S=v*E-M*g;if(S<=0&&g-v>=0&&M-E>=0)return i_.subVectors(c,l),d=(g-v)/(g-v+(M-E)),i.copy(l).addScaledVector(i_,d);const _=1/(S+A+x);return h=A*_,d=x*_,i.copy(r).addScaledVector(zo,h).addScaledVector(Po,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Bu={h:0,s:0,l:0};function Ud(s,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(t-s)*6*i:i<1/2?t:i<2/3?s+(t-s)*6*(2/3-i):s}class De{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.toWorkingColorSpace(this,i),this}setRGB(t,i,r,l=Ge.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ge.toWorkingColorSpace(this,l),this}setHSL(t,i,r,l=Ge.workingColorSpace){if(t=Zp(t,1),i=Mi(i,0,1),r=Mi(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=Ud(h,c,t+1/3),this.g=Ud(h,c,t),this.b=Ud(h,c,t-1/3)}return Ge.toWorkingColorSpace(this,l),this}setStyle(t,i=Si){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Si){const r=wx[t.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}copyLinearToSRGB(t){return this.r=Jo(t.r),this.g=Jo(t.g),this.b=Jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Si){return Ge.fromWorkingColorSpace(yi.copy(this),t),Math.round(Mi(yi.r*255,0,255))*65536+Math.round(Mi(yi.g*255,0,255))*256+Math.round(Mi(yi.b*255,0,255))}getHexString(t=Si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ge.workingColorSpace){Ge.fromWorkingColorSpace(yi.copy(this),i);const r=yi.r,l=yi.g,c=yi.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=v<=.5?g/(h+d):g/(2-h-d),h){case r:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-r)/g+2;break;case c:p=(r-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=v,t}getRGB(t,i=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(yi.copy(this),i),t.r=yi.r,t.g=yi.g,t.b=yi.b,t}getStyle(t=Si){Ge.fromWorkingColorSpace(yi.copy(this),t);const i=yi.r,r=yi.g,l=yi.b;return t!==Si?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+i,cs.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(cs),t.getHSL(Bu);const r=_c(cs.h,Bu.h,i),l=_c(cs.s,Bu.s,i),c=_c(cs.l,Bu.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yi=new De;De.NAMES=wx;let c1=0;class hl extends ul{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Dr(),this.name="",this.blending=Ko,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kd,this.blendDst=Qd,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ko&&(r.blending=this.blending),this.side!==Nr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Kd&&(r.blendSrc=this.blendSrc),this.blendDst!==Qd&&(r.blendDst=this.blendDst),this.blendEquation!==Fs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==tl&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==wo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==wo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rx extends hl{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zr,this.combine=fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ar=u1();function u1(){const s=new ArrayBuffer(4),t=new Float32Array(s),i=new Uint32Array(s),r=new Uint32Array(512),l=new Uint32Array(512);for(let p=0;p<256;++p){const m=p-127;m<-27?(r[p]=0,r[p|256]=32768,l[p]=24,l[p|256]=24):m<-14?(r[p]=1024>>-m-14,r[p|256]=1024>>-m-14|32768,l[p]=-m-1,l[p|256]=-m-1):m<=15?(r[p]=m+15<<10,r[p|256]=m+15<<10|32768,l[p]=13,l[p|256]=13):m<128?(r[p]=31744,r[p|256]=64512,l[p]=24,l[p|256]=24):(r[p]=31744,r[p|256]=64512,l[p]=13,l[p|256]=13)}const c=new Uint32Array(2048),h=new Uint32Array(64),d=new Uint32Array(64);for(let p=1;p<1024;++p){let m=p<<13,v=0;for(;(m&8388608)===0;)m<<=1,v-=8388608;m&=-8388609,v+=947912704,c[p]=m|v}for(let p=1024;p<2048;++p)c[p]=939524096+(p-1024<<13);for(let p=1;p<31;++p)h[p]=p<<23;h[31]=1199570944,h[32]=2147483648;for(let p=33;p<63;++p)h[p]=2147483648+(p-32<<23);h[63]=3347054592;for(let p=1;p<64;++p)p!==32&&(d[p]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:l,mantissaTable:c,exponentTable:h,offsetTable:d}}function f1(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Mi(s,-65504,65504),Ar.floatView[0]=s;const t=Ar.uint32View[0],i=t>>23&511;return Ar.baseTable[i]+((t&8388607)>>Ar.shiftTable[i])}function h1(s){const t=s>>10;return Ar.uint32View[0]=Ar.mantissaTable[Ar.offsetTable[t]+(s&1023)]+Ar.exponentTable[t],Ar.floatView[0]}const d1={toHalfFloat:f1,fromHalfFloat:h1},Xn=new k,Fu=new Ue;class Ei{constructor(t,i,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=Op,this.updateRanges=[],this.gpuType=ja,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Fu.fromBufferAttribute(this,i),Fu.applyMatrix3(t),this.setXY(i,Fu.x,Fu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Xn.fromBufferAttribute(this,i),Xn.applyMatrix3(t),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)Xn.fromBufferAttribute(this,i),Xn.applyMatrix4(t),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Xn.fromBufferAttribute(this,i),Xn.applyNormalMatrix(t),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Xn.fromBufferAttribute(this,i),Xn.transformDirection(t),this.setXYZ(i,Xn.x,Xn.y,Xn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=La(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=nn(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=La(i,this.array)),i}setX(t,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=La(i,this.array)),i}setY(t,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=La(i,this.array)),i}setZ(t,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=La(i,this.array)),i}setW(t,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=nn(i,this.array),r=nn(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=nn(i,this.array),r=nn(r,this.array),l=nn(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=nn(i,this.array),r=nn(r,this.array),l=nn(l,this.array),c=nn(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Op&&(t.usage=this.usage),t}}class Cx extends Ei{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Dx extends Ei{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class pi extends Ei{constructor(t,i,r){super(new Float32Array(t),i,r)}}let p1=0;const pa=new wn,Nd=new Di,Io=new k,ea=new Ec,ac=new Ec,ci=new k;class ki extends ul{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bx(t)?Dx:Cx)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new Ee().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pa.makeRotationFromQuaternion(t),this.applyMatrix4(pa),this}rotateX(t){return pa.makeRotationX(t),this.applyMatrix4(pa),this}rotateY(t){return pa.makeRotationY(t),this.applyMatrix4(pa),this}rotateZ(t){return pa.makeRotationZ(t),this.applyMatrix4(pa),this}translate(t,i,r){return pa.makeTranslation(t,i,r),this.applyMatrix4(pa),this}scale(t,i,r){return pa.makeScale(t,i,r),this.applyMatrix4(pa),this}lookAt(t){return Nd.lookAt(t),Nd.updateMatrix(),this.applyMatrix4(Nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new pi(r,3))}else{for(let r=0,l=i.count;r<l;r++){const c=t[r];i.setXYZ(r,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ec);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ea.setFromBufferAttribute(c),this.morphTargetsRelative?(ci.addVectors(this.boundingBox.min,ea.min),this.boundingBox.expandByPoint(ci),ci.addVectors(this.boundingBox.max,ea.max),this.boundingBox.expandByPoint(ci)):(this.boundingBox.expandByPoint(ea.min),this.boundingBox.expandByPoint(ea.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const r=this.boundingSphere.center;if(ea.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];ac.setFromBufferAttribute(d),this.morphTargetsRelative?(ci.addVectors(ea.min,ac.min),ea.expandByPoint(ci),ci.addVectors(ea.max,ac.max),ea.expandByPoint(ci)):(ea.expandByPoint(ac.min),ea.expandByPoint(ac.max))}ea.getCenter(r);let l=0;for(let c=0,h=t.count;c<h;c++)ci.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(ci));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)ci.fromBufferAttribute(d,m),p&&(Io.fromBufferAttribute(t,m),ci.add(Io)),l=Math.max(l,r.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ei(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let G=0;G<r.count;G++)d[G]=new k,p[G]=new k;const m=new k,v=new k,g=new k,x=new Ue,M=new Ue,E=new Ue,A=new k,S=new k;function _(G,C,w){m.fromBufferAttribute(r,G),v.fromBufferAttribute(r,C),g.fromBufferAttribute(r,w),x.fromBufferAttribute(c,G),M.fromBufferAttribute(c,C),E.fromBufferAttribute(c,w),v.sub(m),g.sub(m),M.sub(x),E.sub(x);const H=1/(M.x*E.y-E.x*M.y);isFinite(H)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(g,-M.y).multiplyScalar(H),S.copy(g).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(H),d[G].add(A),d[C].add(A),d[w].add(A),p[G].add(S),p[C].add(S),p[w].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let G=0,C=P.length;G<C;++G){const w=P[G],H=w.start,B=w.count;for(let Z=H,ft=H+B;Z<ft;Z+=3)_(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const O=new k,D=new k,W=new k,N=new k;function U(G){W.fromBufferAttribute(l,G),N.copy(W);const C=d[G];O.copy(C),O.sub(W.multiplyScalar(W.dot(C))).normalize(),D.crossVectors(N,C);const H=D.dot(p[G])<0?-1:1;h.setXYZW(G,O.x,O.y,O.z,H)}for(let G=0,C=P.length;G<C;++G){const w=P[G],H=w.start,B=w.count;for(let Z=H,ft=H+B;Z<ft;Z+=3)U(t.getX(Z+0)),U(t.getX(Z+1)),U(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ei(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,M=r.count;x<M;x++)r.setXYZ(x,0,0,0);const l=new k,c=new k,h=new k,d=new k,p=new k,m=new k,v=new k,g=new k;if(t)for(let x=0,M=t.count;x<M;x+=3){const E=t.getX(x+0),A=t.getX(x+1),S=t.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,S),d.add(v),p.add(v),m.add(v),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(A,p.x,p.y,p.z),r.setXYZ(S,m.x,m.y,m.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)ci.fromBufferAttribute(t,i),ci.normalize(),t.setXYZ(i,ci.x,ci.y,ci.z)}toNonIndexed(){function t(d,p){const m=d.array,v=d.itemSize,g=d.normalized,x=new m.constructor(p.length*v);let M=0,E=0;for(let A=0,S=p.length;A<S;A++){d.isInterleavedBufferAttribute?M=p[A]*d.data.stride+d.offset:M=p[A]*v;for(let _=0;_<v;_++)x[E++]=m[M++]}return new Ei(x,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ki,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,r);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,g=m.length;v<g;v++){const x=m[v],M=t(x,r);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,x=m.length;g<x;g++){const M=m[g];v.push(M.toJSON(t.data))}v.length>0&&(l[p]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(i));const l=t.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=t.morphAttributes;for(const m in c){const v=[],g=c[m];for(let x=0,M=g.length;x<M;x++)v.push(g[x].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,v=h.length;m<v;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const a_=new wn,Ds=new Kp,Hu=new fl,r_=new k,Gu=new k,Vu=new k,ku=new k,Ld=new k,Wu=new k,s_=new k,Xu=new k;class Yn extends Di{constructor(t=new ki,i=new Rx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Wu.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],g=c[p];v!==0&&(Ld.fromBufferAttribute(g,t),h?Wu.addScaledVector(Ld,v):Wu.addScaledVector(Ld.sub(i),v))}i.add(Wu)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Hu.copy(r.boundingSphere),Hu.applyMatrix4(c),Ds.copy(t.ray).recast(t.near),!(Hu.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Hu,r_)===null||Ds.origin.distanceToSquared(r_)>(t.far-t.near)**2))&&(a_.copy(c).invert(),Ds.copy(t.ray).applyMatrix4(a_),!(r.boundingBox!==null&&Ds.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,Ds)))}_computeIntersections(t,i,r){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,x=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const S=x[E],_=h[S.materialIndex],P=Math.max(S.start,M.start),O=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let D=P,W=O;D<W;D+=3){const N=d.getX(D),U=d.getX(D+1),G=d.getX(D+2);l=qu(this,_,t,r,m,v,g,N,U,G),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let S=E,_=A;S<_;S+=3){const P=d.getX(S),O=d.getX(S+1),D=d.getX(S+2);l=qu(this,h,t,r,m,v,g,P,O,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const S=x[E],_=h[S.materialIndex],P=Math.max(S.start,M.start),O=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let D=P,W=O;D<W;D+=3){const N=D,U=D+1,G=D+2;l=qu(this,_,t,r,m,v,g,N,U,G),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let S=E,_=A;S<_;S+=3){const P=S,O=S+1,D=S+2;l=qu(this,h,t,r,m,v,g,P,O,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function m1(s,t,i,r,l,c,h,d){let p;if(t.side===ai?p=r.intersectTriangle(h,c,l,!0,d):p=r.intersectTriangle(l,c,h,t.side===Nr,d),p===null)return null;Xu.copy(d),Xu.applyMatrix4(s.matrixWorld);const m=i.ray.origin.distanceTo(Xu);return m<i.near||m>i.far?null:{distance:m,point:Xu.clone(),object:s}}function qu(s,t,i,r,l,c,h,d,p,m){s.getVertexPosition(d,Gu),s.getVertexPosition(p,Vu),s.getVertexPosition(m,ku);const v=m1(s,t,i,r,Gu,Vu,ku,s_);if(v){const g=new k;va.getBarycoord(s_,Gu,Vu,ku,g),l&&(v.uv=va.getInterpolatedAttribute(l,d,p,m,g,new Ue)),c&&(v.uv1=va.getInterpolatedAttribute(c,d,p,m,g,new Ue)),h&&(v.normal=va.getInterpolatedAttribute(h,d,p,m,g,new k),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new k,materialIndex:0};va.getNormal(Gu,Vu,ku,x.normal),v.face=x,v.barycoord=g}return v}class bc extends ki{constructor(t=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],v=[],g=[];let x=0,M=0;E("z","y","x",-1,-1,r,i,t,h,c,0),E("z","y","x",1,-1,r,i,-t,h,c,1),E("x","z","y",1,1,t,r,i,l,h,2),E("x","z","y",1,-1,t,r,-i,l,h,3),E("x","y","z",1,-1,t,i,r,l,c,4),E("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new pi(m,3)),this.setAttribute("normal",new pi(v,3)),this.setAttribute("uv",new pi(g,2));function E(A,S,_,P,O,D,W,N,U,G,C){const w=D/U,H=W/G,B=D/2,Z=W/2,ft=N/2,gt=U+1,I=G+1;let Y=0,$=0;const St=new k;for(let Tt=0;Tt<I;Tt++){const z=Tt*H-Z;for(let rt=0;rt<gt;rt++){const yt=rt*w-B;St[A]=yt*P,St[S]=z*O,St[_]=ft,m.push(St.x,St.y,St.z),St[A]=0,St[S]=0,St[_]=N>0?1:-1,v.push(St.x,St.y,St.z),g.push(rt/U),g.push(1-Tt/G),Y+=1}}for(let Tt=0;Tt<G;Tt++)for(let z=0;z<U;z++){const rt=x+z+gt*Tt,yt=x+z+gt*(Tt+1),Q=x+(z+1)+gt*(Tt+1),ht=x+(z+1)+gt*Tt;p.push(rt,yt,ht),p.push(yt,Q,ht),$+=6}d.addGroup(M,$,C),M+=$,x+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rl(s){const t={};for(const i in s){t[i]={};for(const r in s[i]){const l=s[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone():Array.isArray(l)?t[i][r]=l.slice():t[i][r]=l}}return t}function wi(s){const t={};for(let i=0;i<s.length;i++){const r=rl(s[i]);for(const l in r)t[l]=r[l]}return t}function g1(s){const t=[];for(let i=0;i<s.length;i++)t.push(s[i].clone());return t}function Ux(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}const v1={clone:rl,merge:wi};var _1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends hl{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rl(t.uniforms),this.uniformsGroups=g1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Nx extends Di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wn,this.projectionMatrix=new wn,this.projectionMatrixInverse=new wn,this.coordinateSystem=Rr}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new k,o_=new Ue,l_=new Ue;class ga extends Nx{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,i){return this.getViewBounds(t,o_,l_),i.subVectors(l_,o_)}setViewOffset(t,i,r,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(vc*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*r/m,l*=h.width/p,r*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Bo=-90,Fo=1;class y1 extends Di{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ga(Bo,Fo,t,i);l.layers=this.layers,this.add(l);const c=new ga(Bo,Fo,t,i);c.layers=this.layers,this.add(c);const h=new ga(Bo,Fo,t,i);h.layers=this.layers,this.add(h);const d=new ga(Bo,Fo,t,i);d.layers=this.layers,this.add(d);const p=new ga(Bo,Fo,t,i);p.layers=this.layers,this.add(p);const m=new ga(Bo,Fo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===Rr)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===cf)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,v]=this.children,g=t.getRenderTarget(),x=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,l),t.render(i,c),t.setRenderTarget(r,1,l),t.render(i,h),t.setRenderTarget(r,2,l),t.render(i,d),t.setRenderTarget(r,3,l),t.render(i,p),t.setRenderTarget(r,4,l),t.render(i,m),r.texture.generateMipmaps=A,t.setRenderTarget(r,5,l),t.render(i,v),t.setRenderTarget(g,x,M),t.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Lx extends mi{constructor(t,i,r,l,c,h,d,p,m,v){t=t!==void 0?t:[],i=i!==void 0?i:el,super(t,i,r,l,c,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class S1 extends Or{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new Lx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Vi}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new bc(5,5,5),c=new qn({name:"CubemapFromEquirect",uniforms:rl(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ai,blending:fs});c.uniforms.tEquirect.value=i;const h=new Yn(l,c),d=i.minFilter;return i.minFilter===wr&&(i.minFilter=Vi),new y1(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,r,l){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,r,l);t.setRenderTarget(c)}}const Od=new k,M1=new k,E1=new Ee;class br{constructor(t=new k(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=Od.subVectors(r,i).cross(M1.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const r=t.delta(Od),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(r,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||E1.getNormalMatrix(t),l=this.coplanarPoint(Od).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Us=new fl,Yu=new k;class Ox{constructor(t=new br,i=new br,r=new br,l=new br,c=new br,h=new br){this.planes=[t,i,r,l,c,h]}set(t,i,r,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=Rr){const r=this.planes,l=t.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],v=l[5],g=l[6],x=l[7],M=l[8],E=l[9],A=l[10],S=l[11],_=l[12],P=l[13],O=l[14],D=l[15];if(r[0].setComponents(p-c,x-m,S-M,D-_).normalize(),r[1].setComponents(p+c,x+m,S+M,D+_).normalize(),r[2].setComponents(p+h,x+v,S+E,D+P).normalize(),r[3].setComponents(p-h,x-v,S-E,D-P).normalize(),r[4].setComponents(p-d,x-g,S-A,D-O).normalize(),i===Rr)r[5].setComponents(p+d,x+g,S+A,D+O).normalize();else if(i===cf)r[5].setComponents(d,g,A,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Yu.x=l.normal.x>0?t.max.x:t.min.x,Yu.y=l.normal.y>0?t.max.y:t.min.y,Yu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Yu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zx(){let s=null,t=!1,i=null,r=null;function l(c,h){i(c,h),r=s.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(r=s.requestAnimationFrame(l),t=!0)},stop:function(){s.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){s=c}}}function b1(s){const t=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,x=s.createBuffer();s.bindBuffer(p,x),s.bufferData(p,m,v),d.onUploadCallback();let M;if(m instanceof Float32Array)M=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=s.SHORT;else if(m instanceof Uint32Array)M=s.UNSIGNED_INT;else if(m instanceof Int32Array)M=s.INT;else if(m instanceof Int8Array)M=s.BYTE;else if(m instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,p,m){const v=p.array,g=p.updateRanges;if(s.bindBuffer(m,d),g.length===0)s.bufferSubData(m,0,v);else{g.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<g.length;M++){const E=g[x],A=g[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++x,g[x]=A)}g.length=x+1;for(let M=0,E=g.length;M<E;M++){const A=g[M];s.bufferSubData(m,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(s.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}class sl extends ki{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(r),p=Math.floor(l),m=d+1,v=p+1,g=t/d,x=i/p,M=[],E=[],A=[],S=[];for(let _=0;_<v;_++){const P=_*x-h;for(let O=0;O<m;O++){const D=O*g-c;E.push(D,-P,0),A.push(0,0,1),S.push(O/d),S.push(1-_/p)}}for(let _=0;_<p;_++)for(let P=0;P<d;P++){const O=P+m*_,D=P+m*(_+1),W=P+1+m*(_+1),N=P+1+m*_;M.push(O,D,N),M.push(D,W,N)}this.setIndex(M),this.setAttribute("position",new pi(E,3)),this.setAttribute("normal",new pi(A,3)),this.setAttribute("uv",new pi(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.width,t.height,t.widthSegments,t.heightSegments)}}var T1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,w1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,N1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,O1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,F1=`#ifdef USE_BUMPMAP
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
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j1=`#define PI 3.141592653589793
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
} // validated`,Z1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K1=`vec3 transformedNormal = objectNormal;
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
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eE="gl_FragColor = linearToOutputTexel( gl_FragColor );",nE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iE=`#ifdef USE_ENVMAP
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
#endif`,aE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rE=`#ifdef USE_ENVMAP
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
#endif`,sE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oE=`#ifdef USE_ENVMAP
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
#endif`,lE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hE=`#ifdef USE_GRADIENTMAP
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
}`,dE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gE=`uniform bool receiveShadow;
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
#endif`,vE=`#ifdef USE_ENVMAP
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
#endif`,_E=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,SE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ME=`PhysicalMaterial material;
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
#endif`,EE=`struct PhysicalMaterial {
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
}`,bE=`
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
#endif`,TE=`#if defined( RE_IndirectDiffuse )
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
#endif`,AE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,LE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,OE=`#if defined( USE_POINTS_UV )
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
#endif`,zE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,FE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HE=`#ifdef USE_MORPHTARGETS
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
#endif`,GE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,WE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,YE=`#ifdef USE_NORMALMAP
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
#endif`,jE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$E=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ab=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cb=`float getShadowMask() {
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
}`,ub=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fb=`#ifdef USE_SKINNING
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
#endif`,hb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,db=`#ifdef USE_SKINNING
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
#endif`,pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_b=`#ifdef USE_TRANSMISSION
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
#endif`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tb=`uniform sampler2D t2D;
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`#include <common>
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
}`,Ub=`#if DEPTH_PACKING == 3200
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
}`,Nb=`#define DISTANCE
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
}`,Lb=`#define DISTANCE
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`uniform float scale;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Bb=`#include <common>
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Hb=`#define LAMBERT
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
}`,Gb=`#define LAMBERT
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
}`,Vb=`#define MATCAP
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
}`,kb=`#define MATCAP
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
}`,Wb=`#define NORMAL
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
}`,Xb=`#define NORMAL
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
}`,qb=`#define PHONG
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
}`,Yb=`#define PHONG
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
}`,jb=`#define STANDARD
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
}`,Zb=`#define STANDARD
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
}`,Kb=`#define TOON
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
}`,Qb=`#define TOON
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
}`,Jb=`uniform float size;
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
}`,$b=`uniform vec3 diffuse;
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
}`,tT=`#include <common>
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
}`,eT=`uniform vec3 color;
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
}`,nT=`uniform float rotation;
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
}`,iT=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:T1,alphahash_pars_fragment:A1,alphamap_fragment:w1,alphamap_pars_fragment:R1,alphatest_fragment:C1,alphatest_pars_fragment:D1,aomap_fragment:U1,aomap_pars_fragment:N1,batching_pars_vertex:L1,batching_vertex:O1,begin_vertex:z1,beginnormal_vertex:P1,bsdfs:I1,iridescence_fragment:B1,bumpmap_pars_fragment:F1,clipping_planes_fragment:H1,clipping_planes_pars_fragment:G1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:k1,color_fragment:W1,color_pars_fragment:X1,color_pars_vertex:q1,color_vertex:Y1,common:j1,cube_uv_reflection_fragment:Z1,defaultnormal_vertex:K1,displacementmap_pars_vertex:Q1,displacementmap_vertex:J1,emissivemap_fragment:$1,emissivemap_pars_fragment:tE,colorspace_fragment:eE,colorspace_pars_fragment:nE,envmap_fragment:iE,envmap_common_pars_fragment:aE,envmap_pars_fragment:rE,envmap_pars_vertex:sE,envmap_physical_pars_fragment:vE,envmap_vertex:oE,fog_vertex:lE,fog_pars_vertex:cE,fog_fragment:uE,fog_pars_fragment:fE,gradientmap_pars_fragment:hE,lightmap_pars_fragment:dE,lights_lambert_fragment:pE,lights_lambert_pars_fragment:mE,lights_pars_begin:gE,lights_toon_fragment:_E,lights_toon_pars_fragment:xE,lights_phong_fragment:yE,lights_phong_pars_fragment:SE,lights_physical_fragment:ME,lights_physical_pars_fragment:EE,lights_fragment_begin:bE,lights_fragment_maps:TE,lights_fragment_end:AE,logdepthbuf_fragment:wE,logdepthbuf_pars_fragment:RE,logdepthbuf_pars_vertex:CE,logdepthbuf_vertex:DE,map_fragment:UE,map_pars_fragment:NE,map_particle_fragment:LE,map_particle_pars_fragment:OE,metalnessmap_fragment:zE,metalnessmap_pars_fragment:PE,morphinstance_vertex:IE,morphcolor_vertex:BE,morphnormal_vertex:FE,morphtarget_pars_vertex:HE,morphtarget_vertex:GE,normal_fragment_begin:VE,normal_fragment_maps:kE,normal_pars_fragment:WE,normal_pars_vertex:XE,normal_vertex:qE,normalmap_pars_fragment:YE,clearcoat_normal_fragment_begin:jE,clearcoat_normal_fragment_maps:ZE,clearcoat_pars_fragment:KE,iridescence_pars_fragment:QE,opaque_fragment:JE,packing:$E,premultiplied_alpha_fragment:tb,project_vertex:eb,dithering_fragment:nb,dithering_pars_fragment:ib,roughnessmap_fragment:ab,roughnessmap_pars_fragment:rb,shadowmap_pars_fragment:sb,shadowmap_pars_vertex:ob,shadowmap_vertex:lb,shadowmask_pars_fragment:cb,skinbase_vertex:ub,skinning_pars_vertex:fb,skinning_vertex:hb,skinnormal_vertex:db,specularmap_fragment:pb,specularmap_pars_fragment:mb,tonemapping_fragment:gb,tonemapping_pars_fragment:vb,transmission_fragment:_b,transmission_pars_fragment:xb,uv_pars_fragment:yb,uv_pars_vertex:Sb,uv_vertex:Mb,worldpos_vertex:Eb,background_vert:bb,background_frag:Tb,backgroundCube_vert:Ab,backgroundCube_frag:wb,cube_vert:Rb,cube_frag:Cb,depth_vert:Db,depth_frag:Ub,distanceRGBA_vert:Nb,distanceRGBA_frag:Lb,equirect_vert:Ob,equirect_frag:zb,linedashed_vert:Pb,linedashed_frag:Ib,meshbasic_vert:Bb,meshbasic_frag:Fb,meshlambert_vert:Hb,meshlambert_frag:Gb,meshmatcap_vert:Vb,meshmatcap_frag:kb,meshnormal_vert:Wb,meshnormal_frag:Xb,meshphong_vert:qb,meshphong_frag:Yb,meshphysical_vert:jb,meshphysical_frag:Zb,meshtoon_vert:Kb,meshtoon_frag:Qb,points_vert:Jb,points_frag:$b,shadow_vert:tT,shadow_frag:eT,sprite_vert:nT,sprite_frag:iT},Ft={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},qa={basic:{uniforms:wi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:wi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new De(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:wi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:wi([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:wi([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new De(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:wi([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:wi([Ft.points,Ft.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:wi([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:wi([Ft.common,Ft.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:wi([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:wi([Ft.sprite,Ft.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:wi([Ft.common,Ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:wi([Ft.lights,Ft.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};qa.physical={uniforms:wi([qa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};const ju={r:0,b:0,g:0},Ns=new zr,aT=new wn;function rT(s,t,i,r,l,c,h){const d=new De(0);let p=c===!0?0:1,m,v,g=null,x=0,M=null;function E(P){let O=P.isScene===!0?P.background:null;return O&&O.isTexture&&(O=(P.backgroundBlurriness>0?i:t).get(O)),O}function A(P){let O=!1;const D=E(P);D===null?_(d,p):D&&D.isColor&&(_(D,1),O=!0);const W=s.xr.getEnvironmentBlendMode();W==="additive"?r.buffers.color.setClear(0,0,0,1,h):W==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(s.autoClear||O)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(P,O){const D=E(O);D&&(D.isCubeTexture||D.mapping===ff)?(v===void 0&&(v=new Yn(new bc(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:rl(qa.backgroundCube.uniforms),vertexShader:qa.backgroundCube.vertexShader,fragmentShader:qa.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(W,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Ns.copy(O.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),v.material.uniforms.envMap.value=D,v.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(aT.makeRotationFromEuler(Ns)),v.material.toneMapped=Ge.getTransfer(D.colorSpace)!==cn,(g!==D||x!==D.version||M!==s.toneMapping)&&(v.material.needsUpdate=!0,g=D,x=D.version,M=s.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new Yn(new sl(2,2),new qn({name:"BackgroundMaterial",uniforms:rl(qa.background.uniforms),vertexShader:qa.background.vertexShader,fragmentShader:qa.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=Ge.getTransfer(D.colorSpace)!==cn,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(g!==D||x!==D.version||M!==s.toneMapping)&&(m.material.needsUpdate=!0,g=D,x=D.version,M=s.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function _(P,O){P.getRGB(ju,Ux(s)),r.buffers.color.setClear(ju.r,ju.g,ju.b,O,h)}return{getClearColor:function(){return d},setClearColor:function(P,O=1){d.set(P),p=O,_(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,_(d,p)},render:A,addToRenderList:S}}function sT(s,t){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=x(null);let c=l,h=!1;function d(w,H,B,Z,ft){let gt=!1;const I=g(Z,B,H);c!==I&&(c=I,m(c.object)),gt=M(w,Z,B,ft),gt&&E(w,Z,B,ft),ft!==null&&t.update(ft,s.ELEMENT_ARRAY_BUFFER),(gt||h)&&(h=!1,D(w,H,B,Z),ft!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(ft).buffer))}function p(){return s.createVertexArray()}function m(w){return s.bindVertexArray(w)}function v(w){return s.deleteVertexArray(w)}function g(w,H,B){const Z=B.wireframe===!0;let ft=r[w.id];ft===void 0&&(ft={},r[w.id]=ft);let gt=ft[H.id];gt===void 0&&(gt={},ft[H.id]=gt);let I=gt[Z];return I===void 0&&(I=x(p()),gt[Z]=I),I}function x(w){const H=[],B=[],Z=[];for(let ft=0;ft<i;ft++)H[ft]=0,B[ft]=0,Z[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:Z,object:w,attributes:{},index:null}}function M(w,H,B,Z){const ft=c.attributes,gt=H.attributes;let I=0;const Y=B.getAttributes();for(const $ in Y)if(Y[$].location>=0){const Tt=ft[$];let z=gt[$];if(z===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),Tt===void 0||Tt.attribute!==z||z&&Tt.data!==z.data)return!0;I++}return c.attributesNum!==I||c.index!==Z}function E(w,H,B,Z){const ft={},gt=H.attributes;let I=0;const Y=B.getAttributes();for(const $ in Y)if(Y[$].location>=0){let Tt=gt[$];Tt===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor));const z={};z.attribute=Tt,Tt&&Tt.data&&(z.data=Tt.data),ft[$]=z,I++}c.attributes=ft,c.attributesNum=I,c.index=Z}function A(){const w=c.newAttributes;for(let H=0,B=w.length;H<B;H++)w[H]=0}function S(w){_(w,0)}function _(w,H){const B=c.newAttributes,Z=c.enabledAttributes,ft=c.attributeDivisors;B[w]=1,Z[w]===0&&(s.enableVertexAttribArray(w),Z[w]=1),ft[w]!==H&&(s.vertexAttribDivisor(w,H),ft[w]=H)}function P(){const w=c.newAttributes,H=c.enabledAttributes;for(let B=0,Z=H.length;B<Z;B++)H[B]!==w[B]&&(s.disableVertexAttribArray(B),H[B]=0)}function O(w,H,B,Z,ft,gt,I){I===!0?s.vertexAttribIPointer(w,H,B,ft,gt):s.vertexAttribPointer(w,H,B,Z,ft,gt)}function D(w,H,B,Z){A();const ft=Z.attributes,gt=B.getAttributes(),I=H.defaultAttributeValues;for(const Y in gt){const $=gt[Y];if($.location>=0){let St=ft[Y];if(St===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){const Tt=St.normalized,z=St.itemSize,rt=t.get(St);if(rt===void 0)continue;const yt=rt.buffer,Q=rt.type,ht=rt.bytesPerElement,Et=Q===s.INT||Q===s.UNSIGNED_INT||St.gpuType===kp;if(St.isInterleavedBufferAttribute){const pt=St.data,Ht=pt.stride,Wt=St.offset;if(pt.isInstancedInterleavedBuffer){for(let de=0;de<$.locationSize;de++)_($.location+de,pt.meshPerAttribute);w.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let de=0;de<$.locationSize;de++)S($.location+de);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let de=0;de<$.locationSize;de++)O($.location+de,z/$.locationSize,Q,Tt,Ht*ht,(Wt+z/$.locationSize*de)*ht,Et)}else{if(St.isInstancedBufferAttribute){for(let pt=0;pt<$.locationSize;pt++)_($.location+pt,St.meshPerAttribute);w.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let pt=0;pt<$.locationSize;pt++)S($.location+pt);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let pt=0;pt<$.locationSize;pt++)O($.location+pt,z/$.locationSize,Q,Tt,z*ht,z/$.locationSize*pt*ht,Et)}}else if(I!==void 0){const Tt=I[Y];if(Tt!==void 0)switch(Tt.length){case 2:s.vertexAttrib2fv($.location,Tt);break;case 3:s.vertexAttrib3fv($.location,Tt);break;case 4:s.vertexAttrib4fv($.location,Tt);break;default:s.vertexAttrib1fv($.location,Tt)}}}}P()}function W(){G();for(const w in r){const H=r[w];for(const B in H){const Z=H[B];for(const ft in Z)v(Z[ft].object),delete Z[ft];delete H[B]}delete r[w]}}function N(w){if(r[w.id]===void 0)return;const H=r[w.id];for(const B in H){const Z=H[B];for(const ft in Z)v(Z[ft].object),delete Z[ft];delete H[B]}delete r[w.id]}function U(w){for(const H in r){const B=r[H];if(B[w.id]===void 0)continue;const Z=B[w.id];for(const ft in Z)v(Z[ft].object),delete Z[ft];delete B[w.id]}}function G(){C(),h=!0,c!==l&&(c=l,m(c.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:C,dispose:W,releaseStatesOfGeometry:N,releaseStatesOfProgram:U,initAttributes:A,enableAttribute:S,disableUnusedAttributes:P}}function oT(s,t,i){let r;function l(m){r=m}function c(m,v){s.drawArrays(r,m,v),i.update(v,r,1)}function h(m,v,g){g!==0&&(s.drawArraysInstanced(r,m,v,g),i.update(v,r,g))}function d(m,v,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,g);let M=0;for(let E=0;E<g;E++)M+=v[E];i.update(M,r,1)}function p(m,v,g,x){if(g===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<m.length;E++)h(m[E],v[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,v,0,x,0,g);let E=0;for(let A=0;A<g;A++)E+=v[A]*x[A];i.update(E,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function lT(s,t,i,r){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");l=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(U){return!(U!==na&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(U){const G=U===ll&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Lr&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ja&&!G)}function p(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),O=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),W=E>0,N=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:P,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:W,maxSamples:N}}function cT(s){const t=this;let i=null,r=0,l=!1,c=!1;const h=new br,d=new Ee,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const M=g.length!==0||x||r!==0||l;return l=x,r=g.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=v(g,x,0)},this.setState=function(g,x,M){const E=g.clippingPlanes,A=g.clipIntersection,S=g.clipShadows,_=s.get(g);if(!l||E===null||E.length===0||c&&!S)c?v(null):m();else{const P=c?0:r,O=P*4;let D=_.clippingState||null;p.value=D,D=v(E,x,O,M);for(let W=0;W!==O;++W)D[W]=i[W];_.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function v(g,x,M,E){const A=g!==null?g.length:0;let S=null;if(A!==0){if(S=p.value,E!==!0||S===null){const _=M+A*4,P=x.matrixWorldInverse;d.getNormalMatrix(P),(S===null||S.length<_)&&(S=new Float32Array(_));for(let O=0,D=M;O!==A;++O,D+=4)h.copy(g[O]).applyMatrix4(P,d),h.normal.toArray(S,D),S[D+3]=h.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,S}}function uT(s){let t=new WeakMap;function i(h,d){return d===rp?h.mapping=el:d===sp&&(h.mapping=nl),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===rp||d===sp)if(t.has(h)){const p=t.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new S1(p.height);return m.fromEquirectangularTexture(s,h),t.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:r,dispose:c}}class fT extends Nx{constructor(t=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,h=r+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const jo=4,c_=[.125,.215,.35,.446,.526,.582],Hs=20,zd=new fT,u_=new De;let Pd=null,Id=0,Bd=0,Fd=!1;const Is=(1+Math.sqrt(5))/2,Ho=1/Is,f_=[new k(-Is,Ho,0),new k(Is,Ho,0),new k(-Ho,0,Is),new k(Ho,0,Is),new k(0,Is,-Ho),new k(0,Is,Ho),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class h_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,r=.1,l=100){Pd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,r,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pd,Id,Bd),this._renderer.xr.enabled=Fd,t.scissorTest=!1,Zu(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===el||t.mapping===nl?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:ll,format:na,colorSpace:cl,depthBuffer:!1},l=d_(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=d_(t,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hT(c)),this._blurMaterial=dT(c,t,i)}return l}_compileMaterial(t){const i=new Yn(this._lodPlanes[0],t);this._renderer.compile(i,zd)}_sceneToCubeUV(t,i,r,l){const d=new ga(90,1,i,r),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,x=v.toneMapping;v.getClearColor(u_),v.toneMapping=Cr,v.autoClear=!1;const M=new Rx({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),E=new Yn(new bc,M);let A=!1;const S=t.background;S?S.isColor&&(M.color.copy(S),t.background=null,A=!0):(M.color.copy(u_),A=!0);for(let _=0;_<6;_++){const P=_%3;P===0?(d.up.set(0,p[_],0),d.lookAt(m[_],0,0)):P===1?(d.up.set(0,0,p[_]),d.lookAt(0,m[_],0)):(d.up.set(0,p[_],0),d.lookAt(0,0,m[_]));const O=this._cubeSize;Zu(l,P*O,_>2?O:0,O,O),v.setRenderTarget(l),A&&v.render(E,d),v.render(t,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=x,v.autoClear=g,t.background=S}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===el||t.mapping===nl;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=m_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=p_());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Yn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;Zu(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,zd)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=f_[(l-c-1)%f_.length];this._blur(t,c-1,c,h,d)}i.autoClear=r}_blur(t,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,r,l,"latitudinal",c),this._halfBlur(h,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new Yn(this._lodPlanes[l],m),x=m.uniforms,M=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Hs-1),A=c/E,S=isFinite(c)?1+Math.floor(v*A):Hs;S>Hs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Hs}`);const _=[];let P=0;for(let U=0;U<Hs;++U){const G=U/A,C=Math.exp(-G*G/2);_.push(C),U===0?P+=C:U<S&&(P+=2*C)}for(let U=0;U<_.length;U++)_[U]=_[U]/P;x.envMap.value=t.texture,x.samples.value=S,x.weights.value=_,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:O}=this;x.dTheta.value=E,x.mipInt.value=O-r;const D=this._sizeLods[l],W=3*D*(l>O-jo?l-O+jo:0),N=4*(this._cubeSize-D);Zu(i,W,N,3*D,2*D),p.setRenderTarget(i),p.render(g,zd)}}function hT(s){const t=[],i=[],r=[];let l=s;const c=s-jo+1+c_.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>s-jo?p=c_[h-s+jo-1]:h===0&&(p=0),r.push(p);const m=1/(d-2),v=-m,g=1+m,x=[v,v,g,v,g,g,v,v,g,g,v,g],M=6,E=6,A=3,S=2,_=1,P=new Float32Array(A*E*M),O=new Float32Array(S*E*M),D=new Float32Array(_*E*M);for(let N=0;N<M;N++){const U=N%3*2/3-1,G=N>2?0:-1,C=[U,G,0,U+2/3,G,0,U+2/3,G+1,0,U,G,0,U+2/3,G+1,0,U,G+1,0];P.set(C,A*E*N),O.set(x,S*E*N);const w=[N,N,N,N,N,N];D.set(w,_*E*N)}const W=new ki;W.setAttribute("position",new Ei(P,A)),W.setAttribute("uv",new Ei(O,S)),W.setAttribute("faceIndex",new Ei(D,_)),t.push(W),l>jo&&l--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function d_(s,t,i){const r=new Or(s,t,i);return r.texture.mapping=ff,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Zu(s,t,i,r,l){s.viewport.set(t,i,r,l),s.scissor.set(t,i,r,l)}function dT(s,t,i){const r=new Float32Array(Hs),l=new k(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Jp(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function p_(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jp(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function m_(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Jp(){return`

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
	`}function pT(s){let t=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,m=p===rp||p===sp,v=p===el||p===nl;if(m||v){let g=t.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new h_(s)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return m&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new h_(s)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function mT(s){const t={};function i(r){if(t[r]!==void 0)return t[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&pc("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function gT(s,t,i,r){const l={},c=new WeakMap;function h(g){const x=g.target;x.index!==null&&t.remove(x.index);for(const E in x.attributes)t.remove(x.attributes[E]);for(const E in x.morphAttributes){const A=x.morphAttributes[E];for(let S=0,_=A.length;S<_;S++)t.remove(A[S])}x.removeEventListener("dispose",h),delete l[x.id];const M=c.get(x);M&&(t.remove(M),c.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(g){const x=g.attributes;for(const E in x)t.update(x[E],s.ARRAY_BUFFER);const M=g.morphAttributes;for(const E in M){const A=M[E];for(let S=0,_=A.length;S<_;S++)t.update(A[S],s.ARRAY_BUFFER)}}function m(g){const x=[],M=g.index,E=g.attributes.position;let A=0;if(M!==null){const P=M.array;A=M.version;for(let O=0,D=P.length;O<D;O+=3){const W=P[O+0],N=P[O+1],U=P[O+2];x.push(W,N,N,U,U,W)}}else if(E!==void 0){const P=E.array;A=E.version;for(let O=0,D=P.length/3-1;O<D;O+=3){const W=O+0,N=O+1,U=O+2;x.push(W,N,N,U,U,W)}}else return;const S=new(bx(x)?Dx:Cx)(x,1);S.version=A;const _=c.get(g);_&&t.remove(_),c.set(g,S)}function v(g){const x=c.get(g);if(x){const M=g.index;M!==null&&x.version<M.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function vT(s,t,i){let r;function l(x){r=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function p(x,M){s.drawElements(r,M,c,x*h),i.update(M,r,1)}function m(x,M,E){E!==0&&(s.drawElementsInstanced(r,M,c,x*h,E),i.update(M,r,E))}function v(x,M,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,x,0,E);let S=0;for(let _=0;_<E;_++)S+=M[_];i.update(S,r,1)}function g(x,M,E,A){if(E===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<x.length;_++)m(x[_]/h,M[_],A[_]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,c,x,0,A,0,E);let _=0;for(let P=0;P<E;P++)_+=M[P]*A[P];i.update(_,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function _T(s){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case s.TRIANGLES:i.triangles+=d*(c/3);break;case s.LINES:i.lines+=d*(c/2);break;case s.LINE_STRIP:i.lines+=d*(c-1);break;case s.LINE_LOOP:i.lines+=d*c;break;case s.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function xT(s,t,i){const r=new WeakMap,l=new un;function c(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let x=r.get(d);if(x===void 0||x.count!==g){let w=function(){G.dispose(),r.delete(d),d.removeEventListener("dispose",w)};var M=w;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),A===!0&&(D=2),S===!0&&(D=3);let W=d.attributes.position.count*D,N=1;W>t.maxTextureSize&&(N=Math.ceil(W/t.maxTextureSize),W=t.maxTextureSize);const U=new Float32Array(W*N*4*g),G=new Ax(U,W,N,g);G.type=ja,G.needsUpdate=!0;const C=D*4;for(let H=0;H<g;H++){const B=_[H],Z=P[H],ft=O[H],gt=W*N*4*H;for(let I=0;I<B.count;I++){const Y=I*C;E===!0&&(l.fromBufferAttribute(B,I),U[gt+Y+0]=l.x,U[gt+Y+1]=l.y,U[gt+Y+2]=l.z,U[gt+Y+3]=0),A===!0&&(l.fromBufferAttribute(Z,I),U[gt+Y+4]=l.x,U[gt+Y+5]=l.y,U[gt+Y+6]=l.z,U[gt+Y+7]=0),S===!0&&(l.fromBufferAttribute(ft,I),U[gt+Y+8]=l.x,U[gt+Y+9]=l.y,U[gt+Y+10]=l.z,U[gt+Y+11]=ft.itemSize===4?l.w:1)}}x={count:g,texture:G,size:new Ue(W,N)},r.set(d,x),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",h.morphTexture,i);else{let E=0;for(let S=0;S<m.length;S++)E+=m[S];const A=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(s,"morphTargetBaseInfluence",A),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:c}}function yT(s,t,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,v=p.geometry,g=t.get(p,v);if(l.get(g)!==m&&(t.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return g}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}class Px extends mi{constructor(t,i,r,l,c,h,d,p,m,v=Qo){if(v!==Qo&&v!==al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===Qo&&(r=ks),r===void 0&&v===al&&(r=il),super(null,l,c,h,d,p,v,r,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:ia,this.minFilter=p!==void 0?p:ia,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Ix=new mi,g_=new Px(1,1),Bx=new Ax,Fx=new e1,Hx=new Lx,v_=[],__=[],x_=new Float32Array(16),y_=new Float32Array(9),S_=new Float32Array(4);function dl(s,t,i){const r=s[0];if(r<=0||r>0)return s;const l=t*i;let c=v_[l];if(c===void 0&&(c=new Float32Array(l),v_[l]=c),t!==0){r.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,s[h].toArray(c,d)}return c}function ri(s,t){if(s.length!==t.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==t[i])return!1;return!0}function si(s,t){for(let i=0,r=t.length;i<r;i++)s[i]=t[i]}function df(s,t){let i=__[t];i===void 0&&(i=new Int32Array(t),__[t]=i);for(let r=0;r!==t;++r)i[r]=s.allocateTextureUnit();return i}function ST(s,t){const i=this.cache;i[0]!==t&&(s.uniform1f(this.addr,t),i[0]=t)}function MT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ri(i,t))return;s.uniform2fv(this.addr,t),si(i,t)}}function ET(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ri(i,t))return;s.uniform3fv(this.addr,t),si(i,t)}}function bT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ri(i,t))return;s.uniform4fv(this.addr,t),si(i,t)}}function TT(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(ri(i,t))return;s.uniformMatrix2fv(this.addr,!1,t),si(i,t)}else{if(ri(i,r))return;S_.set(r),s.uniformMatrix2fv(this.addr,!1,S_),si(i,r)}}function AT(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(ri(i,t))return;s.uniformMatrix3fv(this.addr,!1,t),si(i,t)}else{if(ri(i,r))return;y_.set(r),s.uniformMatrix3fv(this.addr,!1,y_),si(i,r)}}function wT(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(ri(i,t))return;s.uniformMatrix4fv(this.addr,!1,t),si(i,t)}else{if(ri(i,r))return;x_.set(r),s.uniformMatrix4fv(this.addr,!1,x_),si(i,r)}}function RT(s,t){const i=this.cache;i[0]!==t&&(s.uniform1i(this.addr,t),i[0]=t)}function CT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ri(i,t))return;s.uniform2iv(this.addr,t),si(i,t)}}function DT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ri(i,t))return;s.uniform3iv(this.addr,t),si(i,t)}}function UT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ri(i,t))return;s.uniform4iv(this.addr,t),si(i,t)}}function NT(s,t){const i=this.cache;i[0]!==t&&(s.uniform1ui(this.addr,t),i[0]=t)}function LT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ri(i,t))return;s.uniform2uiv(this.addr,t),si(i,t)}}function OT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ri(i,t))return;s.uniform3uiv(this.addr,t),si(i,t)}}function zT(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ri(i,t))return;s.uniform4uiv(this.addr,t),si(i,t)}}function PT(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(g_.compareFunction=Ex,c=g_):c=Ix,i.setTexture2D(t||c,l)}function IT(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||Fx,l)}function BT(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||Hx,l)}function FT(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||Bx,l)}function HT(s){switch(s){case 5126:return ST;case 35664:return MT;case 35665:return ET;case 35666:return bT;case 35674:return TT;case 35675:return AT;case 35676:return wT;case 5124:case 35670:return RT;case 35667:case 35671:return CT;case 35668:case 35672:return DT;case 35669:case 35673:return UT;case 5125:return NT;case 36294:return LT;case 36295:return OT;case 36296:return zT;case 35678:case 36198:case 36298:case 36306:case 35682:return PT;case 35679:case 36299:case 36307:return IT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return FT}}function GT(s,t){s.uniform1fv(this.addr,t)}function VT(s,t){const i=dl(t,this.size,2);s.uniform2fv(this.addr,i)}function kT(s,t){const i=dl(t,this.size,3);s.uniform3fv(this.addr,i)}function WT(s,t){const i=dl(t,this.size,4);s.uniform4fv(this.addr,i)}function XT(s,t){const i=dl(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function qT(s,t){const i=dl(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function YT(s,t){const i=dl(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function jT(s,t){s.uniform1iv(this.addr,t)}function ZT(s,t){s.uniform2iv(this.addr,t)}function KT(s,t){s.uniform3iv(this.addr,t)}function QT(s,t){s.uniform4iv(this.addr,t)}function JT(s,t){s.uniform1uiv(this.addr,t)}function $T(s,t){s.uniform2uiv(this.addr,t)}function t2(s,t){s.uniform3uiv(this.addr,t)}function e2(s,t){s.uniform4uiv(this.addr,t)}function n2(s,t,i){const r=this.cache,l=t.length,c=df(i,l);ri(r,c)||(s.uniform1iv(this.addr,c),si(r,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||Ix,c[h])}function i2(s,t,i){const r=this.cache,l=t.length,c=df(i,l);ri(r,c)||(s.uniform1iv(this.addr,c),si(r,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||Fx,c[h])}function a2(s,t,i){const r=this.cache,l=t.length,c=df(i,l);ri(r,c)||(s.uniform1iv(this.addr,c),si(r,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||Hx,c[h])}function r2(s,t,i){const r=this.cache,l=t.length,c=df(i,l);ri(r,c)||(s.uniform1iv(this.addr,c),si(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||Bx,c[h])}function s2(s){switch(s){case 5126:return GT;case 35664:return VT;case 35665:return kT;case 35666:return WT;case 35674:return XT;case 35675:return qT;case 35676:return YT;case 5124:case 35670:return jT;case 35667:case 35671:return ZT;case 35668:case 35672:return KT;case 35669:case 35673:return QT;case 5125:return JT;case 36294:return $T;case 36295:return t2;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return r2}}class o2{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=HT(i.type)}}class l2{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=s2(i.type)}}class c2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],r)}}}const Hd=/(\w+)(\])?(\[|\.)?/g;function M_(s,t){s.seq.push(t),s.map[t.id]=t}function u2(s,t,i){const r=s.name,l=r.length;for(Hd.lastIndex=0;;){const c=Hd.exec(r),h=Hd.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){M_(i,m===void 0?new o2(d,s,t):new l2(d,s,t));break}else{let g=i.map[d];g===void 0&&(g=new c2(d),M_(i,g)),i=g}}}class lf{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);u2(c,h,this)}}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&r.push(h)}return r}}function E_(s,t,i){const r=s.createShader(t);return s.shaderSource(r,i),s.compileShader(r),r}const f2=37297;let h2=0;function d2(s,t){const i=s.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const b_=new Ee;function p2(s){Ge._getMatrix(b_,Ge.workingColorSpace,s);const t=`mat3( ${b_.elements.map(i=>i.toFixed(4))} )`;switch(Ge.getTransfer(s)){case hf:return[t,"LinearTransferOETF"];case cn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function T_(s,t,i){const r=s.getShaderParameter(t,s.COMPILE_STATUS),l=s.getShaderInfoLog(t).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+d2(s.getShaderSource(t),h)}else return l}function m2(s,t){const i=p2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function g2(s,t){let i;switch(t){case hM:i="Linear";break;case dM:i="Reinhard";break;case pM:i="Cineon";break;case mM:i="ACESFilmic";break;case vM:i="AgX";break;case _M:i="Neutral";break;case gM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ku=new k;function v2(){Ge.getLuminanceCoefficients(Ku);const s=Ku.x.toFixed(4),t=Ku.y.toFixed(4),i=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mc).join(`
`)}function x2(s){const t=[];for(const i in s){const r=s[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function y2(s,t){const i={},r=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=s.getActiveAttrib(t,l),h=c.name;let d=1;c.type===s.FLOAT_MAT2&&(d=2),c.type===s.FLOAT_MAT3&&(d=3),c.type===s.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:s.getAttribLocation(t,h),locationSize:d}}return i}function mc(s){return s!==""}function A_(s,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function w_(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const S2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zp(s){return s.replace(S2,E2)}const M2=new Map;function E2(s,t){let i=Te[t];if(i===void 0){const r=M2.get(t);if(r!==void 0)i=Te[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return zp(i)}const b2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R_(s){return s.replace(b2,T2)}function T2(s,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function C_(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function A2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ux?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===XS?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Er&&(t="SHADOWMAP_TYPE_VSM"),t}function w2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case el:case nl:t="ENVMAP_TYPE_CUBE";break;case ff:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R2(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case nl:t="ENVMAP_MODE_REFRACTION";break}return t}function C2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fx:t="ENVMAP_BLENDING_MULTIPLY";break;case uM:t="ENVMAP_BLENDING_MIX";break;case fM:t="ENVMAP_BLENDING_ADD";break}return t}function D2(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function U2(s,t,i,r){const l=s.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=A2(i),m=w2(i),v=R2(i),g=C2(i),x=D2(i),M=_2(i),E=x2(c),A=l.createProgram();let S,_,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(mc).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(mc).join(`
`),_.length>0&&(_+=`
`)):(S=[C_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mc).join(`
`),_=[C_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Cr?"#define TONE_MAPPING":"",i.toneMapping!==Cr?Te.tonemapping_pars_fragment:"",i.toneMapping!==Cr?g2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,m2("linearToOutputTexel",i.outputColorSpace),v2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(mc).join(`
`)),h=zp(h),h=A_(h,i),h=w_(h,i),d=zp(d),d=A_(d,i),d=w_(d,i),h=R_(h),d=R_(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",i.glslVersion===Gv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Gv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const O=P+S+h,D=P+_+d,W=E_(l,l.VERTEX_SHADER,O),N=E_(l,l.FRAGMENT_SHADER,D);l.attachShader(A,W),l.attachShader(A,N),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function U(H){if(s.debug.checkShaderErrors){const B=l.getProgramInfoLog(A).trim(),Z=l.getShaderInfoLog(W).trim(),ft=l.getShaderInfoLog(N).trim();let gt=!0,I=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(gt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,A,W,N);else{const Y=T_(l,W,"vertex"),$=T_(l,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+B+`
`+Y+`
`+$)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(Z===""||ft==="")&&(I=!1);I&&(H.diagnostics={runnable:gt,programLog:B,vertexShader:{log:Z,prefix:S},fragmentShader:{log:ft,prefix:_}})}l.deleteShader(W),l.deleteShader(N),G=new lf(l,A),C=y2(l,A)}let G;this.getUniforms=function(){return G===void 0&&U(this),G};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(A,f2)),w},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=h2++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=W,this.fragmentShader=N,this}let N2=0;class L2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new O2(t),i.set(t,r)),r}}class O2{constructor(t){this.id=N2++,this.code=t,this.usedTimes=0}}function z2(s,t,i,r,l,c,h){const d=new Qp,p=new L2,m=new Set,v=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(C){return m.add(C),C===0?"uv":`uv${C}`}function S(C,w,H,B,Z){const ft=B.fog,gt=Z.geometry,I=C.isMeshStandardMaterial?B.environment:null,Y=(C.isMeshStandardMaterial?i:t).get(C.envMap||I),$=Y&&Y.mapping===ff?Y.image.height:null,St=E[C.type];C.precision!==null&&(M=l.getMaxPrecision(C.precision),M!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",M,"instead."));const Tt=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,z=Tt!==void 0?Tt.length:0;let rt=0;gt.morphAttributes.position!==void 0&&(rt=1),gt.morphAttributes.normal!==void 0&&(rt=2),gt.morphAttributes.color!==void 0&&(rt=3);let yt,Q,ht,Et;if(St){const ze=qa[St];yt=ze.vertexShader,Q=ze.fragmentShader}else yt=C.vertexShader,Q=C.fragmentShader,p.update(C),ht=p.getVertexShaderID(C),Et=p.getFragmentShaderID(C);const pt=s.getRenderTarget(),Ht=s.state.buffers.depth.getReversed(),Wt=Z.isInstancedMesh===!0,de=Z.isBatchedMesh===!0,Ve=!!C.map,pe=!!C.matcap,Ye=!!Y,K=!!C.aoMap,jn=!!C.lightMap,Se=!!C.bumpMap,Ae=!!C.normalMap,te=!!C.displacementMap,Fe=!!C.emissiveMap,Jt=!!C.metalnessMap,L=!!C.roughnessMap,T=C.anisotropy>0,at=C.clearcoat>0,mt=C.dispersion>0,Mt=C.iridescence>0,et=C.sheen>0,Kt=C.transmission>0,Dt=T&&!!C.anisotropyMap,Vt=at&&!!C.clearcoatMap,ve=at&&!!C.clearcoatNormalMap,bt=at&&!!C.clearcoatRoughnessMap,Gt=Mt&&!!C.iridescenceMap,$t=Mt&&!!C.iridescenceThicknessMap,Zt=et&&!!C.sheenColorMap,It=et&&!!C.sheenRoughnessMap,ce=!!C.specularMap,me=!!C.specularColorMap,Ke=!!C.specularIntensityMap,q=Kt&&!!C.transmissionMap,Nt=Kt&&!!C.thicknessMap,ut=!!C.gradientMap,xt=!!C.alphaMap,Lt=C.alphaTest>0,zt=!!C.alphaHash,he=!!C.extensions;let pn=Cr;C.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(pn=s.toneMapping);const mn={shaderID:St,shaderType:C.type,shaderName:C.name,vertexShader:yt,fragmentShader:Q,defines:C.defines,customVertexShaderID:ht,customFragmentShaderID:Et,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:M,batching:de,batchingColor:de&&Z._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&Z.instanceColor!==null,instancingMorph:Wt&&Z.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:pt===null?s.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:cl,alphaToCoverage:!!C.alphaToCoverage,map:Ve,matcap:pe,envMap:Ye,envMapMode:Ye&&Y.mapping,envMapCubeUVHeight:$,aoMap:K,lightMap:jn,bumpMap:Se,normalMap:Ae,displacementMap:x&&te,emissiveMap:Fe,normalMapObjectSpace:Ae&&C.normalMapType===EM,normalMapTangentSpace:Ae&&C.normalMapType===MM,metalnessMap:Jt,roughnessMap:L,anisotropy:T,anisotropyMap:Dt,clearcoat:at,clearcoatMap:Vt,clearcoatNormalMap:ve,clearcoatRoughnessMap:bt,dispersion:mt,iridescence:Mt,iridescenceMap:Gt,iridescenceThicknessMap:$t,sheen:et,sheenColorMap:Zt,sheenRoughnessMap:It,specularMap:ce,specularColorMap:me,specularIntensityMap:Ke,transmission:Kt,transmissionMap:q,thicknessMap:Nt,gradientMap:ut,opaque:C.transparent===!1&&C.blending===Ko&&C.alphaToCoverage===!1,alphaMap:xt,alphaTest:Lt,alphaHash:zt,combine:C.combine,mapUv:Ve&&A(C.map.channel),aoMapUv:K&&A(C.aoMap.channel),lightMapUv:jn&&A(C.lightMap.channel),bumpMapUv:Se&&A(C.bumpMap.channel),normalMapUv:Ae&&A(C.normalMap.channel),displacementMapUv:te&&A(C.displacementMap.channel),emissiveMapUv:Fe&&A(C.emissiveMap.channel),metalnessMapUv:Jt&&A(C.metalnessMap.channel),roughnessMapUv:L&&A(C.roughnessMap.channel),anisotropyMapUv:Dt&&A(C.anisotropyMap.channel),clearcoatMapUv:Vt&&A(C.clearcoatMap.channel),clearcoatNormalMapUv:ve&&A(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&A(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&A(C.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&A(C.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&A(C.sheenColorMap.channel),sheenRoughnessMapUv:It&&A(C.sheenRoughnessMap.channel),specularMapUv:ce&&A(C.specularMap.channel),specularColorMapUv:me&&A(C.specularColorMap.channel),specularIntensityMapUv:Ke&&A(C.specularIntensityMap.channel),transmissionMapUv:q&&A(C.transmissionMap.channel),thicknessMapUv:Nt&&A(C.thicknessMap.channel),alphaMapUv:xt&&A(C.alphaMap.channel),vertexTangents:!!gt.attributes.tangent&&(Ae||T),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!gt.attributes.uv&&(Ve||xt),fog:!!ft,useFog:C.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Ht,skinning:Z.isSkinnedMesh===!0,morphTargets:gt.morphAttributes.position!==void 0,morphNormals:gt.morphAttributes.normal!==void 0,morphColors:gt.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:pn,decodeVideoTexture:Ve&&C.map.isVideoTexture===!0&&Ge.getTransfer(C.map.colorSpace)===cn,decodeVideoTextureEmissive:Fe&&C.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(C.emissiveMap.colorSpace)===cn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ci,flipSided:C.side===ai,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:he&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&C.extensions.multiDraw===!0||de)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return mn.vertexUv1s=m.has(1),mn.vertexUv2s=m.has(2),mn.vertexUv3s=m.has(3),m.clear(),mn}function _(C){const w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(const H in C.defines)w.push(H),w.push(C.defines[H]);return C.isRawShaderMaterial===!1&&(P(w,C),O(w,C),w.push(s.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function P(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function O(C,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),C.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),C.push(d.mask)}function D(C){const w=E[C.type];let H;if(w){const B=qa[w];H=v1.clone(B.uniforms)}else H=C.uniforms;return H}function W(C,w){let H;for(let B=0,Z=v.length;B<Z;B++){const ft=v[B];if(ft.cacheKey===w){H=ft,++H.usedTimes;break}}return H===void 0&&(H=new U2(s,w,C,c),v.push(H)),H}function N(C){if(--C.usedTimes===0){const w=v.indexOf(C);v[w]=v[v.length-1],v.pop(),C.destroy()}}function U(C){p.remove(C)}function G(){p.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:D,acquireProgram:W,releaseProgram:N,releaseShaderCache:U,programs:v,dispose:G}}function P2(){let s=new WeakMap;function t(h){return s.has(h)}function i(h){let d=s.get(h);return d===void 0&&(d={},s.set(h,d)),d}function r(h){s.delete(h)}function l(h,d,p){s.get(h)[d]=p}function c(){s=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:c}}function I2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function D_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function U_(){const s=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function h(g,x,M,E,A,S){let _=s[t];return _===void 0?(_={id:g.id,object:g,geometry:x,material:M,groupOrder:E,renderOrder:g.renderOrder,z:A,group:S},s[t]=_):(_.id=g.id,_.object=g,_.geometry=x,_.material=M,_.groupOrder=E,_.renderOrder=g.renderOrder,_.z=A,_.group=S),t++,_}function d(g,x,M,E,A,S){const _=h(g,x,M,E,A,S);M.transmission>0?r.push(_):M.transparent===!0?l.push(_):i.push(_)}function p(g,x,M,E,A,S){const _=h(g,x,M,E,A,S);M.transmission>0?r.unshift(_):M.transparent===!0?l.unshift(_):i.unshift(_)}function m(g,x){i.length>1&&i.sort(g||I2),r.length>1&&r.sort(x||D_),l.length>1&&l.sort(x||D_)}function v(){for(let g=t,x=s.length;g<x;g++){const M=s[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:p,finish:v,sort:m}}function B2(){let s=new WeakMap;function t(r,l){const c=s.get(r);let h;return c===void 0?(h=new U_,s.set(r,[h])):l>=c.length?(h=new U_,c.push(h)):h=c[l],h}function i(){s=new WeakMap}return{get:t,dispose:i}}function F2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new k,color:new De};break;case"SpotLight":i={position:new k,direction:new k,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new k,color:new De,distance:0,decay:0};break;case"HemisphereLight":i={direction:new k,skyColor:new De,groundColor:new De};break;case"RectAreaLight":i={color:new De,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=i,i}}}function H2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=i,i}}}let G2=0;function V2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function k2(s){const t=new F2,i=H2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new k);const l=new k,c=new wn,h=new wn;function d(m){let v=0,g=0,x=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let M=0,E=0,A=0,S=0,_=0,P=0,O=0,D=0,W=0,N=0,U=0;m.sort(V2);for(let C=0,w=m.length;C<w;C++){const H=m[C],B=H.color,Z=H.intensity,ft=H.distance,gt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=B.r*Z,g+=B.g*Z,x+=B.b*Z;else if(H.isLightProbe){for(let I=0;I<9;I++)r.probe[I].addScaledVector(H.sh.coefficients[I],Z);U++}else if(H.isDirectionalLight){const I=t.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Y=H.shadow,$=i.get(H);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,r.directionalShadow[M]=$,r.directionalShadowMap[M]=gt,r.directionalShadowMatrix[M]=H.shadow.matrix,P++}r.directional[M]=I,M++}else if(H.isSpotLight){const I=t.get(H);I.position.setFromMatrixPosition(H.matrixWorld),I.color.copy(B).multiplyScalar(Z),I.distance=ft,I.coneCos=Math.cos(H.angle),I.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),I.decay=H.decay,r.spot[A]=I;const Y=H.shadow;if(H.map&&(r.spotLightMap[W]=H.map,W++,Y.updateMatrices(H),H.castShadow&&N++),r.spotLightMatrix[A]=Y.matrix,H.castShadow){const $=i.get(H);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,r.spotShadow[A]=$,r.spotShadowMap[A]=gt,D++}A++}else if(H.isRectAreaLight){const I=t.get(H);I.color.copy(B).multiplyScalar(Z),I.halfWidth.set(H.width*.5,0,0),I.halfHeight.set(0,H.height*.5,0),r.rectArea[S]=I,S++}else if(H.isPointLight){const I=t.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),I.distance=H.distance,I.decay=H.decay,H.castShadow){const Y=H.shadow,$=i.get(H);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,r.pointShadow[E]=$,r.pointShadowMap[E]=gt,r.pointShadowMatrix[E]=H.shadow.matrix,O++}r.point[E]=I,E++}else if(H.isHemisphereLight){const I=t.get(H);I.skyColor.copy(H.color).multiplyScalar(Z),I.groundColor.copy(H.groundColor).multiplyScalar(Z),r.hemi[_]=I,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ft.LTC_FLOAT_1,r.rectAreaLTC2=Ft.LTC_FLOAT_2):(r.rectAreaLTC1=Ft.LTC_HALF_1,r.rectAreaLTC2=Ft.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=g,r.ambient[2]=x;const G=r.hash;(G.directionalLength!==M||G.pointLength!==E||G.spotLength!==A||G.rectAreaLength!==S||G.hemiLength!==_||G.numDirectionalShadows!==P||G.numPointShadows!==O||G.numSpotShadows!==D||G.numSpotMaps!==W||G.numLightProbes!==U)&&(r.directional.length=M,r.spot.length=A,r.rectArea.length=S,r.point.length=E,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=O,r.pointShadowMap.length=O,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=O,r.spotLightMatrix.length=D+W-N,r.spotLightMap.length=W,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=U,G.directionalLength=M,G.pointLength=E,G.spotLength=A,G.rectAreaLength=S,G.hemiLength=_,G.numDirectionalShadows=P,G.numPointShadows=O,G.numSpotShadows=D,G.numSpotMaps=W,G.numLightProbes=U,r.version=G2++)}function p(m,v){let g=0,x=0,M=0,E=0,A=0;const S=v.matrixWorldInverse;for(let _=0,P=m.length;_<P;_++){const O=m[_];if(O.isDirectionalLight){const D=r.directional[g];D.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),g++}else if(O.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),M++}else if(O.isRectAreaLight){const D=r.rectArea[E];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),h.identity(),c.copy(O.matrixWorld),c.premultiply(S),h.extractRotation(c),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(O.isPointLight){const D=r.point[x];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),x++}else if(O.isHemisphereLight){const D=r.hemi[A];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(S),A++}}}return{setup:d,setupView:p,state:r}}function N_(s){const t=new k2(s),i=[],r=[];function l(v){m.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function h(v){r.push(v)}function d(){t.setup(i)}function p(v){t.setupView(i,v)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function W2(s){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new N_(s),t.set(l,[d])):c>=h.length?(d=new N_(s),h.push(d)):d=h[c],d}function r(){t=new WeakMap}return{get:i,dispose:r}}class X2 extends hl{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class q2 extends hl{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j2=`uniform sampler2D shadow_pass;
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
}`;function Z2(s,t,i){let r=new Ox;const l=new Ue,c=new Ue,h=new un,d=new X2({depthPacking:SM}),p=new q2,m={},v=i.maxTextureSize,g={[Nr]:ai,[ai]:Nr,[Ci]:Ci},x=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Y2,fragmentShader:j2}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new ki;E.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Yn(E,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ux;let _=this.type;this.render=function(N,U,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||N.length===0)return;const C=s.getRenderTarget(),w=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),B=s.state;B.setBlending(fs),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const Z=_!==Er&&this.type===Er,ft=_===Er&&this.type!==Er;for(let gt=0,I=N.length;gt<I;gt++){const Y=N[gt],$=Y.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;l.copy($.mapSize);const St=$.getFrameExtents();if(l.multiply(St),c.copy($.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/St.x),l.x=c.x*St.x,$.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/St.y),l.y=c.y*St.y,$.mapSize.y=c.y)),$.map===null||Z===!0||ft===!0){const z=this.type!==Er?{minFilter:ia,magFilter:ia}:{};$.map!==null&&$.map.dispose(),$.map=new Or(l.x,l.y,z),$.map.texture.name=Y.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();const Tt=$.getViewportCount();for(let z=0;z<Tt;z++){const rt=$.getViewport(z);h.set(c.x*rt.x,c.y*rt.y,c.x*rt.z,c.y*rt.w),B.viewport(h),$.updateMatrices(Y,z),r=$.getFrustum(),D(U,G,$.camera,Y,this.type)}$.isPointLightShadow!==!0&&this.type===Er&&P($,G),$.needsUpdate=!1}_=this.type,S.needsUpdate=!1,s.setRenderTarget(C,w,H)};function P(N,U){const G=t.update(A);x.defines.VSM_SAMPLES!==N.blurSamples&&(x.defines.VSM_SAMPLES=N.blurSamples,M.defines.VSM_SAMPLES=N.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Or(l.x,l.y)),x.uniforms.shadow_pass.value=N.map.texture,x.uniforms.resolution.value=N.mapSize,x.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(U,null,G,x,A,null),M.uniforms.shadow_pass.value=N.mapPass.texture,M.uniforms.resolution.value=N.mapSize,M.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(U,null,G,M,A,null)}function O(N,U,G,C){let w=null;const H=G.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(H!==void 0)w=H;else if(w=G.isPointLight===!0?p:d,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const B=w.uuid,Z=U.uuid;let ft=m[B];ft===void 0&&(ft={},m[B]=ft);let gt=ft[Z];gt===void 0&&(gt=w.clone(),ft[Z]=gt,U.addEventListener("dispose",W)),w=gt}if(w.visible=U.visible,w.wireframe=U.wireframe,C===Er?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:g[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,G.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=s.properties.get(w);B.light=G}return w}function D(N,U,G,C,w){if(N.visible===!1)return;if(N.layers.test(U.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&w===Er)&&(!N.frustumCulled||r.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,N.matrixWorld);const Z=t.update(N),ft=N.material;if(Array.isArray(ft)){const gt=Z.groups;for(let I=0,Y=gt.length;I<Y;I++){const $=gt[I],St=ft[$.materialIndex];if(St&&St.visible){const Tt=O(N,St,C,w);N.onBeforeShadow(s,N,U,G,Z,Tt,$),s.renderBufferDirect(G,null,Z,Tt,N,$),N.onAfterShadow(s,N,U,G,Z,Tt,$)}}}else if(ft.visible){const gt=O(N,ft,C,w);N.onBeforeShadow(s,N,U,G,Z,gt,null),s.renderBufferDirect(G,null,Z,gt,N,null),N.onAfterShadow(s,N,U,G,Z,gt,null)}}const B=N.children;for(let Z=0,ft=B.length;Z<ft;Z++)D(B[Z],U,G,C,w)}function W(N){N.target.removeEventListener("dispose",W);for(const G in m){const C=m[G],w=N.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}const K2={[Jd]:$d,[tp]:ip,[ep]:ap,[tl]:np,[$d]:Jd,[ip]:tp,[ap]:ep,[np]:tl};function Q2(s,t){function i(){let q=!1;const Nt=new un;let ut=null;const xt=new un(0,0,0,0);return{setMask:function(Lt){ut!==Lt&&!q&&(s.colorMask(Lt,Lt,Lt,Lt),ut=Lt)},setLocked:function(Lt){q=Lt},setClear:function(Lt,zt,he,pn,mn){mn===!0&&(Lt*=pn,zt*=pn,he*=pn),Nt.set(Lt,zt,he,pn),xt.equals(Nt)===!1&&(s.clearColor(Lt,zt,he,pn),xt.copy(Nt))},reset:function(){q=!1,ut=null,xt.set(-1,0,0,0)}}}function r(){let q=!1,Nt=!1,ut=null,xt=null,Lt=null;return{setReversed:function(zt){if(Nt!==zt){const he=t.get("EXT_clip_control");Nt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT);const pn=Lt;Lt=null,this.setClear(pn)}Nt=zt},getReversed:function(){return Nt},setTest:function(zt){zt?pt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(zt){ut!==zt&&!q&&(s.depthMask(zt),ut=zt)},setFunc:function(zt){if(Nt&&(zt=K2[zt]),xt!==zt){switch(zt){case Jd:s.depthFunc(s.NEVER);break;case $d:s.depthFunc(s.ALWAYS);break;case tp:s.depthFunc(s.LESS);break;case tl:s.depthFunc(s.LEQUAL);break;case ep:s.depthFunc(s.EQUAL);break;case np:s.depthFunc(s.GEQUAL);break;case ip:s.depthFunc(s.GREATER);break;case ap:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=zt}},setLocked:function(zt){q=zt},setClear:function(zt){Lt!==zt&&(Nt&&(zt=1-zt),s.clearDepth(zt),Lt=zt)},reset:function(){q=!1,ut=null,xt=null,Lt=null,Nt=!1}}}function l(){let q=!1,Nt=null,ut=null,xt=null,Lt=null,zt=null,he=null,pn=null,mn=null;return{setTest:function(ze){q||(ze?pt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(ze){Nt!==ze&&!q&&(s.stencilMask(ze),Nt=ze)},setFunc:function(ze,Nn,Zn){(ut!==ze||xt!==Nn||Lt!==Zn)&&(s.stencilFunc(ze,Nn,Zn),ut=ze,xt=Nn,Lt=Zn)},setOp:function(ze,Nn,Zn){(zt!==ze||he!==Nn||pn!==Zn)&&(s.stencilOp(ze,Nn,Zn),zt=ze,he=Nn,pn=Zn)},setLocked:function(ze){q=ze},setClear:function(ze){mn!==ze&&(s.clearStencil(ze),mn=ze)},reset:function(){q=!1,Nt=null,ut=null,xt=null,Lt=null,zt=null,he=null,pn=null,mn=null}}}const c=new i,h=new r,d=new l,p=new WeakMap,m=new WeakMap;let v={},g={},x=new WeakMap,M=[],E=null,A=!1,S=null,_=null,P=null,O=null,D=null,W=null,N=null,U=new De(0,0,0),G=0,C=!1,w=null,H=null,B=null,Z=null,ft=null;const gt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,Y=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),I=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),I=Y>=2);let St=null,Tt={};const z=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),yt=new un().fromArray(z),Q=new un().fromArray(rt);function ht(q,Nt,ut,xt){const Lt=new Uint8Array(4),zt=s.createTexture();s.bindTexture(q,zt),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let he=0;he<ut;he++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Nt,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,Lt):s.texImage2D(Nt+he,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Lt);return zt}const Et={};Et[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),pt(s.DEPTH_TEST),h.setFunc(tl),Se(!1),Ae(Iv),pt(s.CULL_FACE),K(fs);function pt(q){v[q]!==!0&&(s.enable(q),v[q]=!0)}function Ht(q){v[q]!==!1&&(s.disable(q),v[q]=!1)}function Wt(q,Nt){return g[q]!==Nt?(s.bindFramebuffer(q,Nt),g[q]=Nt,q===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Nt),q===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Nt),!0):!1}function de(q,Nt){let ut=M,xt=!1;if(q){ut=x.get(Nt),ut===void 0&&(ut=[],x.set(Nt,ut));const Lt=q.textures;if(ut.length!==Lt.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let zt=0,he=Lt.length;zt<he;zt++)ut[zt]=s.COLOR_ATTACHMENT0+zt;ut.length=Lt.length,xt=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,xt=!0);xt&&s.drawBuffers(ut)}function Ve(q){return E!==q?(s.useProgram(q),E=q,!0):!1}const pe={[Fs]:s.FUNC_ADD,[YS]:s.FUNC_SUBTRACT,[jS]:s.FUNC_REVERSE_SUBTRACT};pe[ZS]=s.MIN,pe[KS]=s.MAX;const Ye={[QS]:s.ZERO,[JS]:s.ONE,[$S]:s.SRC_COLOR,[Kd]:s.SRC_ALPHA,[rM]:s.SRC_ALPHA_SATURATE,[iM]:s.DST_COLOR,[eM]:s.DST_ALPHA,[tM]:s.ONE_MINUS_SRC_COLOR,[Qd]:s.ONE_MINUS_SRC_ALPHA,[aM]:s.ONE_MINUS_DST_COLOR,[nM]:s.ONE_MINUS_DST_ALPHA,[sM]:s.CONSTANT_COLOR,[oM]:s.ONE_MINUS_CONSTANT_COLOR,[lM]:s.CONSTANT_ALPHA,[cM]:s.ONE_MINUS_CONSTANT_ALPHA};function K(q,Nt,ut,xt,Lt,zt,he,pn,mn,ze){if(q===fs){A===!0&&(Ht(s.BLEND),A=!1);return}if(A===!1&&(pt(s.BLEND),A=!0),q!==qS){if(q!==S||ze!==C){if((_!==Fs||D!==Fs)&&(s.blendEquation(s.FUNC_ADD),_=Fs,D=Fs),ze)switch(q){case Ko:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFunc(s.ONE,s.ONE);break;case Bv:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fv:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ko:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Bv:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fv:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}P=null,O=null,W=null,N=null,U.set(0,0,0),G=0,S=q,C=ze}return}Lt=Lt||Nt,zt=zt||ut,he=he||xt,(Nt!==_||Lt!==D)&&(s.blendEquationSeparate(pe[Nt],pe[Lt]),_=Nt,D=Lt),(ut!==P||xt!==O||zt!==W||he!==N)&&(s.blendFuncSeparate(Ye[ut],Ye[xt],Ye[zt],Ye[he]),P=ut,O=xt,W=zt,N=he),(pn.equals(U)===!1||mn!==G)&&(s.blendColor(pn.r,pn.g,pn.b,mn),U.copy(pn),G=mn),S=q,C=!1}function jn(q,Nt){q.side===Ci?Ht(s.CULL_FACE):pt(s.CULL_FACE);let ut=q.side===ai;Nt&&(ut=!ut),Se(ut),q.blending===Ko&&q.transparent===!1?K(fs):K(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),h.setFunc(q.depthFunc),h.setTest(q.depthTest),h.setMask(q.depthWrite),c.setMask(q.colorWrite);const xt=q.stencilWrite;d.setTest(xt),xt&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Fe(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(q){w!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),w=q)}function Ae(q){q!==kS?(pt(s.CULL_FACE),q!==H&&(q===Iv?s.cullFace(s.BACK):q===WS?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),H=q}function te(q){q!==B&&(I&&s.lineWidth(q),B=q)}function Fe(q,Nt,ut){q?(pt(s.POLYGON_OFFSET_FILL),(Z!==Nt||ft!==ut)&&(s.polygonOffset(Nt,ut),Z=Nt,ft=ut)):Ht(s.POLYGON_OFFSET_FILL)}function Jt(q){q?pt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function L(q){q===void 0&&(q=s.TEXTURE0+gt-1),St!==q&&(s.activeTexture(q),St=q)}function T(q,Nt,ut){ut===void 0&&(St===null?ut=s.TEXTURE0+gt-1:ut=St);let xt=Tt[ut];xt===void 0&&(xt={type:void 0,texture:void 0},Tt[ut]=xt),(xt.type!==q||xt.texture!==Nt)&&(St!==ut&&(s.activeTexture(ut),St=ut),s.bindTexture(q,Nt||Et[q]),xt.type=q,xt.texture=Nt)}function at(){const q=Tt[St];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function mt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Mt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Vt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Gt(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $t(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(q){yt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),yt.copy(q))}function It(q){Q.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),Q.copy(q))}function ce(q,Nt){let ut=m.get(Nt);ut===void 0&&(ut=new WeakMap,m.set(Nt,ut));let xt=ut.get(q);xt===void 0&&(xt=s.getUniformBlockIndex(Nt,q.name),ut.set(q,xt))}function me(q,Nt){const xt=m.get(Nt).get(q);p.get(Nt)!==xt&&(s.uniformBlockBinding(Nt,xt,q.__bindingPointIndex),p.set(Nt,xt))}function Ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),h.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},St=null,Tt={},g={},x=new WeakMap,M=[],E=null,A=!1,S=null,_=null,P=null,O=null,D=null,W=null,N=null,U=new De(0,0,0),G=0,C=!1,w=null,H=null,B=null,Z=null,ft=null,yt.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:pt,disable:Ht,bindFramebuffer:Wt,drawBuffers:de,useProgram:Ve,setBlending:K,setMaterial:jn,setFlipSided:Se,setCullFace:Ae,setLineWidth:te,setPolygonOffset:Fe,setScissorTest:Jt,activeTexture:L,bindTexture:T,unbindTexture:at,compressedTexImage2D:mt,compressedTexImage3D:Mt,texImage2D:Gt,texImage3D:$t,updateUBOMapping:ce,uniformBlockBinding:me,texStorage2D:ve,texStorage3D:bt,texSubImage2D:et,texSubImage3D:Kt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Vt,scissor:Zt,viewport:It,reset:Ke}}function L_(s,t,i,r){const l=J2(r);switch(i){case gx:return s*t;case _x:return s*t;case xx:return s*t*2;case yx:return s*t/l.components*l.byteLength;case qp:return s*t/l.components*l.byteLength;case Sx:return s*t*2/l.components*l.byteLength;case Yp:return s*t*2/l.components*l.byteLength;case vx:return s*t*3/l.components*l.byteLength;case na:return s*t*4/l.components*l.byteLength;case jp:return s*t*4/l.components*l.byteLength;case nf:case af:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case rf:case sf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cp:case fp:return Math.max(s,16)*Math.max(t,8)/4;case lp:case up:return Math.max(s,8)*Math.max(t,8)/2;case hp:case dp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case pp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gp:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vp:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _p:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xp:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yp:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sp:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Mp:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ep:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case bp:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tp:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ap:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wp:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Rp:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case of:case Cp:case Dp:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mx:case Up:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Np:case Lp:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function J2(s){switch(s){case Lr:case dx:return{byteLength:1,components:1};case yc:case px:case ll:return{byteLength:2,components:1};case Wp:case Xp:return{byteLength:2,components:4};case ks:case kp:case ja:return{byteLength:4,components:1};case mx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function $2(s,t,i,r,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ue,v=new WeakMap;let g;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,T){return M?new OffscreenCanvas(L,T):Mc("canvas")}function A(L,T,at){let mt=1;const Mt=Jt(L);if((Mt.width>at||Mt.height>at)&&(mt=at/Math.max(Mt.width,Mt.height)),mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const et=Math.floor(mt*Mt.width),Kt=Math.floor(mt*Mt.height);g===void 0&&(g=E(et,Kt));const Dt=T?E(et,Kt):g;return Dt.width=et,Dt.height=Kt,Dt.getContext("2d").drawImage(L,0,0,et,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+et+"x"+Kt+")."),Dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function S(L){return L.generateMipmaps}function _(L){s.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function O(L,T,at,mt,Mt=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let et=T;if(T===s.RED&&(at===s.FLOAT&&(et=s.R32F),at===s.HALF_FLOAT&&(et=s.R16F),at===s.UNSIGNED_BYTE&&(et=s.R8)),T===s.RED_INTEGER&&(at===s.UNSIGNED_BYTE&&(et=s.R8UI),at===s.UNSIGNED_SHORT&&(et=s.R16UI),at===s.UNSIGNED_INT&&(et=s.R32UI),at===s.BYTE&&(et=s.R8I),at===s.SHORT&&(et=s.R16I),at===s.INT&&(et=s.R32I)),T===s.RG&&(at===s.FLOAT&&(et=s.RG32F),at===s.HALF_FLOAT&&(et=s.RG16F),at===s.UNSIGNED_BYTE&&(et=s.RG8)),T===s.RG_INTEGER&&(at===s.UNSIGNED_BYTE&&(et=s.RG8UI),at===s.UNSIGNED_SHORT&&(et=s.RG16UI),at===s.UNSIGNED_INT&&(et=s.RG32UI),at===s.BYTE&&(et=s.RG8I),at===s.SHORT&&(et=s.RG16I),at===s.INT&&(et=s.RG32I)),T===s.RGB_INTEGER&&(at===s.UNSIGNED_BYTE&&(et=s.RGB8UI),at===s.UNSIGNED_SHORT&&(et=s.RGB16UI),at===s.UNSIGNED_INT&&(et=s.RGB32UI),at===s.BYTE&&(et=s.RGB8I),at===s.SHORT&&(et=s.RGB16I),at===s.INT&&(et=s.RGB32I)),T===s.RGBA_INTEGER&&(at===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),at===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),at===s.UNSIGNED_INT&&(et=s.RGBA32UI),at===s.BYTE&&(et=s.RGBA8I),at===s.SHORT&&(et=s.RGBA16I),at===s.INT&&(et=s.RGBA32I)),T===s.RGB&&at===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),T===s.RGBA){const Kt=Mt?hf:Ge.getTransfer(mt);at===s.FLOAT&&(et=s.RGBA32F),at===s.HALF_FLOAT&&(et=s.RGBA16F),at===s.UNSIGNED_BYTE&&(et=Kt===cn?s.SRGB8_ALPHA8:s.RGBA8),at===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),at===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function D(L,T){let at;return L?T===null||T===ks||T===il?at=s.DEPTH24_STENCIL8:T===ja?at=s.DEPTH32F_STENCIL8:T===yc&&(at=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ks||T===il?at=s.DEPTH_COMPONENT24:T===ja?at=s.DEPTH_COMPONENT32F:T===yc&&(at=s.DEPTH_COMPONENT16),at}function W(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==ia&&L.minFilter!==Vi?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function N(L){const T=L.target;T.removeEventListener("dispose",N),G(T),T.isVideoTexture&&v.delete(T)}function U(L){const T=L.target;T.removeEventListener("dispose",U),w(T)}function G(L){const T=r.get(L);if(T.__webglInit===void 0)return;const at=L.source,mt=x.get(at);if(mt){const Mt=mt[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&C(L),Object.keys(mt).length===0&&x.delete(at)}r.remove(L)}function C(L){const T=r.get(L);s.deleteTexture(T.__webglTexture);const at=L.source,mt=x.get(at);delete mt[T.__cacheKey],h.memory.textures--}function w(L){const T=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let Mt=0;Mt<T.__webglFramebuffer[mt].length;Mt++)s.deleteFramebuffer(T.__webglFramebuffer[mt][Mt]);else s.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)s.deleteFramebuffer(T.__webglFramebuffer[mt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const at=L.textures;for(let mt=0,Mt=at.length;mt<Mt;mt++){const et=r.get(at[mt]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),h.memory.textures--),r.remove(at[mt])}r.remove(L)}let H=0;function B(){H=0}function Z(){const L=H;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),H+=1,L}function ft(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function gt(L,T){const at=r.get(L);if(L.isVideoTexture&&te(L),L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){const mt=L.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(at,L,T);return}}i.bindTexture(s.TEXTURE_2D,at.__webglTexture,s.TEXTURE0+T)}function I(L,T){const at=r.get(L);if(L.version>0&&at.__version!==L.version){Q(at,L,T);return}i.bindTexture(s.TEXTURE_2D_ARRAY,at.__webglTexture,s.TEXTURE0+T)}function Y(L,T){const at=r.get(L);if(L.version>0&&at.__version!==L.version){Q(at,L,T);return}i.bindTexture(s.TEXTURE_3D,at.__webglTexture,s.TEXTURE0+T)}function $(L,T){const at=r.get(L);if(L.version>0&&at.__version!==L.version){ht(at,L,T);return}i.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture,s.TEXTURE0+T)}const St={[xc]:s.REPEAT,[Oa]:s.CLAMP_TO_EDGE,[op]:s.MIRRORED_REPEAT},Tt={[ia]:s.NEAREST,[xM]:s.NEAREST_MIPMAP_NEAREST,[Du]:s.NEAREST_MIPMAP_LINEAR,[Vi]:s.LINEAR,[pd]:s.LINEAR_MIPMAP_NEAREST,[wr]:s.LINEAR_MIPMAP_LINEAR},z={[bM]:s.NEVER,[DM]:s.ALWAYS,[TM]:s.LESS,[Ex]:s.LEQUAL,[AM]:s.EQUAL,[CM]:s.GEQUAL,[wM]:s.GREATER,[RM]:s.NOTEQUAL};function rt(L,T){if(T.type===ja&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Vi||T.magFilter===pd||T.magFilter===Du||T.magFilter===wr||T.minFilter===Vi||T.minFilter===pd||T.minFilter===Du||T.minFilter===wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,St[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,St[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,St[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Tt[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ia||T.minFilter!==Du&&T.minFilter!==wr||T.type===ja&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function yt(L,T){let at=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",N));const mt=T.source;let Mt=x.get(mt);Mt===void 0&&(Mt={},x.set(mt,Mt));const et=ft(T);if(et!==L.__cacheKey){Mt[et]===void 0&&(Mt[et]={texture:s.createTexture(),usedTimes:0},h.memory.textures++,at=!0),Mt[et].usedTimes++;const Kt=Mt[L.__cacheKey];Kt!==void 0&&(Mt[L.__cacheKey].usedTimes--,Kt.usedTimes===0&&C(T)),L.__cacheKey=et,L.__webglTexture=Mt[et].texture}return at}function Q(L,T,at){let mt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=s.TEXTURE_3D);const Mt=yt(L,T),et=T.source;i.bindTexture(mt,L.__webglTexture,s.TEXTURE0+at);const Kt=r.get(et);if(et.version!==Kt.__version||Mt===!0){i.activeTexture(s.TEXTURE0+at);const Dt=Ge.getPrimaries(Ge.workingColorSpace),Vt=T.colorSpace===Tr?null:Ge.getPrimaries(T.colorSpace),ve=T.colorSpace===Tr||Dt===Vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let bt=A(T.image,!1,l.maxTextureSize);bt=Fe(T,bt);const Gt=c.convert(T.format,T.colorSpace),$t=c.convert(T.type);let Zt=O(T.internalFormat,Gt,$t,T.colorSpace,T.isVideoTexture);rt(mt,T);let It;const ce=T.mipmaps,me=T.isVideoTexture!==!0,Ke=Kt.__version===void 0||Mt===!0,q=et.dataReady,Nt=W(T,bt);if(T.isDepthTexture)Zt=D(T.format===al,T.type),Ke&&(me?i.texStorage2D(s.TEXTURE_2D,1,Zt,bt.width,bt.height):i.texImage2D(s.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Gt,$t,null));else if(T.isDataTexture)if(ce.length>0){me&&Ke&&i.texStorage2D(s.TEXTURE_2D,Nt,Zt,ce[0].width,ce[0].height);for(let ut=0,xt=ce.length;ut<xt;ut++)It=ce[ut],me?q&&i.texSubImage2D(s.TEXTURE_2D,ut,0,0,It.width,It.height,Gt,$t,It.data):i.texImage2D(s.TEXTURE_2D,ut,Zt,It.width,It.height,0,Gt,$t,It.data);T.generateMipmaps=!1}else me?(Ke&&i.texStorage2D(s.TEXTURE_2D,Nt,Zt,bt.width,bt.height),q&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,bt.width,bt.height,Gt,$t,bt.data)):i.texImage2D(s.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Gt,$t,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&Ke&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Nt,Zt,ce[0].width,ce[0].height,bt.depth);for(let ut=0,xt=ce.length;ut<xt;ut++)if(It=ce[ut],T.format!==na)if(Gt!==null)if(me){if(q)if(T.layerUpdates.size>0){const Lt=L_(It.width,It.height,T.format,T.type);for(const zt of T.layerUpdates){const he=It.data.subarray(zt*Lt/It.data.BYTES_PER_ELEMENT,(zt+1)*Lt/It.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,zt,It.width,It.height,1,Gt,he)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,It.width,It.height,bt.depth,Gt,It.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,Zt,It.width,It.height,bt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?q&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,It.width,It.height,bt.depth,Gt,$t,It.data):i.texImage3D(s.TEXTURE_2D_ARRAY,ut,Zt,It.width,It.height,bt.depth,0,Gt,$t,It.data)}else{me&&Ke&&i.texStorage2D(s.TEXTURE_2D,Nt,Zt,ce[0].width,ce[0].height);for(let ut=0,xt=ce.length;ut<xt;ut++)It=ce[ut],T.format!==na?Gt!==null?me?q&&i.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,It.width,It.height,Gt,It.data):i.compressedTexImage2D(s.TEXTURE_2D,ut,Zt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?q&&i.texSubImage2D(s.TEXTURE_2D,ut,0,0,It.width,It.height,Gt,$t,It.data):i.texImage2D(s.TEXTURE_2D,ut,Zt,It.width,It.height,0,Gt,$t,It.data)}else if(T.isDataArrayTexture)if(me){if(Ke&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Nt,Zt,bt.width,bt.height,bt.depth),q)if(T.layerUpdates.size>0){const ut=L_(bt.width,bt.height,T.format,T.type);for(const xt of T.layerUpdates){const Lt=bt.data.subarray(xt*ut/bt.data.BYTES_PER_ELEMENT,(xt+1)*ut/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xt,bt.width,bt.height,1,Gt,$t,Lt)}T.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Gt,$t,bt.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,Gt,$t,bt.data);else if(T.isData3DTexture)me?(Ke&&i.texStorage3D(s.TEXTURE_3D,Nt,Zt,bt.width,bt.height,bt.depth),q&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Gt,$t,bt.data)):i.texImage3D(s.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,Gt,$t,bt.data);else if(T.isFramebufferTexture){if(Ke)if(me)i.texStorage2D(s.TEXTURE_2D,Nt,Zt,bt.width,bt.height);else{let ut=bt.width,xt=bt.height;for(let Lt=0;Lt<Nt;Lt++)i.texImage2D(s.TEXTURE_2D,Lt,Zt,ut,xt,0,Gt,$t,null),ut>>=1,xt>>=1}}else if(ce.length>0){if(me&&Ke){const ut=Jt(ce[0]);i.texStorage2D(s.TEXTURE_2D,Nt,Zt,ut.width,ut.height)}for(let ut=0,xt=ce.length;ut<xt;ut++)It=ce[ut],me?q&&i.texSubImage2D(s.TEXTURE_2D,ut,0,0,Gt,$t,It):i.texImage2D(s.TEXTURE_2D,ut,Zt,Gt,$t,It);T.generateMipmaps=!1}else if(me){if(Ke){const ut=Jt(bt);i.texStorage2D(s.TEXTURE_2D,Nt,Zt,ut.width,ut.height)}q&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Gt,$t,bt)}else i.texImage2D(s.TEXTURE_2D,0,Zt,Gt,$t,bt);S(T)&&_(mt),Kt.__version=et.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ht(L,T,at){if(T.image.length!==6)return;const mt=yt(L,T),Mt=T.source;i.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+at);const et=r.get(Mt);if(Mt.version!==et.__version||mt===!0){i.activeTexture(s.TEXTURE0+at);const Kt=Ge.getPrimaries(Ge.workingColorSpace),Dt=T.colorSpace===Tr?null:Ge.getPrimaries(T.colorSpace),Vt=T.colorSpace===Tr||Kt===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const ve=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,Gt=[];for(let xt=0;xt<6;xt++)!ve&&!bt?Gt[xt]=A(T.image[xt],!0,l.maxCubemapSize):Gt[xt]=bt?T.image[xt].image:T.image[xt],Gt[xt]=Fe(T,Gt[xt]);const $t=Gt[0],Zt=c.convert(T.format,T.colorSpace),It=c.convert(T.type),ce=O(T.internalFormat,Zt,It,T.colorSpace),me=T.isVideoTexture!==!0,Ke=et.__version===void 0||mt===!0,q=Mt.dataReady;let Nt=W(T,$t);rt(s.TEXTURE_CUBE_MAP,T);let ut;if(ve){me&&Ke&&i.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,ce,$t.width,$t.height);for(let xt=0;xt<6;xt++){ut=Gt[xt].mipmaps;for(let Lt=0;Lt<ut.length;Lt++){const zt=ut[Lt];T.format!==na?Zt!==null?me?q&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt,0,0,zt.width,zt.height,Zt,zt.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt,ce,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?q&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt,0,0,zt.width,zt.height,Zt,It,zt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt,ce,zt.width,zt.height,0,Zt,It,zt.data)}}}else{if(ut=T.mipmaps,me&&Ke){ut.length>0&&Nt++;const xt=Jt(Gt[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,ce,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){me?q&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Gt[xt].width,Gt[xt].height,Zt,It,Gt[xt].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ce,Gt[xt].width,Gt[xt].height,0,Zt,It,Gt[xt].data);for(let Lt=0;Lt<ut.length;Lt++){const he=ut[Lt].image[xt].image;me?q&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt+1,0,0,he.width,he.height,Zt,It,he.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt+1,ce,he.width,he.height,0,Zt,It,he.data)}}else{me?q&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Zt,It,Gt[xt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ce,Zt,It,Gt[xt]);for(let Lt=0;Lt<ut.length;Lt++){const zt=ut[Lt];me?q&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt+1,0,0,Zt,It,zt.image[xt]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt+1,ce,Zt,It,zt.image[xt])}}}S(T)&&_(s.TEXTURE_CUBE_MAP),et.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Et(L,T,at,mt,Mt,et){const Kt=c.convert(at.format,at.colorSpace),Dt=c.convert(at.type),Vt=O(at.internalFormat,Kt,Dt,at.colorSpace),ve=r.get(T),bt=r.get(at);if(bt.__renderTarget=T,!ve.__hasExternalTextures){const Gt=Math.max(1,T.width>>et),$t=Math.max(1,T.height>>et);Mt===s.TEXTURE_3D||Mt===s.TEXTURE_2D_ARRAY?i.texImage3D(Mt,et,Vt,Gt,$t,T.depth,0,Kt,Dt,null):i.texImage2D(Mt,et,Vt,Gt,$t,0,Kt,Dt,null)}i.bindFramebuffer(s.FRAMEBUFFER,L),Ae(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,Mt,bt.__webglTexture,0,Se(T)):(Mt===s.TEXTURE_2D||Mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,Mt,bt.__webglTexture,et),i.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(L,T,at){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const mt=T.depthTexture,Mt=mt&&mt.isDepthTexture?mt.type:null,et=D(T.stencilBuffer,Mt),Kt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=Se(T);Ae(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Dt,et,T.width,T.height):at?s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,et,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,et,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Kt,s.RENDERBUFFER,L)}else{const mt=T.textures;for(let Mt=0;Mt<mt.length;Mt++){const et=mt[Mt],Kt=c.convert(et.format,et.colorSpace),Dt=c.convert(et.type),Vt=O(et.internalFormat,Kt,Dt,et.colorSpace),ve=Se(T);at&&Ae(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,Vt,T.width,T.height):Ae(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,Vt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Vt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ht(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=r.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),gt(T.depthTexture,0);const Mt=mt.__webglTexture,et=Se(T);if(T.depthTexture.format===Qo)Ae(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Mt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===al)Ae(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Mt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Wt(L){const T=r.get(L),at=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const mt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",Mt)};mt.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=mt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Ht(T.__webglFramebuffer,L)}else if(at){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=s.createRenderbuffer(),pt(T.__webglDepthbuffer[mt],L,!1);else{const Mt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,et)}}else if(i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),pt(T.__webglDepthbuffer,L,!1);else{const mt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,Mt)}i.bindFramebuffer(s.FRAMEBUFFER,null)}function de(L,T,at){const mt=r.get(L);T!==void 0&&Et(mt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),at!==void 0&&Wt(L)}function Ve(L){const T=L.texture,at=r.get(L),mt=r.get(T);L.addEventListener("dispose",U);const Mt=L.textures,et=L.isWebGLCubeRenderTarget===!0,Kt=Mt.length>1;if(Kt||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=T.version,h.memory.textures++),et){at.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer[Dt]=[];for(let Vt=0;Vt<T.mipmaps.length;Vt++)at.__webglFramebuffer[Dt][Vt]=s.createFramebuffer()}else at.__webglFramebuffer[Dt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)at.__webglFramebuffer[Dt]=s.createFramebuffer()}else at.__webglFramebuffer=s.createFramebuffer();if(Kt)for(let Dt=0,Vt=Mt.length;Dt<Vt;Dt++){const ve=r.get(Mt[Dt]);ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture(),h.memory.textures++)}if(L.samples>0&&Ae(L)===!1){at.__webglMultisampledFramebuffer=s.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Vt=Mt[Dt];at.__webglColorRenderbuffer[Dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,at.__webglColorRenderbuffer[Dt]);const ve=c.convert(Vt.format,Vt.colorSpace),bt=c.convert(Vt.type),Gt=O(Vt.internalFormat,ve,bt,Vt.colorSpace,L.isXRRenderTarget===!0),$t=Se(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,$t,Gt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,at.__webglColorRenderbuffer[Dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(at.__webglDepthRenderbuffer=s.createRenderbuffer(),pt(at.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){i.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),rt(s.TEXTURE_CUBE_MAP,T);for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Vt=0;Vt<T.mipmaps.length;Vt++)Et(at.__webglFramebuffer[Dt][Vt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Vt);else Et(at.__webglFramebuffer[Dt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);S(T)&&_(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Kt){for(let Dt=0,Vt=Mt.length;Dt<Vt;Dt++){const ve=Mt[Dt],bt=r.get(ve);i.bindTexture(s.TEXTURE_2D,bt.__webglTexture),rt(s.TEXTURE_2D,ve),Et(at.__webglFramebuffer,L,ve,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,0),S(ve)&&_(s.TEXTURE_2D)}i.unbindTexture()}else{let Dt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Dt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Dt,mt.__webglTexture),rt(Dt,T),T.mipmaps&&T.mipmaps.length>0)for(let Vt=0;Vt<T.mipmaps.length;Vt++)Et(at.__webglFramebuffer[Vt],L,T,s.COLOR_ATTACHMENT0,Dt,Vt);else Et(at.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Dt,0);S(T)&&_(Dt),i.unbindTexture()}L.depthBuffer&&Wt(L)}function pe(L){const T=L.textures;for(let at=0,mt=T.length;at<mt;at++){const Mt=T[at];if(S(Mt)){const et=P(L),Kt=r.get(Mt).__webglTexture;i.bindTexture(et,Kt),_(et),i.unbindTexture()}}}const Ye=[],K=[];function jn(L){if(L.samples>0){if(Ae(L)===!1){const T=L.textures,at=L.width,mt=L.height;let Mt=s.COLOR_BUFFER_BIT;const et=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Kt=r.get(L),Dt=T.length>1;if(Dt)for(let Vt=0;Vt<T.length;Vt++)i.bindFramebuffer(s.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Vt=0;Vt<T.length;Vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=s.STENCIL_BUFFER_BIT)),Dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Kt.__webglColorRenderbuffer[Vt]);const ve=r.get(T[Vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,at,mt,0,0,at,mt,Mt,s.NEAREST),p===!0&&(Ye.length=0,K.length=0,Ye.push(s.COLOR_ATTACHMENT0+Vt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ye.push(et),K.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ye))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Dt)for(let Vt=0;Vt<T.length;Vt++){i.bindFramebuffer(s.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.RENDERBUFFER,Kt.__webglColorRenderbuffer[Vt]);const ve=r.get(T[Vt]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Vt,s.TEXTURE_2D,ve,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Se(L){return Math.min(l.maxSamples,L.samples)}function Ae(L){const T=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function te(L){const T=h.render.frame;v.get(L)!==T&&(v.set(L,T),L.update())}function Fe(L,T){const at=L.colorSpace,mt=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||at!==cl&&at!==Tr&&(Ge.getTransfer(at)===cn?(mt!==na||Mt!==Lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),T}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=Z,this.resetTextureUnits=B,this.setTexture2D=gt,this.setTexture2DArray=I,this.setTexture3D=Y,this.setTextureCube=$,this.rebindTextures=de,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=jn,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Ae}function tA(s,t){function i(r,l=Tr){let c;const h=Ge.getTransfer(l);if(r===Lr)return s.UNSIGNED_BYTE;if(r===Wp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Xp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===mx)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===dx)return s.BYTE;if(r===px)return s.SHORT;if(r===yc)return s.UNSIGNED_SHORT;if(r===kp)return s.INT;if(r===ks)return s.UNSIGNED_INT;if(r===ja)return s.FLOAT;if(r===ll)return s.HALF_FLOAT;if(r===gx)return s.ALPHA;if(r===vx)return s.RGB;if(r===na)return s.RGBA;if(r===_x)return s.LUMINANCE;if(r===xx)return s.LUMINANCE_ALPHA;if(r===Qo)return s.DEPTH_COMPONENT;if(r===al)return s.DEPTH_STENCIL;if(r===yx)return s.RED;if(r===qp)return s.RED_INTEGER;if(r===Sx)return s.RG;if(r===Yp)return s.RG_INTEGER;if(r===jp)return s.RGBA_INTEGER;if(r===nf||r===af||r===rf||r===sf)if(h===cn)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===nf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===af)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===rf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===sf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===nf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===af)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===rf)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===sf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lp||r===cp||r===up||r===fp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===lp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===up)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hp||r===dp||r===pp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===hp||r===dp)return h===cn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===pp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mp||r===gp||r===vp||r===_p||r===xp||r===yp||r===Sp||r===Mp||r===Ep||r===bp||r===Tp||r===Ap||r===wp||r===Rp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===mp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_p)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===xp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Sp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ep)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Tp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ap)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rp)return h===cn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===of||r===Cp||r===Dp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===of)return h===cn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Cp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mx||r===Up||r===Np||r===Lp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===of)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Up)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Np)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===il?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}class eA extends ga{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class gc extends Di{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nA={type:"move"};class Gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const A of t.hand.values()){const S=i.getJointPose(A,r),_=this._getHandJoint(m,A);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],x=v.position.distanceTo(g.position),M=.02,E=.005;m.inputState.pinching&&x>M+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=M-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(nA)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new gc;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const iA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aA=`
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

}`;class rA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,r){if(this.texture===null){const l=new mi,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new qn({vertexShader:iA,fragmentShader:aA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Yn(new sl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sA extends ul{constructor(t,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,v=null,g=null,x=null,M=null,E=null;const A=new rA,S=i.getContextAttributes();let _=null,P=null;const O=[],D=[],W=new Ue;let N=null;const U=new ga;U.viewport=new un;const G=new ga;G.viewport=new un;const C=[U,G],w=new eA;let H=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ht=O[Q];return ht===void 0&&(ht=new Gd,O[Q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Q){let ht=O[Q];return ht===void 0&&(ht=new Gd,O[Q]=ht),ht.getGripSpace()},this.getHand=function(Q){let ht=O[Q];return ht===void 0&&(ht=new Gd,O[Q]=ht),ht.getHandSpace()};function Z(Q){const ht=D.indexOf(Q.inputSource);if(ht===-1)return;const Et=O[ht];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,m||h),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function ft(){l.removeEventListener("select",Z),l.removeEventListener("selectstart",Z),l.removeEventListener("selectend",Z),l.removeEventListener("squeeze",Z),l.removeEventListener("squeezestart",Z),l.removeEventListener("squeezeend",Z),l.removeEventListener("end",ft),l.removeEventListener("inputsourceschange",gt);for(let Q=0;Q<O.length;Q++){const ht=D[Q];ht!==null&&(D[Q]=null,O[Q].disconnect(ht))}H=null,B=null,A.reset(),t.setRenderTarget(_),M=null,x=null,g=null,l=null,P=null,yt.stop(),r.isPresenting=!1,t.setPixelRatio(N),t.setSize(W.width,W.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){c=Q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){d=Q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(Q){m=Q},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(Q){if(l=Q,l!==null){if(_=t.getRenderTarget(),l.addEventListener("select",Z),l.addEventListener("selectstart",Z),l.addEventListener("selectend",Z),l.addEventListener("squeeze",Z),l.addEventListener("squeezestart",Z),l.addEventListener("squeezeend",Z),l.addEventListener("end",ft),l.addEventListener("inputsourceschange",gt),S.xrCompatible!==!0&&await i.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(W),l.renderState.layers===void 0){const ht={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,ht),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new Or(M.framebufferWidth,M.framebufferHeight,{format:na,type:Lr,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil})}else{let ht=null,Et=null,pt=null;S.depth&&(pt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ht=S.stencil?al:Qo,Et=S.stencil?il:ks);const Ht={colorFormat:i.RGBA8,depthFormat:pt,scaleFactor:c};g=new XRWebGLBinding(l,i),x=g.createProjectionLayer(Ht),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),P=new Or(x.textureWidth,x.textureHeight,{format:na,type:Lr,depthTexture:new Px(x.textureWidth,x.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),yt.setContext(l),yt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function gt(Q){for(let ht=0;ht<Q.removed.length;ht++){const Et=Q.removed[ht],pt=D.indexOf(Et);pt>=0&&(D[pt]=null,O[pt].disconnect(Et))}for(let ht=0;ht<Q.added.length;ht++){const Et=Q.added[ht];let pt=D.indexOf(Et);if(pt===-1){for(let Wt=0;Wt<O.length;Wt++)if(Wt>=D.length){D.push(Et),pt=Wt;break}else if(D[Wt]===null){D[Wt]=Et,pt=Wt;break}if(pt===-1)break}const Ht=O[pt];Ht&&Ht.connect(Et)}}const I=new k,Y=new k;function $(Q,ht,Et){I.setFromMatrixPosition(ht.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);const pt=I.distanceTo(Y),Ht=ht.projectionMatrix.elements,Wt=Et.projectionMatrix.elements,de=Ht[14]/(Ht[10]-1),Ve=Ht[14]/(Ht[10]+1),pe=(Ht[9]+1)/Ht[5],Ye=(Ht[9]-1)/Ht[5],K=(Ht[8]-1)/Ht[0],jn=(Wt[8]+1)/Wt[0],Se=de*K,Ae=de*jn,te=pt/(-K+jn),Fe=te*-K;if(ht.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Fe),Q.translateZ(te),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ht[10]===-1)Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Jt=de+te,L=Ve+te,T=Se-Fe,at=Ae+(pt-Fe),mt=pe*Ve/L*Jt,Mt=Ye*Ve/L*Jt;Q.projectionMatrix.makePerspective(T,at,mt,Mt,Jt,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function St(Q,ht){ht===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ht.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(l===null)return;let ht=Q.near,Et=Q.far;A.texture!==null&&(A.depthNear>0&&(ht=A.depthNear),A.depthFar>0&&(Et=A.depthFar)),w.near=G.near=U.near=ht,w.far=G.far=U.far=Et,(H!==w.near||B!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,B=w.far),U.layers.mask=Q.layers.mask|2,G.layers.mask=Q.layers.mask|4,w.layers.mask=U.layers.mask|G.layers.mask;const pt=Q.parent,Ht=w.cameras;St(w,pt);for(let Wt=0;Wt<Ht.length;Wt++)St(Ht[Wt],pt);Ht.length===2?$(w,U,G):w.projectionMatrix.copy(U.projectionMatrix),Tt(Q,w,pt)};function Tt(Q,ht,Et){Et===null?Q.matrix.copy(ht.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ht.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Sc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(Q){p=Q,x!==null&&(x.fixedFoveation=Q),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Q)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(w)};let z=null;function rt(Q,ht){if(v=ht.getViewerPose(m||h),E=ht,v!==null){const Et=v.views;M!==null&&(t.setRenderTargetFramebuffer(P,M.framebuffer),t.setRenderTarget(P));let pt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,pt=!0);for(let Wt=0;Wt<Et.length;Wt++){const de=Et[Wt];let Ve=null;if(M!==null)Ve=M.getViewport(de);else{const Ye=g.getViewSubImage(x,de);Ve=Ye.viewport,Wt===0&&(t.setRenderTargetTextures(P,Ye.colorTexture,x.ignoreDepthValues?void 0:Ye.depthStencilTexture),t.setRenderTarget(P))}let pe=C[Wt];pe===void 0&&(pe=new ga,pe.layers.enable(Wt),pe.viewport=new un,C[Wt]=pe),pe.matrix.fromArray(de.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(de.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Wt===0&&(w.matrix.copy(pe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),pt===!0&&w.cameras.push(pe)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Wt=g.getDepthInformation(Et[0]);Wt&&Wt.isValid&&Wt.texture&&A.init(t,Wt,l.renderState)}}for(let Et=0;Et<O.length;Et++){const pt=D[Et],Ht=O[Et];pt!==null&&Ht!==void 0&&Ht.update(pt,ht,m||h)}z&&z(Q,ht),ht.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ht}),E=null}const yt=new zx;yt.setAnimationLoop(rt),this.setAnimationLoop=function(Q){z=Q},this.dispose=function(){}}}const Ls=new zr,oA=new wn;function lA(s,t){function i(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,Ux(s)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function l(S,_,P,O,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(S,_):_.isMeshToonMaterial?(c(S,_),g(S,_)):_.isMeshPhongMaterial?(c(S,_),v(S,_)):_.isMeshStandardMaterial?(c(S,_),x(S,_),_.isMeshPhysicalMaterial&&M(S,_,D)):_.isMeshMatcapMaterial?(c(S,_),E(S,_)):_.isMeshDepthMaterial?c(S,_):_.isMeshDistanceMaterial?(c(S,_),A(S,_)):_.isMeshNormalMaterial?c(S,_):_.isLineBasicMaterial?(h(S,_),_.isLineDashedMaterial&&d(S,_)):_.isPointsMaterial?p(S,_,P,O):_.isSpriteMaterial?m(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,i(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===ai&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,i(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===ai&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,i(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,i(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const P=t.get(_),O=P.envMap,D=P.envMapRotation;O&&(S.envMap.value=O,Ls.copy(D),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),S.envMapRotation.value.setFromMatrix4(oA.makeRotationFromEuler(Ls)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,S.aoMapTransform))}function h(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform))}function d(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function p(S,_,P,O){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*P,S.scale.value=O*.5,_.map&&(S.map.value=_.map,i(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function m(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function v(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function g(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function x(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function M(S,_,P){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ai&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,_){_.matcap&&(S.matcap.value=_.matcap)}function A(S,_){const P=t.get(_).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function cA(s,t,i,r){let l={},c={},h=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,O){const D=O.program;r.uniformBlockBinding(P,D)}function m(P,O){let D=l[P.id];D===void 0&&(E(P),D=v(P),l[P.id]=D,P.addEventListener("dispose",S));const W=O.program;r.updateUBOMapping(P,W);const N=t.render.frame;c[P.id]!==N&&(x(P),c[P.id]=N)}function v(P){const O=g();P.__bindingPointIndex=O;const D=s.createBuffer(),W=P.__size,N=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,W,N),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,O,D),D}function g(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(P){const O=l[P.id],D=P.uniforms,W=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,O);for(let N=0,U=D.length;N<U;N++){const G=Array.isArray(D[N])?D[N]:[D[N]];for(let C=0,w=G.length;C<w;C++){const H=G[C];if(M(H,N,C,W)===!0){const B=H.__offset,Z=Array.isArray(H.value)?H.value:[H.value];let ft=0;for(let gt=0;gt<Z.length;gt++){const I=Z[gt],Y=A(I);typeof I=="number"||typeof I=="boolean"?(H.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,B+ft,H.__data)):I.isMatrix3?(H.__data[0]=I.elements[0],H.__data[1]=I.elements[1],H.__data[2]=I.elements[2],H.__data[3]=0,H.__data[4]=I.elements[3],H.__data[5]=I.elements[4],H.__data[6]=I.elements[5],H.__data[7]=0,H.__data[8]=I.elements[6],H.__data[9]=I.elements[7],H.__data[10]=I.elements[8],H.__data[11]=0):(I.toArray(H.__data,ft),ft+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(P,O,D,W){const N=P.value,U=O+"_"+D;if(W[U]===void 0)return typeof N=="number"||typeof N=="boolean"?W[U]=N:W[U]=N.clone(),!0;{const G=W[U];if(typeof N=="number"||typeof N=="boolean"){if(G!==N)return W[U]=N,!0}else if(G.equals(N)===!1)return G.copy(N),!0}return!1}function E(P){const O=P.uniforms;let D=0;const W=16;for(let U=0,G=O.length;U<G;U++){const C=Array.isArray(O[U])?O[U]:[O[U]];for(let w=0,H=C.length;w<H;w++){const B=C[w],Z=Array.isArray(B.value)?B.value:[B.value];for(let ft=0,gt=Z.length;ft<gt;ft++){const I=Z[ft],Y=A(I),$=D%W,St=$%Y.boundary,Tt=$+St;D+=St,Tt!==0&&W-Tt<Y.storage&&(D+=W-Tt),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=D,D+=Y.storage}}}const N=D%W;return N>0&&(D+=W-N),P.__size=D,P.__cache={},this}function A(P){const O={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(O.boundary=4,O.storage=4):P.isVector2?(O.boundary=8,O.storage=8):P.isVector3||P.isColor?(O.boundary=16,O.storage=12):P.isVector4?(O.boundary=16,O.storage=16):P.isMatrix3?(O.boundary=48,O.storage=48):P.isMatrix4?(O.boundary=64,O.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),O}function S(P){const O=P.target;O.removeEventListener("dispose",S);const D=h.indexOf(O.__bindingPointIndex);h.splice(D,1),s.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function _(){for(const P in l)s.deleteBuffer(l[P]);h=[],l={},c={}}return{bind:p,update:m,dispose:_}}class uA{constructor(t={}){const{canvas:i=YM(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),A=new Int32Array(4);let S=null,_=null;const P=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Si,this.toneMapping=Cr,this.toneMappingExposure=1;const D=this;let W=!1,N=0,U=0,G=null,C=-1,w=null;const H=new un,B=new un;let Z=null;const ft=new De(0);let gt=0,I=i.width,Y=i.height,$=1,St=null,Tt=null;const z=new un(0,0,I,Y),rt=new un(0,0,I,Y);let yt=!1;const Q=new Ox;let ht=!1,Et=!1;const pt=new wn,Ht=new wn,Wt=new k,de=new un,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function Ye(){return G===null?$:1}let K=r;function jn(R,j){return i.getContext(R,j)}try{const R={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Vp}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",Lt,!1),i.addEventListener("webglcontextcreationerror",zt,!1),K===null){const j="webgl2";if(K=jn(j,R),K===null)throw jn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Se,Ae,te,Fe,Jt,L,T,at,mt,Mt,et,Kt,Dt,Vt,ve,bt,Gt,$t,Zt,It,ce,me,Ke,q;function Nt(){Se=new mT(K),Se.init(),me=new tA(K,Se),Ae=new lT(K,Se,t,me),te=new Q2(K,Se),Ae.reverseDepthBuffer&&x&&te.buffers.depth.setReversed(!0),Fe=new _T(K),Jt=new P2,L=new $2(K,Se,te,Jt,Ae,me,Fe),T=new uT(D),at=new pT(D),mt=new b1(K),Ke=new sT(K,mt),Mt=new gT(K,mt,Fe,Ke),et=new yT(K,Mt,mt,Fe),Zt=new xT(K,Ae,L),bt=new cT(Jt),Kt=new z2(D,T,at,Se,Ae,Ke,bt),Dt=new lA(D,Jt),Vt=new B2,ve=new W2(Se),$t=new rT(D,T,at,te,et,M,p),Gt=new Z2(D,et,Ae),q=new cA(K,Fe,Ae,te),It=new oT(K,Se,Fe),ce=new vT(K,Se,Fe),Fe.programs=Kt.programs,D.capabilities=Ae,D.extensions=Se,D.properties=Jt,D.renderLists=Vt,D.shadowMap=Gt,D.state=te,D.info=Fe}Nt();const ut=new sA(D,K);this.xr=ut,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(I,Y,!1))},this.getSize=function(R){return R.set(I,Y)},this.setSize=function(R,j,lt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=R,Y=j,i.width=Math.floor(R*$),i.height=Math.floor(j*$),lt===!0&&(i.style.width=R+"px",i.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(I*$,Y*$).floor()},this.setDrawingBufferSize=function(R,j,lt){I=R,Y=j,$=lt,i.width=Math.floor(R*lt),i.height=Math.floor(j*lt),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,j,lt,st){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,j,lt,st),te.viewport(H.copy(z).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,j,lt,st){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,j,lt,st),te.scissor(B.copy(rt).multiplyScalar($).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){te.setScissorTest(yt=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){Tt=R},this.getClearColor=function(R){return R.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(R=!0,j=!0,lt=!0){let st=0;if(R){let X=!1;if(G!==null){const At=G.texture.format;X=At===jp||At===Yp||At===qp}if(X){const At=G.texture.type,Rt=At===Lr||At===ks||At===yc||At===il||At===Wp||At===Xp,Ct=$t.getClearColor(),Xt=$t.getClearAlpha(),ue=Ct.r,ae=Ct.g,kt=Ct.b;Rt?(E[0]=ue,E[1]=ae,E[2]=kt,E[3]=Xt,K.clearBufferuiv(K.COLOR,0,E)):(A[0]=ue,A[1]=ae,A[2]=kt,A[3]=Xt,K.clearBufferiv(K.COLOR,0,A))}else st|=K.COLOR_BUFFER_BIT}j&&(st|=K.DEPTH_BUFFER_BIT),lt&&(st|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",Lt,!1),i.removeEventListener("webglcontextcreationerror",zt,!1),Vt.dispose(),ve.dispose(),Jt.dispose(),T.dispose(),at.dispose(),et.dispose(),Ke.dispose(),q.dispose(),Kt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",_a),ut.removeEventListener("sessionend",Za),Kn.stop()};function xt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const R=Fe.autoReset,j=Gt.enabled,lt=Gt.autoUpdate,st=Gt.needsUpdate,X=Gt.type;Nt(),Fe.autoReset=R,Gt.enabled=j,Gt.autoUpdate=lt,Gt.needsUpdate=st,Gt.type=X}function zt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){const j=R.target;j.removeEventListener("dispose",he),pn(j)}function pn(R){mn(R),Jt.remove(R)}function mn(R){const j=Jt.get(R).programs;j!==void 0&&(j.forEach(function(lt){Kt.releaseProgram(lt)}),R.isShaderMaterial&&Kt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,lt,st,X,At){j===null&&(j=Ve);const Rt=X.isMesh&&X.matrixWorld.determinant()<0,Ct=Li(R,j,lt,st,X);te.setMaterial(st,Rt);let Xt=lt.index,ue=1;if(st.wireframe===!0){if(Xt=Mt.getWireframeAttribute(lt),Xt===void 0)return;ue=2}const ae=lt.drawRange,kt=lt.attributes.position;let Ne=ae.start*ue,ke=(ae.start+ae.count)*ue;At!==null&&(Ne=Math.max(Ne,At.start*ue),ke=Math.min(ke,(At.start+At.count)*ue)),Xt!==null?(Ne=Math.max(Ne,0),ke=Math.min(ke,Xt.count)):kt!=null&&(Ne=Math.max(Ne,0),ke=Math.min(ke,kt.count));const je=ke-Ne;if(je<0||je===1/0)return;Ke.setup(X,st,Ct,lt,Xt);let Qn,we=It;if(Xt!==null&&(Qn=mt.get(Xt),we=ce,we.setIndex(Qn)),X.isMesh)st.wireframe===!0?(te.setLineWidth(st.wireframeLinewidth*Ye()),we.setMode(K.LINES)):we.setMode(K.TRIANGLES);else if(X.isLine){let jt=st.linewidth;jt===void 0&&(jt=1),te.setLineWidth(jt*Ye()),X.isLineSegments?we.setMode(K.LINES):X.isLineLoop?we.setMode(K.LINE_LOOP):we.setMode(K.LINE_STRIP)}else X.isPoints?we.setMode(K.POINTS):X.isSprite&&we.setMode(K.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)we.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const jt=X._multiDrawStarts,an=X._multiDrawCounts,wt=X._multiDrawCount,He=Xt?mt.get(Xt).bytesPerElement:1,En=Jt.get(st).currentProgram.getUniforms();for(let gn=0;gn<wt;gn++)En.setValue(K,"_gl_DrawID",gn),we.render(jt[gn]/He,an[gn])}else if(X.isInstancedMesh)we.renderInstances(Ne,je,X.count);else if(lt.isInstancedBufferGeometry){const jt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,an=Math.min(lt.instanceCount,jt);we.renderInstances(Ne,je,an)}else we.render(Ne,je)};function ze(R,j,lt){R.transparent===!0&&R.side===Ci&&R.forceSinglePass===!1?(R.side=ai,R.needsUpdate=!0,fn(R,j,lt),R.side=Nr,R.needsUpdate=!0,fn(R,j,lt),R.side=Ci):fn(R,j,lt)}this.compile=function(R,j,lt=null){lt===null&&(lt=R),_=ve.get(lt),_.init(j),O.push(_),lt.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),R!==lt&&R.traverseVisible(function(X){X.isLight&&X.layers.test(j.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights();const st=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const At=X.material;if(At)if(Array.isArray(At))for(let Rt=0;Rt<At.length;Rt++){const Ct=At[Rt];ze(Ct,lt,X),st.add(Ct)}else ze(At,lt,X),st.add(At)}),O.pop(),_=null,st},this.compileAsync=function(R,j,lt=null){const st=this.compile(R,j,lt);return new Promise(X=>{function At(){if(st.forEach(function(Rt){Jt.get(Rt).currentProgram.isReady()&&st.delete(Rt)}),st.size===0){X(R);return}setTimeout(At,10)}Se.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Nn=null;function Zn(R){Nn&&Nn(R)}function _a(){Kn.stop()}function Za(){Kn.start()}const Kn=new zx;Kn.setAnimationLoop(Zn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(R){Nn=R,ut.setAnimationLoop(R),R===null?Kn.stop():Kn.start()},ut.addEventListener("sessionstart",_a),ut.addEventListener("sessionend",Za),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(j),j=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,j,G),_=ve.get(R,O.length),_.init(j),O.push(_),Ht.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Q.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ht=bt.init(this.clippingPlanes,Et),S=Vt.get(R,P.length),S.init(),P.push(S),ut.enabled===!0&&ut.isPresenting===!0){const At=D.xr.getDepthSensingMesh();At!==null&&za(At,j,-1/0,D.sortObjects)}za(R,j,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(St,Tt),pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,pe&&$t.addToRenderList(S,R),this.info.render.frame++,ht===!0&&bt.beginShadows();const lt=_.state.shadowsArray;Gt.render(lt,R,j),ht===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,X=S.transmissive;if(_.setupLights(),j.isArrayCamera){const At=j.cameras;if(X.length>0)for(let Rt=0,Ct=At.length;Rt<Ct;Rt++){const Xt=At[Rt];Pa(st,X,R,Xt)}pe&&$t.render(R);for(let Rt=0,Ct=At.length;Rt<Ct;Rt++){const Xt=At[Rt];Ui(S,R,Xt,Xt.viewport)}}else X.length>0&&Pa(st,X,R,j),pe&&$t.render(R),Ui(S,R,j);G!==null&&(L.updateMultisampleRenderTarget(G),L.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(D,R,j),Ke.resetDefaultState(),C=-1,w=null,O.pop(),O.length>0?(_=O[O.length-1],ht===!0&&bt.setGlobalState(D.clippingPlanes,_.state.camera)):_=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function za(R,j,lt,st){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){st&&de.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);const Rt=et.update(R),Ct=R.material;Ct.visible&&S.push(R,Rt,Ct,lt,de.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){const Rt=et.update(R),Ct=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),de.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),de.copy(Rt.boundingSphere.center)),de.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(Ct)){const Xt=Rt.groups;for(let ue=0,ae=Xt.length;ue<ae;ue++){const kt=Xt[ue],Ne=Ct[kt.materialIndex];Ne&&Ne.visible&&S.push(R,Rt,Ne,lt,de.z,kt)}}else Ct.visible&&S.push(R,Rt,Ct,lt,de.z,null)}}const At=R.children;for(let Rt=0,Ct=At.length;Rt<Ct;Rt++)za(At[Rt],j,lt,st)}function Ui(R,j,lt,st){const X=R.opaque,At=R.transmissive,Rt=R.transparent;_.setupLightsView(lt),ht===!0&&bt.setGlobalState(D.clippingPlanes,lt),st&&te.viewport(H.copy(st)),X.length>0&&Wi(X,j,lt),At.length>0&&Wi(At,j,lt),Rt.length>0&&Wi(Rt,j,lt),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Pa(R,j,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[st.id]===void 0&&(_.state.transmissionRenderTarget[st.id]=new Or(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?ll:Lr,minFilter:wr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));const At=_.state.transmissionRenderTarget[st.id],Rt=st.viewport||H;At.setSize(Rt.z,Rt.w);const Ct=D.getRenderTarget();D.setRenderTarget(At),D.getClearColor(ft),gt=D.getClearAlpha(),gt<1&&D.setClearColor(16777215,.5),D.clear(),pe&&$t.render(lt);const Xt=D.toneMapping;D.toneMapping=Cr;const ue=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),_.setupLightsView(st),ht===!0&&bt.setGlobalState(D.clippingPlanes,st),Wi(R,lt,st),L.updateMultisampleRenderTarget(At),L.updateRenderTargetMipmap(At),Se.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let kt=0,Ne=j.length;kt<Ne;kt++){const ke=j[kt],je=ke.object,Qn=ke.geometry,we=ke.material,jt=ke.group;if(we.side===Ci&&je.layers.test(st.layers)){const an=we.side;we.side=ai,we.needsUpdate=!0,bi(je,lt,st,Qn,we,jt),we.side=an,we.needsUpdate=!0,ae=!0}}ae===!0&&(L.updateMultisampleRenderTarget(At),L.updateRenderTargetMipmap(At))}D.setRenderTarget(Ct),D.setClearColor(ft,gt),ue!==void 0&&(st.viewport=ue),D.toneMapping=Xt}function Wi(R,j,lt){const st=j.isScene===!0?j.overrideMaterial:null;for(let X=0,At=R.length;X<At;X++){const Rt=R[X],Ct=Rt.object,Xt=Rt.geometry,ue=st===null?Rt.material:st,ae=Rt.group;Ct.layers.test(lt.layers)&&bi(Ct,j,lt,Xt,ue,ae)}}function bi(R,j,lt,st,X,At){R.onBeforeRender(D,j,lt,st,X,At),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(D,j,lt,st,R,At),X.transparent===!0&&X.side===Ci&&X.forceSinglePass===!1?(X.side=ai,X.needsUpdate=!0,D.renderBufferDirect(lt,j,st,X,R,At),X.side=Nr,X.needsUpdate=!0,D.renderBufferDirect(lt,j,st,X,R,At),X.side=Ci):D.renderBufferDirect(lt,j,st,X,R,At),R.onAfterRender(D,j,lt,st,X,At)}function fn(R,j,lt){j.isScene!==!0&&(j=Ve);const st=Jt.get(R),X=_.state.lights,At=_.state.shadowsArray,Rt=X.state.version,Ct=Kt.getParameters(R,X.state,At,j,lt),Xt=Kt.getProgramCacheKey(Ct);let ue=st.programs;st.environment=R.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(R.isMeshStandardMaterial?at:T).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,ue===void 0&&(R.addEventListener("dispose",he),ue=new Map,st.programs=ue);let ae=ue.get(Xt);if(ae!==void 0){if(st.currentProgram===ae&&st.lightsStateVersion===Rt)return Ni(R,Ct),ae}else Ct.uniforms=Kt.getUniforms(R),R.onBeforeCompile(Ct,D),ae=Kt.acquireProgram(Ct,Xt),ue.set(Xt,ae),st.uniforms=Ct.uniforms;const kt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=bt.uniform),Ni(R,Ct),st.needsLights=Ws(R),st.lightsStateVersion=Rt,st.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),st.currentProgram=ae,st.uniformsList=null,ae}function Rn(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=lf.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Ni(R,j){const lt=Jt.get(R);lt.outputColorSpace=j.outputColorSpace,lt.batching=j.batching,lt.batchingColor=j.batchingColor,lt.instancing=j.instancing,lt.instancingColor=j.instancingColor,lt.instancingMorph=j.instancingMorph,lt.skinning=j.skinning,lt.morphTargets=j.morphTargets,lt.morphNormals=j.morphNormals,lt.morphColors=j.morphColors,lt.morphTargetsCount=j.morphTargetsCount,lt.numClippingPlanes=j.numClippingPlanes,lt.numIntersection=j.numClipIntersection,lt.vertexAlphas=j.vertexAlphas,lt.vertexTangents=j.vertexTangents,lt.toneMapping=j.toneMapping}function Li(R,j,lt,st,X){j.isScene!==!0&&(j=Ve),L.resetTextureUnits();const At=j.fog,Rt=st.isMeshStandardMaterial?j.environment:null,Ct=G===null?D.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:cl,Xt=(st.isMeshStandardMaterial?at:T).get(st.envMap||Rt),ue=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ae=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),kt=!!lt.morphAttributes.position,Ne=!!lt.morphAttributes.normal,ke=!!lt.morphAttributes.color;let je=Cr;st.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(je=D.toneMapping);const Qn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,we=Qn!==void 0?Qn.length:0,jt=Jt.get(st),an=_.state.lights;if(ht===!0&&(Et===!0||R!==w)){const Ln=R===w&&st.id===C;bt.setState(st,R,Ln)}let wt=!1;st.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==an.state.version||jt.outputColorSpace!==Ct||X.isBatchedMesh&&jt.batching===!1||!X.isBatchedMesh&&jt.batching===!0||X.isBatchedMesh&&jt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&jt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&jt.instancing===!1||!X.isInstancedMesh&&jt.instancing===!0||X.isSkinnedMesh&&jt.skinning===!1||!X.isSkinnedMesh&&jt.skinning===!0||X.isInstancedMesh&&jt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&jt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&jt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&jt.instancingMorph===!1&&X.morphTexture!==null||jt.envMap!==Xt||st.fog===!0&&jt.fog!==At||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==bt.numPlanes||jt.numIntersection!==bt.numIntersection)||jt.vertexAlphas!==ue||jt.vertexTangents!==ae||jt.morphTargets!==kt||jt.morphNormals!==Ne||jt.morphColors!==ke||jt.toneMapping!==je||jt.morphTargetsCount!==we)&&(wt=!0):(wt=!0,jt.__version=st.version);let He=jt.currentProgram;wt===!0&&(He=fn(st,j,X));let En=!1,gn=!1,gi=!1;const Pe=He.getUniforms(),vi=jt.uniforms;if(te.useProgram(He.program)&&(En=!0,gn=!0,gi=!0),st.id!==C&&(C=st.id,gn=!0),En||w!==R){te.buffers.depth.getReversed()?(pt.copy(R.projectionMatrix),ZM(pt),KM(pt),Pe.setValue(K,"projectionMatrix",pt)):Pe.setValue(K,"projectionMatrix",R.projectionMatrix),Pe.setValue(K,"viewMatrix",R.matrixWorldInverse);const Oi=Pe.map.cameraPosition;Oi!==void 0&&Oi.setValue(K,Wt.setFromMatrixPosition(R.matrixWorld)),Ae.logarithmicDepthBuffer&&Pe.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Pe.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,gn=!0,gi=!0)}if(X.isSkinnedMesh){Pe.setOptional(K,X,"bindMatrix"),Pe.setOptional(K,X,"bindMatrixInverse");const Ln=X.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Pe.setValue(K,"boneTexture",Ln.boneTexture,L))}X.isBatchedMesh&&(Pe.setOptional(K,X,"batchingTexture"),Pe.setValue(K,"batchingTexture",X._matricesTexture,L),Pe.setOptional(K,X,"batchingIdTexture"),Pe.setValue(K,"batchingIdTexture",X._indirectTexture,L),Pe.setOptional(K,X,"batchingColorTexture"),X._colorsTexture!==null&&Pe.setValue(K,"batchingColorTexture",X._colorsTexture,L));const bn=lt.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Zt.update(X,lt,He),(gn||jt.receiveShadow!==X.receiveShadow)&&(jt.receiveShadow=X.receiveShadow,Pe.setValue(K,"receiveShadow",X.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(vi.envMap.value=Xt,vi.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(vi.envMapIntensity.value=j.environmentIntensity),gn&&(Pe.setValue(K,"toneMappingExposure",D.toneMappingExposure),jt.needsLights&&hs(vi,gi),At&&st.fog===!0&&Dt.refreshFogUniforms(vi,At),Dt.refreshMaterialUniforms(vi,st,$,Y,_.state.transmissionRenderTarget[R.id]),lf.upload(K,Rn(jt),vi,L)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(lf.upload(K,Rn(jt),vi,L),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Pe.setValue(K,"center",X.center),Pe.setValue(K,"modelViewMatrix",X.modelViewMatrix),Pe.setValue(K,"normalMatrix",X.normalMatrix),Pe.setValue(K,"modelMatrix",X.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Ln=st.uniformsGroups;for(let Oi=0,Jn=Ln.length;Oi<Jn;Oi++){const Xi=Ln[Oi];q.update(Xi,He),q.bind(Xi,He)}}return He}function hs(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Ws(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,j,lt){Jt.get(R.texture).__webglTexture=j,Jt.get(R.depthTexture).__webglTexture=lt;const st=Jt.get(R);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=lt===void 0,st.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){const lt=Jt.get(R);lt.__webglFramebuffer=j,lt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,lt=0){G=R,N=j,U=lt;let st=!0,X=null,At=!1,Rt=!1;if(R){const Xt=Jt.get(R);if(Xt.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(K.FRAMEBUFFER,null),st=!1;else if(Xt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Xt.__hasExternalTextures)L.rebindTextures(R,Jt.get(R.texture).__webglTexture,Jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(Xt.__boundDepthTexture!==kt){if(kt!==null&&Jt.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const ue=R.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(Rt=!0);const ae=Jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ae[j])?X=ae[j][lt]:X=ae[j],At=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?X=Jt.get(R).__webglMultisampledFramebuffer:Array.isArray(ae)?X=ae[lt]:X=ae,H.copy(R.viewport),B.copy(R.scissor),Z=R.scissorTest}else H.copy(z).multiplyScalar($).floor(),B.copy(rt).multiplyScalar($).floor(),Z=yt;if(te.bindFramebuffer(K.FRAMEBUFFER,X)&&st&&te.drawBuffers(R,X),te.viewport(H),te.scissor(B),te.setScissorTest(Z),At){const Xt=Jt.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+j,Xt.__webglTexture,lt)}else if(Rt){const Xt=Jt.get(R.texture),ue=j||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Xt.__webglTexture,lt||0,ue)}C=-1},this.readRenderTargetPixels=function(R,j,lt,st,X,At,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ct=Ct[Rt]),Ct){te.bindFramebuffer(K.FRAMEBUFFER,Ct);try{const Xt=R.texture,ue=Xt.format,ae=Xt.type;if(!Ae.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-st&&lt>=0&&lt<=R.height-X&&K.readPixels(j,lt,st,X,me.convert(ue),me.convert(ae),At)}finally{const Xt=G!==null?Jt.get(G).__webglFramebuffer:null;te.bindFramebuffer(K.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,j,lt,st,X,At,Rt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ct=Ct[Rt]),Ct){const Xt=R.texture,ue=Xt.format,ae=Xt.type;if(!Ae.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-st&&lt>=0&&lt<=R.height-X){te.bindFramebuffer(K.FRAMEBUFFER,Ct);const kt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,kt),K.bufferData(K.PIXEL_PACK_BUFFER,At.byteLength,K.STREAM_READ),K.readPixels(j,lt,st,X,me.convert(ue),me.convert(ae),0);const Ne=G!==null?Jt.get(G).__webglFramebuffer:null;te.bindFramebuffer(K.FRAMEBUFFER,Ne);const ke=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await jM(K,ke,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,kt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,At),K.deleteBuffer(kt),K.deleteSync(ke),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,lt=0){R.isTexture!==!0&&(pc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);const st=Math.pow(2,-lt),X=Math.floor(R.image.width*st),At=Math.floor(R.image.height*st),Rt=j!==null?j.x:0,Ct=j!==null?j.y:0;L.setTexture2D(R,0),K.copyTexSubImage2D(K.TEXTURE_2D,lt,0,0,Rt,Ct,X,At),te.unbindTexture()},this.copyTextureToTexture=function(R,j,lt=null,st=null,X=0){R.isTexture!==!0&&(pc("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,R=arguments[1],j=arguments[2],X=arguments[3]||0,lt=null);let At,Rt,Ct,Xt,ue,ae,kt,Ne,ke;const je=R.isCompressedTexture?R.mipmaps[X]:R.image;lt!==null?(At=lt.max.x-lt.min.x,Rt=lt.max.y-lt.min.y,Ct=lt.isBox3?lt.max.z-lt.min.z:1,Xt=lt.min.x,ue=lt.min.y,ae=lt.isBox3?lt.min.z:0):(At=je.width,Rt=je.height,Ct=je.depth||1,Xt=0,ue=0,ae=0),st!==null?(kt=st.x,Ne=st.y,ke=st.z):(kt=0,Ne=0,ke=0);const Qn=me.convert(j.format),we=me.convert(j.type);let jt;j.isData3DTexture?(L.setTexture3D(j,0),jt=K.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(L.setTexture2DArray(j,0),jt=K.TEXTURE_2D_ARRAY):(L.setTexture2D(j,0),jt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,j.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,j.unpackAlignment);const an=K.getParameter(K.UNPACK_ROW_LENGTH),wt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),He=K.getParameter(K.UNPACK_SKIP_PIXELS),En=K.getParameter(K.UNPACK_SKIP_ROWS),gn=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,je.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,je.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Xt),K.pixelStorei(K.UNPACK_SKIP_ROWS,ue),K.pixelStorei(K.UNPACK_SKIP_IMAGES,ae);const gi=R.isDataArrayTexture||R.isData3DTexture,Pe=j.isDataArrayTexture||j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const vi=Jt.get(R),bn=Jt.get(j),Ln=Jt.get(vi.__renderTarget),Oi=Jt.get(bn.__renderTarget);te.bindFramebuffer(K.READ_FRAMEBUFFER,Ln.__webglFramebuffer),te.bindFramebuffer(K.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Jn=0;Jn<Ct;Jn++)gi&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Jt.get(R).__webglTexture,X,ae+Jn),R.isDepthTexture?(Pe&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Jt.get(j).__webglTexture,X,ke+Jn),K.blitFramebuffer(Xt,ue,At,Rt,kt,Ne,At,Rt,K.DEPTH_BUFFER_BIT,K.NEAREST)):Pe?K.copyTexSubImage3D(jt,X,kt,Ne,ke+Jn,Xt,ue,At,Rt):K.copyTexSubImage2D(jt,X,kt,Ne,ke+Jn,Xt,ue,At,Rt);te.bindFramebuffer(K.READ_FRAMEBUFFER,null),te.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Pe?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(jt,X,kt,Ne,ke,At,Rt,Ct,Qn,we,je.data):j.isCompressedArrayTexture?K.compressedTexSubImage3D(jt,X,kt,Ne,ke,At,Rt,Ct,Qn,je.data):K.texSubImage3D(jt,X,kt,Ne,ke,At,Rt,Ct,Qn,we,je):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,X,kt,Ne,At,Rt,Qn,we,je.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,X,kt,Ne,je.width,je.height,Qn,je.data):K.texSubImage2D(K.TEXTURE_2D,X,kt,Ne,At,Rt,Qn,we,je);K.pixelStorei(K.UNPACK_ROW_LENGTH,an),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,wt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,He),K.pixelStorei(K.UNPACK_SKIP_ROWS,En),K.pixelStorei(K.UNPACK_SKIP_IMAGES,gn),X===0&&j.generateMipmaps&&K.generateMipmap(jt),te.unbindTexture()},this.copyTextureToTexture3D=function(R,j,lt=null,st=null,X=0){return R.isTexture!==!0&&(pc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,st=arguments[1]||null,R=arguments[2],j=arguments[3],X=arguments[4]||0),pc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,lt,st,X)},this.initRenderTarget=function(R){Jt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),te.unbindTexture()},this.resetState=function(){N=0,U=0,G=null,te.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ge._getUnpackColorSpace()}}class O_ extends Di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zr,this.environmentIntensity=1,this.environmentRotation=new zr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class fA{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=Op,this.updateRanges=[],this.version=0,this.uuid=Dr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,r){t*=this.stride,r*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[r+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ai=new k;class uf{constructor(t,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Ai.fromBufferAttribute(this,i),Ai.applyMatrix4(t),this.setXYZ(i,Ai.x,Ai.y,Ai.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Ai.fromBufferAttribute(this,i),Ai.applyNormalMatrix(t),this.setXYZ(i,Ai.x,Ai.y,Ai.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Ai.fromBufferAttribute(this,i),Ai.transformDirection(t),this.setXYZ(i,Ai.x,Ai.y,Ai.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=La(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=nn(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=nn(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=nn(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=nn(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=nn(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=La(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=La(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=La(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=La(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=nn(i,this.array),r=nn(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=nn(i,this.array),r=nn(r,this.array),l=nn(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=nn(i,this.array),r=nn(r,this.array),l=nn(l,this.array),c=nn(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new Ei(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new uf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gx extends hl{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Go;const rc=new k,Vo=new k,ko=new k,Wo=new Ue,sc=new Ue,Vx=new wn,Qu=new k,oc=new k,Ju=new k,z_=new Ue,Vd=new Ue,P_=new Ue;class hA extends Di{constructor(t=new Gx){if(super(),this.isSprite=!0,this.type="Sprite",Go===void 0){Go=new ki;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new fA(i,5);Go.setIndex([0,1,2,0,2,3]),Go.setAttribute("position",new uf(r,3,0,!1)),Go.setAttribute("uv",new uf(r,2,3,!1))}this.geometry=Go,this.material=t,this.center=new Ue(.5,.5)}raycast(t,i){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vo.setFromMatrixScale(this.matrixWorld),Vx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ko.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vo.multiplyScalar(-ko.z);const r=this.material.rotation;let l,c;r!==0&&(c=Math.cos(r),l=Math.sin(r));const h=this.center;$u(Qu.set(-.5,-.5,0),ko,h,Vo,l,c),$u(oc.set(.5,-.5,0),ko,h,Vo,l,c),$u(Ju.set(.5,.5,0),ko,h,Vo,l,c),z_.set(0,0),Vd.set(1,0),P_.set(1,1);let d=t.ray.intersectTriangle(Qu,oc,Ju,!1,rc);if(d===null&&($u(oc.set(-.5,.5,0),ko,h,Vo,l,c),Vd.set(0,1),d=t.ray.intersectTriangle(Qu,Ju,oc,!1,rc),d===null))return;const p=t.ray.origin.distanceTo(rc);p<t.near||p>t.far||i.push({distance:p,point:rc.clone(),uv:va.getInterpolation(rc,Qu,oc,Ju,z_,Vd,P_,new Ue),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $u(s,t,i,r,l,c){Wo.subVectors(s,i).addScalar(.5).multiply(r),l!==void 0?(sc.x=c*Wo.x-l*Wo.y,sc.y=l*Wo.x+c*Wo.y):sc.copy(Wo),s.copy(t),s.x+=sc.x,s.y+=sc.y,s.applyMatrix4(Vx)}class Pp extends mi{constructor(t=null,i=1,r=1,l,c,h,d,p,m=ia,v=ia,g,x){super(null,h,d,p,m,v,l,c,g,x),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dA extends hl{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const I_=new wn,Ip=new Kp,tf=new fl,ef=new k;class pA extends Di{constructor(t=new ki,i=new dA){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),tf.copy(r.boundingSphere),tf.applyMatrix4(l),tf.radius+=c,t.ray.intersectsSphere(tf)===!1)return;I_.copy(l).invert(),Ip.copy(t.ray).applyMatrix4(I_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=r.index,g=r.attributes.position;if(m!==null){const x=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let E=x,A=M;E<A;E++){const S=m.getX(E);ef.fromBufferAttribute(g,S),B_(ef,S,p,l,t,i,this)}}else{const x=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let E=x,A=M;E<A;E++)ef.fromBufferAttribute(g,E),B_(ef,E,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function B_(s,t,i,r,l,c,h){const d=Ip.distanceSqToPoint(s);if(d<i){const p=new k;Ip.closestPointToPoint(s,p),p.applyMatrix4(r);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class kx extends mi{constructor(t,i,r,l,c,h,d,p,m){super(t,i,r,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $p extends ki{constructor(t=1,i=1,r=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],g=[],x=[],M=[];let E=0;const A=[],S=r/2;let _=0;P(),h===!1&&(t>0&&O(!0),i>0&&O(!1)),this.setIndex(v),this.setAttribute("position",new pi(g,3)),this.setAttribute("normal",new pi(x,3)),this.setAttribute("uv",new pi(M,2));function P(){const D=new k,W=new k;let N=0;const U=(i-t)/r;for(let G=0;G<=c;G++){const C=[],w=G/c,H=w*(i-t)+t;for(let B=0;B<=l;B++){const Z=B/l,ft=Z*p+d,gt=Math.sin(ft),I=Math.cos(ft);W.x=H*gt,W.y=-w*r+S,W.z=H*I,g.push(W.x,W.y,W.z),D.set(gt,U,I).normalize(),x.push(D.x,D.y,D.z),M.push(Z,1-w),C.push(E++)}A.push(C)}for(let G=0;G<l;G++)for(let C=0;C<c;C++){const w=A[C][G],H=A[C+1][G],B=A[C+1][G+1],Z=A[C][G+1];(t>0||C!==0)&&(v.push(w,H,Z),N+=3),(i>0||C!==c-1)&&(v.push(H,B,Z),N+=3)}m.addGroup(_,N,0),_+=N}function O(D){const W=E,N=new Ue,U=new k;let G=0;const C=D===!0?t:i,w=D===!0?1:-1;for(let B=1;B<=l;B++)g.push(0,S*w,0),x.push(0,w,0),M.push(.5,.5),E++;const H=E;for(let B=0;B<=l;B++){const ft=B/l*p+d,gt=Math.cos(ft),I=Math.sin(ft);U.x=C*I,U.y=S*w,U.z=C*gt,g.push(U.x,U.y,U.z),x.push(0,w,0),N.x=gt*.5+.5,N.y=I*.5*w+.5,M.push(N.x,N.y),E++}for(let B=0;B<l;B++){const Z=W+B,ft=H+B;D===!0?v.push(ft,ft+1,Z):v.push(ft+1,ft,Z),G+=3}m.addGroup(_,G,D===!0?1:2),_+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $p(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zo extends ki{constructor(t=1,i=32,r=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let m=0;const v=[],g=new k,x=new k,M=[],E=[],A=[],S=[];for(let _=0;_<=r;_++){const P=[],O=_/r;let D=0;_===0&&h===0?D=.5/i:_===r&&p===Math.PI&&(D=-.5/i);for(let W=0;W<=i;W++){const N=W/i;g.x=-t*Math.cos(l+N*c)*Math.sin(h+O*d),g.y=t*Math.cos(h+O*d),g.z=t*Math.sin(l+N*c)*Math.sin(h+O*d),E.push(g.x,g.y,g.z),x.copy(g).normalize(),A.push(x.x,x.y,x.z),S.push(N+D,1-O),P.push(m++)}v.push(P)}for(let _=0;_<r;_++)for(let P=0;P<i;P++){const O=v[_][P+1],D=v[_][P],W=v[_+1][P],N=v[_+1][P+1];(_!==0||h>0)&&M.push(O,D,N),(_!==r-1||p<Math.PI)&&M.push(D,W,N)}this.setIndex(M),this.setAttribute("position",new pi(E,3)),this.setAttribute("normal",new pi(A,3)),this.setAttribute("uv",new pi(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}const F_={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class mA{constructor(t,i,r){const l=this;let c=!1,h=0,d=0,p;const m=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=r,this.itemStart=function(v){d++,c===!1&&l.onStart!==void 0&&l.onStart(v,h,d),c=!0},this.itemEnd=function(v){h++,l.onProgress!==void 0&&l.onProgress(v,h,d),h===d&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return p?p(v):v},this.setURLModifier=function(v){return p=v,this},this.addHandler=function(v,g){return m.push(v,g),this},this.removeHandler=function(v){const g=m.indexOf(v);return g!==-1&&m.splice(g,2),this},this.getHandler=function(v){for(let g=0,x=m.length;g<x;g+=2){const M=m[g],E=m[g+1];if(M.global&&(M.lastIndex=0),M.test(v))return E}return null}}}const gA=new mA;class tm{constructor(t){this.manager=t!==void 0?t:gA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){const r=this;return new Promise(function(l,c){r.load(t,l,i,c)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}tm.DEFAULT_MATERIAL_NAME="__DEFAULT";class vA extends tm{constructor(t){super(t)}load(t,i,r,l){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const c=this,h=F_.get(t);if(h!==void 0)return c.manager.itemStart(t),setTimeout(function(){i&&i(h),c.manager.itemEnd(t)},0),h;const d=Mc("img");function p(){v(),F_.add(t,this),i&&i(this),c.manager.itemEnd(t)}function m(g){v(),l&&l(g),c.manager.itemError(t),c.manager.itemEnd(t)}function v(){d.removeEventListener("load",p,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",p,!1),d.addEventListener("error",m,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),c.manager.itemStart(t),d.src=t,d}}class _A extends tm{constructor(t){super(t)}load(t,i,r,l){const c=new mi,h=new vA(this.manager);return h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(t,function(d){c.image=d,c.needsUpdate=!0,i!==void 0&&i(c)},r,l),c}}const H_=new wn;class Wx{constructor(t,i,r=0,l=1/0){this.ray=new Kp(t,i),this.near=r,this.far=l,this.camera=null,this.layers=new Qp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return H_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(H_),this}intersectObject(t,i=!0,r=[]){return Bp(t,this,r,i),r.sort(G_),r}intersectObjects(t,i=!0,r=[]){for(let l=0,c=t.length;l<c;l++)Bp(t[l],this,r,i);return r.sort(G_),r}}function G_(s,t){return s.distance-t.distance}function Bp(s,t,i,r){let l=!0;if(s.layers.test(t.layers)&&s.raycast(t,i)===!1&&(l=!1),l===!0&&r===!0){const c=s.children;for(let h=0,d=c.length;h<d;h++)Bp(c[h],t,i,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);const Ri={text:"OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},Xa={url:"https://www.esri.com/en-us/legal/terms/data-attributions"},V_={BLUE_MARBLE:{text:"Imagery: ",links:[{text:"NASA Blue Marble",url:"https://visibleearth.nasa.gov/collection/1484/blue-marble"},{text:"Esri, Maxar, Earthstar Geographics, GIS User Community",url:"https://www.esri.com/en-us/legal/terms/data-attributions"}]},NASA_VIIRS:{text:"Imagery: ",links:[{text:"NASA EOSDIS GIBS",url:"https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/gibs"},{text:"VIIRS (NOAA-20)",url:"https://www.earthdata.nasa.gov/data/instruments/viirs"}]},OPENTOPOMAP:{text:"© ",links:[Ri,{text:"SRTM",url:"https://www2.jpl.nasa.gov/srtm/"},{text:"OpenTopoMap (CC-BY-SA)",url:"https://opentopomap.org/"}]},STANDARD:{text:"© ",links:[Ri]},ESRI_TOPO:{text:"Map: ",links:[{text:"Esri, HERE, Garmin, FAO, NOAA, USGS",url:Xa.url},Ri]},DARK:{text:"Map: ",links:[{text:"Esri, HERE, Garmin",url:Xa.url},Ri]},SENTINEL2:{text:"Imagery: ",links:[{text:"Sentinel-2 cloudless 2016 by EOX IT Services GmbH (Copernicus Sentinel data 2016)",url:"https://s2maps.eu"}]},NASA_RELIEF:{text:"Imagery: ",links:[{text:"NASA Blue Marble shaded relief and bathymetry",url:"https://visibleearth.nasa.gov/collection/1484/blue-marble"}]},OSM_DE:{text:"© ",links:[Ri,{text:"OpenStreetMap Deutschland",url:"https://www.openstreetmap.de/"}]},ESRI_STREET:{text:"Map: ",links:[{text:"Esri, HERE, Garmin, USGS, METI/NASA, EPA, USDA",url:Xa.url},Ri]},NATGEO:{text:"Map: ",links:[{text:"National Geographic, Esri, Garmin, HERE, UNEP-WCMC, USGS, NASA, ESA, METI, NRCAN, GEBCO, NOAA, iPC",url:Xa.url}]},PHYSICAL:{text:"Map: ",links:[{text:"US National Park Service, Esri",url:Xa.url}]},SHADED_RELIEF:{text:"Map: ",links:[{text:"Esri",url:Xa.url}]},OCEAN:{text:"Map: ",links:[{text:"Esri, Garmin, GEBCO, NOAA NGDC and other contributors",url:Xa.url}]},LIGHT:{text:"Map: ",links:[{text:"Esri, HERE, Garmin",url:Xa.url},Ri]}},xA={HIKING_TRAILS:{text:"Trails: © ",links:[{text:"Waymarked Trails",url:"https://waymarkedtrails.org/"},Ri]},CYCLING_ROUTES:{text:"Routes: © ",links:[{text:"Waymarked Trails",url:"https://waymarkedtrails.org/"},Ri]},MTB_TRAILS:{text:"Trails: © ",links:[{text:"Waymarked Trails",url:"https://waymarkedtrails.org/"},Ri]},OPEN_RAILWAY_MAP:{text:"Railways: © ",links:[{text:"OpenRailwayMap",url:"https://www.openrailwaymap.org/"},Ri]},PLACE_LABELS:{text:"Places: ",links:[{text:"Esri, HERE, Garmin",url:Xa.url}]},ROADS:{text:"Roads: ",links:[{text:"Esri, HERE, Garmin",url:Xa.url},Ri]},BORDERS:{text:"Coastlines: ",links:[{text:"NASA GIBS, Natural Earth",url:"https://www.naturalearthdata.com/"}]},SEAMARKS:{text:"Sea marks: © ",links:[{text:"OpenSeaMap",url:"https://www.openseamap.org/"},Ri]},PISTES:{text:"Pistes: © ",links:[{text:"OpenSnowMap",url:"https://www.opensnowmap.org/"},{text:"OpenSkiMap",url:"https://openskimap.org/"},Ri]}},yA={text:"Night lights: ",links:[{text:"NASA Black Marble",url:"https://earthobservatory.nasa.gov/features/NightLights"}]},SA={text:"Water: © ",links:[Ri]},MA={text:"Terrain: ",links:[{text:"AWS Terrain Tiles (SRTM, GMTED, ETOPO1 and others)",url:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md"}]},Os=({a:s})=>tt.jsxs("div",{className:"whitespace-nowrap",children:[tt.jsx("span",{children:s.text}),s.links.map((t,i)=>tt.jsxs(cx.Fragment,{children:[i>0&&tt.jsx("span",{className:"mx-1 text-zinc-600",children:"·"}),tt.jsx("a",{href:t.url,target:"_blank",rel:"noopener noreferrer",className:"hover:text-white hover:underline transition-colors",children:t.text})]},t.url+i))]}),EA=({mapLayer:s,overlayLayer:t,sidebarOffset:i,showNightLights:r,showWaterCredit:l,showTerrain:c,showClouds:h,showAurora:d})=>{const p=t!=="NONE"?xA[t]:null;return tt.jsxs("div",{className:"fixed bottom-3 z-30 text-right text-[11px] leading-[1.5] text-zinc-400 [text-shadow:0_1px_3px_rgba(0,0,0,0.9)] transition-[right] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] max-w-[calc(100vw-28px)]",style:{right:`${i+14}px`},children:[tt.jsx(Os,{a:V_[s]??V_.BLUE_MARBLE}),p&&tt.jsx(Os,{a:p}),c&&tt.jsx(Os,{a:MA}),h&&tt.jsx(Os,{a:{text:"Clouds: ",links:[{text:"Open-Meteo.com (current weather)",url:"https://open-meteo.com/"}]}}),d&&tt.jsx(Os,{a:{text:"Aurora activity: ",links:[{text:"NOAA Space Weather Prediction Center",url:"https://www.swpc.noaa.gov/"}]}}),(r||l)&&tt.jsxs("div",{className:"whitespace-nowrap flex justify-end gap-3",children:[r&&tt.jsx(Os,{a:yA}),l&&tt.jsx(Os,{a:SA})]})]})},ye=256;class bA{constructor(){this.cache=new Map,this.failed=new Map,this.pending=new Map,this.queue=[],this.active=0,this.maxActive=18,this.maxCache=1200,this.checkCanvas=null}get busy(){return this.active+this.queue.length}peek(t){return this.cache.get(t)??null}request(t,i,r,l,c){const h=this.cache.get(t);if(h){this.cache.delete(t),this.cache.set(t,h),l(h);return}const d=this.failed.get(t);if(d!==void 0&&performance.now()-d<6e4){l(null);return}this.failed.delete(t);const p=this.pending.get(t);if(p){p.cbs.push(l),p.priority=Math.min(p.priority,r);return}const m={url:t,priority:r,cbs:[l],validate:c,z:i};this.pending.set(t,m),this.queue.push(m),this.pump()}prune(t){this.queue=this.queue.filter(i=>t(i.url)?!0:(this.pending.delete(i.url),!1))}isPlaceholder(t){this.checkCanvas||(this.checkCanvas=document.createElement("canvas"),this.checkCanvas.width=16,this.checkCanvas.height=16);const i=this.checkCanvas.getContext("2d",{willReadFrequently:!0});i.clearRect(0,0,16,16),i.drawImage(t,0,0,16,16);const r=i.getImageData(0,0,16,16).data;let l=0;for(let c=0;c<r.length;c+=4){const h=r[c],d=r[c+1],p=r[c+2];Math.abs(h-d)<8&&Math.abs(d-p)<8&&h>185&&h<240&&l++}return l>200}pump(){for(this.queue.length>1&&this.queue.sort((t,i)=>t.priority-i.priority);this.active<this.maxActive&&this.queue.length;){const t=this.queue.shift();this.active++;const i=new Image;i.crossOrigin="anonymous",i.decoding="async";let r=!1;const l=h=>{r||(r=!0,clearTimeout(c),this.active--,this.pending.delete(t.url),h&&t.validate&&!t.validate(i,t.z)&&(h=!1),h?(this.cache.set(t.url,i),this.cache.size>this.maxCache&&this.cache.delete(this.cache.keys().next().value)):this.failed.set(t.url,performance.now()),t.cbs.forEach(d=>d(h?i:null)),this.pump())},c=setTimeout(()=>l(!1),15e3);i.onload=()=>l(!0),i.onerror=()=>l(!1),i.src=t.url}}}const ol=new bA,lc=(s,t)=>t<9||!ol.isPlaceholder(s),Fp=new Map,Xx=s=>{const t=Fp.get(s),i=t&&t.pop();if(i)return i;const r=document.createElement("canvas");return r.width=s,r.height=s,r},qx=s=>{const t=Fp.get(s.width)||[];t.length<2&&t.push(s),Fp.set(s.width,t)};class TA{constructor(t,i,r){this.spec=t,this.isData=i,this.canvas=null,this.texture=null,this.z=-1,this.ox=0,this.oy=0,this.w=0,this.active=!1,this.dirty=!1,this.lastUpload=0,this.gen=0,this.wanted=new Set,this.uL={value:new un},this.uLn={value:new un},this.uTex={value:r}}ensureTexture(){if(this.texture&&this.canvas)return;this.canvas=Xx(this.spec.N*ye),this.canvas.getContext("2d").clearRect(0,0,this.canvas.width,this.canvas.height);const t=new kx(this.canvas);t.colorSpace=this.isData?Tr:Si,t.wrapS=Oa,t.wrapT=Oa,t.minFilter=wr,t.magFilter=Vi,t.anisotropy=8,this.texture=t}dispose(t){var i;(i=this.texture)==null||i.dispose(),this.canvas&&qx(this.canvas),this.texture=null,this.canvas=null,this.uTex.value=t,this.uLn.value.z=0,this.active=!1,this.gen++,this.wanted.clear()}}const Hp=new Set;class cc{constructor(t,i){this.specs=t,this.isData=i,this.source=null,this.enabled=!1,this.empty=new Pp(new Uint8Array([0,0,0,0]),1,1),this.empty.needsUpdate=!0,this.levels=t.map(r=>new TA(r,i,this.empty)),Hp.add(this)}setSource(t){this.source=t,this.enabled=!!t,this.levels.forEach(i=>i.dispose(this.empty)),k_()}update(t,i){const r=this.source;r&&this.levels.forEach((l,c)=>{const h=l.spec;let d;if(h.fixedZ!==void 0){if(h.fixedZ<r.minZoom)return;d=Math.min(h.fixedZ,r.maxZoom)}else if(d=Math.min(r.maxZoom,Math.floor(i)+(h.dz??0)),d<r.minZoom||d<0){l.active&&(l.active=!1,l.gen++,l.wanted.clear(),l.uLn.value.z=0);return}const p=2**d,m=h.N,[v,g]=t(d);let x=0,M=0,E=p;if(p>m){if(E=m,l.active&&l.z===d){let A=v*p-(l.ox+m/2);A-=p*Math.round(A/p);const S=g*p-(l.oy+m/2),_=l.oy===0&&S<0||l.oy===p-m&&S>0;if(Math.abs(A)<m*.2&&(Math.abs(S)<m*.2||_))return}x=Math.floor(v*p-m/2+.5),x=(x%p+p)%p,M=Math.min(Math.max(Math.round(g*p-m/2),0),p-m)}else if(l.active&&l.z===d)return;this.relayout(l,c,d,x,M,E)})}relayout(t,i,r,l,c,h){const d=this.source,p=t.active&&!!t.canvas;t.ensureTexture();const m=t.canvas.width,v=Xx(m),g=v.getContext("2d");if(g.clearRect(0,0,m,m),g.imageSmoothingEnabled=!0,p){const S=2**(r-t.z),_=2**r;let P=t.ox*S-l;P-=_*Math.round(P/_);const O=t.oy*S-c,D=t.w*ye;for(const W of[0,-_,_]){const N=(P+W)*ye;N+D*S<0||N>m||g.drawImage(t.canvas,0,0,D,D,N,O*ye,D*S,D*S)}}qx(t.canvas),t.canvas=v,t.texture.image=v,t.z=r,t.ox=l,t.oy=c,t.w=h,t.active=!0,t.dirty=!0,t.lastUpload=0;const x=++t.gen;t.uLn.value.set(2**r,t.spec.N,1,r),t.uTex.value=t.texture;const M=2**r,E=[];for(let S=0;S<h;S++)for(let _=0;_<h;_++)E.push({tx:_,ty:S,d:Math.hypot(_-h/2+.5,S-h/2+.5)});E.sort((S,_)=>S.d-_.d),t.wanted.clear();const A=t.spec.fixedZ!==void 0?-500:0;for(const S of E){const _=(l+S.tx)%M,P=c+S.ty,O=d.render?d.render(r,_,P):null;if(O){const W=t.canvas.getContext("2d");W.clearRect(S.tx*ye,S.ty*ye,ye,ye),W.drawImage(O,S.tx*ye,S.ty*ye,ye,ye),t.dirty=!0;continue}const D=d.url(r,_,P);t.wanted.add(D),ol.request(D,r,A+i*100+S.d,W=>{if(t.gen!==x||!t.canvas)return;const N=t.canvas.getContext("2d");if(!W){for(let U=1;U<=6&&r-U>=0;U++){const G=r-U,C=2**U,w=ol.peek(d.url(G,Math.floor(_/C),Math.floor(P/C)));if(!w)continue;const H=ye/C;N.clearRect(S.tx*ye,S.ty*ye,ye,ye),N.drawImage(w,_%C*H,P%C*H,H,H,S.tx*ye,S.ty*ye,ye,ye),t.dirty=!0;break}return}N.clearRect(S.tx*ye,S.ty*ye,ye,ye),N.drawImage(W,S.tx*ye,S.ty*ye,ye,ye),t.dirty=!0},d.validate)}k_()}sync(t,i,r,l){for(const c of this.levels){if(!c.active){c.uLn.value.z=0;continue}const h=2**c.z,d=2**(c.z-t);let p=i*d-c.ox;p-=h*Math.round(p/h),c.uL.value.set(d,p,r*d-c.oy,c.w),c.dirty&&c.texture&&l-c.lastUpload>140&&(c.texture.needsUpdate=!0,c.dirty=!1,c.lastUpload=l)}}wants(t){return this.levels.some(i=>i.wanted.has(t))}dispose(){this.levels.forEach(t=>t.dispose(this.empty)),Hp.delete(this)}}function k_(){ol.prune(s=>{for(const t of Hp)if(t.wants(s))return!0;return!1})}const AA=`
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
`,uc=new Map;let fc=null;function W_(s,t,i){const r=Math.max(Math.min(i,85),-85)*Math.PI/180,l=(t+180)/360%1,c=(1-Math.log(Math.tan(Math.PI/4+r/2))/Math.PI)/2;for(let h=s.maxZoom;h>=0;h--){const d=2**h,p=Math.floor((l%1+1)%1*d),m=Math.floor(c*d),v=s.url(h,p,m);let g=uc.get(v);if(!g){const A=ol.peek(v);if(!A)continue;fc||(fc=document.createElement("canvas"),fc.width=ye,fc.height=ye);const S=fc.getContext("2d",{willReadFrequently:!0});S.clearRect(0,0,ye,ye),S.drawImage(A,0,0,ye,ye),g=S.getImageData(0,0,ye,ye).data,uc.set(v,g),uc.size>48&&uc.delete(uc.keys().next().value)}const x=Math.min(ye-1,Math.floor((l*d-p)*ye)),E=(Math.min(ye-1,Math.floor((c*d-m)*ye))*ye+x)*4;return g[E]*256+g[E+1]+g[E+2]/256-32768}return null}const Xo=(s,t,i)=>Math.min(i,Math.max(t,s)),hc=s=>s-2*Math.PI*Math.round(s/(2*Math.PI)),kd=new k(0,1,0);class wA{constructor(t,i){this.camera=t,this.dom=i,this.target=new k,this.base=new k(0,0,250),this.tilt=0,this.heading=0,this.pivotRadius=50,this.maxTilt=ma.degToRad(80),this.autoRotate=!1,this.minGap=.003,this.maxDistance=2500,this.onStart=()=>{},this.pickWorld=()=>null,this.is3D=()=>!0,this.pointers=new Map,this.mode="none",this.grabPoint=null,this.last={x:0,y:0},this.pinchStart=[],this.pinchDist=0,this.pinchAngle=0,this.samples=[],this.fling=null,this.tiltGoal=null,this.raycaster=new Wx,this.ndc=new Ue,this.onContext=r=>r.preventDefault(),this.onDown=r=>{try{this.dom.setPointerCapture(r.pointerId)}catch{}if(this.pointers.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.fling=null,this.samples=[],this.onStart(),this.pointers.size===2){const[l,c]=[...this.pointers.values()];this.pinchStart=[{...l},{...c}],this.pinchDist=Math.hypot(l.x-c.x,l.y-c.y),this.pinchAngle=Math.atan2(c.y-l.y,c.x-l.x),this.last={x:(l.x+c.x)/2,y:(l.y+c.y)/2},this.grabPoint=this.pickWorld(this.last.x,this.last.y),this.mode="pinch?";return}if(this.last={x:r.clientX,y:r.clientY},r.button===2||r.button===1||r.shiftKey||r.ctrlKey||r.metaKey){this.mode="tilt";return}this.grabPoint=this.pickWorld(r.clientX,r.clientY),!this.grabPoint&&!this.is3D()&&(this.grabPoint=this.ray(r.clientX,r.clientY).intersectPlane(new br(new k(0,0,1),0),new k)),this.mode=this.grabPoint?"grab":"turn"},this.onMove=r=>{if(!this.pointers.has(r.pointerId))return;this.pointers.set(r.pointerId,{x:r.clientX,y:r.clientY});const l=performance.now();if((this.mode==="pinch?"||this.mode==="pinch"||this.mode==="tilt2")&&this.pointers.size>=2){const[d,p]=[...this.pointers.values()],m=Math.hypot(d.x-p.x,d.y-p.y),v=Math.atan2(p.y-d.y,p.x-d.x),g={x:(d.x+p.x)/2,y:(d.y+p.y)/2};if(this.mode==="pinch?"){const[x,M]=this.pinchStart,E={x:d.x-x.x,y:d.y-x.y},A={x:p.x-M.x,y:p.y-M.y};if(Math.hypot(E.x,E.y)+Math.hypot(A.x,A.y)<12)return;const S=Math.abs(E.y)>2*Math.abs(E.x)&&Math.abs(A.y)>2*Math.abs(A.x)&&Math.sign(E.y)===Math.sign(A.y),_=Math.abs(m-this.pinchDist)<.15*this.pinchDist;this.mode=S&&_?"tilt2":"pinch"}if(this.mode==="tilt2")this.tiltTurn(0,g.y-this.last.y);else{this.pinchDist>0&&m>0&&this.zoomAt(g.x,g.y,this.pinchDist/m);const x=hc(v-this.pinchAngle);Math.abs(x)>1e-4&&(this.heading=hc(this.heading+x),this.apply()),this.grabPoint&&this.solveGrab(this.grabPoint,g.x,g.y)}this.pinchDist=m,this.pinchAngle=v,this.last=g;return}const c=r.clientX-this.last.x,h=r.clientY-this.last.y;if(this.mode==="grab"&&this.grabPoint){const d=this.solveGrab(this.grabPoint,r.clientX,r.clientY);d&&this.samples.push(this.is3D()?{t:l,a:0,b:0,rot:d}:{t:l,a:d.x,b:d.y})}else if(this.mode==="tilt")this.tiltTurn(c,h);else if(this.mode==="turn"&&this.is3D()){const d=this.getAngles(),p=-c*.006,m=h*.006;this.setAngles(d.theta+p,d.elev+m,d.dist),this.samples.push({t:l,a:p,b:m})}this.last={x:r.clientX,y:r.clientY},this.samples=this.samples.filter(d=>l-d.t<100)},this.onUp=r=>{this.pointers.delete(r.pointerId);try{this.dom.hasPointerCapture(r.pointerId)&&this.dom.releasePointerCapture(r.pointerId)}catch{}if(this.pointers.size===1&&(this.mode==="pinch"||this.mode==="pinch?"||this.mode==="tilt2")){const[h]=[...this.pointers.values()];this.last={x:h.x,y:h.y},this.grabPoint=this.pickWorld(h.x,h.y),this.mode=this.grabPoint?"grab":"none",this.samples=[];return}if(this.pointers.size>0)return;const l=performance.now(),c=this.samples.filter(h=>l-h.t<80);if(c.length>=2&&(this.mode==="grab"||this.mode==="turn")){const h=Math.max((l-c[0].t)/1e3,.016),d=c.reduce((g,x)=>g+x.a,0)/h,p=c.reduce((g,x)=>g+x.b,0)/h,m=!this.is3D()&&this.mode==="grab",v=c.some(g=>g.rot)?c.reduce((g,x)=>x.rot?g.add(x.rot):g,new k).divideScalar(h):void 0;v?v.length()>.08&&(this.fling={a:0,b:0,plane:!1,spin:v}):Math.hypot(d,p)>(m?.5:.08)&&(this.fling={a:d,b:p,plane:m})}this.mode="none",this.grabPoint=null,this.samples=[]},this.onWheel=r=>{r.preventDefault(),this.fling=null,this.onStart();let l=r.deltaY;r.deltaMode===1?l*=16:r.deltaMode===2&&(l*=400),r.ctrlKey&&Math.abs(l)<30&&!Number.isInteger(r.deltaY)&&(l*=4);const c=Xo(Math.exp(l*.0016),.4,2.5);this.zoomAt(r.clientX,r.clientY,c)},this.base.copy(t.position),i.addEventListener("pointerdown",this.onDown),i.addEventListener("pointermove",this.onMove),i.addEventListener("pointerup",this.onUp),i.addEventListener("pointercancel",this.onUp),i.addEventListener("wheel",this.onWheel,{passive:!1}),i.addEventListener("contextmenu",this.onContext)}dispose(){this.dom.removeEventListener("pointerdown",this.onDown),this.dom.removeEventListener("pointermove",this.onMove),this.dom.removeEventListener("pointerup",this.onUp),this.dom.removeEventListener("pointercancel",this.onUp),this.dom.removeEventListener("wheel",this.onWheel),this.dom.removeEventListener("contextmenu",this.onContext)}get interacting(){return this.mode!=="none"}resetTilt(){this.tiltGoal={tilt:0,heading:0}}apply(){const t=this.camera;let i,r,l;if(this.is3D()){const m=this.base.clone().sub(this.target),v=Math.max(m.length(),1e-6);i=m.divideScalar(v);const g=Math.min(this.pivotRadius,v-1e-5);r=this.target.clone().addScaledVector(i,g),l=v-g}else i=new k(0,0,1),r=this.target.clone(),l=Math.max(this.base.z-this.target.z,1e-5);let c=new k().crossVectors(kd,i);c.lengthSq()<1e-10&&c.set(1,0,0),c.normalize();const d=new k().crossVectors(i,c).multiplyScalar(Math.cos(this.heading)).addScaledVector(c,Math.sin(this.heading)),p=this.tilt;t.position.copy(r).addScaledVector(i,Math.cos(p)*l).addScaledVector(d,-Math.sin(p)*l),t.up.copy(d).multiplyScalar(Math.cos(p)).addScaledVector(i,Math.sin(p)).normalize(),t.lookAt(r),t.updateMatrixWorld()}frame(){const t=this.base.clone().sub(this.target).normalize(),i=new k().crossVectors(kd,t);i.lengthSq()<1e-10&&i.set(1,0,0),i.normalize();const r=new k().crossVectors(t,i);return{up:t,east:i,north:r}}rotateRig(t){const i=this.frame(),r=i.north.clone().multiplyScalar(Math.cos(this.heading)).addScaledVector(i.east,Math.sin(this.heading)).applyQuaternion(t),l=this.base.clone().sub(this.target).applyQuaternion(t);this.base.copy(this.target).add(l);const c=this.frame();this.heading=Math.atan2(r.dot(c.east),r.dot(c.north))}getAngles(){const t=this.base.clone().sub(this.target),i=t.length();return{theta:Math.atan2(t.x,t.z),elev:Math.asin(Xo(t.y/Math.max(i,1e-9),-1,1)),dist:i}}setAngles(t,i,r){r=Xo(r,1e-4,this.maxDistance),this.is3D()?(i=Xo(i,-1.553,1.553),this.base.set(this.target.x+r*Math.cos(i)*Math.sin(t),this.target.y+r*Math.sin(i),this.target.z+r*Math.cos(i)*Math.cos(t))):this.base.set(this.target.x,this.target.y,this.target.z+r),this.apply()}ray(t,i){const r=this.dom.getBoundingClientRect();return this.ndc.set((t-r.left)/r.width*2-1,-((i-r.top)/r.height)*2+1),this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray}solveGrab(t,i,r){if(!this.is3D()){const v=this.ray(i,r).intersectPlane(new br(new k(0,0,1),-t.z),new k);if(!v)return null;const g=t.clone().sub(v);return g.z=0,this.base.add(g),this.target.add(g),this.apply(),g}const l=t.clone().sub(this.target).length();if(l<1e-6)return null;const c=t.clone().sub(this.target).normalize(),h=new Ya;for(let v=0;v<3;v++){const g=this.ray(i,r);let x=g.intersectSphere(new fl(this.target,l),new k);x||(x=g.closestPointToPoint(this.target,new k).sub(this.target).setLength(l).add(this.target));const M=x.sub(this.target).normalize(),E=M.angleTo(c);if(E<1e-9)break;const A=new Ya().setFromUnitVectors(M,c);E>.5&&A.slerp(new Ya,1-.5/E),this.rotateRig(A),this.apply(),h.premultiply(A)}const d=Math.min(Math.max(h.w,-1),1),p=2*Math.acos(d),m=Math.sqrt(Math.max(1-d*d,0));return m>1e-9?new k(h.x,h.y,h.z).multiplyScalar(p/m):new k}zoomAt(t,i,r){const l=this.pickWorld(t,i);if(!this.is3D()){const g=l??this.target.clone(),x=Math.max(this.base.z-this.target.z,1e-5),M=this.camera.position.distanceTo(g),E=Xo(M*r,this.minGap,this.maxDistance)/Math.max(M,1e-9),A=this.target.clone().sub(g);this.target.copy(g).addScaledVector(A,E),this.target.z=0,this.base.set(this.target.x,this.target.y,x*E),this.apply();return}const c=this.base.clone().sub(this.target),h=c.length(),d=l?this.camera.position.distanceTo(l):Math.max(h*.5,1),p=Math.max(d*r,this.minGap),m=this.pivotRadius+this.minGap,v=Math.min(Math.max(h-(d-p),m),this.maxDistance);this.base.copy(this.target).add(c.setLength(v)),this.apply(),l&&this.solveGrab(l,t,i)}tiltTurn(t,i){this.tiltGoal=null,this.heading=hc(this.heading-t*.006),this.tilt=Xo(this.tilt-i*.006,0,this.maxTilt),this.apply()}update(t){var i;if(this.fling&&this.mode==="none"){const r=this.fling;if(r.plane){const h=new k(r.a*t,r.b*t,0);this.base.add(h),this.target.add(h)}else if(r.spin){const h=r.spin.length()*t;h>0&&(this.rotateRig(new Ya().setFromAxisAngle(r.spin.clone().normalize(),h)),this.apply())}else{const h=this.getAngles();this.setAngles(h.theta+r.a*t,h.elev+r.b*t,h.dist)}const l=Math.exp(-3.2*t);r.a*=l,r.b*=l,(i=r.spin)==null||i.multiplyScalar(l),(r.spin?r.spin.length():Math.hypot(r.a,r.b))<(r.plane?.02:5e-4)&&(this.fling=null)}if(this.autoRotate&&this.mode==="none"&&!this.fling&&this.is3D()){const r=Math.max(this.base.distanceTo(this.target)-this.pivotRadius,0);this.rotateRig(new Ya().setFromAxisAngle(kd,t*.12*Math.min(1,r/150))),this.apply()}if(this.tiltGoal){const r=Math.min(t*5,1);this.tilt+=(this.tiltGoal.tilt-this.tilt)*r,this.heading+=hc(this.tiltGoal.heading-this.heading)*r,Math.abs(this.tilt-this.tiltGoal.tilt)<1e-4&&Math.abs(hc(this.heading-this.tiltGoal.heading))<1e-4&&(this.tilt=this.tiltGoal.tilt,this.heading=this.tiltGoal.heading,this.tiltGoal=null)}}stopFling(){this.fling=null}}function RA(s,t){const i=2*Math.PI/365*(t-1+(s-12)/24),r=.006918-.399912*Math.cos(i)+.070257*Math.sin(i)-.006758*Math.cos(2*i)+907e-6*Math.sin(2*i)-.002697*Math.cos(3*i)+.00148*Math.sin(3*i),l=229.18*(75e-6+.001868*Math.cos(i)-.032077*Math.sin(i)-.014615*Math.cos(2*i)-.040849*Math.sin(2*i)),c=-15*(s-12+l/60)*(Math.PI/180);return{decl:r,lon:c}}const ii="https://server.arcgisonline.com/ArcGIS/rest/services",Gs="https://gibs.earthdata.nasa.gov/wmts/epsg3857/best",Yx=(s,t)=>"abc"[(s+t)%3],X_=()=>{const s=new Date;return s.setDate(s.getDate()-1),s.toISOString().split("T")[0]},$o={BLUE_MARBLE:{name:"Satellite",staticUrl:"/Projection-lab/blue-marble.jpg",source:{url:(s,t,i)=>`${ii}/World_Imagery/MapServer/tile/${s}/${i}/${t}`,minZoom:5,maxZoom:19,validate:lc},imagery:!0,thumb:"/Projection-lab/blue-marble.jpg"},NASA_VIIRS:{name:"NASA daily",source:{url:(s,t,i)=>`${Gs}/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/${X_()}/GoogleMapsCompatible_Level9/${s}/${i}/${t}.jpg`,minZoom:0,maxZoom:9},imagery:!0,thumb:`${Gs}/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/${X_()}/GoogleMapsCompatible_Level9/0/0/0.jpg`},SENTINEL2:{name:"Sentinel-2",source:{url:(s,t,i)=>`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${s}/${i}/${t}.jpg`,minZoom:0,maxZoom:14},imagery:!0,thumb:"https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/0/0/0.jpg"},NASA_RELIEF:{name:"Relief and sea floor",source:{url:(s,t,i)=>`${Gs}/BlueMarble_ShadedRelief_Bathymetry/default/2004-08-01/GoogleMapsCompatible_Level8/${s}/${i}/${t}.jpeg`,minZoom:0,maxZoom:8},imagery:!0,thumb:`${Gs}/BlueMarble_ShadedRelief_Bathymetry/default/2004-08-01/GoogleMapsCompatible_Level8/0/0/0.jpeg`},OPENTOPOMAP:{name:"Topographic",source:{url:(s,t,i)=>`https://${Yx(t,i)}.tile.opentopomap.org/${s}/${t}/${i}.png`,minZoom:0,maxZoom:17},imagery:!1,thumb:"https://a.tile.opentopomap.org/0/0/0.png"},STANDARD:{name:"OpenStreetMap",source:{url:(s,t,i)=>`https://tile.openstreetmap.org/${s}/${t}/${i}.png`,minZoom:0,maxZoom:19},imagery:!1,thumb:"https://tile.openstreetmap.org/0/0/0.png"},OSM_DE:{name:"OSM Germany",source:{url:(s,t,i)=>`https://tile.openstreetmap.de/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},imagery:!1,thumb:"https://tile.openstreetmap.de/0/0/0.png"},ESRI_STREET:{name:"Esri Streets",source:{url:(s,t,i)=>`${ii}/World_Street_Map/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:19,validate:lc},imagery:!1,thumb:`${ii}/World_Street_Map/MapServer/tile/0/0/0`},ESRI_TOPO:{name:"Esri Topo",source:{url:(s,t,i)=>`${ii}/World_Topo_Map/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:19,validate:lc},imagery:!1,thumb:`${ii}/World_Topo_Map/MapServer/tile/0/0/0`},NATGEO:{name:"National Geographic",source:{url:(s,t,i)=>`${ii}/NatGeo_World_Map/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:16,validate:lc},imagery:!1,thumb:`${ii}/NatGeo_World_Map/MapServer/tile/0/0/0`},PHYSICAL:{name:"Physical",source:{url:(s,t,i)=>`${ii}/World_Physical_Map/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:8},imagery:!1,thumb:`${ii}/World_Physical_Map/MapServer/tile/0/0/0`},SHADED_RELIEF:{name:"Shaded relief",source:{url:(s,t,i)=>`${ii}/World_Shaded_Relief/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:13},imagery:!1,thumb:`${ii}/World_Shaded_Relief/MapServer/tile/0/0/0`},OCEAN:{name:"Ocean",source:{url:(s,t,i)=>`${ii}/Ocean/World_Ocean_Base/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:13,validate:lc},imagery:!1,thumb:`${ii}/Ocean/World_Ocean_Base/MapServer/tile/0/0/0`},LIGHT:{name:"Light grey",source:{url:(s,t,i)=>`${ii}/Canvas/World_Light_Gray_Base/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:16},imagery:!1,thumb:`${ii}/Canvas/World_Light_Gray_Base/MapServer/tile/0/0/0`},DARK:{name:"Dark",source:{url:(s,t,i)=>`${ii}/Canvas/World_Dark_Gray_Base/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:16},imagery:!1,thumb:`${ii}/Canvas/World_Dark_Gray_Base/MapServer/tile/0/0/0`}},jx={PLACE_LABELS:{url:(s,t,i)=>`${ii}/Reference/World_Boundaries_and_Places/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:19},ROADS:{url:(s,t,i)=>`${ii}/Reference/World_Transportation/MapServer/tile/${s}/${i}/${t}`,minZoom:0,maxZoom:19},BORDERS:{url:(s,t,i)=>`${Gs}/Coastlines_15m/default/GoogleMapsCompatible_Level13/${s}/${i}/${t}.png`,minZoom:0,maxZoom:13},SEAMARKS:{url:(s,t,i)=>`https://tiles.openseamap.org/seamark/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},PISTES:{url:(s,t,i)=>`https://tiles.opensnowmap.org/pistes/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},HIKING_TRAILS:{url:(s,t,i)=>`https://tile.waymarkedtrails.org/hiking/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},CYCLING_ROUTES:{url:(s,t,i)=>`https://tile.waymarkedtrails.org/cycling/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},MTB_TRAILS:{url:(s,t,i)=>`https://tile.waymarkedtrails.org/mtb/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18},OPEN_RAILWAY_MAP:{url:(s,t,i)=>`https://${Yx(t,i)}.tiles.openrailwaymap.org/standard/${s}/${t}/${i}.png`,minZoom:0,maxZoom:18}},Wd={url:(s,t,i)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${s}/${t}/${i}.png`,minZoom:0,maxZoom:15},CA={url:(s,t,i)=>`${Gs}/OSM_Land_Water_Map/default/GoogleMapsCompatible_Level9/${s}/${i}/${t}.png`,minZoom:0,maxZoom:9},DA=["BLUE_MARBLE","SENTINEL2","NASA_VIIRS","NASA_RELIEF","OPENTOPOMAP","STANDARD","OSM_DE","ESRI_STREET","ESRI_TOPO","NATGEO","PHYSICAL","SHADED_RELIEF","OCEAN","LIGHT","DARK"],UA={url:(s,t,i)=>`${Gs}/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${s}/${i}/${t}.png`,minZoom:0,maxZoom:8},NA=10;let Vs=null,Xd=!1;const q_=[];function LA(s){s&&q_.push(s),!(Vs||Xd)&&(Xd=!0,fetch("https://tiles.openskimap.org/geojson/ski_areas.geojson").then(t=>t.json()).then(t=>{var i,r,l,c;Vs=[];for(const h of t.features||[]){const d=h.geometry,p=h.properties||{};if(!d||d.type!=="Point"||p.status==="abandoned"||p.status==="disused"||!(p.activities||[]).includes("downhill"))continue;const v=((c=(l=(r=(i=p.statistics)==null?void 0:i.runs)==null?void 0:r.byActivity)==null?void 0:l.downhill)==null?void 0:c.byDifficulty)||{};let g=0;for(const x of Object.values(v))g+=x.lengthInKm||0;Vs.push({lon:d.coordinates[0],lat:d.coordinates[1],name:p.name||"",km:g})}Vs.sort((h,d)=>d.km-h.km),q_.splice(0).forEach(h=>h())}).catch(t=>console.warn("Ski areas unavailable:",t)).finally(()=>{Xd=!1}))}function OA(s,t,i){if(s>=NA)return null;const r=document.createElement("canvas");if(r.width=256,r.height=256,!Vs)return r;const l=r.getContext("2d"),c=2**s,h=[],d=s<=3?40:s<=5?15:s<=7?3:0;l.font="600 10px system-ui, sans-serif",l.textAlign="center";for(const p of Vs){if(p.km<d)continue;const m=Math.max(Math.min(p.lat,85),-85)*Math.PI/180,v=((p.lon+180)/360*c-t)*256,g=((1-Math.log(Math.tan(Math.PI/4+m/2))/Math.PI)/2*c-i)*256;if(v<-40||v>296||g<-20||g>276||h.some(([E,A])=>Math.abs(E-v)<13&&Math.abs(A-g)<13))continue;h.push([v,g]);const x=p.km>=60,M=x?6:4.5;l.beginPath(),l.arc(v,g,M+1.5,0,Math.PI*2),l.fillStyle="rgba(255,255,255,0.95)",l.fill(),l.beginPath(),l.arc(v,g,M,0,Math.PI*2),l.fillStyle=x?"#1d6fe0":"#3b8cf0",l.fill(),l.strokeStyle="#fff",l.lineWidth=1;for(let E=0;E<3;E++){const A=E*Math.PI/3;l.beginPath(),l.moveTo(v-Math.cos(A)*(M-1.5),g-Math.sin(A)*(M-1.5)),l.lineTo(v+Math.cos(A)*(M-1.5),g+Math.sin(A)*(M-1.5)),l.stroke()}s>=7&&p.name&&(l.lineWidth=3,l.strokeStyle="rgba(0,0,0,0.7)",l.strokeText(p.name,v,g-M-4),l.fillStyle="#fff",l.fillText(p.name,v,g-M-4))}return r}function Y_(s){return Vs||LA(s),{...jx.PISTES,render:OA}}const qo=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,zA=s=>s*s*(3-2*s),qd=["sphere","cylinder","cone","disc"],PA={SPHERE:"sphere",CYLINDER:"cylinder",CONE:"cone",DISC:"disc"},Yd=["mercator","gallPeters","sinusoidal","robinson","infinite"],j_=["SPHERE","TORUS","CYLINDER","CONE","DISC"],Na=5,en=10*Na,Z_=6371e3,Zx=400750167e-1,K_=(s,t)=>{const i=ma.degToRad(52);return new k(s.x,s.y+t*Math.sin(i),s.z+t*Math.cos(i))},IA=s=>{const t=(Math.min(Math.max(s,.005),.995)-.5)*Math.PI;return(Math.log(Math.tan(Math.PI/4+t/2))/Math.PI+1)/2},zs=(()=>{const s=parseFloat(new URLSearchParams(window.location.search).get("morphspeed")||"1");return Number.isFinite(s)&&s>0?s:1})(),Q_=[2400,700,210,64,20],Yo=(s,t)=>Array.from({length:t},(i,r)=>`uniform sampler2D ${s}${r}T; uniform vec4 ${s}${r}L; uniform vec4 ${s}${r}N;`).join(`
`),em=`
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

  ${AA}
`,Kx=`
  float cHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float cNoise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);   // smoother: no visible grid
    return mix(mix(mix(cHash(i), cHash(i + vec3(1,0,0)), f.x), mix(cHash(i + vec3(0,1,0)), cHash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(cHash(i + vec3(0,0,1)), cHash(i + vec3(1,0,1)), f.x), mix(cHash(i + vec3(0,1,1)), cHash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  // how much of an octave of this size can be seen (fades out below a pixel)
  float cloudDetail(float footprint, float freq) { return 1.0 - smoothstep(0.3, 0.9, footprint * freq); }
  // drifting, gently warped domain so shapes look organic
  vec3 cloudDomain(vec3 p, float time) {
    vec3 q = p + vec3(time * 0.0012, 0.0, time * 0.0007);
    // big slow swirls (weather-system size), then a smaller wobble
    q += (vec3(cNoise(q * 0.12), cNoise(q * 0.12 + 7.3), cNoise(q * 0.12 + 13.1)) - 0.5) * 2.2;
    q += (vec3(cNoise(q * 0.9), cNoise(q * 0.9 + 7.3), cNoise(q * 0.9 + 13.1)) - 0.5) * 0.45;
    return q;
  }
  // billowy shape: octaves fade to their average when smaller than a pixel (no sparkle from afar)
  float cloudShape(vec3 q, float footprint, float rough) {
    // five octaves from weather-system size (~900 km) down to ~5 km; each fades out once it is smaller than a pixel
    const mat3 R1 = mat3(0.80, 0.36, -0.48, -0.60, 0.48, -0.64, 0.0, 0.80, 0.60);
    float w0 = cloudDetail(footprint, 0.14), w1 = cloudDetail(footprint, 0.45), w2 = cloudDetail(footprint, 1.4);
    float w3 = cloudDetail(footprint, 4.2), w4 = cloudDetail(footprint, 12.5), w5 = cloudDetail(footprint, 38.0);
    vec3 q1 = R1 * q, q2 = R1 * q1, q3 = R1 * q2, q4 = R1 * q3, q5 = R1 * q4;
    float n = mix(0.5, cNoise(q * 0.14), w0) * 0.22;
    n += mix(0.5, cNoise(q1 * 0.45), w1) * 0.25;
    n += (w2 > 0.0 ? mix(0.5, mix(cNoise(q2 * 1.4), 1.0 - abs(cNoise(q2 * 1.4) * 2.0 - 1.0), rough * 0.6), w2) : 0.5) * 0.24;
    n += (w3 > 0.0 ? mix(0.5, 1.0 - abs(cNoise(q3 * 4.2) * 2.0 - 1.0), w3 * rough) : 0.5) * 0.17;
    n += (w4 > 0.0 ? mix(0.5, 1.0 - abs(cNoise(q4 * 12.5) * 2.0 - 1.0), w4 * (0.4 + 0.6 * rough)) : 0.5) * 0.12;
    n += (w5 > 0.0 ? mix(0.5, cNoise(q5 * 38.0), w5) : 0.5) * 0.08;
    return n;
  }
  // smoothed cover lookup (wobbled so the 10 degree data grid never shows)
  vec3 coverAt(vec3 dir, sampler2D tex) {
    dir = normalize(dir + (vec3(cNoise(dir * 3.0), cNoise(dir * 3.0 + 11.0), cNoise(dir * 3.0 + 23.0)) - 0.5) * 0.16
                    + (vec3(cNoise(dir * 9.0), cNoise(dir * 9.0 + 5.0), cNoise(dir * 9.0 + 17.0)) - 0.5) * 0.05);
    float lat = asin(clamp(dir.y, -1.0, 1.0)) * 180.0 / PI;
    float lon = atan(dir.x, dir.z) * 180.0 / PI;
    vec2 uv = vec2((lon + 185.0) / 360.0, clamp((lat + 85.0) / 170.0, 0.0, 1.0));
    return texture2D(tex, uv).rgb;
  }
`,dc=`
  ${em}
  ${Yo("uE",4)}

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
`,J_=`
  ${em}
  ${Yo("uB",4)}
  ${Yo("uO",2)}
  ${Yo("uE",4)}
  ${Yo("uW",2)}
  ${Yo("uN",2)}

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
  uniform sampler2D uCloudCover;
  uniform float uCloudShadow;  // 0..1, globe with clouds on
  uniform float uCloudR;       // radius of the cloud layer the shadows come from
  uniform vec4 uDetailRect;   // x0, y0, x1, y1 in map uv
  uniform float uDetailOn;
  uniform float uIsDetail;

  ${Kx}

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
    float groundFoot = max(length(dFdx(vWorldPos)), length(dFdy(vWorldPos))); // world units per pixel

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

    // ---------- cloud shadows (globe): look up the low/mid cloud above, towards the sun ----------
    float sUpC = dot(geoN, S);
    if (uCloudShadow > 0.001 && sUpC > 0.0) {
      // the point on the cloud layer that lies between this spot and the sun
      vec3 pc = geoN * 50.0 + S * (uCloudR - 50.0) / max(sUpC, 0.12);
      vec3 cov = coverAt(normalize(pc), uCloudCover);
      vec3 q = cloudDomain(pc, uTime);
      float lowS = smoothstep(1.0 - cov.r, 1.0 - cov.r + 0.3, cloudShape(q, groundFoot, 1.0)) * (0.6 + 0.4 * cov.r);
      float midS = smoothstep(1.0 - cov.g, 1.0 - cov.g + 0.35, cloudShape(q * 0.7, groundFoot * 0.7, 0.55)) * 0.5;
      float shade = max(lowS, midS) * uCloudShadow * smoothstep(0.0, 0.15, sUpC);
      col *= 1.0 - shade * 0.45;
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
`.replace(/EQUATOR/g,Zx.toFixed(1)),$_=`
  ${em}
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
`,BA=`
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,FA=`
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
`,HA=`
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
`,GA=`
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
`,VA=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kA=`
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
`,WA=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,XA=`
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
`,qA=`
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
`,YA=`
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
`,jA=`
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
`,ZA=`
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
`,KA=`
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
`,QA=`
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,JA=`
  varying vec3 vWorld;
  uniform sampler2D uCover;     // r = low, g = mid, b = high cloud cover (0..1), equirectangular
  uniform float uOpacity;
  uniform float uR;             // ground
  uniform float uRb;            // cloud base
  uniform float uRt;            // cloud top
  uniform vec3 uSun;
  uniform float uDayNight;
  uniform float uTime;
  uniform float uPixelAngle;    // radians per screen pixel
  #define PI 3.14159265359
  ${Kx}

  float hg(float c, float g) { float g2 = g * g; return (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5) / (4.0 * PI); }

  // Cloud density. Low cloud: puffy heaps. Mid: smooth sheets. High: thin streaks along the wind.
  float density(vec3 p, float footprint) {
    float r = length(p);
    float h = (r - uRb) / (uRt - uRb);              // 0 at cloud base, 1 at the top
    if (h < 0.0 || h > 1.0) return 0.0;
    vec3 n = p / r;
    vec3 cov = coverAt(n, uCover);
    float lowT = smoothstep(0.0, 0.04, h) * (1.0 - smoothstep(0.16, 0.34, h));
    float midT = smoothstep(0.26, 0.34, h) * (1.0 - smoothstep(0.52, 0.62, h));
    float highT = smoothstep(0.7, 0.78, h) * (1.0 - smoothstep(0.92, 1.0, h));
    float lowC = cov.r * lowT, midC = cov.g * midT, highC = cov.b * highT;
    if (max(max(lowC, midC), highC) < 0.02) return 0.0;
    vec3 q = cloudDomain(p, uTime);
    float d = 0.0;
    if (lowC > 0.0) {
      // heaps: rounder tops, flat bases
      float sh = cloudShape(q, footprint, 1.0);
      float top = 1.0 - smoothstep(0.0, 0.32, h) * 0.55;      // heaps narrow towards their tops
      float e0 = 1.0 - lowC * top;
      float edge = smoothstep(e0, e0 + mix(0.26, 0.07, cloudDetail(footprint, 12.5)), sh);
      float core = smoothstep(e0, e0 + 0.4, sh);                 // thicker towards the middle of each heap
      d = max(d, edge * (0.18 + 1.6 * core * core) * (0.55 + 0.45 * lowC));
    }
    if (midC > 0.0) {
      float sh = cloudShape(q * 0.7, footprint * 0.7, 0.55);
      d = max(d, smoothstep(1.0 - midC, 1.0 - midC + 0.26, sh) * (0.18 + 0.37 * smoothstep(1.0 - midC, 1.0 - midC + 0.5, sh)));
    }
    if (highC > 0.0) {
      // streaks: squash the noise along the local east-west direction
      vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), n) + 1e-5);
      vec3 qs = q - east * dot(q, east) * 0.8;
      float sh = cloudShape(qs * 1.4, footprint * 1.4, 0.7);
      d = max(d, smoothstep(1.0 - highC * 0.8, 1.0 - highC * 0.8 + 0.3, sh) * 0.22);
    }
    return d;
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
    if (ground.x > 0.0) t1 = min(t1, ground.x);
    vec2 base = sphereHit(ro, rd, uRb);
    if (base.x > t0 && base.x < t1) t1 = base.x;
    if (t1 <= t0) discard;

    const int STEPS = 24;
    float dt = (t1 - t0) / float(STEPS);
    // jitter the start a little per pixel so the steps don't show as bands
    float jit = 0.5;
    float trans = 1.0;
    vec3 col = vec3(0.0);
    vec3 S = normalize(uSun);
    float cosA = dot(rd, S);
    float phase = mix(hg(cosA, 0.6), hg(cosA, -0.2), 0.35) * 4.0 * PI;   // bright rim towards the sun
    float thick = uRt - uRb;
    for (int i = 0; i < STEPS; i++) {
      float t = t0 + (float(i) + jit) * dt;
      vec3 p = ro + rd * t;
      float foot = t * uPixelAngle;
      float d = density(p, foot);
      if (d <= 0.002) continue;
      // light reaching this point: cloud between it and the sun (two samples)
      float tow = density(p + S * thick * 0.18, foot * 4.0) + density(p + S * thick * 0.5, foot * 8.0) * 0.7;
      float sunUp = dot(normalize(p), S);
      float day = mix(1.0, smoothstep(-0.12, 0.06, sunUp), uDayNight);
      vec3 sunCol = mix(vec3(1.0, 0.55, 0.32), vec3(1.0, 0.97, 0.92), smoothstep(-0.02, 0.35, sunUp));
      float beer = max(exp(-tow * 4.0), 0.22 * exp(-tow * 0.6));   // multiple scattering keeps cores from going grey
      float powder = 1.0 - exp(-d * 6.0);                      // thin edges glow, dense cores are darker
      float hNorm = clamp((length(p) - uRb) / thick, 0.0, 1.0);
      vec3 amb = mix(vec3(0.42, 0.48, 0.58), vec3(0.7, 0.78, 0.9), hNorm);   // darker cloud bases
      vec3 c = sunCol * beer * mix(0.6, 1.0, powder) * mix(1.0, phase, 0.6) * 1.1 * day + amb * 0.55 * mix(0.05, 1.0, day);
      float a = 1.0 - exp(-d * dt * 190.0);
      col += trans * a * c;
      trans *= 1.0 - a;
      if (trans < 0.015) break;
    }
    float alpha = (1.0 - trans) * uOpacity;
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col / max(1.0 - trans, 1e-4), alpha);
  }
`;function $A(s){const i=document.createElement("canvas");i.width=256,i.height=256;const r=i.getContext("2d"),l=r.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.forEach(([h,d])=>l.addColorStop(h,d)),r.fillStyle=l,r.fillRect(0,0,256,256);const c=new kx(i);return c.colorSpace=Si,c}function tw(s){return new Promise((t,i)=>{new _A().load(s,r=>{r.colorSpace=Si,r.wrapS=xc,r.wrapT=Oa,r.minFilter=wr,r.magFilter=Vi,r.anisotropy=8,t(r)},void 0,i)})}const ew=({settings:s,sidebarOffset:t,resetOrbitTrigger:i})=>{const r=Be.useRef(null),l=Be.useRef(null),c=Be.useRef(null),h=Be.useRef(null),d=Be.useRef(null),p=Be.useRef(s),m=Be.useRef(t),v=Be.useRef(t),g=Be.useRef(null),x=Be.useRef(0),M=Be.useRef(!1),E=Be.useRef(0),[A,S]=Be.useState(0),_=Be.useRef(null),P=Be.useRef(null);Be.useEffect(()=>{p.current=s,m.current=t,x.current++},[s,t]),Be.useEffect(()=>{if(i>0&&h.current){const W=h.current;if(!(l.current?W.camera:null))return;const U=W.target.clone(),G=W.base.distanceTo(U);W.resetTilt(),g.current=p.current.viewMode==="DISC"?K_(U,G):new k(U.x,U.y,U.z+G)}},[i]),Be.useEffect(()=>{let W=!1;const N=d.current,U=c.current;if(!N||!U)return;const G=$o[s.mapLayer]??$o.BLUE_MARBLE;return N.base.setSource(G.source),E.current=performance.now(),U.uniforms.uIsImagery.value=G.imagery?1:0,x.current++,G.staticUrl?(M.current=!0,tw(G.staticUrl).then(C=>{var H;if(W||!c.current){C.dispose();return}const w=c.current.uniforms;(H=w.uTexture.value)==null||H.dispose(),w.uTexture.value=C,w.uUseStatic.value=1,M.current=!1}).catch(()=>{M.current=!1})):U.uniforms.uUseStatic.value=0,()=>{W=!0,M.current=!1}},[s.mapLayer,A]),Be.useEffect(()=>{const W=d.current,N=c.current;if(!W||!N)return;const U=s.overlayLayer==="NONE"?null:s.overlayLayer==="PISTES"?Y_(()=>{var G;p.current.overlayLayer==="PISTES"&&((G=d.current)==null||G.overlay.setSource(Y_()),x.current++)}):jx[s.overlayLayer];W.overlay.setSource(U),E.current=performance.now(),N.uniforms.uOverlayOn.value=U?1:0,x.current++},[s.overlayLayer,A]);const O=s.showRelief||s.showHeightColors||s.shading!=="NONE";Be.useEffect(()=>{const W=d.current;W&&(W.elev.setSource(O?Wd:null),x.current++)},[O,A]);const D=s.showDayNight||s.showWater;return Be.useEffect(()=>{const W=d.current;!W||!D||W.water.enabled||(W.water.setSource(CA),W.night.setSource(UA),x.current++)},[D,A]),Be.useEffect(()=>{var js;if(!r.current||l.current)return;const W=new O_;W.background=new De(66058);const N=new ga(45,window.innerWidth/window.innerHeight,.1,2e4);{const Bt=Math.tan(ma.degToRad(22.5));N.position.set(0,0,Math.max(250,en*1.3/(Bt*N.aspect)))}const U=new uA({antialias:!0});U.setSize(window.innerWidth,window.innerHeight),U.setPixelRatio(Math.min(window.devicePixelRatio,2)),U.outputColorSpace=Si,U.toneMapping=Cr,r.current.appendChild(U.domElement),l.current=U;const G=U.extensions.has("EXT_color_buffer_float"),C={base:new cc([{N:8,dz:0},{N:8,dz:-2},{N:8,dz:-4},{N:8,fixedZ:3}],!1),overlay:new cc([{N:8,dz:0},{N:8,dz:-2}],!1),elev:new cc([{N:8,dz:0},{N:8,dz:-2},{N:8,dz:-4},{N:8,fixedZ:3}],!0),water:new cc([{N:4,dz:-1},{N:8,fixedZ:3}],!0),night:new cc([{N:8,dz:-1},{N:8,fixedZ:3}],!1)};d.current=C;const w=(Bt,re)=>{const Ut={};return re.levels.forEach((Pt,Ot)=>{Ut[`${Bt}${Ot}T`]=Pt.uTex,Ut[`${Bt}${Ot}L`]=Pt.uL,Ut[`${Bt}${Ot}N`]=Pt.uLn}),Ut},H=new Pp(new Uint8Array([10,20,35,255]),1,1);H.needsUpdate=!0;const B={uRevT:{value:0},uSphereW:{value:0},uCylinderW:{value:0},uConeW:{value:0},uDiscW:{value:0},uTorusT:{value:0},uMercatorT:{value:0},uGallPetersT:{value:0},uSinusoidalT:{value:0},uRobinsonT:{value:0},uInfiniteT:{value:0},uRef:{value:new un(1,0,0,0)},uRelief:{value:0},uTexture:{value:H},uUseStatic:{value:0},uOverlayOn:{value:0},uShowGrid:{value:p.current.showGrid?1:0},uShowDayNight:{value:p.current.showDayNight?1:0},uIsImagery:{value:(js=$o[p.current.mapLayer])!=null&&js.imagery?1:0},uAtmosphere:{value:0},uHaze:{value:1},uWaterFx:{value:0},uReliefShade:{value:0},uShadeZ:{value:2},uHeightColors:{value:0},uTerrainOn:{value:0},uShadows:{value:0},uInflate:{value:0},uWarp:{value:1},uUvRect:{value:new un(0,0,1,1)},uVertSpacing:{value:1/720},uDetailRect:{value:new un(0,0,0,0)},uFogColor:{value:new k(.35,.58,.89)},uFogAmount:{value:0},uFogDist:{value:1.5},uCloudCover:{value:null},uCloudShadow:{value:0},uCloudR:{value:en*(1+2.5/6371)},uDetailOn:{value:0},uIsDetail:{value:0},uTime:{value:0},uWave:{value:Q_.map(()=>new un)},uSunDirection:{value:new k(1,0,0)},...w("uB",C.base),...w("uO",C.overlay),...w("uE",C.elev),...w("uW",C.water),...w("uN",C.night)},Z=new qn({vertexShader:dc,fragmentShader:J_,uniforms:B,side:Ci});c.current=Z;const ft=new sl(1,1,720,360),gt=new Yn(ft,Z);gt.scale.setScalar(Na),gt.frustumCulled=!1,W.add(gt);const I=384,Y=new un(0,0,1,1),$={uUvRect:{value:Y},uVertSpacing:{value:1/I},uIsDetail:{value:1},uWarp:{value:2.6}},St=new sl(1,1,I,I),Tt=new qn({vertexShader:dc,fragmentShader:J_,uniforms:{...B,...$},side:Ci}),z=new Yn(St,Tt);z.scale.setScalar(Na),z.frustumCulled=!1,z.visible=!1,W.add(z);const rt=new O_,yt=new qn({vertexShader:dc,fragmentShader:$_,uniforms:{...B,uPickMode:{value:0}},side:Ci}),Q=new Yn(ft,yt);Q.scale.setScalar(Na),Q.frustumCulled=!1,rt.add(Q);const ht=new qn({vertexShader:dc,fragmentShader:$_,uniforms:{...B,...$,uPickMode:yt.uniforms.uPickMode},side:Ci}),Et=new Yn(St,ht);Et.scale.setScalar(Na),Et.frustumCulled=!1,Et.visible=!1,rt.add(Et);const pt=48,Ht=28,Wt=G?ja:ll,de=new Or(pt,Ht,{type:Wt,format:na,depthBuffer:!0}),Ve=new Or(1,1,{type:Wt,format:na,depthBuffer:!0}),pe=new Float32Array(pt*Ht*4),Ye=new Float32Array(4),K=new Uint16Array(pt*Ht*4),jn=new De,Se=(Bt,re)=>{yt.uniforms.uPickMode.value=re;const Ut=N.near,Pt=N.far;N.near=T(),N.updateProjectionMatrix();const Ot=U.getRenderTarget();U.getClearColor(jn);const se=U.getClearAlpha();U.setRenderTarget(Bt),U.setClearColor(0,0),U.clear(),U.render(rt,N),U.setRenderTarget(Ot),U.setClearColor(jn,se),N.near=Ut,N.far=Pt,N.updateProjectionMatrix()},Ae=(Bt,re,Ut,Pt)=>{if(G){U.readRenderTargetPixels(Bt,0,0,re,Ut,Pt);return}const Ot=re*Ut*4===K.length?K:new Uint16Array(re*Ut*4);U.readRenderTargetPixels(Bt,0,0,re,Ut,Ot);for(let se=0;se<re*Ut*4;se++)Pt[se]=d1.fromHalfFloat(Ot[se])},te=()=>v.current/2,Fe=()=>Z.uniforms.uRelief.value*9e3*Na,Jt=()=>wt.rev>.99&&He.sphere>.99,L=()=>wt.rev<1e-4&&wt.torus<1e-4,T=()=>{let Bt=N.near*2;return Jt()?Bt=N.position.length()-en-Fe():L()&&(Bt=N.position.z-Fe()),Math.max(Bt*.5,1e-5)},at=new Wx,mt=new Ue,Mt=(Bt,re)=>{const Ut=window.innerWidth,Pt=window.innerHeight,Ot=te();N.setViewOffset(Ut,Pt,Ot+Bt,re,1,1),Se(Ve,1),N.setViewOffset(Ut,Pt,Ot,0,Ut,Pt),Ae(Ve,1,1,Ye);let se=Ye[3]<.5?null:new k(Ye[0],Ye[1],Ye[2]);if(Jt()){N.updateMatrixWorld(),mt.set(Bt/Ut*2-1,-(re/Pt)*2+1),at.setFromCamera(mt,N);const Ze=at.ray.intersectSphere(new fl(new k,en),new k),Tn=Fe()*2+en*.002;(se&&(se.dot(N.position)<=0||Ze&&se.distanceTo(N.position)>Ze.distanceTo(N.position)+Tn)||!se&&Ze)&&(se=Ze)}return se},et=new wA(N,U.domElement);et.camera=N,h.current=et,et.pickWorld=Mt,et.onStart=()=>{g.current=null};const Kt=en*1.14,Dt=new qn({vertexShader:BA,fragmentShader:FA,uniforms:{uIntensity:{value:0},uRadius:{value:en},uAtmoRadius:{value:Kt},uDayNight:{value:1},uSunDir:{value:new k(1,0,0)}},transparent:!0,side:ai,blending:Bs,depthWrite:!1,depthTest:!1}),Vt=new Zo(Kt,96,64),ve=new Yn(Vt,Dt);ve.visible=!1,W.add(ve);const bt=new gc;W.add(bt);const Gt=new k(.35,.86,.38).normalize(),$t=new k(.82,-.2,-.53).normalize().projectOnPlane(Gt).normalize(),Zt=new qn({vertexShader:VA,fragmentShader:kA,uniforms:{uGalNormal:{value:Gt},uGalCenter:{value:$t},uOpacity:{value:1}},side:ai,depthWrite:!1,depthTest:!1}),It=new Zo(5050,64,32),ce=new Yn(It,Zt);ce.renderOrder=-2,bt.add(ce);const me=9e3,q=me+9e3,Nt=new Float32Array(q*3),ut=new Float32Array(q),xt=new Float32Array(q),Lt=new Float32Array(q*3),zt=new Float32Array(q),he=new k().crossVectors(Gt,new k(0,0,1)).normalize(),pn=new k().crossVectors(Gt,he).normalize(),mn=new k,ze=()=>{let Bt=0;for(let re=0;re<4;re++)Bt+=Math.random();return(Bt-2)/.577},Nn=[new De(.68,.78,1),new De(.85,.9,1),new De(1,1,1),new De(1,.93,.8),new De(1,.8,.6)];for(let Bt=0;Bt<q;Bt++){const re=Bt>=me;if(re){const Ot=Math.random()*Math.PI*2;mn.copy(he).multiplyScalar(Math.cos(Ot)).addScaledVector(pn,Math.sin(Ot)).addScaledVector(Gt,ze()*.07).normalize()}else{const Ot=2*Math.PI*Math.random(),se=Math.acos(2*Math.random()-1);mn.set(Math.sin(se)*Math.cos(Ot),Math.sin(se)*Math.sin(Ot),Math.cos(se))}mn.multiplyScalar(5e3),Nt.set([mn.x,mn.y,mn.z],Bt*3);const Ut=Math.pow(Math.random(),re?9:6);ut[Bt]=(re?1.6:2)+Ut*7,xt[Bt]=(re?.22:.3)+Ut*.9+Math.random()*.2;const Pt=Nn[Math.min(Nn.length-1,Math.floor(Math.pow(Math.random(),1.4)*Nn.length))];Lt.set([Pt.r,Pt.g,Pt.b],Bt*3),zt[Bt]=Math.random()*10}const Zn=new ki;Zn.setAttribute("position",new Ei(Nt,3)),Zn.setAttribute("aSize",new Ei(ut,1)),Zn.setAttribute("aBright",new Ei(xt,1)),Zn.setAttribute("aColor",new Ei(Lt,3)),Zn.setAttribute("aPhase",new Ei(zt,1));const _a=new qn({vertexShader:HA,fragmentShader:GA,uniforms:{uPixelRatio:{value:U.getPixelRatio()},uTime:{value:0},uOpacity:{value:1}},transparent:!0,blending:Bs,depthWrite:!1}),Za=new pA(Zn,_a);Za.renderOrder=-1,Za.frustumCulled=!1,bt.add(Za);const Kn=new qn({vertexShader:WA,fragmentShader:XA,uniforms:{uUp:{value:new k(0,1,0)},uSun:{value:new k(1,0,0)},uAmount:{value:0},uDay:{value:1},uDip:{value:0}},side:ai,transparent:!0,depthWrite:!1}),za=new Zo(1,64,32),Ui=new Yn(za,Kn);Ui.renderOrder=1,Ui.frustumCulled=!1,Ui.visible=!1,W.add(Ui);const Pa=new qn({vertexShader:dc,fragmentShader:qA,uniforms:{...B,uInflate:{value:.55},uRelief:{value:0},uHaloIntensity:{value:0},uDayNight:{value:1}},transparent:!0,side:ai,blending:Bs,depthWrite:!1}),Wi=new Yn(ft,Pa);Wi.scale.setScalar(Na),Wi.frustumCulled=!1,Wi.visible=!1,W.add(Wi);const bi=new $p(1,1,1,1440,24,!0);bi.translate(0,-.5,0);const fn=new qn({vertexShader:YA,fragmentShader:jA,uniforms:{uOpacity:{value:0},uSunDirection:B.uSunDirection,uDayNight:{value:1}},transparent:!0,side:Ci,depthWrite:!0}),Rn=new Yn(bi,fn);Rn.scale.set(2*en,22,2*en),Rn.visible=!1,W.add(Rn);const Ni=new qn({vertexShader:ZA,fragmentShader:KA,uniforms:{uTime:B.uTime,uSun:{value:new k(1,0,0)},uIntensity:{value:0}},transparent:!0,side:Ci,blending:Bs,depthWrite:!1}),Li=new Yn(new ki,Ni);Li.frustumCulled=!1,Li.visible=!1,Li.renderOrder=3,W.add(Li);let hs=3;const Ws=Bt=>{const re=[[80.8,-72.6],[-80.8,107.4]],Ut=67-1.8*Math.max(Bt-3,0),Pt=900,Ot=[],se=[],_e=[],Ze=[],Tn=[],$n=(ti,ne)=>{const oe=ti*Math.PI/180,hn=ne*Math.PI/180;return new k(Math.cos(oe)*Math.sin(hn),Math.sin(oe),Math.cos(oe)*Math.cos(hn))};re.forEach(([ti,ne],oe)=>{const hn=$n(ti,ne),Qe=new k().crossVectors(hn,new k(0,1,0)).normalize(),An=new k().crossVectors(hn,Qe).normalize(),er=Ot.length/3;for(let le=0;le<=Pt;le++){const Pn=le/Pt*Math.PI*2,Hn=(90-(Ut+2.2*Math.sin(3*Pn+oe)+1.1*Math.sin(7*Pn+2*oe)+.5*Math.sin(17*Pn)))*Math.PI/180,ei=hn.clone().multiplyScalar(Math.cos(Hn)).add(Qe.clone().multiplyScalar(Math.sin(Hn)*Math.cos(Pn))).add(An.clone().multiplyScalar(Math.sin(Hn)*Math.sin(Pn))).normalize();for(const[Je,_n]of[[0,95],[1,330]]){const rn=en*(1+_n/6371);Ot.push(ei.x*rn,ei.y*rn,ei.z*rn),se.push(Pn+oe*10),_e.push(Je),Ze.push(0)}if(le<Pt){const Je=er+le*2;Tn.push(Je,Je+1,Je+2,Je+1,Je+3,Je+2)}}const Ba=Ot.length/3,zn=[-1,-.5,0,.5,1];for(let le=0;le<=Pt;le++){const Pn=le/Pt*Math.PI*2,nr=Ut+2.2*Math.sin(3*Pn+oe)+1.1*Math.sin(7*Pn+2*oe)+.5*Math.sin(17*Pn);for(const Hn of zn){const ei=(90-(nr+Hn*2.4))*Math.PI/180,Je=hn.clone().multiplyScalar(Math.cos(ei)).add(Qe.clone().multiplyScalar(Math.sin(ei)*Math.cos(Pn))).add(An.clone().multiplyScalar(Math.sin(ei)*Math.sin(Pn))).normalize(),_n=en*(1+110/6371);Ot.push(Je.x*_n,Je.y*_n,Je.z*_n),se.push(Pn+oe*10),_e.push(Hn),Ze.push(1)}if(le<Pt)for(let Hn=0;Hn<zn.length-1;Hn++){const ei=Ba+le*zn.length+Hn,Je=ei+zn.length;Tn.push(ei,ei+1,Je,ei+1,Je+1,Je)}}});const vn=new ki;vn.setAttribute("position",new pi(Ot,3)),vn.setAttribute("aAngle",new pi(se,1)),vn.setAttribute("aHeight",new pi(_e,1)),vn.setAttribute("aBand",new pi(Ze,1)),vn.setIndex(Tn),Li.geometry.dispose(),Li.geometry=vn};Ws(hs),fetch("https://services.swpc.noaa.gov/json/planetary_k_index_1m.json").then(Bt=>Bt.json()).then(Bt=>{const re=Bt[Bt.length-1],Ut=(re==null?void 0:re.estimated_kp)??(re==null?void 0:re.kp_index);typeof Ut=="number"&&isFinite(Ut)&&(hs=Ut,Ws(Ut))}).catch(()=>{});const R=144,j=68,lt=new Float32Array(612*3),st=new Uint8Array(R*j*4),X=new Pp(st,R,j);X.wrapS=xc,X.wrapT=Oa,X.magFilter=Vi,X.minFilter=Vi,X.needsUpdate=!0;const At=en*(1+12/6371);Z.uniforms.uCloudCover.value=X;const Rt=new qn({vertexShader:QA,fragmentShader:JA,uniforms:{uCover:{value:X},uOpacity:{value:0},uR:{value:en},uRb:{value:en*(1+1.5/6371)},uRt:{value:At},uSun:{value:new k(1,0,0)},uDayNight:{value:1},uTime:B.uTime,uPixelAngle:{value:.001}},transparent:!0,depthWrite:!1}),Ct=new Yn(new Zo(At,160,80),Rt);Ct.visible=!1,Ct.renderOrder=2,W.add(Ct);let Xt=!1,ue=!1,ae=0,kt=-1/0;function Ne(){const Bt=(Ut,Pt,Ot,se,_e)=>.5*(2*Pt+(-Ut+Ot)*_e+(2*Ut-5*Pt+4*Ot-se)*_e*_e+(-Ut+3*Pt-3*Ot+se)*_e*_e*_e),re=(Ut,Pt,Ot)=>lt[(Math.min(Math.max(Pt,0),16)*36+(Ut%36+36)%36)*3+Ot];for(let Ut=0;Ut<j;Ut++)for(let Pt=0;Pt<R;Pt++){const Ot=(Pt+.5)/4-.5,se=(Ut+.5)/4-.5,_e=Math.floor(Ot),Ze=Math.floor(se),Tn=Ot-_e,$n=se-Ze;for(let vn=0;vn<3;vn++){const ti=[-1,0,1,2].map(oe=>Bt(re(_e-1,Ze+oe,vn),re(_e,Ze+oe,vn),re(_e+1,Ze+oe,vn),re(_e+2,Ze+oe,vn),Tn)),ne=Bt(ti[0],ti[1],ti[2],ti[3],$n);st[(Ut*R+Pt)*4+vn]=Math.round(Math.min(Math.max(ne,0),1)*255)}st[(Ut*R+Pt)*4+3]=255}X.needsUpdate=!0}const ke="projection-lab-clouds-v1",je=10800*1e3,Qn=Bt=>{Bt.forEach((re,Ut)=>{lt[Ut*3]=re[0],lt[Ut*3+1]=re[1],lt[Ut*3+2]=re[2]}),Ne(),Xt=!0};try{const Bt=JSON.parse(localStorage.getItem(ke)||"null");Bt&&Array.isArray(Bt.rows)&&Bt.rows.length===612&&(Qn(Bt.rows),ae=performance.now()-(Date.now()-Bt.at))}catch{}const we=()=>{if(ue||performance.now()-kt<6e4)return;ue=!0,kt=performance.now();const Bt=[],re=[];for(let Pt=0;Pt<17;Pt++)for(let Ot=0;Ot<36;Ot++)Bt.push(-80+Pt*10),re.push(-180+Ot*10);const Ut=`https://api.open-meteo.com/v1/forecast?latitude=${Bt.join(",")}&longitude=${re.join(",")}&current=cloud_cover_low,cloud_cover_mid,cloud_cover_high`;fetch(Ut).then(Pt=>Pt.json()).then(Pt=>{if(!Array.isArray(Pt))throw new Error("unexpected reply");const Ot=Pt.map(se=>{const _e=se.current||{};return[(_e.cloud_cover_low??0)/100,(_e.cloud_cover_mid??0)/100,(_e.cloud_cover_high??0)/100]});try{localStorage.setItem(ke,JSON.stringify({at:Date.now(),rows:Ot}))}catch{}Qn(Ot),ae=performance.now()}).catch(Pt=>console.warn("Cloud data unavailable:",Pt)).finally(()=>{ue=!1})},jt=$A([[0,"rgba(255,255,245,1)"],[.06,"rgba(255,246,215,1)"],[.14,"rgba(255,214,140,0.55)"],[.35,"rgba(255,170,80,0.16)"],[1,"rgba(255,140,60,0)"]]),an=new hA(new Gx({map:jt,blending:Bs,depthWrite:!1,transparent:!0}));an.scale.setScalar(150),an.visible=!1,W.add(an);const wt={rev:0,torus:0,mercator:0,gallPeters:0,sinusoidal:0,robinson:0,infinite:0},He={sphere:1,cylinder:0,cone:0,disc:0};let En=0,gn=p.current.showDayNight?1:0,gi=0,Pe=0,vi=0,bn=0,Ln=0,Oi=0,Jn="",Xi=0,Xs=0,xa=null;et.onStart=()=>{g.current=null,et.is3D()||(xa=null)};const Ka=new k,Ia=new k,oi={z:0,x:0,y:0};let qs=0,Ys=-1;const Tc=new k,Ac=new k;let Qa=200,On=2,Ja=!1;const $a=new Float32Array(pt*Ht),Pr=Bt=>{const re=window.innerWidth;Se(de,0),Ae(de,pt,Ht,pe);const Ut=(ne,oe)=>ne>=0&&oe>=0&&ne<pt&&oe<Ht&&pe[(oe*pt+ne)*4+3]>=5,Pt=(ne,oe)=>(pe[(oe*pt+ne)*4]%1+1)%1,Ot=(ne,oe)=>1-IA(pe[(oe*pt+ne)*4+1]),se=re/pt*U.getPixelRatio(),_e=(ne,oe,hn,Qe)=>{if(!Ut(hn,Qe))return 1/0;let An=Math.abs(Pt(ne,oe)-Pt(hn,Qe));return An=Math.min(An,1-An),Math.max(An,Math.abs(Ot(ne,oe)-Ot(hn,Qe)))},Ze=[];for(let ne=0;ne<Ht;ne++)for(let oe=0;oe<pt;oe++){const hn=ne*pt+oe;if($a[hn]=-1,!Ut(oe,ne))continue;const Qe=Math.min(_e(oe,ne,oe+1,ne),_e(oe,ne,oe-1,ne)),An=Math.min(_e(oe,ne,oe,ne+1),_e(oe,ne,oe,ne-1));!isFinite(Qe)||!isFinite(An)||Qe<=0||An<=0||($a[hn]=Math.log2(se/(Math.sqrt(Qe*An)*256)),Ze.push(hn))}if(Ze.length){const ne=Ze.map(_n=>$a[_n]).sort((_n,rn)=>_n-rn),oe=Math.min(Math.max(ne[Math.floor((ne.length-1)*.95)]+.3,0),21);Math.abs(oe-On)>.45&&(On=oe);const hn=new Map,Qe=_n=>{const rn=Math.floor(_n),ya=hn.get(rn);if(ya)return ya;let zi=0,Fa=0,Sa=0,Ma=0;for(const Ea of Ze){if($a[Ea]<rn-1)continue;const qi=Ea%pt,ba=Math.floor(Ea/pt),aa=Pt(qi,ba)*2*Math.PI;zi+=Math.cos(aa),Fa+=Math.sin(aa),Sa+=Ot(qi,ba),Ma++}let Pi;if(Ma)Pi=[(Math.atan2(Fa,zi)/(2*Math.PI)%1+1)%1,Sa/Ma];else{const Ea=(re-m.current)/2/re*pt;let qi=Ze[0],ba=1/0;for(const aa of Ze){const Zs=(aa%pt+.5-Ea)**2+(Math.floor(aa/pt)+.5-Ht/2)**2;Zs<ba&&(ba=Zs,qi=aa)}Pi=[Pt(qi%pt,Math.floor(qi/pt)),Ot(qi%pt,Math.floor(qi/pt))]}return hn.set(rn,Pi),Pi},An=Math.min(Math.max(Math.floor(On),0),20),[er,Ba]=Qe(An),zn=2**An;let le=er*zn-oi.x;le-=zn*Math.round(le/zn),(An!==oi.z||Math.abs(le)>256||Math.abs(Ba*zn-oi.y)>256)&&(oi.z=An,oi.x=Math.floor(er*zn),oi.y=Math.floor(Ba*zn)),C.base.update(Qe,On),C.overlay.update(Qe,On),C.elev.update(Qe,On),C.water.update(Qe,On),C.night.update(Qe,On);let Pn=0,nr=0,Hn=0,ei=0;for(const _n of Ze)$a[_n]<On-2||(Pn+=pe[_n*4+2],nr+=pe[_n*4+3]-10,ei+=pe[_n*4+1],Hn++);const Je=gi>.001&&On>=6&&Hn>0;if(Je){let _n=[Pn/Hn,nr/Hn];if(Jt()){const Pi=N.position.clone().normalize().add(et.base.clone().normalize()).normalize();_n=[Math.atan2(Pi.x,Pi.z)/(2*Math.PI)+.5,Math.asin(Math.min(Math.max(Pi.y,-1),1))/Math.PI+.5]}const rn=Math.min(1,120/2**(On-1)),ya=(ei/Hn-.5)*Math.PI,zi=Math.min(1,rn*2*Math.max(Math.cos(ya),.05)),Fa=Y.x+Y.z/2,Sa=Y.y+Y.w/2;if(Math.abs(_n[0]-Fa)>Y.z*.03||Math.abs(_n[1]-Sa)>Y.w*.03||Math.abs(Math.log2(Y.z/rn))>.6||!z.visible){const Pi=Math.min(Math.max(_n[0]-rn/2,0),1-rn),Ea=Math.min(Math.max(_n[1]-zi/2,0),1-zi);Y.set(Pi,Ea,rn,zi),$.uVertSpacing.value=rn/I}}z.visible=Et.visible=Je,Z.uniforms.uDetailOn.value=Je?1:0,Z.uniforms.uDetailRect.value.set(Y.x,Y.y,Y.x+Y.z,Y.y+Y.w)}const Tn=window.innerWidth,$n=window.innerHeight,vn=Mt((Tn-m.current)/2,$n/2),ti=Mt((Tn-m.current)/2,$n-4);Qa=vn?N.position.distanceTo(vn):N.position.distanceTo(et.target)*.5,ti&&(Qa=Math.min(Qa,N.position.distanceTo(ti))),Jt()?et.pivotRadius=en:vn&&et.tilt<.01&&(et.pivotRadius=vn.distanceTo(et.target)),qs=Bt},tr=(Bt,re=!1)=>{const Ut=Xi===0?.016:Math.min(Math.max((Bt-Xi)/1e3,0),.1);Xi=Bt;const Pt=p.current,Ot=Pt.viewMode,se=j_.includes(Ot),_e=5e-4;if(v.current+=(m.current-v.current)*Math.min(Ut*5,1),N.setViewOffset(window.innerWidth,window.innerHeight,te(),0,window.innerWidth,window.innerHeight),Ot!==Jn){const qt=j_.includes(Jn);if(se)Jn!==""&&qt!==se&&(xa=new k(0,0,0));else{const ie=Math.max(200,window.innerWidth-m.current)/window.innerHeight,Sn=Math.tan(ma.degToRad(N.fov/2)),Cn=2*Math.PI*en,ra=Ot==="MERCATOR"||Ot==="INFINITE"?Cn:Ot==="GALL_PETERS"?2*en:Math.PI*en,Ta=Math.max(ra/2/Sn,Cn/2/(Sn*ie))*1.08;xa=new k(0,0,0),g.current=new k(0,0,Ta)}Ot==="DISC"?g.current=K_(new k(0,0,0),Math.max(280,et.base.distanceTo(et.target))):Jn==="DISC"&&se&&(g.current=new k(0,0,Math.max(250,et.base.distanceTo(et.target)))),et.stopFling(),Jn!==""&&et.resetTilt(),Jn=Ot,x.current++}const Ze=Yd.some(qt=>wt[qt]>_e),Tn=PA[Ot];for(const qt of Yd){const be=qt==="infinite"?Ot==="INFINITE"?1:0:qt==="mercator"&&Ot==="MERCATOR"||qt==="gallPeters"&&Ot==="GALL_PETERS"||qt==="sinusoidal"&&Ot==="SINUSOIDAL"||qt==="robinson"&&Ot==="ROBINSON"?1:0,ie=wt[qt];be>ie?wt.rev>_e||wt.torus>_e||(wt[qt]=Math.min(1,ie+Ut*1.5*zs)):be<ie&&(wt[qt]=Math.max(0,ie-Ut*1.6*zs))}if(Ot==="TORUS"?wt.rev>_e||Yd.some(be=>wt[be]>_e)||(wt.torus=Math.min(1,wt.torus+Ut*.45*zs)):En<=.02&&(wt.torus=Math.max(0,wt.torus-Ut*.6*zs)),Tn){if(wt.rev<=_e)qd.forEach(be=>{He[be]=be===Tn?1:0});else if(He[Tn]<1&&En<=.02){const be=He[Tn],ie=Math.min(1,be+Ut*.9*zs),Sn=1-be;qd.forEach(Cn=>{Cn===Tn?He[Cn]=ie:He[Cn]=Sn>1e-6?He[Cn]*(1-ie)/Sn:0})}wt.torus>_e||Ze||(wt.rev=Math.min(1,wt.rev+Ut*1.1*zs))}else En>.02||(wt.rev=Math.max(0,wt.rev-Ut*1.6*zs));const $n=wt.rev>_e||wt.torus>_e;et.is3D=()=>se||$n;const vn=Tn&&wt.rev>.995&&He[Tn]>.995||Ot==="TORUS"&&wt.torus>.995,ti=Pt.showAtmosphere&&vn?1:0;ti>En?En=Math.min(ti,En+Ut*2.5):ti<En&&(En=Math.max(ti,En-Ut*6));const ne=(qt,be,ie)=>qt+Math.sign(be-qt)*Math.min(Math.abs(be-qt),Ut*ie);gn=ne(gn,Pt.showDayNight?1:0,2.5),gi=ne(gi,Pt.showRelief?1:0,2.5),Pe=ne(Pe,Pt.showHeightColors?1:0,2.5),vi=ne(vi,Pt.showWater?1:0,2.5),bn=ne(bn,Pt.shading==="SHADOWS"?1:0,2.5),Ln=ne(Ln,Pt.shading==="HILLSHADE"?1:0,2.5);const oe=Pt.timeOfDay??12,hn=Pt.dayOfYear??1,{decl:Qe,lon:An}=RA(oe,hn);Ia.set(Math.cos(Qe)*Math.sin(An),Math.sin(Qe),Math.cos(Qe)*Math.cos(An)).normalize();const Ba=Tn&&wt.rev>.98&&He[Tn]>.98&&(Ot==="SPHERE"||Ot==="CYLINDER"||Ot==="CONE"),zn=an.material;zn.opacity+=((Ba?gn:0)-zn.opacity)*Math.min(Ut*4,1),an.visible=zn.opacity>.01,Ot==="SPHERE"?an.position.copy(Ia).multiplyScalar(420):(Ot==="CYLINDER"||Ot==="CONE")&&an.position.set(Math.sin(An)*420,Math.sin(Qe)*en*.5,Math.cos(An)*420);const le=Z.uniforms;le.uInfiniteT.value=qo(wt.infinite),le.uMercatorT.value=qo(wt.mercator),le.uGallPetersT.value=qo(wt.gallPeters),le.uSinusoidalT.value=qo(wt.sinusoidal),le.uRobinsonT.value=qo(wt.robinson),le.uRevT.value=qo(wt.rev);{const qt=qd.map(ie=>zA(He[ie])),be=qt.reduce((ie,Sn)=>ie+Sn,0)||1;le.uSphereW.value=qt[0]/be,le.uCylinderW.value=qt[1]/be,le.uConeW.value=qt[2]/be,le.uDiscW.value=qt[3]/be}le.uTorusT.value=wt.torus,le.uShowGrid.value=Pt.showGrid?1:0,le.uShowDayNight.value=gn,le.uAtmosphere.value=En,le.uSunDirection.value.copy(Ia),le.uWaterFx.value=vi,le.uReliefShade.value=Ln,le.uHeightColors.value=Pe,le.uTerrainOn.value=(gi>.001||Pe>.001||bn>.001||Ln>.001)&&C.elev.enabled?1:0,le.uShadows.value=bn,le.uShadeZ.value=Math.min(Math.max((Pt.reliefScale??15)/6,1.2),6);const Pn=Math.max(et.base.distanceTo(et.target)-et.pivotRadius,0),nr=ma.smoothstep(Pn,.4,12),Hn=1+((Pt.reliefScale??15)-1)*nr;le.uRelief.value=gi>.001&&C.elev.enabled?gi*Hn*(10/Z_):0,le.uHaze.value=Ot==="SPHERE"?ma.smoothstep(Math.max(N.position.length()-en,0),2,20):1,le.uTime.value=Bt/1e3;const ei=Math.max(N.position.length()-en,0);Dt.uniforms.uIntensity.value=En*1.15*ma.smoothstep(ei,.5,2.5),Dt.uniforms.uDayNight.value=gn,Dt.uniforms.uSunDir.value.copy(Ia),ve.visible=En>.005&&Ot==="SPHERE",ve.material.visible=ve.visible,Wi.visible=En>.005&&Ot!=="SPHERE"&&se,Pa.uniforms.uHaloIntensity.value=En,Pa.uniforms.uDayNight.value=gn;{const be=wt.rev>.99&&He.disc>.99&&Ot==="DISC"?1:0,ie=fn.uniforms.uOpacity;ie.value+=(be-ie.value)*Math.min(Ut*3,1),Rn.visible=ie.value>.01,fn.uniforms.uDayNight.value=gn}{const qt=Ot==="SPHERE"&&wt.rev>.99&&He.sphere>.99,be=1+.3*Math.abs(Math.cos(2*Math.PI*(hn-80)/182.6)),ie=(.35+.13*hs)*be,Sn=qt&&Pt.showAurora?ie:0,Cn=Ni.uniforms.uIntensity;Cn.value+=(Sn-Cn.value)*Math.min(Ut*2,1),Li.visible=Cn.value>.01,Ni.uniforms.uSun.value.copy(Ia)}{const qt=Ot==="SPHERE"&&wt.rev>.99&&He.sphere>.99;Pt.showClouds&&(!Xt||performance.now()-ae>je)&&we();const be=qt&&Pt.showClouds&&Xt?1:0,ie=Rt.uniforms.uOpacity;ie.value+=(be-ie.value)*Math.min(Ut*2,1),Ct.visible=ie.value>.01,Z.uniforms.uCloudShadow.value=ie.value*(Pt.showDayNight?1:.6),Ct.visible&&(Rt.uniforms.uSun.value.copy(Ia),Rt.uniforms.uDayNight.value=gn,Rt.uniforms.uPixelAngle.value=2*Math.tan(ma.degToRad(N.fov/2))/(window.innerHeight*U.getPixelRatio()),Rt.side=N.position.length()<At?ai:Nr)}_a.uniforms.uTime.value=Bt/1e3;const Je=_a.uniforms.uOpacity,_n=Pt.showStars?1-ma.smoothstep(Oi,.02,.35):0;if(Je.value+=(_n-Je.value)*Math.min(Ut*4,1),Zt.uniforms.uOpacity.value=Je.value,bt.visible=Je.value>.01,bt.rotation.y+=Ut*.004,g.current&&(et.base.lerp(g.current,Math.min(Ut*4,1)),et.base.distanceTo(g.current)<.05&&(g.current=null)),se||$n){const qt=Math.max(0,Math.min(1,wt.torus*2-1)),be=qt<.5?4*qt*qt*qt:1-Math.pow(-2*qt+2,3)/2;Ka.set(0,0,-14*Na*be),xa=Ka.clone()}if(xa){const qt=xa.clone().sub(et.target).multiplyScalar(Math.min(Ut*5,1));et.target.add(qt),et.base.add(qt),et.target.distanceTo(xa)<5e-4&&!se&&!$n&&(xa=null)}et.autoRotate=Pt.autoRotate,et.update(Ut);const rn=et.base,ya=et.minGap;if(wt.rev>.5&&He.sphere>.5){const qt=en*(wt.rev>.99&&He.sphere>.99?1:1.1)+ya;rn.length()<qt&&rn.setLength(qt)}else if(wt.torus>.5){const qt=14*Na,be=5*Na,ie=rn.clone().sub(new k(0,0,-qt)),Sn=Math.abs(Math.hypot(ie.x,ie.z)-qt),Cn=Math.hypot(Sn,ie.y)-be;Cn<.05&&rn.add(ie.normalize().multiplyScalar(.05-Cn))}else!se&&!$n&&(et.target.z!==0&&(et.target.z=0),rn.z<ya&&(rn.z=ya));if(et.apply(),le.uRelief.value>0){const qt=Math.min(le.uRelief.value,gi*1.5*(10/Z_))*Na,be=Math.max(ya*2,.0015);if(wt.rev>.99&&He.sphere>.99){const ie=N.position,Sn=ie.length(),Cn=Math.asin(ie.y/Sn)*180/Math.PI,ra=Math.atan2(ie.x,ie.z)*180/Math.PI,Ta=W_(Wd,ra,Cn);if(Ta!==null){const Ks=en+Math.max(Ta,0)*qt+be;Sn<Ks&&(rn.setLength(rn.length()+(Ks-Sn)/Math.max(Math.cos(et.tilt),.2)),et.apply())}}else if(!se&&!$n&&Ot==="STANDARD"){const ie=N.position,Sn=ie.x/(2*Math.PI*en)*360,Cn=ie.y/(Math.PI*en)*180,ra=W_(Wd,Sn,Cn);if(ra!==null){const Ta=Math.max(ra,0)*qt+be;ie.z<Ta&&(rn.z+=(Ta-ie.z)/Math.max(Math.cos(et.tilt),.2),et.apply())}}}if(_.current){_.current.style.transform=`rotate(${et.heading*180/Math.PI}deg)`;const qt=Math.round(et.tilt*180/Math.PI),be=_.current.parentElement;be.dataset.active=qt>0||Math.abs(et.heading)>.01?"1":"0",P.current&&(P.current.textContent=qt>0?`${qt}°`:"")}let zi=Qa;wt.rev>.99&&He.sphere>.99?zi=Math.min(zi,N.position.length()-en):!se&&!$n&&(zi=Math.min(zi,Math.max(N.position.z,0)));const Fa=Math.min(Math.max(zi*.25,2e-4),2),Sa=!(N.near>0)||Fa<N.near?Fa:N.near+(Fa-N.near)*Math.min(Ut*3,1),Ma=N.position.distanceTo(et.target)+800;(Math.abs(N.near-Sa)/Sa>.05||N.far!==Ma)&&(N.near=Sa,N.far=Ma,N.updateProjectionMatrix()),bt.position.copy(N.position),bt.scale.setScalar(Ma*.88/5e3);{const qt=wt.rev>.99&&He.sphere>.99,be=!se&&!$n;let ie=0;const Sn=Kn.uniforms.uUp.value;if(qt){Sn.copy(N.position).normalize();const Ks=N.position.length();Kn.uniforms.uDip.value=Math.sqrt(Math.max(0,1-(en/Ks)**2)),ie=1-ma.smoothstep(N.position.length()-en,.5,2.5)}else be&&(Sn.set(0,0,1),Kn.uniforms.uDip.value=0,ie=1-ma.smoothstep(N.position.z,.5,2.5));const Cn=Ia.dot(qt?Sn:new k(0,0,1)),ra=Pt.showDayNight?ma.smoothstep(Cn,-.12,.1):1;Kn.uniforms.uSun.value.copy(Ia),Kn.uniforms.uAmount.value=ie,Kn.uniforms.uDay.value=ra,Ui.visible=ie>.001,Oi=ie*ra,Ui.position.copy(N.position),Ui.scale.setScalar(Ma*.85);const Ta=Math.max(qt?N.position.length()-en:N.position.z,0);le.uFogAmount.value=ie*.7,le.uFogColor.value.set(.35,.58,.89).multiplyScalar(Math.max(ra,.03)),le.uFogDist.value=1.6+Ta*10}const Pi=N.position.distanceToSquared(Tc)>1e-10||et.target.distanceToSquared(Ac)>1e-10,Ea=wt.rev>_e&&wt.rev<1-_e;(Pi||Ea||x.current!==Ys?Bt-qs>120:Bt-qs>1e3)&&(Pr(Bt),Tc.copy(N.position),Ac.copy(et.target),Ys=x.current);const qi=2**oi.z;le.uRef.value.set(qi,oi.x,oi.y,oi.z);for(const qt of Object.values(C))qt.sync(oi.z,oi.x,oi.y,Bt);const ba=Zx/qi;le.uWave.value.forEach((qt,be)=>{const ie=ba/Q_[be];qt.set(ie,0,(oi.x*ie%256+256)%256,(oi.y*ie%256+256)%256)});const aa=ol.busy>0||M.current,Zs=Bt-E.current<600||Ja&&aa,ml=window.Loading;ml&&r.current&&(Zs&&aa&&!Ja?(ml.spinner(r.current),Ja=!0):Ja&&!aa&&(ml.spinnerDone(r.current),Ja=!1)),U.render(W,N),re||(Xs=requestAnimationFrame(qt=>tr(qt)))};Xs=requestAnimationFrame(Bt=>tr(Bt)),S(Bt=>Bt+1);const pl=()=>{N.aspect=window.innerWidth/window.innerHeight,N.updateProjectionMatrix(),U.setSize(window.innerWidth,window.innerHeight),_a.uniforms.uPixelRatio.value=U.getPixelRatio(),x.current++};return window.addEventListener("resize",pl),()=>{cancelAnimationFrame(Xs),window.removeEventListener("resize",pl),et.dispose(),Object.values(C).forEach(Bt=>Bt.dispose()),U.dispose(),de.dispose(),Ve.dispose(),[ft,St,za,bi,Li.geometry,Ct.geometry,Vt,It,Zn].forEach(Bt=>Bt.dispose()),[Z,Tt,Kn,Pa,fn,Ni,Rt,ht,yt,Dt,Zt,_a,an.material].forEach(Bt=>Bt.dispose()),jt.dispose(),X.dispose(),U.domElement.remove(),l.current=null,c.current=null,d.current=null}},[]),tt.jsxs("div",{ref:r,className:"relative w-full h-full bg-[#01020a] cursor-grab active:cursor-grabbing",style:{touchAction:"none"},children:[tt.jsxs("button",{type:"button","data-active":"0",onClick:()=>{var W;return(W=h.current)==null?void 0:W.resetTilt()},title:"Compass: click to face north and look straight down. Tilt: Shift, Ctrl or right-drag; two fingers up/down on touch.",className:"group absolute bottom-4 left-4 z-20 flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-zinc-900/70 backdrop-blur-md border border-white/10 text-zinc-300 hover:bg-zinc-800/90 transition-[opacity,background] duration-300 data-[active='0']:opacity-60 hover:opacity-100",children:[tt.jsx("span",{className:"relative w-8 h-8 rounded-full border border-white/15 bg-zinc-950/60 grid place-items-center",children:tt.jsx("div",{ref:_,className:"w-8 h-8 grid place-items-center",children:tt.jsxs("svg",{viewBox:"0 0 32 32",width:"30",height:"30","aria-hidden":!0,children:[tt.jsx("path",{d:"M16 4 L20 16 L16 14.5 L12 16 Z",fill:"#f87171"}),tt.jsx("path",{d:"M16 28 L12 16 L16 17.5 L20 16 Z",fill:"#a1a1aa"}),tt.jsx("text",{x:"16",y:"10.5",textAnchor:"middle",fontSize:"0",fill:"white",children:"N"})]})})}),tt.jsx("span",{className:"text-[11px] tabular-nums min-w-[2.2em]",children:tt.jsx("span",{ref:P})})]}),tt.jsx(EA,{mapLayer:s.mapLayer,overlayLayer:s.overlayLayer,sidebarOffset:t,showNightLights:s.showDayNight,showWaterCredit:s.showDayNight||s.showWater,showTerrain:s.showRelief||s.showHeightColors||s.shading!=="NONE",showClouds:s.showClouds&&s.viewMode==="SPHERE",showAurora:s.showAurora&&s.viewMode==="SPHERE"})]})};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=(...s)=>s.filter((t,i,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,r)=>r?r.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=s=>{const t=iw(s);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var aw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=s=>{for(const t in s)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=Be.forwardRef(({color:s="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:h,...d},p)=>Be.createElement("svg",{ref:p,...aw,width:t,height:t,stroke:s,strokeWidth:r?Number(i)*24/Number(t):i,className:Qx("lucide",l),...!c&&!rw(d)&&{"aria-hidden":"true"},...d},[...h.map(([m,v])=>Be.createElement(m,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=(s,t)=>{const i=Be.forwardRef(({className:r,...l},c)=>Be.createElement(sw,{ref:c,iconNode:t,className:Qx(`lucide-${nw(tx(s))}`,`lucide-${s}`,r),...l}));return i.displayName=tx(s),i};/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["path",{d:"M12 6v16",key:"nqf5sj"}],["path",{d:"m19 13 2-1a9 9 0 0 1-18 0l2 1",key:"y7qv08"}],["path",{d:"M9 11h6",key:"1fldmi"}],["circle",{cx:"12",cy:"4",r:"2",key:"muu5ef"}]],lw=Fn("anchor",ow);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["path",{d:"M4.929 4.929 19.07 19.071",key:"196cmz"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],uw=Fn("ban",cw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],hw=Fn("bike",fw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],pw=Fn("box",dw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],gw=Fn("chevron-down",mw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],_w=Fn("chevron-left",vw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],yw=Fn("chevron-right",xw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",key:"1jaruq"}]],Mw=Fn("flag",Sw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],bw=Fn("footprints",Ew);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Aw=Fn("github",Tw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Rw=Fn("globe",ww);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Dw=Fn("layers",Cw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],Nw=Fn("map",Uw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]],ex=Fn("mountain",Lw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],nx=Fn("rotate-ccw",Ow);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Pw=Fn("route",zw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],Bw=Fn("sliders-horizontal",Iw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],Hw=Fn("snowflake",Fw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Vw=Fn("sun",Gw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],Ww=Fn("tag",kw);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2",key:"1wxw4b"}],["path",{d:"M4 11h16",key:"mpoxn0"}],["path",{d:"M12 3v8",key:"1h2ygw"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m18 22-2-3",key:"1p0ohu"}],["path",{d:"M8 15h.01",key:"a7atzg"}],["path",{d:"M16 15h.01",key:"rnfrdf"}]],qw=Fn("tram-front",Xw),ix="projection-lab-settings-v1",ax="projection-lab-ui-v1",rx=()=>{const s=new Date;return{timeOfDay:s.getUTCHours()+s.getUTCMinutes()/60,dayOfYear:Math.floor((s.getTime()-new Date(s.getFullYear(),0,0).getTime())/864e5)}},sx=s=>{try{return JSON.parse(localStorage.getItem(s)||"{}")}catch{return{}}},ox=(s,t)=>{try{localStorage.setItem(s,JSON.stringify(t))}catch{}},Yw=s=>{const t={...s},i={HOT:"ESRI_TOPO",CARTODARK:"DARK",CARTOVOYAGER:"STANDARD"};t.mapLayer&&i[t.mapLayer]&&(t.mapLayer=i[t.mapLayer]),t.mapLayer&&!(t.mapLayer in $o)&&delete t.mapLayer;const r=s;return t.shading||(t.shading=r.showShadows?"SHADOWS":"HILLSHADE"),t},jd=["SPHERE","TORUS","CYLINDER","CONE","DISC"],jw=({shape:s})=>{const t={fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round"};return tt.jsxs("svg",{viewBox:"0 0 32 32",width:"26",height:"26","aria-hidden":!0,children:[s==="SPHERE"&&tt.jsxs("g",{...t,children:[tt.jsx("circle",{cx:"16",cy:"16",r:"11"}),tt.jsx("ellipse",{cx:"16",cy:"16",rx:"4.5",ry:"11"}),tt.jsx("path",{d:"M5 16h22M7 10.5h18M7 21.5h18",opacity:".6"})]}),s==="CYLINDER"&&tt.jsxs("g",{...t,children:[tt.jsx("ellipse",{cx:"16",cy:"7.5",rx:"9",ry:"3"}),tt.jsx("path",{d:"M7 7.5v17M25 7.5v17"}),tt.jsx("path",{d:"M7 24.5a9 3 0 0 0 18 0"}),tt.jsx("path",{d:"M7 16a9 3 0 0 0 18 0",opacity:".5"})]}),s==="CONE"&&tt.jsxs("g",{...t,children:[tt.jsx("path",{d:"M16 4 6.5 24.5M16 4l9.5 20.5"}),tt.jsx("ellipse",{cx:"16",cy:"24.5",rx:"9.5",ry:"3"}),tt.jsx("path",{d:"M10.6 15.5a5.4 1.8 0 0 0 10.8 0",opacity:".5"})]}),s==="DISC"&&tt.jsxs("g",{...t,children:[tt.jsx("ellipse",{cx:"16",cy:"17",rx:"12",ry:"6"}),tt.jsx("ellipse",{cx:"16",cy:"17",rx:"6.5",ry:"3.2",opacity:".55"}),tt.jsx("circle",{cx:"16",cy:"17",r:"1",fill:"currentColor"})]}),s==="TORUS"&&tt.jsxs("g",{...t,children:[tt.jsx("ellipse",{cx:"16",cy:"16",rx:"12",ry:"7"}),tt.jsx("path",{d:"M10 15.5c3.5 3 8.5 3 12 0"}),tt.jsx("path",{d:"M11.5 17c3 -2 6 -2 9 0"})]})]})},Zw=({id:s})=>{const t={fill:"none",stroke:"currentColor",strokeWidth:1.4};return tt.jsxs("svg",{viewBox:"0 0 36 22",width:"34",height:"21","aria-hidden":!0,className:"shrink-0",children:[s==="STANDARD"&&tt.jsx("rect",{x:"2",y:"3",width:"32",height:"16",rx:"1",...t}),s==="GALL_PETERS"&&tt.jsx("rect",{x:"2",y:"5",width:"32",height:"12",rx:"1",...t}),s==="MERCATOR"&&tt.jsxs(tt.Fragment,{children:[tt.jsx("rect",{x:"5",y:"1",width:"26",height:"20",rx:"1",...t}),tt.jsx("path",{d:"M5 11h26",...t,opacity:".4"})]}),s==="ROBINSON"&&tt.jsx("path",{d:"M5 3h26c2.5 4 3.5 6 3.5 8s-1 4-3.5 8H5c-2.5-4-3.5-6-3.5-8S2.5 7 5 3Z",...t}),s==="SINUSOIDAL"&&tt.jsx("path",{d:"M18 2C9 6 2 9 2 11s7 5 16 9c9-4 16-7 16-9s-7-5-16-9Z",...t}),s==="INFINITE"&&tt.jsxs(tt.Fragment,{children:[tt.jsx("rect",{x:"8",y:"1",width:"20",height:"20",rx:"1",...t}),tt.jsx("path",{d:"M8 7c4 3 16 3 20 0M8 15c4-3 16-3 20 0",...t,opacity:".5"})]})]})},Ps=({title:s,icon:t,open:i,onToggle:r,hint:l,children:c})=>tt.jsxs("section",{className:"border-b border-white/[0.06] last:border-b-0",children:[tt.jsxs("button",{onClick:r,className:"w-full flex items-center gap-2.5 py-3 text-left group",children:[tt.jsx("span",{className:"text-zinc-500 group-hover:text-zinc-300 transition-colors",children:t}),tt.jsx("span",{className:"text-[13px] font-semibold text-zinc-200",children:s}),l&&!i&&tt.jsx("span",{className:"text-[11px] text-zinc-500 truncate",children:l}),tt.jsx(gw,{size:15,className:`ml-auto text-zinc-500 transition-transform duration-300 ${i?"rotate-180":""}`})]}),tt.jsx("div",{className:`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${i?"grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0"}`,children:tt.jsx("div",{className:"overflow-hidden",children:tt.jsx("div",{className:"pb-4",children:c})})})]}),Wa=({label:s,on:t,onChange:i,note:r,disabled:l,why:c})=>tt.jsxs("button",{onClick:i,disabled:l,title:l?c:void 0,className:`w-full flex items-center justify-between py-1.5 group transition-opacity ${l?"opacity-35 cursor-not-allowed":""}`,role:"switch","aria-checked":t,children:[tt.jsxs("span",{className:"text-[13px] text-zinc-300 group-hover:text-white transition-colors",children:[s,r&&tt.jsx("span",{className:"ml-1.5 text-[11px] text-zinc-500",children:r})]}),tt.jsx("span",{className:`relative w-9 h-5 rounded-full transition-colors duration-300 ${t?"bg-sky-500":"bg-zinc-700"}`,children:tt.jsx("span",{className:`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${t?"translate-x-4":""}`})})]}),Zd=({label:s,value:t,min:i,max:r,step:l,display:c,onChange:h})=>tt.jsxs("label",{className:"block py-1.5",children:[tt.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[tt.jsx("span",{className:"text-[13px] text-zinc-300",children:s}),tt.jsx("span",{className:"text-xs font-mono text-amber-300 tabular-nums",children:c})]}),tt.jsx("input",{type:"range",min:i,max:r,step:l,value:t,onChange:d=>h(parseFloat(d.target.value)),className:"w-full accent-amber-400 cursor-pointer"})]}),Kw=()=>{var U,G,C,w,H;const[s,t]=Be.useState(()=>({showGrid:!0,showAtmosphere:!0,showStars:!0,showDayNight:!0,showWater:!1,showRelief:!1,showHeightColors:!1,shading:"HILLSHADE",showClouds:!1,showAurora:!1,reliefScale:15,autoRotate:!1,viewMode:"SPHERE",mapLayer:"BLUE_MARBLE",overlayLayer:"NONE",...Yw(sx(ix)),...rx()})),[i,r]=Be.useState(()=>({sidebar:typeof window>"u"||window.innerWidth>=640,shape:!0,flat:!0,base:!0,overlay:!1,terrain:!1,display:!1,sun:!1,...sx(ax)})),l=B=>r(Z=>({...Z,[B]:!Z[B]})),[c,h]=Be.useState(0),d=Be.useRef(jd.includes(s.viewMode)?"STANDARD":s.viewMode);Be.useEffect(()=>{const{timeOfDay:B,dayOfYear:Z,...ft}=s;ox(ix,ft)},[s]),Be.useEffect(()=>{const{sidebar:B,...Z}=i;ox(ax,Z)},[i]);const p=(B,Z)=>t(ft=>({...ft,[B]:Z})),m=B=>t(Z=>({...Z,[B]:!Z[B]})),v=Be.useCallback(B=>{jd.includes(B)||(d.current=B),t(Z=>({...Z,viewMode:B}))},[]),g=B=>v(s.viewMode===B?d.current:B),x=B=>`${String(Math.floor(B)).padStart(2,"0")}:${String(Math.floor(B%1*60)).padStart(2,"0")} UTC`,M=B=>new Date(new Date().getFullYear(),0,B).toLocaleDateString("en-GB",{day:"numeric",month:"short"}),E=[{id:"SPHERE",name:"Globe"},{id:"CYLINDER",name:"Cylinder"},{id:"CONE",name:"Cone"},{id:"DISC",name:"Disc"},{id:"TORUS",name:"Torus"}],A=[{id:"STANDARD",name:"Plate Carrée",note:"Equirectangular, the simple grid"},{id:"GALL_PETERS",name:"Gall–Peters",note:"Equal area, stretched shapes"},{id:"MERCATOR",name:"Mercator",note:"True angles, for navigation"},{id:"ROBINSON",name:"Robinson",note:"A balanced compromise"},{id:"SINUSOIDAL",name:"Sinusoidal",note:"Equal area, true parallels"},{id:"INFINITE",name:"Transverse",note:"Rotated 90°, repeats endlessly"}],S=DA.map(B=>({id:B,name:$o[B].name,thumb:$o[B].thumb})),_=[{id:"NONE",name:"None",icon:uw},{id:"PLACE_LABELS",name:"Place names",icon:Ww},{id:"ROADS",name:"Roads",icon:Pw},{id:"BORDERS",name:"Coastlines",icon:Mw},{id:"HIKING_TRAILS",name:"Hiking",icon:bw},{id:"CYCLING_ROUTES",name:"Cycling",icon:hw},{id:"MTB_TRAILS",name:"Mountain bike",icon:ex},{id:"OPEN_RAILWAY_MAP",name:"Railways",icon:qw},{id:"SEAMARKS",name:"Sea marks",icon:lw},{id:"PISTES",name:"Ski pistes",icon:Hw}],P=jd.includes(s.viewMode),O=s.viewMode==="SPHERE",D=s.showDayNight||s.shading==="SHADOWS"||s.showAurora,W=340,N=P?(U=E.find(B=>B.id===s.viewMode))==null?void 0:U.name:(G=A.find(B=>B.id===s.viewMode))==null?void 0:G.name;return tt.jsxs("div",{className:"flex h-screen w-screen bg-[#01020a] font-sans text-zinc-100 overflow-hidden antialiased",children:[tt.jsxs("div",{className:"relative flex-1 h-full",children:[tt.jsx(ew,{settings:s,sidebarOffset:i.sidebar?W:0,resetOrbitTrigger:c}),!i.sidebar&&tt.jsxs("button",{onClick:()=>l("sidebar"),className:"absolute top-4 right-4 z-50 flex items-center gap-2 pl-3 pr-4 py-2 rounded-full bg-zinc-900/75 backdrop-blur-xl border border-white/10 hover:bg-zinc-800/90 transition-colors shadow-xl text-[13px] text-zinc-200",children:[tt.jsx(_w,{size:16})," ",N]})]}),tt.jsx("aside",{className:`fixed top-0 right-0 h-full z-40 w-full sm:w-[340px] bg-zinc-950/80 backdrop-blur-2xl border-l border-white/[0.07] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${i.sidebar?"translate-x-0":"translate-x-full"}`,children:tt.jsxs("div",{className:"h-full flex flex-col",children:[tt.jsxs("header",{className:"flex items-center gap-3 px-5 pt-5 pb-3",children:[tt.jsx("div",{className:"w-9 h-9 rounded-full shrink-0 shadow-[0_0_18px_rgba(56,189,248,0.35)]",style:{background:"radial-gradient(circle at 35% 30%, #7dd3fc, #0369a1 55%, #082f49)"}}),tt.jsxs("div",{className:"min-w-0",children:[tt.jsx("h1",{className:"text-[15px] font-semibold tracking-tight text-white leading-tight",children:"Projection Lab"}),tt.jsx("p",{className:"text-xs text-zinc-500 leading-tight",children:"How maps bend the world"})]}),tt.jsx("button",{onClick:()=>l("sidebar"),className:"ml-auto p-2 -mr-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-colors","aria-label":"Hide panel",children:tt.jsx(yw,{size:18})})]}),tt.jsxs("div",{className:"flex-1 overflow-y-auto px-5 pb-4 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.12)_transparent]",children:[tt.jsxs(Ps,{title:"3D shape",icon:tt.jsx(pw,{size:16}),open:i.shape,onToggle:()=>l("shape"),hint:P?N:"Flat",children:[tt.jsx("div",{className:"grid grid-cols-5 gap-1.5",children:E.map(B=>{const Z=s.viewMode===B.id;return tt.jsxs("button",{onClick:()=>g(B.id),title:Z?"Click again to flatten":B.name,className:`flex flex-col items-center gap-1 pt-2 pb-1.5 rounded-lg border transition-all duration-200 ${Z?"bg-sky-500/15 border-sky-400/60 text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.18)]":"bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.07]"}`,children:[tt.jsx(jw,{shape:B.id}),tt.jsx("span",{className:"text-[11px]",children:B.name})]},B.id)})}),P&&tt.jsxs("button",{onClick:()=>v(d.current),className:"mt-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors",children:["Flatten to ",(C=A.find(B=>B.id===d.current))==null?void 0:C.name]})]}),tt.jsx(Ps,{title:"Flat map",icon:tt.jsx(Nw,{size:16}),open:i.flat,onToggle:()=>l("flat"),hint:P?void 0:N,children:tt.jsx("div",{className:"space-y-1",children:A.map(B=>{const Z=s.viewMode===B.id;return tt.jsxs("button",{onClick:()=>v(B.id),className:`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-colors duration-200 ${Z?"bg-white/[0.09] text-white":"text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"}`,children:[tt.jsx("span",{className:Z?"text-sky-300":"text-zinc-500",children:tt.jsx(Zw,{id:B.id})}),tt.jsxs("span",{className:"min-w-0",children:[tt.jsx("span",{className:"block text-[13px] font-medium leading-tight",children:B.name}),tt.jsx("span",{className:"block text-[11px] text-zinc-500 leading-tight mt-0.5",children:B.note})]}),Z&&tt.jsx("span",{className:"ml-auto w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"})]},B.id)})})}),tt.jsx(Ps,{title:"Base map",icon:tt.jsx(Rw,{size:16}),open:i.base,onToggle:()=>l("base"),hint:(w=S.find(B=>B.id===s.mapLayer))==null?void 0:w.name,children:tt.jsx("div",{className:"grid grid-cols-3 gap-2",children:S.map(B=>{const Z=s.mapLayer===B.id;return tt.jsxs("button",{onClick:()=>p("mapLayer",B.id),className:"group text-left",children:[tt.jsx("span",{className:`block aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all duration-200 ${Z?"border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.3)]":"border-transparent opacity-70 group-hover:opacity-100"}`,children:tt.jsx("img",{src:B.thumb,alt:"",loading:"lazy",crossOrigin:"anonymous",className:"w-full h-full object-cover bg-zinc-800",style:{objectPosition:"50% 38%"}})}),tt.jsx("span",{className:`block mt-1 text-[11px] truncate ${Z?"text-white":"text-zinc-400 group-hover:text-zinc-200"}`,children:B.name})]},B.id)})})}),tt.jsx(Ps,{title:"Overlay",icon:tt.jsx(Dw,{size:16}),open:i.overlay,onToggle:()=>l("overlay"),hint:s.overlayLayer!=="NONE"?(H=_.find(B=>B.id===s.overlayLayer))==null?void 0:H.name:void 0,children:tt.jsx("div",{className:"flex flex-wrap gap-1.5",children:_.map(B=>{const Z=s.overlayLayer===B.id;return tt.jsxs("button",{onClick:()=>p("overlayLayer",B.id),className:`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-colors duration-200 ${Z?"bg-sky-500/15 border-sky-400/60 text-sky-100":"border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05]"}`,children:[tt.jsx(B.icon,{size:13})," ",B.name]},B.id)})})}),tt.jsxs(Ps,{title:"Terrain",icon:tt.jsx(ex,{size:16}),open:i.terrain,onToggle:()=>l("terrain"),hint:s.showRelief||s.showHeightColors||s.shading!=="NONE"?"On":void 0,children:[tt.jsx(Wa,{label:"3D heights",on:s.showRelief,onChange:()=>m("showRelief")}),tt.jsx("div",{className:`transition-opacity duration-300 ${s.showRelief?"":"opacity-35 pointer-events-none"}`,children:tt.jsx(Zd,{label:"Exaggeration (zoomed out)",value:s.reliefScale,min:1,max:60,step:1,display:`${s.reliefScale}×`,onChange:B=>p("reliefScale",B)})}),tt.jsxs("div",{className:"py-1.5",children:[tt.jsx("div",{className:"text-[13px] text-zinc-300 mb-1.5",children:"Shading"}),tt.jsx("div",{className:"grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06]",children:[["NONE","None"],["HILLSHADE","Hillshade"],["SHADOWS","Sun shadows"]].map(([B,Z])=>tt.jsx("button",{onClick:()=>p("shading",B),className:`py-1.5 rounded-md text-xs transition-colors ${s.shading===B?"bg-sky-500/25 text-sky-100":"text-zinc-400 hover:text-zinc-100"}`,children:Z},B))}),s.shading==="SHADOWS"&&tt.jsx("p",{className:"mt-1.5 text-[11px] text-zinc-500",children:"Shadows cast by the sun at the time and date set below."})]}),tt.jsx(Wa,{label:"Colour by height",on:s.showHeightColors,onChange:()=>m("showHeightColors")}),s.showHeightColors&&tt.jsxs("div",{className:"mt-1.5",children:[tt.jsx("div",{className:"h-2.5 rounded-full",style:{background:"linear-gradient(90deg, #0d2152 0%, #296bb3 18%, #5ca3d9 30%, #9ed6ed 36%, #3d853f 38%, #80b35c 46%, #d9cc80 58%, #b8854f 70%, #8c807a 82%, #f7f7fa 100%)"}}),tt.jsxs("div",{className:"flex justify-between text-[10px] text-zinc-500 mt-1 tabular-nums",children:[tt.jsx("span",{children:"−6000 m"}),tt.jsx("span",{children:"0"}),tt.jsx("span",{children:"1000"}),tt.jsx("span",{children:"2000"}),tt.jsx("span",{children:"5500 m"})]})]})]}),tt.jsxs(Ps,{title:"Sun and time",icon:tt.jsx(Vw,{size:16}),open:i.sun,onToggle:()=>l("sun"),hint:D?x(s.timeOfDay):"Off",children:[tt.jsx(Wa,{label:"Day and night",on:s.showDayNight,onChange:()=>m("showDayNight")}),tt.jsxs("div",{className:`transition-opacity duration-300 ${D?"":"opacity-35 pointer-events-none"}`,children:[tt.jsx(Zd,{label:"Time",value:s.timeOfDay,min:0,max:24,step:.05,display:x(s.timeOfDay),onChange:B=>p("timeOfDay",B)}),tt.jsx(Zd,{label:"Date",value:s.dayOfYear,min:1,max:365,step:1,display:M(s.dayOfYear),onChange:B=>p("dayOfYear",B)}),tt.jsxs("button",{onClick:()=>t(B=>({...B,...rx()})),className:"mt-1 flex items-center gap-1.5 text-xs text-amber-300/80 hover:text-amber-200 transition-colors",children:[tt.jsx(nx,{size:12})," Back to now"]})]})]}),tt.jsxs(Ps,{title:"Display",icon:tt.jsx(Bw,{size:16}),open:i.display,onToggle:()=>l("display"),children:[tt.jsx(Wa,{label:"Grid lines",on:s.showGrid,onChange:()=>m("showGrid")}),tt.jsx(Wa,{label:"Water effect",note:"waves and reflections",on:s.showWater,onChange:()=>m("showWater")}),tt.jsx(Wa,{label:"Atmosphere",note:"3D shapes",on:s.showAtmosphere,onChange:()=>m("showAtmosphere"),disabled:!P,why:"Only on 3D shapes"}),tt.jsx(Wa,{label:"Clouds",note:"live weather, globe",on:s.showClouds,onChange:()=>m("showClouds"),disabled:!O,why:"Only on the globe"}),tt.jsx(Wa,{label:"Auroras",note:"live activity, globe",on:s.showAurora,onChange:()=>m("showAurora"),disabled:!O,why:"Only on the globe"}),tt.jsx(Wa,{label:"Stars",on:s.showStars,onChange:()=>m("showStars")}),tt.jsx(Wa,{label:"Spin slowly",on:s.autoRotate,onChange:()=>m("autoRotate"),disabled:!P,why:"Only on 3D shapes"}),tt.jsxs("p",{className:"mt-2 text-[11px] leading-relaxed text-zinc-500",children:["Drag to move · scroll or pinch to zoom · ",tt.jsx("span",{className:"text-zinc-300",children:"Shift"}),", ",tt.jsx("span",{className:"text-zinc-300",children:"Ctrl"})," or right-drag to tilt and turn (two fingers up/down on touch) · click the compass to reset."]})]})]}),tt.jsxs("footer",{className:"px-5 py-3 border-t border-white/[0.06] flex items-center gap-3",children:[tt.jsxs("button",{onClick:()=>h(B=>B+1),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs text-zinc-300 transition-colors",children:[tt.jsx(nx,{size:13})," Reset view"]}),tt.jsxs("a",{href:"https://github.com/arand4/Projection-lab",target:"_blank",rel:"noopener noreferrer",className:"ml-auto flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors",children:[tt.jsx(Aw,{size:13})," Source · GPL v3"]})]})]})})]})},Jx=document.getElementById("root");if(!Jx)throw new Error("Could not find root element to mount to");const Qw=VS.createRoot(Jx);Qw.render(tt.jsx(cx.StrictMode,{children:tt.jsx(Kw,{})}));
