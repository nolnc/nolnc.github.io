(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();function rf(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Nc={exports:{}},pl={},Cc={exports:{}},se={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jn=Symbol.for("react.element"),nf=Symbol.for("react.portal"),sf=Symbol.for("react.fragment"),lf=Symbol.for("react.strict_mode"),of=Symbol.for("react.profiler"),af=Symbol.for("react.provider"),cf=Symbol.for("react.context"),df=Symbol.for("react.forward_ref"),uf=Symbol.for("react.suspense"),ff=Symbol.for("react.memo"),pf=Symbol.for("react.lazy"),ca=Symbol.iterator;function hf(e){return e===null||typeof e!="object"?null:(e=ca&&e[ca]||e["@@iterator"],typeof e=="function"?e:null)}var _c={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Mc=Object.assign,Ec={};function an(e,t,n){this.props=e,this.context=t,this.refs=Ec,this.updater=n||_c}an.prototype.isReactComponent={};an.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};an.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Lc(){}Lc.prototype=an.prototype;function lo(e,t,n){this.props=e,this.context=t,this.refs=Ec,this.updater=n||_c}var io=lo.prototype=new Lc;io.constructor=lo;Mc(io,an.prototype);io.isPureReactComponent=!0;var da=Array.isArray,Tc=Object.prototype.hasOwnProperty,oo={current:null},Pc={key:!0,ref:!0,__self:!0,__source:!0};function Wc(e,t,n){var s,l={},i=null,o=null;if(t!=null)for(s in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)Tc.call(t,s)&&!Pc.hasOwnProperty(s)&&(l[s]=t[s]);var a=arguments.length-2;if(a===1)l.children=n;else if(1<a){for(var c=Array(a),u=0;u<a;u++)c[u]=arguments[u+2];l.children=c}if(e&&e.defaultProps)for(s in a=e.defaultProps,a)l[s]===void 0&&(l[s]=a[s]);return{$$typeof:Jn,type:e,key:i,ref:o,props:l,_owner:oo.current}}function mf(e,t){return{$$typeof:Jn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ao(e){return typeof e=="object"&&e!==null&&e.$$typeof===Jn}function xf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ua=/\/+/g;function Ol(e,t){return typeof e=="object"&&e!==null&&e.key!=null?xf(""+e.key):t.toString(36)}function Ss(e,t,n,s,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Jn:case nf:o=!0}}if(o)return o=e,l=l(o),e=s===""?"."+Ol(o,0):s,da(l)?(n="",e!=null&&(n=e.replace(ua,"$&/")+"/"),Ss(l,t,n,"",function(u){return u})):l!=null&&(ao(l)&&(l=mf(l,n+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(ua,"$&/")+"/")+e)),t.push(l)),1;if(o=0,s=s===""?".":s+":",da(e))for(var a=0;a<e.length;a++){i=e[a];var c=s+Ol(i,a);o+=Ss(i,t,n,c,l)}else if(c=hf(e),typeof c=="function")for(e=c.call(e),a=0;!(i=e.next()).done;)i=i.value,c=s+Ol(i,a++),o+=Ss(i,t,n,c,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function is(e,t,n){if(e==null)return e;var s=[],l=0;return Ss(e,s,"","",function(i){return t.call(n,i,l++)}),s}function gf(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Qe={current:null},Ns={transition:null},yf={ReactCurrentDispatcher:Qe,ReactCurrentBatchConfig:Ns,ReactCurrentOwner:oo};function zc(){throw Error("act(...) is not supported in production builds of React.")}se.Children={map:is,forEach:function(e,t,n){is(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return is(e,function(){t++}),t},toArray:function(e){return is(e,function(t){return t})||[]},only:function(e){if(!ao(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};se.Component=an;se.Fragment=sf;se.Profiler=of;se.PureComponent=lo;se.StrictMode=lf;se.Suspense=uf;se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yf;se.act=zc;se.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var s=Mc({},e.props),l=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=oo.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(c in t)Tc.call(t,c)&&!Pc.hasOwnProperty(c)&&(s[c]=t[c]===void 0&&a!==void 0?a[c]:t[c])}var c=arguments.length-2;if(c===1)s.children=n;else if(1<c){a=Array(c);for(var u=0;u<c;u++)a[u]=arguments[u+2];s.children=a}return{$$typeof:Jn,type:e.type,key:l,ref:i,props:s,_owner:o}};se.createContext=function(e){return e={$$typeof:cf,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:af,_context:e},e.Consumer=e};se.createElement=Wc;se.createFactory=function(e){var t=Wc.bind(null,e);return t.type=e,t};se.createRef=function(){return{current:null}};se.forwardRef=function(e){return{$$typeof:df,render:e}};se.isValidElement=ao;se.lazy=function(e){return{$$typeof:pf,_payload:{_status:-1,_result:e},_init:gf}};se.memo=function(e,t){return{$$typeof:ff,type:e,compare:t===void 0?null:t}};se.startTransition=function(e){var t=Ns.transition;Ns.transition={};try{e()}finally{Ns.transition=t}};se.unstable_act=zc;se.useCallback=function(e,t){return Qe.current.useCallback(e,t)};se.useContext=function(e){return Qe.current.useContext(e)};se.useDebugValue=function(){};se.useDeferredValue=function(e){return Qe.current.useDeferredValue(e)};se.useEffect=function(e,t){return Qe.current.useEffect(e,t)};se.useId=function(){return Qe.current.useId()};se.useImperativeHandle=function(e,t,n){return Qe.current.useImperativeHandle(e,t,n)};se.useInsertionEffect=function(e,t){return Qe.current.useInsertionEffect(e,t)};se.useLayoutEffect=function(e,t){return Qe.current.useLayoutEffect(e,t)};se.useMemo=function(e,t){return Qe.current.useMemo(e,t)};se.useReducer=function(e,t,n){return Qe.current.useReducer(e,t,n)};se.useRef=function(e){return Qe.current.useRef(e)};se.useState=function(e){return Qe.current.useState(e)};se.useSyncExternalStore=function(e,t,n){return Qe.current.useSyncExternalStore(e,t,n)};se.useTransition=function(){return Qe.current.useTransition()};se.version="18.3.1";Cc.exports=se;var C=Cc.exports;const kr=rf(C);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vf=C,jf=Symbol.for("react.element"),kf=Symbol.for("react.fragment"),wf=Object.prototype.hasOwnProperty,bf=vf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Sf={key:!0,ref:!0,__self:!0,__source:!0};function Ac(e,t,n){var s,l={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(s in t)wf.call(t,s)&&!Sf.hasOwnProperty(s)&&(l[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps,t)l[s]===void 0&&(l[s]=t[s]);return{$$typeof:jf,type:e,key:i,ref:o,props:l,_owner:bf.current}}pl.Fragment=kf;pl.jsx=Ac;pl.jsxs=Ac;Nc.exports=pl;var r=Nc.exports,ui={},Ic={exports:{}},dt={},Oc={exports:{}},Rc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(A,G){var D=A.length;A.push(G);e:for(;0<D;){var H=D-1>>>1,Y=A[H];if(0<l(Y,G))A[H]=G,A[D]=Y,D=H;else break e}}function n(A){return A.length===0?null:A[0]}function s(A){if(A.length===0)return null;var G=A[0],D=A.pop();if(D!==G){A[0]=D;e:for(var H=0,Y=A.length,R=Y>>>1;H<R;){var te=2*(H+1)-1,Ee=A[te],ne=te+1,we=A[ne];if(0>l(Ee,D))ne<Y&&0>l(we,Ee)?(A[H]=we,A[ne]=D,H=ne):(A[H]=Ee,A[te]=D,H=te);else if(ne<Y&&0>l(we,D))A[H]=we,A[ne]=D,H=ne;else break e}}return G}function l(A,G){var D=A.sortIndex-G.sortIndex;return D!==0?D:A.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();e.unstable_now=function(){return o.now()-a}}var c=[],u=[],m=1,g=null,h=3,k=!1,y=!1,v=!1,_=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function f(A){for(var G=n(u);G!==null;){if(G.callback===null)s(u);else if(G.startTime<=A)s(u),G.sortIndex=G.expirationTime,t(c,G);else break;G=n(u)}}function S(A){if(v=!1,f(A),!y)if(n(c)!==null)y=!0,ue(M);else{var G=n(u);G!==null&&le(S,G.startTime-A)}}function M(A,G){y=!1,v&&(v=!1,p(b),b=-1),k=!0;var D=h;try{for(f(G),g=n(c);g!==null&&(!(g.expirationTime>G)||A&&!U());){var H=g.callback;if(typeof H=="function"){g.callback=null,h=g.priorityLevel;var Y=H(g.expirationTime<=G);G=e.unstable_now(),typeof Y=="function"?g.callback=Y:g===n(c)&&s(c),f(G)}else s(c);g=n(c)}if(g!==null)var R=!0;else{var te=n(u);te!==null&&le(S,te.startTime-G),R=!1}return R}finally{g=null,h=D,k=!1}}var T=!1,L=null,b=-1,Z=5,P=-1;function U(){return!(e.unstable_now()-P<Z)}function $(){if(L!==null){var A=e.unstable_now();P=A;var G=!0;try{G=L(!0,A)}finally{G?re():(T=!1,L=null)}}else T=!1}var re;if(typeof d=="function")re=function(){d($)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,ce=de.port2;de.port1.onmessage=$,re=function(){ce.postMessage(null)}}else re=function(){_($,0)};function ue(A){L=A,T||(T=!0,re())}function le(A,G){b=_(function(){A(e.unstable_now())},G)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){y||k||(y=!0,ue(M))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Z=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(A){switch(h){case 1:case 2:case 3:var G=3;break;default:G=h}var D=h;h=G;try{return A()}finally{h=D}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,G){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var D=h;h=A;try{return G()}finally{h=D}},e.unstable_scheduleCallback=function(A,G,D){var H=e.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?H+D:H):D=H,A){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=D+Y,A={id:m++,callback:G,priorityLevel:A,startTime:D,expirationTime:Y,sortIndex:-1},D>H?(A.sortIndex=D,t(u,A),n(c)===null&&A===n(u)&&(v?(p(b),b=-1):v=!0,le(S,D-H))):(A.sortIndex=Y,t(c,A),y||k||(y=!0,ue(M))),A},e.unstable_shouldYield=U,e.unstable_wrapCallback=function(A){var G=h;return function(){var D=h;h=G;try{return A.apply(this,arguments)}finally{h=D}}}})(Rc);Oc.exports=Rc;var Nf=Oc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cf=C,ct=Nf;function W(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Fc=new Set,In={};function Er(e,t){qr(e,t),qr(e+"Capture",t)}function qr(e,t){for(In[e]=t,e=0;e<t.length;e++)Fc.add(t[e])}var Dt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fi=Object.prototype.hasOwnProperty,_f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,fa={},pa={};function Mf(e){return fi.call(pa,e)?!0:fi.call(fa,e)?!1:_f.test(e)?pa[e]=!0:(fa[e]=!0,!1)}function Ef(e,t,n,s){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return s?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Lf(e,t,n,s){if(t===null||typeof t>"u"||Ef(e,t,n,s))return!0;if(s)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Xe(e,t,n,s,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=s,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var Re={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Re[e]=new Xe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Re[t]=new Xe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Re[e]=new Xe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Re[e]=new Xe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Re[e]=new Xe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Re[e]=new Xe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Re[e]=new Xe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Re[e]=new Xe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Re[e]=new Xe(e,5,!1,e.toLowerCase(),null,!1,!1)});var co=/[\-:]([a-z])/g;function uo(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(co,uo);Re[t]=new Xe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(co,uo);Re[t]=new Xe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(co,uo);Re[t]=new Xe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Re[e]=new Xe(e,1,!1,e.toLowerCase(),null,!1,!1)});Re.xlinkHref=new Xe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Re[e]=new Xe(e,1,!1,e.toLowerCase(),null,!0,!0)});function fo(e,t,n,s){var l=Re.hasOwnProperty(t)?Re[t]:null;(l!==null?l.type!==0:s||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Lf(t,n,l,s)&&(n=null),s||l===null?Mf(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,s=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,s?e.setAttributeNS(s,t,n):e.setAttribute(t,n))))}var Vt=Cf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,os=Symbol.for("react.element"),Pr=Symbol.for("react.portal"),Wr=Symbol.for("react.fragment"),po=Symbol.for("react.strict_mode"),pi=Symbol.for("react.profiler"),Dc=Symbol.for("react.provider"),Uc=Symbol.for("react.context"),ho=Symbol.for("react.forward_ref"),hi=Symbol.for("react.suspense"),mi=Symbol.for("react.suspense_list"),mo=Symbol.for("react.memo"),Yt=Symbol.for("react.lazy"),$c=Symbol.for("react.offscreen"),ha=Symbol.iterator;function mn(e){return e===null||typeof e!="object"?null:(e=ha&&e[ha]||e["@@iterator"],typeof e=="function"?e:null)}var Ne=Object.assign,Rl;function bn(e){if(Rl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Rl=t&&t[1]||""}return`
`+Rl+e}var Fl=!1;function Dl(e,t){if(!e||Fl)return"";Fl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var s=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){s=u}e.call(t.prototype)}else{try{throw Error()}catch(u){s=u}e()}}catch(u){if(u&&s&&typeof u.stack=="string"){for(var l=u.stack.split(`
`),i=s.stack.split(`
`),o=l.length-1,a=i.length-1;1<=o&&0<=a&&l[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(l[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||l[o]!==i[a]){var c=`
`+l[o].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=o&&0<=a);break}}}finally{Fl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?bn(e):""}function Tf(e){switch(e.tag){case 5:return bn(e.type);case 16:return bn("Lazy");case 13:return bn("Suspense");case 19:return bn("SuspenseList");case 0:case 2:case 15:return e=Dl(e.type,!1),e;case 11:return e=Dl(e.type.render,!1),e;case 1:return e=Dl(e.type,!0),e;default:return""}}function xi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Wr:return"Fragment";case Pr:return"Portal";case pi:return"Profiler";case po:return"StrictMode";case hi:return"Suspense";case mi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Uc:return(e.displayName||"Context")+".Consumer";case Dc:return(e._context.displayName||"Context")+".Provider";case ho:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mo:return t=e.displayName||null,t!==null?t:xi(e.type)||"Memo";case Yt:t=e._payload,e=e._init;try{return xi(e(t))}catch{}}return null}function Pf(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xi(t);case 8:return t===po?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ar(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Hc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Wf(e){var t=Hc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),s=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){s=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return s},setValue:function(o){s=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function as(e){e._valueTracker||(e._valueTracker=Wf(e))}function Vc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),s="";return e&&(s=Hc(e)?e.checked?"true":"false":e.value),e=s,e!==n?(t.setValue(e),!0):!1}function Os(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gi(e,t){var n=t.checked;return Ne({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ma(e,t){var n=t.defaultValue==null?"":t.defaultValue,s=t.checked!=null?t.checked:t.defaultChecked;n=ar(t.value!=null?t.value:n),e._wrapperState={initialChecked:s,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Bc(e,t){t=t.checked,t!=null&&fo(e,"checked",t,!1)}function yi(e,t){Bc(e,t);var n=ar(t.value),s=t.type;if(n!=null)s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(s==="submit"||s==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?vi(e,t.type,n):t.hasOwnProperty("defaultValue")&&vi(e,t.type,ar(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function xa(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var s=t.type;if(!(s!=="submit"&&s!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function vi(e,t,n){(t!=="number"||Os(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Sn=Array.isArray;function Zr(e,t,n,s){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&s&&(e[n].defaultSelected=!0)}else{for(n=""+ar(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,s&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function ji(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(W(91));return Ne({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ga(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(W(92));if(Sn(n)){if(1<n.length)throw Error(W(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ar(n)}}function Zc(e,t){var n=ar(t.value),s=ar(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),s!=null&&(e.defaultValue=""+s)}function ya(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Gc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ki(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Gc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var cs,Yc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,s,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,s,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(cs=cs||document.createElement("div"),cs.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=cs.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function On(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _n={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},zf=["Webkit","ms","Moz","O"];Object.keys(_n).forEach(function(e){zf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),_n[t]=_n[e]})});function Kc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||_n.hasOwnProperty(e)&&_n[e]?(""+t).trim():t+"px"}function Qc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var s=n.indexOf("--")===0,l=Kc(n,t[n],s);n==="float"&&(n="cssFloat"),s?e.setProperty(n,l):e[n]=l}}var Af=Ne({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wi(e,t){if(t){if(Af[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(W(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(W(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(W(61))}if(t.style!=null&&typeof t.style!="object")throw Error(W(62))}}function bi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Si=null;function xo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ni=null,Gr=null,Yr=null;function va(e){if(e=rs(e)){if(typeof Ni!="function")throw Error(W(280));var t=e.stateNode;t&&(t=yl(t),Ni(e.stateNode,e.type,t))}}function Xc(e){Gr?Yr?Yr.push(e):Yr=[e]:Gr=e}function qc(){if(Gr){var e=Gr,t=Yr;if(Yr=Gr=null,va(e),t)for(e=0;e<t.length;e++)va(t[e])}}function Jc(e,t){return e(t)}function ed(){}var Ul=!1;function td(e,t,n){if(Ul)return e(t,n);Ul=!0;try{return Jc(e,t,n)}finally{Ul=!1,(Gr!==null||Yr!==null)&&(ed(),qc())}}function Rn(e,t){var n=e.stateNode;if(n===null)return null;var s=yl(n);if(s===null)return null;n=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(W(231,t,typeof n));return n}var Ci=!1;if(Dt)try{var xn={};Object.defineProperty(xn,"passive",{get:function(){Ci=!0}}),window.addEventListener("test",xn,xn),window.removeEventListener("test",xn,xn)}catch{Ci=!1}function If(e,t,n,s,l,i,o,a,c){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(m){this.onError(m)}}var Mn=!1,Rs=null,Fs=!1,_i=null,Of={onError:function(e){Mn=!0,Rs=e}};function Rf(e,t,n,s,l,i,o,a,c){Mn=!1,Rs=null,If.apply(Of,arguments)}function Ff(e,t,n,s,l,i,o,a,c){if(Rf.apply(this,arguments),Mn){if(Mn){var u=Rs;Mn=!1,Rs=null}else throw Error(W(198));Fs||(Fs=!0,_i=u)}}function Lr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function rd(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ja(e){if(Lr(e)!==e)throw Error(W(188))}function Df(e){var t=e.alternate;if(!t){if(t=Lr(e),t===null)throw Error(W(188));return t!==e?null:e}for(var n=e,s=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(s=l.return,s!==null){n=s;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return ja(l),e;if(i===s)return ja(l),t;i=i.sibling}throw Error(W(188))}if(n.return!==s.return)n=l,s=i;else{for(var o=!1,a=l.child;a;){if(a===n){o=!0,n=l,s=i;break}if(a===s){o=!0,s=l,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,s=l;break}if(a===s){o=!0,s=i,n=l;break}a=a.sibling}if(!o)throw Error(W(189))}}if(n.alternate!==s)throw Error(W(190))}if(n.tag!==3)throw Error(W(188));return n.stateNode.current===n?e:t}function nd(e){return e=Df(e),e!==null?sd(e):null}function sd(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=sd(e);if(t!==null)return t;e=e.sibling}return null}var ld=ct.unstable_scheduleCallback,ka=ct.unstable_cancelCallback,Uf=ct.unstable_shouldYield,$f=ct.unstable_requestPaint,Me=ct.unstable_now,Hf=ct.unstable_getCurrentPriorityLevel,go=ct.unstable_ImmediatePriority,id=ct.unstable_UserBlockingPriority,Ds=ct.unstable_NormalPriority,Vf=ct.unstable_LowPriority,od=ct.unstable_IdlePriority,hl=null,Pt=null;function Bf(e){if(Pt&&typeof Pt.onCommitFiberRoot=="function")try{Pt.onCommitFiberRoot(hl,e,void 0,(e.current.flags&128)===128)}catch{}}var St=Math.clz32?Math.clz32:Yf,Zf=Math.log,Gf=Math.LN2;function Yf(e){return e>>>=0,e===0?32:31-(Zf(e)/Gf|0)|0}var ds=64,us=4194304;function Nn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Us(e,t){var n=e.pendingLanes;if(n===0)return 0;var s=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var a=o&~l;a!==0?s=Nn(a):(i&=o,i!==0&&(s=Nn(i)))}else o=n&~l,o!==0?s=Nn(o):i!==0&&(s=Nn(i));if(s===0)return 0;if(t!==0&&t!==s&&!(t&l)&&(l=s&-s,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if(s&4&&(s|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=s;0<t;)n=31-St(t),l=1<<n,s|=e[n],t&=~l;return s}function Kf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qf(e,t){for(var n=e.suspendedLanes,s=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-St(i),a=1<<o,c=l[o];c===-1?(!(a&n)||a&s)&&(l[o]=Kf(a,t)):c<=t&&(e.expiredLanes|=a),i&=~a}}function Mi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ad(){var e=ds;return ds<<=1,!(ds&4194240)&&(ds=64),e}function $l(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function es(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-St(t),e[t]=n}function Xf(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var s=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-St(n),i=1<<l;t[l]=0,s[l]=-1,e[l]=-1,n&=~i}}function yo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var s=31-St(n),l=1<<s;l&t|e[s]&t&&(e[s]|=t),n&=~l}}var fe=0;function cd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var dd,vo,ud,fd,pd,Ei=!1,fs=[],er=null,tr=null,rr=null,Fn=new Map,Dn=new Map,Qt=[],qf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function wa(e,t){switch(e){case"focusin":case"focusout":er=null;break;case"dragenter":case"dragleave":tr=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":Fn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Dn.delete(t.pointerId)}}function gn(e,t,n,s,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:s,nativeEvent:i,targetContainers:[l]},t!==null&&(t=rs(t),t!==null&&vo(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Jf(e,t,n,s,l){switch(t){case"focusin":return er=gn(er,e,t,n,s,l),!0;case"dragenter":return tr=gn(tr,e,t,n,s,l),!0;case"mouseover":return rr=gn(rr,e,t,n,s,l),!0;case"pointerover":var i=l.pointerId;return Fn.set(i,gn(Fn.get(i)||null,e,t,n,s,l)),!0;case"gotpointercapture":return i=l.pointerId,Dn.set(i,gn(Dn.get(i)||null,e,t,n,s,l)),!0}return!1}function hd(e){var t=yr(e.target);if(t!==null){var n=Lr(t);if(n!==null){if(t=n.tag,t===13){if(t=rd(n),t!==null){e.blockedOn=t,pd(e.priority,function(){ud(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cs(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Li(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var s=new n.constructor(n.type,n);Si=s,n.target.dispatchEvent(s),Si=null}else return t=rs(n),t!==null&&vo(t),e.blockedOn=n,!1;t.shift()}return!0}function ba(e,t,n){Cs(e)&&n.delete(t)}function ep(){Ei=!1,er!==null&&Cs(er)&&(er=null),tr!==null&&Cs(tr)&&(tr=null),rr!==null&&Cs(rr)&&(rr=null),Fn.forEach(ba),Dn.forEach(ba)}function yn(e,t){e.blockedOn===t&&(e.blockedOn=null,Ei||(Ei=!0,ct.unstable_scheduleCallback(ct.unstable_NormalPriority,ep)))}function Un(e){function t(l){return yn(l,e)}if(0<fs.length){yn(fs[0],e);for(var n=1;n<fs.length;n++){var s=fs[n];s.blockedOn===e&&(s.blockedOn=null)}}for(er!==null&&yn(er,e),tr!==null&&yn(tr,e),rr!==null&&yn(rr,e),Fn.forEach(t),Dn.forEach(t),n=0;n<Qt.length;n++)s=Qt[n],s.blockedOn===e&&(s.blockedOn=null);for(;0<Qt.length&&(n=Qt[0],n.blockedOn===null);)hd(n),n.blockedOn===null&&Qt.shift()}var Kr=Vt.ReactCurrentBatchConfig,$s=!0;function tp(e,t,n,s){var l=fe,i=Kr.transition;Kr.transition=null;try{fe=1,jo(e,t,n,s)}finally{fe=l,Kr.transition=i}}function rp(e,t,n,s){var l=fe,i=Kr.transition;Kr.transition=null;try{fe=4,jo(e,t,n,s)}finally{fe=l,Kr.transition=i}}function jo(e,t,n,s){if($s){var l=Li(e,t,n,s);if(l===null)ql(e,t,s,Hs,n),wa(e,s);else if(Jf(l,e,t,n,s))s.stopPropagation();else if(wa(e,s),t&4&&-1<qf.indexOf(e)){for(;l!==null;){var i=rs(l);if(i!==null&&dd(i),i=Li(e,t,n,s),i===null&&ql(e,t,s,Hs,n),i===l)break;l=i}l!==null&&s.stopPropagation()}else ql(e,t,s,null,n)}}var Hs=null;function Li(e,t,n,s){if(Hs=null,e=xo(s),e=yr(e),e!==null)if(t=Lr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=rd(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hs=e,null}function md(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Hf()){case go:return 1;case id:return 4;case Ds:case Vf:return 16;case od:return 536870912;default:return 16}default:return 16}}var qt=null,ko=null,_s=null;function xd(){if(_s)return _s;var e,t=ko,n=t.length,s,l="value"in qt?qt.value:qt.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(s=1;s<=o&&t[n-s]===l[i-s];s++);return _s=l.slice(e,1<s?1-s:void 0)}function Ms(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ps(){return!0}function Sa(){return!1}function ut(e){function t(n,s,l,i,o){this._reactName=n,this._targetInst=l,this.type=s,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ps:Sa,this.isPropagationStopped=Sa,this}return Ne(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ps)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ps)},persist:function(){},isPersistent:ps}),t}var cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wo=ut(cn),ts=Ne({},cn,{view:0,detail:0}),np=ut(ts),Hl,Vl,vn,ml=Ne({},ts,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vn&&(vn&&e.type==="mousemove"?(Hl=e.screenX-vn.screenX,Vl=e.screenY-vn.screenY):Vl=Hl=0,vn=e),Hl)},movementY:function(e){return"movementY"in e?e.movementY:Vl}}),Na=ut(ml),sp=Ne({},ml,{dataTransfer:0}),lp=ut(sp),ip=Ne({},ts,{relatedTarget:0}),Bl=ut(ip),op=Ne({},cn,{animationName:0,elapsedTime:0,pseudoElement:0}),ap=ut(op),cp=Ne({},cn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),dp=ut(cp),up=Ne({},cn,{data:0}),Ca=ut(up),fp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hp[e])?!!t[e]:!1}function bo(){return mp}var xp=Ne({},ts,{key:function(e){if(e.key){var t=fp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ms(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bo,charCode:function(e){return e.type==="keypress"?Ms(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ms(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),gp=ut(xp),yp=Ne({},ml,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_a=ut(yp),vp=Ne({},ts,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bo}),jp=ut(vp),kp=Ne({},cn,{propertyName:0,elapsedTime:0,pseudoElement:0}),wp=ut(kp),bp=Ne({},ml,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Sp=ut(bp),Np=[9,13,27,32],So=Dt&&"CompositionEvent"in window,En=null;Dt&&"documentMode"in document&&(En=document.documentMode);var Cp=Dt&&"TextEvent"in window&&!En,gd=Dt&&(!So||En&&8<En&&11>=En),Ma=String.fromCharCode(32),Ea=!1;function yd(e,t){switch(e){case"keyup":return Np.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zr=!1;function _p(e,t){switch(e){case"compositionend":return vd(t);case"keypress":return t.which!==32?null:(Ea=!0,Ma);case"textInput":return e=t.data,e===Ma&&Ea?null:e;default:return null}}function Mp(e,t){if(zr)return e==="compositionend"||!So&&yd(e,t)?(e=xd(),_s=ko=qt=null,zr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gd&&t.locale!=="ko"?null:t.data;default:return null}}var Ep={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function La(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ep[e.type]:t==="textarea"}function jd(e,t,n,s){Xc(s),t=Vs(t,"onChange"),0<t.length&&(n=new wo("onChange","change",null,n,s),e.push({event:n,listeners:t}))}var Ln=null,$n=null;function Lp(e){Td(e,0)}function xl(e){var t=Or(e);if(Vc(t))return e}function Tp(e,t){if(e==="change")return t}var kd=!1;if(Dt){var Zl;if(Dt){var Gl="oninput"in document;if(!Gl){var Ta=document.createElement("div");Ta.setAttribute("oninput","return;"),Gl=typeof Ta.oninput=="function"}Zl=Gl}else Zl=!1;kd=Zl&&(!document.documentMode||9<document.documentMode)}function Pa(){Ln&&(Ln.detachEvent("onpropertychange",wd),$n=Ln=null)}function wd(e){if(e.propertyName==="value"&&xl($n)){var t=[];jd(t,$n,e,xo(e)),td(Lp,t)}}function Pp(e,t,n){e==="focusin"?(Pa(),Ln=t,$n=n,Ln.attachEvent("onpropertychange",wd)):e==="focusout"&&Pa()}function Wp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xl($n)}function zp(e,t){if(e==="click")return xl(t)}function Ap(e,t){if(e==="input"||e==="change")return xl(t)}function Ip(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ct=typeof Object.is=="function"?Object.is:Ip;function Hn(e,t){if(Ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),s=Object.keys(t);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var l=n[s];if(!fi.call(t,l)||!Ct(e[l],t[l]))return!1}return!0}function Wa(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function za(e,t){var n=Wa(e);e=0;for(var s;n;){if(n.nodeType===3){if(s=e+n.textContent.length,e<=t&&s>=t)return{node:n,offset:t-e};e=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Wa(n)}}function bd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?bd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Sd(){for(var e=window,t=Os();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Os(e.document)}return t}function No(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Op(e){var t=Sd(),n=e.focusedElem,s=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&bd(n.ownerDocument.documentElement,n)){if(s!==null&&No(n)){if(t=s.start,e=s.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(s.start,l);s=s.end===void 0?i:Math.min(s.end,l),!e.extend&&i>s&&(l=s,s=i,i=l),l=za(n,i);var o=za(n,s);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>s?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Rp=Dt&&"documentMode"in document&&11>=document.documentMode,Ar=null,Ti=null,Tn=null,Pi=!1;function Aa(e,t,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Pi||Ar==null||Ar!==Os(s)||(s=Ar,"selectionStart"in s&&No(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Tn&&Hn(Tn,s)||(Tn=s,s=Vs(Ti,"onSelect"),0<s.length&&(t=new wo("onSelect","select",null,t,n),e.push({event:t,listeners:s}),t.target=Ar)))}function hs(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ir={animationend:hs("Animation","AnimationEnd"),animationiteration:hs("Animation","AnimationIteration"),animationstart:hs("Animation","AnimationStart"),transitionend:hs("Transition","TransitionEnd")},Yl={},Nd={};Dt&&(Nd=document.createElement("div").style,"AnimationEvent"in window||(delete Ir.animationend.animation,delete Ir.animationiteration.animation,delete Ir.animationstart.animation),"TransitionEvent"in window||delete Ir.transitionend.transition);function gl(e){if(Yl[e])return Yl[e];if(!Ir[e])return e;var t=Ir[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Nd)return Yl[e]=t[n];return e}var Cd=gl("animationend"),_d=gl("animationiteration"),Md=gl("animationstart"),Ed=gl("transitionend"),Ld=new Map,Ia="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dr(e,t){Ld.set(e,t),Er(t,[e])}for(var Kl=0;Kl<Ia.length;Kl++){var Ql=Ia[Kl],Fp=Ql.toLowerCase(),Dp=Ql[0].toUpperCase()+Ql.slice(1);dr(Fp,"on"+Dp)}dr(Cd,"onAnimationEnd");dr(_d,"onAnimationIteration");dr(Md,"onAnimationStart");dr("dblclick","onDoubleClick");dr("focusin","onFocus");dr("focusout","onBlur");dr(Ed,"onTransitionEnd");qr("onMouseEnter",["mouseout","mouseover"]);qr("onMouseLeave",["mouseout","mouseover"]);qr("onPointerEnter",["pointerout","pointerover"]);qr("onPointerLeave",["pointerout","pointerover"]);Er("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Er("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Er("onBeforeInput",["compositionend","keypress","textInput","paste"]);Er("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Er("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Er("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Up=new Set("cancel close invalid load scroll toggle".split(" ").concat(Cn));function Oa(e,t,n){var s=e.type||"unknown-event";e.currentTarget=n,Ff(s,t,void 0,e),e.currentTarget=null}function Td(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var s=e[n],l=s.event;s=s.listeners;e:{var i=void 0;if(t)for(var o=s.length-1;0<=o;o--){var a=s[o],c=a.instance,u=a.currentTarget;if(a=a.listener,c!==i&&l.isPropagationStopped())break e;Oa(l,a,u),i=c}else for(o=0;o<s.length;o++){if(a=s[o],c=a.instance,u=a.currentTarget,a=a.listener,c!==i&&l.isPropagationStopped())break e;Oa(l,a,u),i=c}}}if(Fs)throw e=_i,Fs=!1,_i=null,e}function xe(e,t){var n=t[Oi];n===void 0&&(n=t[Oi]=new Set);var s=e+"__bubble";n.has(s)||(Pd(t,e,2,!1),n.add(s))}function Xl(e,t,n){var s=0;t&&(s|=4),Pd(n,e,s,t)}var ms="_reactListening"+Math.random().toString(36).slice(2);function Vn(e){if(!e[ms]){e[ms]=!0,Fc.forEach(function(n){n!=="selectionchange"&&(Up.has(n)||Xl(n,!1,e),Xl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ms]||(t[ms]=!0,Xl("selectionchange",!1,t))}}function Pd(e,t,n,s){switch(md(t)){case 1:var l=tp;break;case 4:l=rp;break;default:l=jo}n=l.bind(null,t,n,e),l=void 0,!Ci||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),s?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ql(e,t,n,s,l){var i=s;if(!(t&1)&&!(t&2)&&s!==null)e:for(;;){if(s===null)return;var o=s.tag;if(o===3||o===4){var a=s.stateNode.containerInfo;if(a===l||a.nodeType===8&&a.parentNode===l)break;if(o===4)for(o=s.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===l||c.nodeType===8&&c.parentNode===l))return;o=o.return}for(;a!==null;){if(o=yr(a),o===null)return;if(c=o.tag,c===5||c===6){s=i=o;continue e}a=a.parentNode}}s=s.return}td(function(){var u=i,m=xo(n),g=[];e:{var h=Ld.get(e);if(h!==void 0){var k=wo,y=e;switch(e){case"keypress":if(Ms(n)===0)break e;case"keydown":case"keyup":k=gp;break;case"focusin":y="focus",k=Bl;break;case"focusout":y="blur",k=Bl;break;case"beforeblur":case"afterblur":k=Bl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=Na;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=lp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=jp;break;case Cd:case _d:case Md:k=ap;break;case Ed:k=wp;break;case"scroll":k=np;break;case"wheel":k=Sp;break;case"copy":case"cut":case"paste":k=dp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=_a}var v=(t&4)!==0,_=!v&&e==="scroll",p=v?h!==null?h+"Capture":null:h;v=[];for(var d=u,f;d!==null;){f=d;var S=f.stateNode;if(f.tag===5&&S!==null&&(f=S,p!==null&&(S=Rn(d,p),S!=null&&v.push(Bn(d,S,f)))),_)break;d=d.return}0<v.length&&(h=new k(h,y,null,n,m),g.push({event:h,listeners:v}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",h&&n!==Si&&(y=n.relatedTarget||n.fromElement)&&(yr(y)||y[Ut]))break e;if((k||h)&&(h=m.window===m?m:(h=m.ownerDocument)?h.defaultView||h.parentWindow:window,k?(y=n.relatedTarget||n.toElement,k=u,y=y?yr(y):null,y!==null&&(_=Lr(y),y!==_||y.tag!==5&&y.tag!==6)&&(y=null)):(k=null,y=u),k!==y)){if(v=Na,S="onMouseLeave",p="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(v=_a,S="onPointerLeave",p="onPointerEnter",d="pointer"),_=k==null?h:Or(k),f=y==null?h:Or(y),h=new v(S,d+"leave",k,n,m),h.target=_,h.relatedTarget=f,S=null,yr(m)===u&&(v=new v(p,d+"enter",y,n,m),v.target=f,v.relatedTarget=_,S=v),_=S,k&&y)t:{for(v=k,p=y,d=0,f=v;f;f=Tr(f))d++;for(f=0,S=p;S;S=Tr(S))f++;for(;0<d-f;)v=Tr(v),d--;for(;0<f-d;)p=Tr(p),f--;for(;d--;){if(v===p||p!==null&&v===p.alternate)break t;v=Tr(v),p=Tr(p)}v=null}else v=null;k!==null&&Ra(g,h,k,v,!1),y!==null&&_!==null&&Ra(g,_,y,v,!0)}}e:{if(h=u?Or(u):window,k=h.nodeName&&h.nodeName.toLowerCase(),k==="select"||k==="input"&&h.type==="file")var M=Tp;else if(La(h))if(kd)M=Ap;else{M=Wp;var T=Pp}else(k=h.nodeName)&&k.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(M=zp);if(M&&(M=M(e,u))){jd(g,M,n,m);break e}T&&T(e,h,u),e==="focusout"&&(T=h._wrapperState)&&T.controlled&&h.type==="number"&&vi(h,"number",h.value)}switch(T=u?Or(u):window,e){case"focusin":(La(T)||T.contentEditable==="true")&&(Ar=T,Ti=u,Tn=null);break;case"focusout":Tn=Ti=Ar=null;break;case"mousedown":Pi=!0;break;case"contextmenu":case"mouseup":case"dragend":Pi=!1,Aa(g,n,m);break;case"selectionchange":if(Rp)break;case"keydown":case"keyup":Aa(g,n,m)}var L;if(So)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else zr?yd(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(gd&&n.locale!=="ko"&&(zr||b!=="onCompositionStart"?b==="onCompositionEnd"&&zr&&(L=xd()):(qt=m,ko="value"in qt?qt.value:qt.textContent,zr=!0)),T=Vs(u,b),0<T.length&&(b=new Ca(b,e,null,n,m),g.push({event:b,listeners:T}),L?b.data=L:(L=vd(n),L!==null&&(b.data=L)))),(L=Cp?_p(e,n):Mp(e,n))&&(u=Vs(u,"onBeforeInput"),0<u.length&&(m=new Ca("onBeforeInput","beforeinput",null,n,m),g.push({event:m,listeners:u}),m.data=L))}Td(g,t)})}function Bn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Vs(e,t){for(var n=t+"Capture",s=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=Rn(e,n),i!=null&&s.unshift(Bn(e,i,l)),i=Rn(e,t),i!=null&&s.push(Bn(e,i,l))),e=e.return}return s}function Tr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ra(e,t,n,s,l){for(var i=t._reactName,o=[];n!==null&&n!==s;){var a=n,c=a.alternate,u=a.stateNode;if(c!==null&&c===s)break;a.tag===5&&u!==null&&(a=u,l?(c=Rn(n,i),c!=null&&o.unshift(Bn(n,c,a))):l||(c=Rn(n,i),c!=null&&o.push(Bn(n,c,a)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var $p=/\r\n?/g,Hp=/\u0000|\uFFFD/g;function Fa(e){return(typeof e=="string"?e:""+e).replace($p,`
`).replace(Hp,"")}function xs(e,t,n){if(t=Fa(t),Fa(e)!==t&&n)throw Error(W(425))}function Bs(){}var Wi=null,zi=null;function Ai(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ii=typeof setTimeout=="function"?setTimeout:void 0,Vp=typeof clearTimeout=="function"?clearTimeout:void 0,Da=typeof Promise=="function"?Promise:void 0,Bp=typeof queueMicrotask=="function"?queueMicrotask:typeof Da<"u"?function(e){return Da.resolve(null).then(e).catch(Zp)}:Ii;function Zp(e){setTimeout(function(){throw e})}function Jl(e,t){var n=t,s=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(s===0){e.removeChild(l),Un(t);return}s--}else n!=="$"&&n!=="$?"&&n!=="$!"||s++;n=l}while(n);Un(t)}function nr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ua(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var dn=Math.random().toString(36).slice(2),Tt="__reactFiber$"+dn,Zn="__reactProps$"+dn,Ut="__reactContainer$"+dn,Oi="__reactEvents$"+dn,Gp="__reactListeners$"+dn,Yp="__reactHandles$"+dn;function yr(e){var t=e[Tt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ut]||n[Tt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ua(e);e!==null;){if(n=e[Tt])return n;e=Ua(e)}return t}e=n,n=e.parentNode}return null}function rs(e){return e=e[Tt]||e[Ut],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Or(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(W(33))}function yl(e){return e[Zn]||null}var Ri=[],Rr=-1;function ur(e){return{current:e}}function ge(e){0>Rr||(e.current=Ri[Rr],Ri[Rr]=null,Rr--)}function pe(e,t){Rr++,Ri[Rr]=e.current,e.current=t}var cr={},Ve=ur(cr),rt=ur(!1),Sr=cr;function Jr(e,t){var n=e.type.contextTypes;if(!n)return cr;var s=e.stateNode;if(s&&s.__reactInternalMemoizedUnmaskedChildContext===t)return s.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function nt(e){return e=e.childContextTypes,e!=null}function Zs(){ge(rt),ge(Ve)}function $a(e,t,n){if(Ve.current!==cr)throw Error(W(168));pe(Ve,t),pe(rt,n)}function Wd(e,t,n){var s=e.stateNode;if(t=t.childContextTypes,typeof s.getChildContext!="function")return n;s=s.getChildContext();for(var l in s)if(!(l in t))throw Error(W(108,Pf(e)||"Unknown",l));return Ne({},n,s)}function Gs(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||cr,Sr=Ve.current,pe(Ve,e),pe(rt,rt.current),!0}function Ha(e,t,n){var s=e.stateNode;if(!s)throw Error(W(169));n?(e=Wd(e,t,Sr),s.__reactInternalMemoizedMergedChildContext=e,ge(rt),ge(Ve),pe(Ve,e)):ge(rt),pe(rt,n)}var It=null,vl=!1,ei=!1;function zd(e){It===null?It=[e]:It.push(e)}function Kp(e){vl=!0,zd(e)}function fr(){if(!ei&&It!==null){ei=!0;var e=0,t=fe;try{var n=It;for(fe=1;e<n.length;e++){var s=n[e];do s=s(!0);while(s!==null)}It=null,vl=!1}catch(l){throw It!==null&&(It=It.slice(e+1)),ld(go,fr),l}finally{fe=t,ei=!1}}return null}var Fr=[],Dr=0,Ys=null,Ks=0,pt=[],ht=0,Nr=null,Ot=1,Rt="";function xr(e,t){Fr[Dr++]=Ks,Fr[Dr++]=Ys,Ys=e,Ks=t}function Ad(e,t,n){pt[ht++]=Ot,pt[ht++]=Rt,pt[ht++]=Nr,Nr=e;var s=Ot;e=Rt;var l=32-St(s)-1;s&=~(1<<l),n+=1;var i=32-St(t)+l;if(30<i){var o=l-l%5;i=(s&(1<<o)-1).toString(32),s>>=o,l-=o,Ot=1<<32-St(t)+l|n<<l|s,Rt=i+e}else Ot=1<<i|n<<l|s,Rt=e}function Co(e){e.return!==null&&(xr(e,1),Ad(e,1,0))}function _o(e){for(;e===Ys;)Ys=Fr[--Dr],Fr[Dr]=null,Ks=Fr[--Dr],Fr[Dr]=null;for(;e===Nr;)Nr=pt[--ht],pt[ht]=null,Rt=pt[--ht],pt[ht]=null,Ot=pt[--ht],pt[ht]=null}var at=null,ot=null,ke=!1,bt=null;function Id(e,t){var n=mt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Va(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,at=e,ot=nr(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,at=e,ot=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Nr!==null?{id:Ot,overflow:Rt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=mt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,at=e,ot=null,!0):!1;default:return!1}}function Fi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Di(e){if(ke){var t=ot;if(t){var n=t;if(!Va(e,t)){if(Fi(e))throw Error(W(418));t=nr(n.nextSibling);var s=at;t&&Va(e,t)?Id(s,n):(e.flags=e.flags&-4097|2,ke=!1,at=e)}}else{if(Fi(e))throw Error(W(418));e.flags=e.flags&-4097|2,ke=!1,at=e}}}function Ba(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;at=e}function gs(e){if(e!==at)return!1;if(!ke)return Ba(e),ke=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ai(e.type,e.memoizedProps)),t&&(t=ot)){if(Fi(e))throw Od(),Error(W(418));for(;t;)Id(e,t),t=nr(t.nextSibling)}if(Ba(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(W(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ot=nr(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ot=null}}else ot=at?nr(e.stateNode.nextSibling):null;return!0}function Od(){for(var e=ot;e;)e=nr(e.nextSibling)}function en(){ot=at=null,ke=!1}function Mo(e){bt===null?bt=[e]:bt.push(e)}var Qp=Vt.ReactCurrentBatchConfig;function jn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(W(309));var s=n.stateNode}if(!s)throw Error(W(147,e));var l=s,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var a=l.refs;o===null?delete a[i]:a[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(W(284));if(!n._owner)throw Error(W(290,e))}return e}function ys(e,t){throw e=Object.prototype.toString.call(t),Error(W(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Za(e){var t=e._init;return t(e._payload)}function Rd(e){function t(p,d){if(e){var f=p.deletions;f===null?(p.deletions=[d],p.flags|=16):f.push(d)}}function n(p,d){if(!e)return null;for(;d!==null;)t(p,d),d=d.sibling;return null}function s(p,d){for(p=new Map;d!==null;)d.key!==null?p.set(d.key,d):p.set(d.index,d),d=d.sibling;return p}function l(p,d){return p=or(p,d),p.index=0,p.sibling=null,p}function i(p,d,f){return p.index=f,e?(f=p.alternate,f!==null?(f=f.index,f<d?(p.flags|=2,d):f):(p.flags|=2,d)):(p.flags|=1048576,d)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function a(p,d,f,S){return d===null||d.tag!==6?(d=oi(f,p.mode,S),d.return=p,d):(d=l(d,f),d.return=p,d)}function c(p,d,f,S){var M=f.type;return M===Wr?m(p,d,f.props.children,S,f.key):d!==null&&(d.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Yt&&Za(M)===d.type)?(S=l(d,f.props),S.ref=jn(p,d,f),S.return=p,S):(S=As(f.type,f.key,f.props,null,p.mode,S),S.ref=jn(p,d,f),S.return=p,S)}function u(p,d,f,S){return d===null||d.tag!==4||d.stateNode.containerInfo!==f.containerInfo||d.stateNode.implementation!==f.implementation?(d=ai(f,p.mode,S),d.return=p,d):(d=l(d,f.children||[]),d.return=p,d)}function m(p,d,f,S,M){return d===null||d.tag!==7?(d=br(f,p.mode,S,M),d.return=p,d):(d=l(d,f),d.return=p,d)}function g(p,d,f){if(typeof d=="string"&&d!==""||typeof d=="number")return d=oi(""+d,p.mode,f),d.return=p,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case os:return f=As(d.type,d.key,d.props,null,p.mode,f),f.ref=jn(p,null,d),f.return=p,f;case Pr:return d=ai(d,p.mode,f),d.return=p,d;case Yt:var S=d._init;return g(p,S(d._payload),f)}if(Sn(d)||mn(d))return d=br(d,p.mode,f,null),d.return=p,d;ys(p,d)}return null}function h(p,d,f,S){var M=d!==null?d.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return M!==null?null:a(p,d,""+f,S);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case os:return f.key===M?c(p,d,f,S):null;case Pr:return f.key===M?u(p,d,f,S):null;case Yt:return M=f._init,h(p,d,M(f._payload),S)}if(Sn(f)||mn(f))return M!==null?null:m(p,d,f,S,null);ys(p,f)}return null}function k(p,d,f,S,M){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(f)||null,a(d,p,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case os:return p=p.get(S.key===null?f:S.key)||null,c(d,p,S,M);case Pr:return p=p.get(S.key===null?f:S.key)||null,u(d,p,S,M);case Yt:var T=S._init;return k(p,d,f,T(S._payload),M)}if(Sn(S)||mn(S))return p=p.get(f)||null,m(d,p,S,M,null);ys(d,S)}return null}function y(p,d,f,S){for(var M=null,T=null,L=d,b=d=0,Z=null;L!==null&&b<f.length;b++){L.index>b?(Z=L,L=null):Z=L.sibling;var P=h(p,L,f[b],S);if(P===null){L===null&&(L=Z);break}e&&L&&P.alternate===null&&t(p,L),d=i(P,d,b),T===null?M=P:T.sibling=P,T=P,L=Z}if(b===f.length)return n(p,L),ke&&xr(p,b),M;if(L===null){for(;b<f.length;b++)L=g(p,f[b],S),L!==null&&(d=i(L,d,b),T===null?M=L:T.sibling=L,T=L);return ke&&xr(p,b),M}for(L=s(p,L);b<f.length;b++)Z=k(L,p,b,f[b],S),Z!==null&&(e&&Z.alternate!==null&&L.delete(Z.key===null?b:Z.key),d=i(Z,d,b),T===null?M=Z:T.sibling=Z,T=Z);return e&&L.forEach(function(U){return t(p,U)}),ke&&xr(p,b),M}function v(p,d,f,S){var M=mn(f);if(typeof M!="function")throw Error(W(150));if(f=M.call(f),f==null)throw Error(W(151));for(var T=M=null,L=d,b=d=0,Z=null,P=f.next();L!==null&&!P.done;b++,P=f.next()){L.index>b?(Z=L,L=null):Z=L.sibling;var U=h(p,L,P.value,S);if(U===null){L===null&&(L=Z);break}e&&L&&U.alternate===null&&t(p,L),d=i(U,d,b),T===null?M=U:T.sibling=U,T=U,L=Z}if(P.done)return n(p,L),ke&&xr(p,b),M;if(L===null){for(;!P.done;b++,P=f.next())P=g(p,P.value,S),P!==null&&(d=i(P,d,b),T===null?M=P:T.sibling=P,T=P);return ke&&xr(p,b),M}for(L=s(p,L);!P.done;b++,P=f.next())P=k(L,p,b,P.value,S),P!==null&&(e&&P.alternate!==null&&L.delete(P.key===null?b:P.key),d=i(P,d,b),T===null?M=P:T.sibling=P,T=P);return e&&L.forEach(function($){return t(p,$)}),ke&&xr(p,b),M}function _(p,d,f,S){if(typeof f=="object"&&f!==null&&f.type===Wr&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case os:e:{for(var M=f.key,T=d;T!==null;){if(T.key===M){if(M=f.type,M===Wr){if(T.tag===7){n(p,T.sibling),d=l(T,f.props.children),d.return=p,p=d;break e}}else if(T.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Yt&&Za(M)===T.type){n(p,T.sibling),d=l(T,f.props),d.ref=jn(p,T,f),d.return=p,p=d;break e}n(p,T);break}else t(p,T);T=T.sibling}f.type===Wr?(d=br(f.props.children,p.mode,S,f.key),d.return=p,p=d):(S=As(f.type,f.key,f.props,null,p.mode,S),S.ref=jn(p,d,f),S.return=p,p=S)}return o(p);case Pr:e:{for(T=f.key;d!==null;){if(d.key===T)if(d.tag===4&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){n(p,d.sibling),d=l(d,f.children||[]),d.return=p,p=d;break e}else{n(p,d);break}else t(p,d);d=d.sibling}d=ai(f,p.mode,S),d.return=p,p=d}return o(p);case Yt:return T=f._init,_(p,d,T(f._payload),S)}if(Sn(f))return y(p,d,f,S);if(mn(f))return v(p,d,f,S);ys(p,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,d!==null&&d.tag===6?(n(p,d.sibling),d=l(d,f),d.return=p,p=d):(n(p,d),d=oi(f,p.mode,S),d.return=p,p=d),o(p)):n(p,d)}return _}var tn=Rd(!0),Fd=Rd(!1),Qs=ur(null),Xs=null,Ur=null,Eo=null;function Lo(){Eo=Ur=Xs=null}function To(e){var t=Qs.current;ge(Qs),e._currentValue=t}function Ui(e,t,n){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===n)break;e=e.return}}function Qr(e,t){Xs=e,Eo=Ur=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(tt=!0),e.firstContext=null)}function gt(e){var t=e._currentValue;if(Eo!==e)if(e={context:e,memoizedValue:t,next:null},Ur===null){if(Xs===null)throw Error(W(308));Ur=e,Xs.dependencies={lanes:0,firstContext:e}}else Ur=Ur.next=e;return t}var vr=null;function Po(e){vr===null?vr=[e]:vr.push(e)}function Dd(e,t,n,s){var l=t.interleaved;return l===null?(n.next=n,Po(t)):(n.next=l.next,l.next=n),t.interleaved=n,$t(e,s)}function $t(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Kt=!1;function Wo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ud(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ft(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function sr(e,t,n){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,ae&2){var l=s.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),s.pending=t,$t(e,n)}return l=s.interleaved,l===null?(t.next=t,Po(s)):(t.next=l.next,l.next=t),s.interleaved=t,$t(e,n)}function Es(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,yo(e,n)}}function Ga(e,t){var n=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:s.shared,effects:s.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function qs(e,t,n,s){var l=e.updateQueue;Kt=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,a=l.shared.pending;if(a!==null){l.shared.pending=null;var c=a,u=c.next;c.next=null,o===null?i=u:o.next=u,o=c;var m=e.alternate;m!==null&&(m=m.updateQueue,a=m.lastBaseUpdate,a!==o&&(a===null?m.firstBaseUpdate=u:a.next=u,m.lastBaseUpdate=c))}if(i!==null){var g=l.baseState;o=0,m=u=c=null,a=i;do{var h=a.lane,k=a.eventTime;if((s&h)===h){m!==null&&(m=m.next={eventTime:k,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var y=e,v=a;switch(h=t,k=n,v.tag){case 1:if(y=v.payload,typeof y=="function"){g=y.call(k,g,h);break e}g=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=v.payload,h=typeof y=="function"?y.call(k,g,h):y,h==null)break e;g=Ne({},g,h);break e;case 2:Kt=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,h=l.effects,h===null?l.effects=[a]:h.push(a))}else k={eventTime:k,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},m===null?(u=m=k,c=g):m=m.next=k,o|=h;if(a=a.next,a===null){if(a=l.shared.pending,a===null)break;h=a,a=h.next,h.next=null,l.lastBaseUpdate=h,l.shared.pending=null}}while(1);if(m===null&&(c=g),l.baseState=c,l.firstBaseUpdate=u,l.lastBaseUpdate=m,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);_r|=o,e.lanes=o,e.memoizedState=g}}function Ya(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var s=e[t],l=s.callback;if(l!==null){if(s.callback=null,s=n,typeof l!="function")throw Error(W(191,l));l.call(s)}}}var ns={},Wt=ur(ns),Gn=ur(ns),Yn=ur(ns);function jr(e){if(e===ns)throw Error(W(174));return e}function zo(e,t){switch(pe(Yn,t),pe(Gn,e),pe(Wt,ns),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ki(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ki(t,e)}ge(Wt),pe(Wt,t)}function rn(){ge(Wt),ge(Gn),ge(Yn)}function $d(e){jr(Yn.current);var t=jr(Wt.current),n=ki(t,e.type);t!==n&&(pe(Gn,e),pe(Wt,n))}function Ao(e){Gn.current===e&&(ge(Wt),ge(Gn))}var be=ur(0);function Js(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ti=[];function Io(){for(var e=0;e<ti.length;e++)ti[e]._workInProgressVersionPrimary=null;ti.length=0}var Ls=Vt.ReactCurrentDispatcher,ri=Vt.ReactCurrentBatchConfig,Cr=0,Se=null,Pe=null,ze=null,el=!1,Pn=!1,Kn=0,Xp=0;function Ue(){throw Error(W(321))}function Oo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ct(e[n],t[n]))return!1;return!0}function Ro(e,t,n,s,l,i){if(Cr=i,Se=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ls.current=e===null||e.memoizedState===null?t0:r0,e=n(s,l),Pn){i=0;do{if(Pn=!1,Kn=0,25<=i)throw Error(W(301));i+=1,ze=Pe=null,t.updateQueue=null,Ls.current=n0,e=n(s,l)}while(Pn)}if(Ls.current=tl,t=Pe!==null&&Pe.next!==null,Cr=0,ze=Pe=Se=null,el=!1,t)throw Error(W(300));return e}function Fo(){var e=Kn!==0;return Kn=0,e}function Lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?Se.memoizedState=ze=e:ze=ze.next=e,ze}function yt(){if(Pe===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var t=ze===null?Se.memoizedState:ze.next;if(t!==null)ze=t,Pe=e;else{if(e===null)throw Error(W(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},ze===null?Se.memoizedState=ze=e:ze=ze.next=e}return ze}function Qn(e,t){return typeof t=="function"?t(e):t}function ni(e){var t=yt(),n=t.queue;if(n===null)throw Error(W(311));n.lastRenderedReducer=e;var s=Pe,l=s.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}s.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,s=s.baseState;var a=o=null,c=null,u=i;do{var m=u.lane;if((Cr&m)===m)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),s=u.hasEagerState?u.eagerState:e(s,u.action);else{var g={lane:m,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(a=c=g,o=s):c=c.next=g,Se.lanes|=m,_r|=m}u=u.next}while(u!==null&&u!==i);c===null?o=s:c.next=a,Ct(s,t.memoizedState)||(tt=!0),t.memoizedState=s,t.baseState=o,t.baseQueue=c,n.lastRenderedState=s}if(e=n.interleaved,e!==null){l=e;do i=l.lane,Se.lanes|=i,_r|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function si(e){var t=yt(),n=t.queue;if(n===null)throw Error(W(311));n.lastRenderedReducer=e;var s=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);Ct(i,t.memoizedState)||(tt=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,s]}function Hd(){}function Vd(e,t){var n=Se,s=yt(),l=t(),i=!Ct(s.memoizedState,l);if(i&&(s.memoizedState=l,tt=!0),s=s.queue,Do(Gd.bind(null,n,s,e),[e]),s.getSnapshot!==t||i||ze!==null&&ze.memoizedState.tag&1){if(n.flags|=2048,Xn(9,Zd.bind(null,n,s,l,t),void 0,null),Ae===null)throw Error(W(349));Cr&30||Bd(n,t,l)}return l}function Bd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Se.updateQueue,t===null?(t={lastEffect:null,stores:null},Se.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Zd(e,t,n,s){t.value=n,t.getSnapshot=s,Yd(t)&&Kd(e)}function Gd(e,t,n){return n(function(){Yd(t)&&Kd(e)})}function Yd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ct(e,n)}catch{return!0}}function Kd(e){var t=$t(e,1);t!==null&&Nt(t,e,1,-1)}function Ka(e){var t=Lt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qn,lastRenderedState:e},t.queue=e,e=e.dispatch=e0.bind(null,Se,e),[t.memoizedState,e]}function Xn(e,t,n,s){return e={tag:e,create:t,destroy:n,deps:s,next:null},t=Se.updateQueue,t===null?(t={lastEffect:null,stores:null},Se.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(s=n.next,n.next=e,e.next=s,t.lastEffect=e)),e}function Qd(){return yt().memoizedState}function Ts(e,t,n,s){var l=Lt();Se.flags|=e,l.memoizedState=Xn(1|t,n,void 0,s===void 0?null:s)}function jl(e,t,n,s){var l=yt();s=s===void 0?null:s;var i=void 0;if(Pe!==null){var o=Pe.memoizedState;if(i=o.destroy,s!==null&&Oo(s,o.deps)){l.memoizedState=Xn(t,n,i,s);return}}Se.flags|=e,l.memoizedState=Xn(1|t,n,i,s)}function Qa(e,t){return Ts(8390656,8,e,t)}function Do(e,t){return jl(2048,8,e,t)}function Xd(e,t){return jl(4,2,e,t)}function qd(e,t){return jl(4,4,e,t)}function Jd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function eu(e,t,n){return n=n!=null?n.concat([e]):null,jl(4,4,Jd.bind(null,t,e),n)}function Uo(){}function tu(e,t){var n=yt();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&Oo(t,s[1])?s[0]:(n.memoizedState=[e,t],e)}function ru(e,t){var n=yt();t=t===void 0?null:t;var s=n.memoizedState;return s!==null&&t!==null&&Oo(t,s[1])?s[0]:(e=e(),n.memoizedState=[e,t],e)}function nu(e,t,n){return Cr&21?(Ct(n,t)||(n=ad(),Se.lanes|=n,_r|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,tt=!0),e.memoizedState=n)}function qp(e,t){var n=fe;fe=n!==0&&4>n?n:4,e(!0);var s=ri.transition;ri.transition={};try{e(!1),t()}finally{fe=n,ri.transition=s}}function su(){return yt().memoizedState}function Jp(e,t,n){var s=ir(e);if(n={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null},lu(e))iu(t,n);else if(n=Dd(e,t,n,s),n!==null){var l=Ke();Nt(n,e,s,l),ou(n,t,s)}}function e0(e,t,n){var s=ir(e),l={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null};if(lu(e))iu(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,a=i(o,n);if(l.hasEagerState=!0,l.eagerState=a,Ct(a,o)){var c=t.interleaved;c===null?(l.next=l,Po(t)):(l.next=c.next,c.next=l),t.interleaved=l;return}}catch{}finally{}n=Dd(e,t,l,s),n!==null&&(l=Ke(),Nt(n,e,s,l),ou(n,t,s))}}function lu(e){var t=e.alternate;return e===Se||t!==null&&t===Se}function iu(e,t){Pn=el=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ou(e,t,n){if(n&4194240){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,yo(e,n)}}var tl={readContext:gt,useCallback:Ue,useContext:Ue,useEffect:Ue,useImperativeHandle:Ue,useInsertionEffect:Ue,useLayoutEffect:Ue,useMemo:Ue,useReducer:Ue,useRef:Ue,useState:Ue,useDebugValue:Ue,useDeferredValue:Ue,useTransition:Ue,useMutableSource:Ue,useSyncExternalStore:Ue,useId:Ue,unstable_isNewReconciler:!1},t0={readContext:gt,useCallback:function(e,t){return Lt().memoizedState=[e,t===void 0?null:t],e},useContext:gt,useEffect:Qa,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ts(4194308,4,Jd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ts(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ts(4,2,e,t)},useMemo:function(e,t){var n=Lt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var s=Lt();return t=n!==void 0?n(t):t,s.memoizedState=s.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},s.queue=e,e=e.dispatch=Jp.bind(null,Se,e),[s.memoizedState,e]},useRef:function(e){var t=Lt();return e={current:e},t.memoizedState=e},useState:Ka,useDebugValue:Uo,useDeferredValue:function(e){return Lt().memoizedState=e},useTransition:function(){var e=Ka(!1),t=e[0];return e=qp.bind(null,e[1]),Lt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var s=Se,l=Lt();if(ke){if(n===void 0)throw Error(W(407));n=n()}else{if(n=t(),Ae===null)throw Error(W(349));Cr&30||Bd(s,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,Qa(Gd.bind(null,s,i,e),[e]),s.flags|=2048,Xn(9,Zd.bind(null,s,i,n,t),void 0,null),n},useId:function(){var e=Lt(),t=Ae.identifierPrefix;if(ke){var n=Rt,s=Ot;n=(s&~(1<<32-St(s)-1)).toString(32)+n,t=":"+t+"R"+n,n=Kn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Xp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},r0={readContext:gt,useCallback:tu,useContext:gt,useEffect:Do,useImperativeHandle:eu,useInsertionEffect:Xd,useLayoutEffect:qd,useMemo:ru,useReducer:ni,useRef:Qd,useState:function(){return ni(Qn)},useDebugValue:Uo,useDeferredValue:function(e){var t=yt();return nu(t,Pe.memoizedState,e)},useTransition:function(){var e=ni(Qn)[0],t=yt().memoizedState;return[e,t]},useMutableSource:Hd,useSyncExternalStore:Vd,useId:su,unstable_isNewReconciler:!1},n0={readContext:gt,useCallback:tu,useContext:gt,useEffect:Do,useImperativeHandle:eu,useInsertionEffect:Xd,useLayoutEffect:qd,useMemo:ru,useReducer:si,useRef:Qd,useState:function(){return si(Qn)},useDebugValue:Uo,useDeferredValue:function(e){var t=yt();return Pe===null?t.memoizedState=e:nu(t,Pe.memoizedState,e)},useTransition:function(){var e=si(Qn)[0],t=yt().memoizedState;return[e,t]},useMutableSource:Hd,useSyncExternalStore:Vd,useId:su,unstable_isNewReconciler:!1};function kt(e,t){if(e&&e.defaultProps){t=Ne({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function $i(e,t,n,s){t=e.memoizedState,n=n(s,t),n=n==null?t:Ne({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var kl={isMounted:function(e){return(e=e._reactInternals)?Lr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var s=Ke(),l=ir(e),i=Ft(s,l);i.payload=t,n!=null&&(i.callback=n),t=sr(e,i,l),t!==null&&(Nt(t,e,l,s),Es(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var s=Ke(),l=ir(e),i=Ft(s,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=sr(e,i,l),t!==null&&(Nt(t,e,l,s),Es(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ke(),s=ir(e),l=Ft(n,s);l.tag=2,t!=null&&(l.callback=t),t=sr(e,l,s),t!==null&&(Nt(t,e,s,n),Es(t,e,s))}};function Xa(e,t,n,s,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,i,o):t.prototype&&t.prototype.isPureReactComponent?!Hn(n,s)||!Hn(l,i):!0}function au(e,t,n){var s=!1,l=cr,i=t.contextType;return typeof i=="object"&&i!==null?i=gt(i):(l=nt(t)?Sr:Ve.current,s=t.contextTypes,i=(s=s!=null)?Jr(e,l):cr),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=kl,e.stateNode=t,t._reactInternals=e,s&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function qa(e,t,n,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,s),t.state!==e&&kl.enqueueReplaceState(t,t.state,null)}function Hi(e,t,n,s){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Wo(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=gt(i):(i=nt(t)?Sr:Ve.current,l.context=Jr(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&($i(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&kl.enqueueReplaceState(l,l.state,null),qs(e,n,l,s),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function nn(e,t){try{var n="",s=t;do n+=Tf(s),s=s.return;while(s);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function li(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Vi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var s0=typeof WeakMap=="function"?WeakMap:Map;function cu(e,t,n){n=Ft(-1,n),n.tag=3,n.payload={element:null};var s=t.value;return n.callback=function(){nl||(nl=!0,eo=s),Vi(e,t)},n}function du(e,t,n){n=Ft(-1,n),n.tag=3;var s=e.type.getDerivedStateFromError;if(typeof s=="function"){var l=t.value;n.payload=function(){return s(l)},n.callback=function(){Vi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Vi(e,t),typeof s!="function"&&(lr===null?lr=new Set([this]):lr.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Ja(e,t,n){var s=e.pingCache;if(s===null){s=e.pingCache=new s0;var l=new Set;s.set(t,l)}else l=s.get(t),l===void 0&&(l=new Set,s.set(t,l));l.has(n)||(l.add(n),e=y0.bind(null,e,t,n),t.then(e,e))}function ec(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function tc(e,t,n,s,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ft(-1,1),t.tag=2,sr(n,t,1))),n.lanes|=1),e)}var l0=Vt.ReactCurrentOwner,tt=!1;function Ye(e,t,n,s){t.child=e===null?Fd(t,null,n,s):tn(t,e.child,n,s)}function rc(e,t,n,s,l){n=n.render;var i=t.ref;return Qr(t,l),s=Ro(e,t,n,s,i,l),n=Fo(),e!==null&&!tt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ht(e,t,l)):(ke&&n&&Co(t),t.flags|=1,Ye(e,t,s,l),t.child)}function nc(e,t,n,s,l){if(e===null){var i=n.type;return typeof i=="function"&&!Ko(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,uu(e,t,i,s,l)):(e=As(n.type,null,s,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&l)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Hn,n(o,s)&&e.ref===t.ref)return Ht(e,t,l)}return t.flags|=1,e=or(i,s),e.ref=t.ref,e.return=t,t.child=e}function uu(e,t,n,s,l){if(e!==null){var i=e.memoizedProps;if(Hn(i,s)&&e.ref===t.ref)if(tt=!1,t.pendingProps=s=i,(e.lanes&l)!==0)e.flags&131072&&(tt=!0);else return t.lanes=e.lanes,Ht(e,t,l)}return Bi(e,t,n,s,l)}function fu(e,t,n){var s=t.pendingProps,l=s.children,i=e!==null?e.memoizedState:null;if(s.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},pe(Hr,it),it|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,pe(Hr,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},s=i!==null?i.baseLanes:n,pe(Hr,it),it|=s}else i!==null?(s=i.baseLanes|n,t.memoizedState=null):s=n,pe(Hr,it),it|=s;return Ye(e,t,l,n),t.child}function pu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Bi(e,t,n,s,l){var i=nt(n)?Sr:Ve.current;return i=Jr(t,i),Qr(t,l),n=Ro(e,t,n,s,i,l),s=Fo(),e!==null&&!tt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ht(e,t,l)):(ke&&s&&Co(t),t.flags|=1,Ye(e,t,n,l),t.child)}function sc(e,t,n,s,l){if(nt(n)){var i=!0;Gs(t)}else i=!1;if(Qr(t,l),t.stateNode===null)Ps(e,t),au(t,n,s),Hi(t,n,s,l),s=!0;else if(e===null){var o=t.stateNode,a=t.memoizedProps;o.props=a;var c=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=gt(u):(u=nt(n)?Sr:Ve.current,u=Jr(t,u));var m=n.getDerivedStateFromProps,g=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function";g||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==s||c!==u)&&qa(t,o,s,u),Kt=!1;var h=t.memoizedState;o.state=h,qs(t,s,o,l),c=t.memoizedState,a!==s||h!==c||rt.current||Kt?(typeof m=="function"&&($i(t,n,m,s),c=t.memoizedState),(a=Kt||Xa(t,n,a,s,h,c,u))?(g||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=c),o.props=s,o.state=c,o.context=u,s=a):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{o=t.stateNode,Ud(e,t),a=t.memoizedProps,u=t.type===t.elementType?a:kt(t.type,a),o.props=u,g=t.pendingProps,h=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=gt(c):(c=nt(n)?Sr:Ve.current,c=Jr(t,c));var k=n.getDerivedStateFromProps;(m=typeof k=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==g||h!==c)&&qa(t,o,s,c),Kt=!1,h=t.memoizedState,o.state=h,qs(t,s,o,l);var y=t.memoizedState;a!==g||h!==y||rt.current||Kt?(typeof k=="function"&&($i(t,n,k,s),y=t.memoizedState),(u=Kt||Xa(t,n,u,s,h,y,c)||!1)?(m||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(s,y,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(s,y,c)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=y),o.props=s,o.state=y,o.context=c,s=u):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),s=!1)}return Zi(e,t,n,s,i,l)}function Zi(e,t,n,s,l,i){pu(e,t);var o=(t.flags&128)!==0;if(!s&&!o)return l&&Ha(t,n,!1),Ht(e,t,i);s=t.stateNode,l0.current=t;var a=o&&typeof n.getDerivedStateFromError!="function"?null:s.render();return t.flags|=1,e!==null&&o?(t.child=tn(t,e.child,null,i),t.child=tn(t,null,a,i)):Ye(e,t,a,i),t.memoizedState=s.state,l&&Ha(t,n,!0),t.child}function hu(e){var t=e.stateNode;t.pendingContext?$a(e,t.pendingContext,t.pendingContext!==t.context):t.context&&$a(e,t.context,!1),zo(e,t.containerInfo)}function lc(e,t,n,s,l){return en(),Mo(l),t.flags|=256,Ye(e,t,n,s),t.child}var Gi={dehydrated:null,treeContext:null,retryLane:0};function Yi(e){return{baseLanes:e,cachePool:null,transitions:null}}function mu(e,t,n){var s=t.pendingProps,l=be.current,i=!1,o=(t.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(l&2)!==0),a?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),pe(be,l&1),e===null)return Di(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=s.children,e=s.fallback,i?(s=t.mode,i=t.child,o={mode:"hidden",children:o},!(s&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Sl(o,s,0,null),e=br(e,s,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Yi(n),t.memoizedState=Gi,e):$o(t,o));if(l=e.memoizedState,l!==null&&(a=l.dehydrated,a!==null))return i0(e,t,o,s,a,l,n);if(i){i=s.fallback,o=t.mode,l=e.child,a=l.sibling;var c={mode:"hidden",children:s.children};return!(o&1)&&t.child!==l?(s=t.child,s.childLanes=0,s.pendingProps=c,t.deletions=null):(s=or(l,c),s.subtreeFlags=l.subtreeFlags&14680064),a!==null?i=or(a,i):(i=br(i,o,n,null),i.flags|=2),i.return=t,s.return=t,s.sibling=i,t.child=s,s=i,i=t.child,o=e.child.memoizedState,o=o===null?Yi(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=Gi,s}return i=e.child,e=i.sibling,s=or(i,{mode:"visible",children:s.children}),!(t.mode&1)&&(s.lanes=n),s.return=t,s.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=s,t.memoizedState=null,s}function $o(e,t){return t=Sl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function vs(e,t,n,s){return s!==null&&Mo(s),tn(t,e.child,null,n),e=$o(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function i0(e,t,n,s,l,i,o){if(n)return t.flags&256?(t.flags&=-257,s=li(Error(W(422))),vs(e,t,o,s)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=s.fallback,l=t.mode,s=Sl({mode:"visible",children:s.children},l,0,null),i=br(i,l,o,null),i.flags|=2,s.return=t,i.return=t,s.sibling=i,t.child=s,t.mode&1&&tn(t,e.child,null,o),t.child.memoizedState=Yi(o),t.memoizedState=Gi,i);if(!(t.mode&1))return vs(e,t,o,null);if(l.data==="$!"){if(s=l.nextSibling&&l.nextSibling.dataset,s)var a=s.dgst;return s=a,i=Error(W(419)),s=li(i,s,void 0),vs(e,t,o,s)}if(a=(o&e.childLanes)!==0,tt||a){if(s=Ae,s!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(s.suspendedLanes|o)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,$t(e,l),Nt(s,e,l,-1))}return Yo(),s=li(Error(W(421))),vs(e,t,o,s)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=v0.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,ot=nr(l.nextSibling),at=t,ke=!0,bt=null,e!==null&&(pt[ht++]=Ot,pt[ht++]=Rt,pt[ht++]=Nr,Ot=e.id,Rt=e.overflow,Nr=t),t=$o(t,s.children),t.flags|=4096,t)}function ic(e,t,n){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),Ui(e.return,t,n)}function ii(e,t,n,s,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=s,i.tail=n,i.tailMode=l)}function xu(e,t,n){var s=t.pendingProps,l=s.revealOrder,i=s.tail;if(Ye(e,t,s.children,n),s=be.current,s&2)s=s&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ic(e,n,t);else if(e.tag===19)ic(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}s&=1}if(pe(be,s),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Js(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),ii(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Js(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}ii(t,!0,n,null,i);break;case"together":ii(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ps(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ht(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),_r|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(W(153));if(t.child!==null){for(e=t.child,n=or(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=or(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function o0(e,t,n){switch(t.tag){case 3:hu(t),en();break;case 5:$d(t);break;case 1:nt(t.type)&&Gs(t);break;case 4:zo(t,t.stateNode.containerInfo);break;case 10:var s=t.type._context,l=t.memoizedProps.value;pe(Qs,s._currentValue),s._currentValue=l;break;case 13:if(s=t.memoizedState,s!==null)return s.dehydrated!==null?(pe(be,be.current&1),t.flags|=128,null):n&t.child.childLanes?mu(e,t,n):(pe(be,be.current&1),e=Ht(e,t,n),e!==null?e.sibling:null);pe(be,be.current&1);break;case 19:if(s=(n&t.childLanes)!==0,e.flags&128){if(s)return xu(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),pe(be,be.current),s)break;return null;case 22:case 23:return t.lanes=0,fu(e,t,n)}return Ht(e,t,n)}var gu,Ki,yu,vu;gu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ki=function(){};yu=function(e,t,n,s){var l=e.memoizedProps;if(l!==s){e=t.stateNode,jr(Wt.current);var i=null;switch(n){case"input":l=gi(e,l),s=gi(e,s),i=[];break;case"select":l=Ne({},l,{value:void 0}),s=Ne({},s,{value:void 0}),i=[];break;case"textarea":l=ji(e,l),s=ji(e,s),i=[];break;default:typeof l.onClick!="function"&&typeof s.onClick=="function"&&(e.onclick=Bs)}wi(n,s);var o;n=null;for(u in l)if(!s.hasOwnProperty(u)&&l.hasOwnProperty(u)&&l[u]!=null)if(u==="style"){var a=l[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(In.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in s){var c=s[u];if(a=l!=null?l[u]:void 0,s.hasOwnProperty(u)&&c!==a&&(c!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(i||(i=[]),i.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(i=i||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(In.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&xe("scroll",e),i||a===c||(i=[])):(i=i||[]).push(u,c))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};vu=function(e,t,n,s){n!==s&&(t.flags|=4)};function kn(e,t){if(!ke)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function $e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,s=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,s|=l.subtreeFlags&14680064,s|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=s,e.childLanes=n,t}function a0(e,t,n){var s=t.pendingProps;switch(_o(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(t),null;case 1:return nt(t.type)&&Zs(),$e(t),null;case 3:return s=t.stateNode,rn(),ge(rt),ge(Ve),Io(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(gs(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,bt!==null&&(no(bt),bt=null))),Ki(e,t),$e(t),null;case 5:Ao(t);var l=jr(Yn.current);if(n=t.type,e!==null&&t.stateNode!=null)yu(e,t,n,s,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!s){if(t.stateNode===null)throw Error(W(166));return $e(t),null}if(e=jr(Wt.current),gs(t)){s=t.stateNode,n=t.type;var i=t.memoizedProps;switch(s[Tt]=t,s[Zn]=i,e=(t.mode&1)!==0,n){case"dialog":xe("cancel",s),xe("close",s);break;case"iframe":case"object":case"embed":xe("load",s);break;case"video":case"audio":for(l=0;l<Cn.length;l++)xe(Cn[l],s);break;case"source":xe("error",s);break;case"img":case"image":case"link":xe("error",s),xe("load",s);break;case"details":xe("toggle",s);break;case"input":ma(s,i),xe("invalid",s);break;case"select":s._wrapperState={wasMultiple:!!i.multiple},xe("invalid",s);break;case"textarea":ga(s,i),xe("invalid",s)}wi(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?s.textContent!==a&&(i.suppressHydrationWarning!==!0&&xs(s.textContent,a,e),l=["children",a]):typeof a=="number"&&s.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&xs(s.textContent,a,e),l=["children",""+a]):In.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&xe("scroll",s)}switch(n){case"input":as(s),xa(s,i,!0);break;case"textarea":as(s),ya(s);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(s.onclick=Bs)}s=l,t.updateQueue=s,s!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Gc(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof s.is=="string"?e=o.createElement(n,{is:s.is}):(e=o.createElement(n),n==="select"&&(o=e,s.multiple?o.multiple=!0:s.size&&(o.size=s.size))):e=o.createElementNS(e,n),e[Tt]=t,e[Zn]=s,gu(e,t,!1,!1),t.stateNode=e;e:{switch(o=bi(n,s),n){case"dialog":xe("cancel",e),xe("close",e),l=s;break;case"iframe":case"object":case"embed":xe("load",e),l=s;break;case"video":case"audio":for(l=0;l<Cn.length;l++)xe(Cn[l],e);l=s;break;case"source":xe("error",e),l=s;break;case"img":case"image":case"link":xe("error",e),xe("load",e),l=s;break;case"details":xe("toggle",e),l=s;break;case"input":ma(e,s),l=gi(e,s),xe("invalid",e);break;case"option":l=s;break;case"select":e._wrapperState={wasMultiple:!!s.multiple},l=Ne({},s,{value:void 0}),xe("invalid",e);break;case"textarea":ga(e,s),l=ji(e,s),xe("invalid",e);break;default:l=s}wi(n,l),a=l;for(i in a)if(a.hasOwnProperty(i)){var c=a[i];i==="style"?Qc(e,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Yc(e,c)):i==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&On(e,c):typeof c=="number"&&On(e,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(In.hasOwnProperty(i)?c!=null&&i==="onScroll"&&xe("scroll",e):c!=null&&fo(e,i,c,o))}switch(n){case"input":as(e),xa(e,s,!1);break;case"textarea":as(e),ya(e);break;case"option":s.value!=null&&e.setAttribute("value",""+ar(s.value));break;case"select":e.multiple=!!s.multiple,i=s.value,i!=null?Zr(e,!!s.multiple,i,!1):s.defaultValue!=null&&Zr(e,!!s.multiple,s.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Bs)}switch(n){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}}s&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return $e(t),null;case 6:if(e&&t.stateNode!=null)vu(e,t,e.memoizedProps,s);else{if(typeof s!="string"&&t.stateNode===null)throw Error(W(166));if(n=jr(Yn.current),jr(Wt.current),gs(t)){if(s=t.stateNode,n=t.memoizedProps,s[Tt]=t,(i=s.nodeValue!==n)&&(e=at,e!==null))switch(e.tag){case 3:xs(s.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&xs(s.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else s=(n.nodeType===9?n:n.ownerDocument).createTextNode(s),s[Tt]=t,t.stateNode=s}return $e(t),null;case 13:if(ge(be),s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ke&&ot!==null&&t.mode&1&&!(t.flags&128))Od(),en(),t.flags|=98560,i=!1;else if(i=gs(t),s!==null&&s.dehydrated!==null){if(e===null){if(!i)throw Error(W(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(W(317));i[Tt]=t}else en(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;$e(t),i=!1}else bt!==null&&(no(bt),bt=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(s=s!==null,s!==(e!==null&&e.memoizedState!==null)&&s&&(t.child.flags|=8192,t.mode&1&&(e===null||be.current&1?We===0&&(We=3):Yo())),t.updateQueue!==null&&(t.flags|=4),$e(t),null);case 4:return rn(),Ki(e,t),e===null&&Vn(t.stateNode.containerInfo),$e(t),null;case 10:return To(t.type._context),$e(t),null;case 17:return nt(t.type)&&Zs(),$e(t),null;case 19:if(ge(be),i=t.memoizedState,i===null)return $e(t),null;if(s=(t.flags&128)!==0,o=i.rendering,o===null)if(s)kn(i,!1);else{if(We!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Js(e),o!==null){for(t.flags|=128,kn(i,!1),s=o.updateQueue,s!==null&&(t.updateQueue=s,t.flags|=4),t.subtreeFlags=0,s=n,n=t.child;n!==null;)i=n,e=s,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return pe(be,be.current&1|2),t.child}e=e.sibling}i.tail!==null&&Me()>sn&&(t.flags|=128,s=!0,kn(i,!1),t.lanes=4194304)}else{if(!s)if(e=Js(o),e!==null){if(t.flags|=128,s=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),kn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!ke)return $e(t),null}else 2*Me()-i.renderingStartTime>sn&&n!==1073741824&&(t.flags|=128,s=!0,kn(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Me(),t.sibling=null,n=be.current,pe(be,s?n&1|2:n&1),t):($e(t),null);case 22:case 23:return Go(),s=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==s&&(t.flags|=8192),s&&t.mode&1?it&1073741824&&($e(t),t.subtreeFlags&6&&(t.flags|=8192)):$e(t),null;case 24:return null;case 25:return null}throw Error(W(156,t.tag))}function c0(e,t){switch(_o(t),t.tag){case 1:return nt(t.type)&&Zs(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return rn(),ge(rt),ge(Ve),Io(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ao(t),null;case 13:if(ge(be),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(W(340));en()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ge(be),null;case 4:return rn(),null;case 10:return To(t.type._context),null;case 22:case 23:return Go(),null;case 24:return null;default:return null}}var js=!1,He=!1,d0=typeof WeakSet=="function"?WeakSet:Set,B=null;function $r(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(s){_e(e,t,s)}else n.current=null}function Qi(e,t,n){try{n()}catch(s){_e(e,t,s)}}var oc=!1;function u0(e,t){if(Wi=$s,e=Sd(),No(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var l=s.anchorOffset,i=s.focusNode;s=s.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,c=-1,u=0,m=0,g=e,h=null;t:for(;;){for(var k;g!==n||l!==0&&g.nodeType!==3||(a=o+l),g!==i||s!==0&&g.nodeType!==3||(c=o+s),g.nodeType===3&&(o+=g.nodeValue.length),(k=g.firstChild)!==null;)h=g,g=k;for(;;){if(g===e)break t;if(h===n&&++u===l&&(a=o),h===i&&++m===s&&(c=o),(k=g.nextSibling)!==null)break;g=h,h=g.parentNode}g=k}n=a===-1||c===-1?null:{start:a,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(zi={focusedElem:e,selectionRange:n},$s=!1,B=t;B!==null;)if(t=B,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,B=e;else for(;B!==null;){t=B;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var v=y.memoizedProps,_=y.memoizedState,p=t.stateNode,d=p.getSnapshotBeforeUpdate(t.elementType===t.type?v:kt(t.type,v),_);p.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(W(163))}}catch(S){_e(t,t.return,S)}if(e=t.sibling,e!==null){e.return=t.return,B=e;break}B=t.return}return y=oc,oc=!1,y}function Wn(e,t,n){var s=t.updateQueue;if(s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&Qi(t,n,i)}l=l.next}while(l!==s)}}function wl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var s=n.create;n.destroy=s()}n=n.next}while(n!==t)}}function Xi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function ju(e){var t=e.alternate;t!==null&&(e.alternate=null,ju(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Tt],delete t[Zn],delete t[Oi],delete t[Gp],delete t[Yp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ku(e){return e.tag===5||e.tag===3||e.tag===4}function ac(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ku(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qi(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Bs));else if(s!==4&&(e=e.child,e!==null))for(qi(e,t,n),e=e.sibling;e!==null;)qi(e,t,n),e=e.sibling}function Ji(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(s!==4&&(e=e.child,e!==null))for(Ji(e,t,n),e=e.sibling;e!==null;)Ji(e,t,n),e=e.sibling}var Ie=null,wt=!1;function Gt(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(Pt&&typeof Pt.onCommitFiberUnmount=="function")try{Pt.onCommitFiberUnmount(hl,n)}catch{}switch(n.tag){case 5:He||$r(n,t);case 6:var s=Ie,l=wt;Ie=null,Gt(e,t,n),Ie=s,wt=l,Ie!==null&&(wt?(e=Ie,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ie.removeChild(n.stateNode));break;case 18:Ie!==null&&(wt?(e=Ie,n=n.stateNode,e.nodeType===8?Jl(e.parentNode,n):e.nodeType===1&&Jl(e,n),Un(e)):Jl(Ie,n.stateNode));break;case 4:s=Ie,l=wt,Ie=n.stateNode.containerInfo,wt=!0,Gt(e,t,n),Ie=s,wt=l;break;case 0:case 11:case 14:case 15:if(!He&&(s=n.updateQueue,s!==null&&(s=s.lastEffect,s!==null))){l=s=s.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Qi(n,t,o),l=l.next}while(l!==s)}Gt(e,t,n);break;case 1:if(!He&&($r(n,t),s=n.stateNode,typeof s.componentWillUnmount=="function"))try{s.props=n.memoizedProps,s.state=n.memoizedState,s.componentWillUnmount()}catch(a){_e(n,t,a)}Gt(e,t,n);break;case 21:Gt(e,t,n);break;case 22:n.mode&1?(He=(s=He)||n.memoizedState!==null,Gt(e,t,n),He=s):Gt(e,t,n);break;default:Gt(e,t,n)}}function cc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new d0),t.forEach(function(s){var l=j0.bind(null,e,s);n.has(s)||(n.add(s),s.then(l,l))})}}function jt(e,t){var n=t.deletions;if(n!==null)for(var s=0;s<n.length;s++){var l=n[s];try{var i=e,o=t,a=o;e:for(;a!==null;){switch(a.tag){case 5:Ie=a.stateNode,wt=!1;break e;case 3:Ie=a.stateNode.containerInfo,wt=!0;break e;case 4:Ie=a.stateNode.containerInfo,wt=!0;break e}a=a.return}if(Ie===null)throw Error(W(160));wu(i,o,l),Ie=null,wt=!1;var c=l.alternate;c!==null&&(c.return=null),l.return=null}catch(u){_e(l,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)bu(t,e),t=t.sibling}function bu(e,t){var n=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(jt(t,e),Et(e),s&4){try{Wn(3,e,e.return),wl(3,e)}catch(v){_e(e,e.return,v)}try{Wn(5,e,e.return)}catch(v){_e(e,e.return,v)}}break;case 1:jt(t,e),Et(e),s&512&&n!==null&&$r(n,n.return);break;case 5:if(jt(t,e),Et(e),s&512&&n!==null&&$r(n,n.return),e.flags&32){var l=e.stateNode;try{On(l,"")}catch(v){_e(e,e.return,v)}}if(s&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,a=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&Bc(l,i),bi(a,o);var u=bi(a,i);for(o=0;o<c.length;o+=2){var m=c[o],g=c[o+1];m==="style"?Qc(l,g):m==="dangerouslySetInnerHTML"?Yc(l,g):m==="children"?On(l,g):fo(l,m,g,u)}switch(a){case"input":yi(l,i);break;case"textarea":Zc(l,i);break;case"select":var h=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var k=i.value;k!=null?Zr(l,!!i.multiple,k,!1):h!==!!i.multiple&&(i.defaultValue!=null?Zr(l,!!i.multiple,i.defaultValue,!0):Zr(l,!!i.multiple,i.multiple?[]:"",!1))}l[Zn]=i}catch(v){_e(e,e.return,v)}}break;case 6:if(jt(t,e),Et(e),s&4){if(e.stateNode===null)throw Error(W(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(v){_e(e,e.return,v)}}break;case 3:if(jt(t,e),Et(e),s&4&&n!==null&&n.memoizedState.isDehydrated)try{Un(t.containerInfo)}catch(v){_e(e,e.return,v)}break;case 4:jt(t,e),Et(e);break;case 13:jt(t,e),Et(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(Bo=Me())),s&4&&cc(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(He=(u=He)||m,jt(t,e),He=u):jt(t,e),Et(e),s&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!m&&e.mode&1)for(B=e,m=e.child;m!==null;){for(g=B=m;B!==null;){switch(h=B,k=h.child,h.tag){case 0:case 11:case 14:case 15:Wn(4,h,h.return);break;case 1:$r(h,h.return);var y=h.stateNode;if(typeof y.componentWillUnmount=="function"){s=h,n=h.return;try{t=s,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(v){_e(s,n,v)}}break;case 5:$r(h,h.return);break;case 22:if(h.memoizedState!==null){uc(g);continue}}k!==null?(k.return=h,B=k):uc(g)}m=m.sibling}e:for(m=null,g=e;;){if(g.tag===5){if(m===null){m=g;try{l=g.stateNode,u?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=g.stateNode,c=g.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=Kc("display",o))}catch(v){_e(e,e.return,v)}}}else if(g.tag===6){if(m===null)try{g.stateNode.nodeValue=u?"":g.memoizedProps}catch(v){_e(e,e.return,v)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;m===g&&(m=null),g=g.return}m===g&&(m=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:jt(t,e),Et(e),s&4&&cc(e);break;case 21:break;default:jt(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ku(n)){var s=n;break e}n=n.return}throw Error(W(160))}switch(s.tag){case 5:var l=s.stateNode;s.flags&32&&(On(l,""),s.flags&=-33);var i=ac(e);Ji(e,i,l);break;case 3:case 4:var o=s.stateNode.containerInfo,a=ac(e);qi(e,a,o);break;default:throw Error(W(161))}}catch(c){_e(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function f0(e,t,n){B=e,Su(e)}function Su(e,t,n){for(var s=(e.mode&1)!==0;B!==null;){var l=B,i=l.child;if(l.tag===22&&s){var o=l.memoizedState!==null||js;if(!o){var a=l.alternate,c=a!==null&&a.memoizedState!==null||He;a=js;var u=He;if(js=o,(He=c)&&!u)for(B=l;B!==null;)o=B,c=o.child,o.tag===22&&o.memoizedState!==null?fc(l):c!==null?(c.return=o,B=c):fc(l);for(;i!==null;)B=i,Su(i),i=i.sibling;B=l,js=a,He=u}dc(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,B=i):dc(e)}}function dc(e){for(;B!==null;){var t=B;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:He||wl(5,t);break;case 1:var s=t.stateNode;if(t.flags&4&&!He)if(n===null)s.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:kt(t.type,n.memoizedProps);s.componentDidUpdate(l,n.memoizedState,s.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Ya(t,i,s);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ya(t,o,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var m=u.memoizedState;if(m!==null){var g=m.dehydrated;g!==null&&Un(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(W(163))}He||t.flags&512&&Xi(t)}catch(h){_e(t,t.return,h)}}if(t===e){B=null;break}if(n=t.sibling,n!==null){n.return=t.return,B=n;break}B=t.return}}function uc(e){for(;B!==null;){var t=B;if(t===e){B=null;break}var n=t.sibling;if(n!==null){n.return=t.return,B=n;break}B=t.return}}function fc(e){for(;B!==null;){var t=B;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{wl(4,t)}catch(c){_e(t,n,c)}break;case 1:var s=t.stateNode;if(typeof s.componentDidMount=="function"){var l=t.return;try{s.componentDidMount()}catch(c){_e(t,l,c)}}var i=t.return;try{Xi(t)}catch(c){_e(t,i,c)}break;case 5:var o=t.return;try{Xi(t)}catch(c){_e(t,o,c)}}}catch(c){_e(t,t.return,c)}if(t===e){B=null;break}var a=t.sibling;if(a!==null){a.return=t.return,B=a;break}B=t.return}}var p0=Math.ceil,rl=Vt.ReactCurrentDispatcher,Ho=Vt.ReactCurrentOwner,xt=Vt.ReactCurrentBatchConfig,ae=0,Ae=null,Le=null,Oe=0,it=0,Hr=ur(0),We=0,qn=null,_r=0,bl=0,Vo=0,zn=null,et=null,Bo=0,sn=1/0,At=null,nl=!1,eo=null,lr=null,ks=!1,Jt=null,sl=0,An=0,to=null,Ws=-1,zs=0;function Ke(){return ae&6?Me():Ws!==-1?Ws:Ws=Me()}function ir(e){return e.mode&1?ae&2&&Oe!==0?Oe&-Oe:Qp.transition!==null?(zs===0&&(zs=ad()),zs):(e=fe,e!==0||(e=window.event,e=e===void 0?16:md(e.type)),e):1}function Nt(e,t,n,s){if(50<An)throw An=0,to=null,Error(W(185));es(e,n,s),(!(ae&2)||e!==Ae)&&(e===Ae&&(!(ae&2)&&(bl|=n),We===4&&Xt(e,Oe)),st(e,s),n===1&&ae===0&&!(t.mode&1)&&(sn=Me()+500,vl&&fr()))}function st(e,t){var n=e.callbackNode;Qf(e,t);var s=Us(e,e===Ae?Oe:0);if(s===0)n!==null&&ka(n),e.callbackNode=null,e.callbackPriority=0;else if(t=s&-s,e.callbackPriority!==t){if(n!=null&&ka(n),t===1)e.tag===0?Kp(pc.bind(null,e)):zd(pc.bind(null,e)),Bp(function(){!(ae&6)&&fr()}),n=null;else{switch(cd(s)){case 1:n=go;break;case 4:n=id;break;case 16:n=Ds;break;case 536870912:n=od;break;default:n=Ds}n=Pu(n,Nu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Nu(e,t){if(Ws=-1,zs=0,ae&6)throw Error(W(327));var n=e.callbackNode;if(Xr()&&e.callbackNode!==n)return null;var s=Us(e,e===Ae?Oe:0);if(s===0)return null;if(s&30||s&e.expiredLanes||t)t=ll(e,s);else{t=s;var l=ae;ae|=2;var i=_u();(Ae!==e||Oe!==t)&&(At=null,sn=Me()+500,wr(e,t));do try{x0();break}catch(a){Cu(e,a)}while(1);Lo(),rl.current=i,ae=l,Le!==null?t=0:(Ae=null,Oe=0,t=We)}if(t!==0){if(t===2&&(l=Mi(e),l!==0&&(s=l,t=ro(e,l))),t===1)throw n=qn,wr(e,0),Xt(e,s),st(e,Me()),n;if(t===6)Xt(e,s);else{if(l=e.current.alternate,!(s&30)&&!h0(l)&&(t=ll(e,s),t===2&&(i=Mi(e),i!==0&&(s=i,t=ro(e,i))),t===1))throw n=qn,wr(e,0),Xt(e,s),st(e,Me()),n;switch(e.finishedWork=l,e.finishedLanes=s,t){case 0:case 1:throw Error(W(345));case 2:gr(e,et,At);break;case 3:if(Xt(e,s),(s&130023424)===s&&(t=Bo+500-Me(),10<t)){if(Us(e,0)!==0)break;if(l=e.suspendedLanes,(l&s)!==s){Ke(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Ii(gr.bind(null,e,et,At),t);break}gr(e,et,At);break;case 4:if(Xt(e,s),(s&4194240)===s)break;for(t=e.eventTimes,l=-1;0<s;){var o=31-St(s);i=1<<o,o=t[o],o>l&&(l=o),s&=~i}if(s=l,s=Me()-s,s=(120>s?120:480>s?480:1080>s?1080:1920>s?1920:3e3>s?3e3:4320>s?4320:1960*p0(s/1960))-s,10<s){e.timeoutHandle=Ii(gr.bind(null,e,et,At),s);break}gr(e,et,At);break;case 5:gr(e,et,At);break;default:throw Error(W(329))}}}return st(e,Me()),e.callbackNode===n?Nu.bind(null,e):null}function ro(e,t){var n=zn;return e.current.memoizedState.isDehydrated&&(wr(e,t).flags|=256),e=ll(e,t),e!==2&&(t=et,et=n,t!==null&&no(t)),e}function no(e){et===null?et=e:et.push.apply(et,e)}function h0(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var s=0;s<n.length;s++){var l=n[s],i=l.getSnapshot;l=l.value;try{if(!Ct(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Xt(e,t){for(t&=~Vo,t&=~bl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-St(t),s=1<<n;e[n]=-1,t&=~s}}function pc(e){if(ae&6)throw Error(W(327));Xr();var t=Us(e,0);if(!(t&1))return st(e,Me()),null;var n=ll(e,t);if(e.tag!==0&&n===2){var s=Mi(e);s!==0&&(t=s,n=ro(e,s))}if(n===1)throw n=qn,wr(e,0),Xt(e,t),st(e,Me()),n;if(n===6)throw Error(W(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,gr(e,et,At),st(e,Me()),null}function Zo(e,t){var n=ae;ae|=1;try{return e(t)}finally{ae=n,ae===0&&(sn=Me()+500,vl&&fr())}}function Mr(e){Jt!==null&&Jt.tag===0&&!(ae&6)&&Xr();var t=ae;ae|=1;var n=xt.transition,s=fe;try{if(xt.transition=null,fe=1,e)return e()}finally{fe=s,xt.transition=n,ae=t,!(ae&6)&&fr()}}function Go(){it=Hr.current,ge(Hr)}function wr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Vp(n)),Le!==null)for(n=Le.return;n!==null;){var s=n;switch(_o(s),s.tag){case 1:s=s.type.childContextTypes,s!=null&&Zs();break;case 3:rn(),ge(rt),ge(Ve),Io();break;case 5:Ao(s);break;case 4:rn();break;case 13:ge(be);break;case 19:ge(be);break;case 10:To(s.type._context);break;case 22:case 23:Go()}n=n.return}if(Ae=e,Le=e=or(e.current,null),Oe=it=t,We=0,qn=null,Vo=bl=_r=0,et=zn=null,vr!==null){for(t=0;t<vr.length;t++)if(n=vr[t],s=n.interleaved,s!==null){n.interleaved=null;var l=s.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,s.next=o}n.pending=s}vr=null}return e}function Cu(e,t){do{var n=Le;try{if(Lo(),Ls.current=tl,el){for(var s=Se.memoizedState;s!==null;){var l=s.queue;l!==null&&(l.pending=null),s=s.next}el=!1}if(Cr=0,ze=Pe=Se=null,Pn=!1,Kn=0,Ho.current=null,n===null||n.return===null){We=1,qn=t,Le=null;break}e:{var i=e,o=n.return,a=n,c=t;if(t=Oe,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,m=a,g=m.tag;if(!(m.mode&1)&&(g===0||g===11||g===15)){var h=m.alternate;h?(m.updateQueue=h.updateQueue,m.memoizedState=h.memoizedState,m.lanes=h.lanes):(m.updateQueue=null,m.memoizedState=null)}var k=ec(o);if(k!==null){k.flags&=-257,tc(k,o,a,i,t),k.mode&1&&Ja(i,u,t),t=k,c=u;var y=t.updateQueue;if(y===null){var v=new Set;v.add(c),t.updateQueue=v}else y.add(c);break e}else{if(!(t&1)){Ja(i,u,t),Yo();break e}c=Error(W(426))}}else if(ke&&a.mode&1){var _=ec(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),tc(_,o,a,i,t),Mo(nn(c,a));break e}}i=c=nn(c,a),We!==4&&(We=2),zn===null?zn=[i]:zn.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var p=cu(i,c,t);Ga(i,p);break e;case 1:a=c;var d=i.type,f=i.stateNode;if(!(i.flags&128)&&(typeof d.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(lr===null||!lr.has(f)))){i.flags|=65536,t&=-t,i.lanes|=t;var S=du(i,a,t);Ga(i,S);break e}}i=i.return}while(i!==null)}Eu(n)}catch(M){t=M,Le===n&&n!==null&&(Le=n=n.return);continue}break}while(1)}function _u(){var e=rl.current;return rl.current=tl,e===null?tl:e}function Yo(){(We===0||We===3||We===2)&&(We=4),Ae===null||!(_r&268435455)&&!(bl&268435455)||Xt(Ae,Oe)}function ll(e,t){var n=ae;ae|=2;var s=_u();(Ae!==e||Oe!==t)&&(At=null,wr(e,t));do try{m0();break}catch(l){Cu(e,l)}while(1);if(Lo(),ae=n,rl.current=s,Le!==null)throw Error(W(261));return Ae=null,Oe=0,We}function m0(){for(;Le!==null;)Mu(Le)}function x0(){for(;Le!==null&&!Uf();)Mu(Le)}function Mu(e){var t=Tu(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?Eu(e):Le=t,Ho.current=null}function Eu(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=c0(n,t),n!==null){n.flags&=32767,Le=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{We=6,Le=null;return}}else if(n=a0(n,t,it),n!==null){Le=n;return}if(t=t.sibling,t!==null){Le=t;return}Le=t=e}while(t!==null);We===0&&(We=5)}function gr(e,t,n){var s=fe,l=xt.transition;try{xt.transition=null,fe=1,g0(e,t,n,s)}finally{xt.transition=l,fe=s}return null}function g0(e,t,n,s){do Xr();while(Jt!==null);if(ae&6)throw Error(W(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(W(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Xf(e,i),e===Ae&&(Le=Ae=null,Oe=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ks||(ks=!0,Pu(Ds,function(){return Xr(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=xt.transition,xt.transition=null;var o=fe;fe=1;var a=ae;ae|=4,Ho.current=null,u0(e,n),bu(n,e),Op(zi),$s=!!Wi,zi=Wi=null,e.current=n,f0(n),$f(),ae=a,fe=o,xt.transition=i}else e.current=n;if(ks&&(ks=!1,Jt=e,sl=l),i=e.pendingLanes,i===0&&(lr=null),Bf(n.stateNode),st(e,Me()),t!==null)for(s=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],s(l.value,{componentStack:l.stack,digest:l.digest});if(nl)throw nl=!1,e=eo,eo=null,e;return sl&1&&e.tag!==0&&Xr(),i=e.pendingLanes,i&1?e===to?An++:(An=0,to=e):An=0,fr(),null}function Xr(){if(Jt!==null){var e=cd(sl),t=xt.transition,n=fe;try{if(xt.transition=null,fe=16>e?16:e,Jt===null)var s=!1;else{if(e=Jt,Jt=null,sl=0,ae&6)throw Error(W(331));var l=ae;for(ae|=4,B=e.current;B!==null;){var i=B,o=i.child;if(B.flags&16){var a=i.deletions;if(a!==null){for(var c=0;c<a.length;c++){var u=a[c];for(B=u;B!==null;){var m=B;switch(m.tag){case 0:case 11:case 15:Wn(8,m,i)}var g=m.child;if(g!==null)g.return=m,B=g;else for(;B!==null;){m=B;var h=m.sibling,k=m.return;if(ju(m),m===u){B=null;break}if(h!==null){h.return=k,B=h;break}B=k}}}var y=i.alternate;if(y!==null){var v=y.child;if(v!==null){y.child=null;do{var _=v.sibling;v.sibling=null,v=_}while(v!==null)}}B=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,B=o;else e:for(;B!==null;){if(i=B,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Wn(9,i,i.return)}var p=i.sibling;if(p!==null){p.return=i.return,B=p;break e}B=i.return}}var d=e.current;for(B=d;B!==null;){o=B;var f=o.child;if(o.subtreeFlags&2064&&f!==null)f.return=o,B=f;else e:for(o=d;B!==null;){if(a=B,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:wl(9,a)}}catch(M){_e(a,a.return,M)}if(a===o){B=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,B=S;break e}B=a.return}}if(ae=l,fr(),Pt&&typeof Pt.onPostCommitFiberRoot=="function")try{Pt.onPostCommitFiberRoot(hl,e)}catch{}s=!0}return s}finally{fe=n,xt.transition=t}}return!1}function hc(e,t,n){t=nn(n,t),t=cu(e,t,1),e=sr(e,t,1),t=Ke(),e!==null&&(es(e,1,t),st(e,t))}function _e(e,t,n){if(e.tag===3)hc(e,e,n);else for(;t!==null;){if(t.tag===3){hc(t,e,n);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(lr===null||!lr.has(s))){e=nn(n,e),e=du(t,e,1),t=sr(t,e,1),e=Ke(),t!==null&&(es(t,1,e),st(t,e));break}}t=t.return}}function y0(e,t,n){var s=e.pingCache;s!==null&&s.delete(t),t=Ke(),e.pingedLanes|=e.suspendedLanes&n,Ae===e&&(Oe&n)===n&&(We===4||We===3&&(Oe&130023424)===Oe&&500>Me()-Bo?wr(e,0):Vo|=n),st(e,t)}function Lu(e,t){t===0&&(e.mode&1?(t=us,us<<=1,!(us&130023424)&&(us=4194304)):t=1);var n=Ke();e=$t(e,t),e!==null&&(es(e,t,n),st(e,n))}function v0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Lu(e,n)}function j0(e,t){var n=0;switch(e.tag){case 13:var s=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:s=e.stateNode;break;default:throw Error(W(314))}s!==null&&s.delete(t),Lu(e,n)}var Tu;Tu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||rt.current)tt=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return tt=!1,o0(e,t,n);tt=!!(e.flags&131072)}else tt=!1,ke&&t.flags&1048576&&Ad(t,Ks,t.index);switch(t.lanes=0,t.tag){case 2:var s=t.type;Ps(e,t),e=t.pendingProps;var l=Jr(t,Ve.current);Qr(t,n),l=Ro(null,t,s,e,l,n);var i=Fo();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,nt(s)?(i=!0,Gs(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Wo(t),l.updater=kl,t.stateNode=l,l._reactInternals=t,Hi(t,s,e,n),t=Zi(null,t,s,!0,i,n)):(t.tag=0,ke&&i&&Co(t),Ye(null,t,l,n),t=t.child),t;case 16:s=t.elementType;e:{switch(Ps(e,t),e=t.pendingProps,l=s._init,s=l(s._payload),t.type=s,l=t.tag=w0(s),e=kt(s,e),l){case 0:t=Bi(null,t,s,e,n);break e;case 1:t=sc(null,t,s,e,n);break e;case 11:t=rc(null,t,s,e,n);break e;case 14:t=nc(null,t,s,kt(s.type,e),n);break e}throw Error(W(306,s,""))}return t;case 0:return s=t.type,l=t.pendingProps,l=t.elementType===s?l:kt(s,l),Bi(e,t,s,l,n);case 1:return s=t.type,l=t.pendingProps,l=t.elementType===s?l:kt(s,l),sc(e,t,s,l,n);case 3:e:{if(hu(t),e===null)throw Error(W(387));s=t.pendingProps,i=t.memoizedState,l=i.element,Ud(e,t),qs(t,s,null,n);var o=t.memoizedState;if(s=o.element,i.isDehydrated)if(i={element:s,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=nn(Error(W(423)),t),t=lc(e,t,s,n,l);break e}else if(s!==l){l=nn(Error(W(424)),t),t=lc(e,t,s,n,l);break e}else for(ot=nr(t.stateNode.containerInfo.firstChild),at=t,ke=!0,bt=null,n=Fd(t,null,s,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(en(),s===l){t=Ht(e,t,n);break e}Ye(e,t,s,n)}t=t.child}return t;case 5:return $d(t),e===null&&Di(t),s=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,Ai(s,l)?o=null:i!==null&&Ai(s,i)&&(t.flags|=32),pu(e,t),Ye(e,t,o,n),t.child;case 6:return e===null&&Di(t),null;case 13:return mu(e,t,n);case 4:return zo(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=tn(t,null,s,n):Ye(e,t,s,n),t.child;case 11:return s=t.type,l=t.pendingProps,l=t.elementType===s?l:kt(s,l),rc(e,t,s,l,n);case 7:return Ye(e,t,t.pendingProps,n),t.child;case 8:return Ye(e,t,t.pendingProps.children,n),t.child;case 12:return Ye(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(s=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,pe(Qs,s._currentValue),s._currentValue=o,i!==null)if(Ct(i.value,o)){if(i.children===l.children&&!rt.current){t=Ht(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var c=a.firstContext;c!==null;){if(c.context===s){if(i.tag===1){c=Ft(-1,n&-n),c.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var m=u.pending;m===null?c.next=c:(c.next=m.next,m.next=c),u.pending=c}}i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Ui(i.return,n,t),a.lanes|=n;break}c=c.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(W(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Ui(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}Ye(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,s=t.pendingProps.children,Qr(t,n),l=gt(l),s=s(l),t.flags|=1,Ye(e,t,s,n),t.child;case 14:return s=t.type,l=kt(s,t.pendingProps),l=kt(s.type,l),nc(e,t,s,l,n);case 15:return uu(e,t,t.type,t.pendingProps,n);case 17:return s=t.type,l=t.pendingProps,l=t.elementType===s?l:kt(s,l),Ps(e,t),t.tag=1,nt(s)?(e=!0,Gs(t)):e=!1,Qr(t,n),au(t,s,l),Hi(t,s,l,n),Zi(null,t,s,!0,e,n);case 19:return xu(e,t,n);case 22:return fu(e,t,n)}throw Error(W(156,t.tag))};function Pu(e,t){return ld(e,t)}function k0(e,t,n,s){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mt(e,t,n,s){return new k0(e,t,n,s)}function Ko(e){return e=e.prototype,!(!e||!e.isReactComponent)}function w0(e){if(typeof e=="function")return Ko(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ho)return 11;if(e===mo)return 14}return 2}function or(e,t){var n=e.alternate;return n===null?(n=mt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function As(e,t,n,s,l,i){var o=2;if(s=e,typeof e=="function")Ko(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Wr:return br(n.children,l,i,t);case po:o=8,l|=8;break;case pi:return e=mt(12,n,t,l|2),e.elementType=pi,e.lanes=i,e;case hi:return e=mt(13,n,t,l),e.elementType=hi,e.lanes=i,e;case mi:return e=mt(19,n,t,l),e.elementType=mi,e.lanes=i,e;case $c:return Sl(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Dc:o=10;break e;case Uc:o=9;break e;case ho:o=11;break e;case mo:o=14;break e;case Yt:o=16,s=null;break e}throw Error(W(130,e==null?e:typeof e,""))}return t=mt(o,n,t,l),t.elementType=e,t.type=s,t.lanes=i,t}function br(e,t,n,s){return e=mt(7,e,s,t),e.lanes=n,e}function Sl(e,t,n,s){return e=mt(22,e,s,t),e.elementType=$c,e.lanes=n,e.stateNode={isHidden:!1},e}function oi(e,t,n){return e=mt(6,e,null,t),e.lanes=n,e}function ai(e,t,n){return t=mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function b0(e,t,n,s,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$l(0),this.expirationTimes=$l(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$l(0),this.identifierPrefix=s,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Qo(e,t,n,s,l,i,o,a,c){return e=new b0(e,t,n,a,c),t===1?(t=1,i===!0&&(t|=8)):t=0,i=mt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:s,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Wo(i),e}function S0(e,t,n){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Pr,key:s==null?null:""+s,children:e,containerInfo:t,implementation:n}}function Wu(e){if(!e)return cr;e=e._reactInternals;e:{if(Lr(e)!==e||e.tag!==1)throw Error(W(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(nt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(W(171))}if(e.tag===1){var n=e.type;if(nt(n))return Wd(e,n,t)}return t}function zu(e,t,n,s,l,i,o,a,c){return e=Qo(n,s,!0,e,l,i,o,a,c),e.context=Wu(null),n=e.current,s=Ke(),l=ir(n),i=Ft(s,l),i.callback=t??null,sr(n,i,l),e.current.lanes=l,es(e,l,s),st(e,s),e}function Nl(e,t,n,s){var l=t.current,i=Ke(),o=ir(l);return n=Wu(n),t.context===null?t.context=n:t.pendingContext=n,t=Ft(i,o),t.payload={element:e},s=s===void 0?null:s,s!==null&&(t.callback=s),e=sr(l,t,o),e!==null&&(Nt(e,l,o,i),Es(e,l,o)),o}function il(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function mc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Xo(e,t){mc(e,t),(e=e.alternate)&&mc(e,t)}function N0(){return null}var Au=typeof reportError=="function"?reportError:function(e){console.error(e)};function qo(e){this._internalRoot=e}Cl.prototype.render=qo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(W(409));Nl(e,t,null,null)};Cl.prototype.unmount=qo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mr(function(){Nl(null,e,null,null)}),t[Ut]=null}};function Cl(e){this._internalRoot=e}Cl.prototype.unstable_scheduleHydration=function(e){if(e){var t=fd();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Qt.length&&t!==0&&t<Qt[n].priority;n++);Qt.splice(n,0,e),n===0&&hd(e)}};function Jo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function xc(){}function C0(e,t,n,s,l){if(l){if(typeof s=="function"){var i=s;s=function(){var u=il(o);i.call(u)}}var o=zu(t,s,e,0,null,!1,!1,"",xc);return e._reactRootContainer=o,e[Ut]=o.current,Vn(e.nodeType===8?e.parentNode:e),Mr(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof s=="function"){var a=s;s=function(){var u=il(c);a.call(u)}}var c=Qo(e,0,!1,null,null,!1,!1,"",xc);return e._reactRootContainer=c,e[Ut]=c.current,Vn(e.nodeType===8?e.parentNode:e),Mr(function(){Nl(t,c,n,s)}),c}function Ml(e,t,n,s,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var a=l;l=function(){var c=il(o);a.call(c)}}Nl(t,o,e,l)}else o=C0(n,t,e,l,s);return il(o)}dd=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Nn(t.pendingLanes);n!==0&&(yo(t,n|1),st(t,Me()),!(ae&6)&&(sn=Me()+500,fr()))}break;case 13:Mr(function(){var s=$t(e,1);if(s!==null){var l=Ke();Nt(s,e,1,l)}}),Xo(e,1)}};vo=function(e){if(e.tag===13){var t=$t(e,134217728);if(t!==null){var n=Ke();Nt(t,e,134217728,n)}Xo(e,134217728)}};ud=function(e){if(e.tag===13){var t=ir(e),n=$t(e,t);if(n!==null){var s=Ke();Nt(n,e,t,s)}Xo(e,t)}};fd=function(){return fe};pd=function(e,t){var n=fe;try{return fe=e,t()}finally{fe=n}};Ni=function(e,t,n){switch(t){case"input":if(yi(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var s=n[t];if(s!==e&&s.form===e.form){var l=yl(s);if(!l)throw Error(W(90));Vc(s),yi(s,l)}}}break;case"textarea":Zc(e,n);break;case"select":t=n.value,t!=null&&Zr(e,!!n.multiple,t,!1)}};Jc=Zo;ed=Mr;var _0={usingClientEntryPoint:!1,Events:[rs,Or,yl,Xc,qc,Zo]},wn={findFiberByHostInstance:yr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},M0={bundleType:wn.bundleType,version:wn.version,rendererPackageName:wn.rendererPackageName,rendererConfig:wn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Vt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=nd(e),e===null?null:e.stateNode},findFiberByHostInstance:wn.findFiberByHostInstance||N0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ws=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ws.isDisabled&&ws.supportsFiber)try{hl=ws.inject(M0),Pt=ws}catch{}}dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_0;dt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Jo(t))throw Error(W(200));return S0(e,t,null,n)};dt.createRoot=function(e,t){if(!Jo(e))throw Error(W(299));var n=!1,s="",l=Au;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Qo(e,1,!1,null,null,n,!1,s,l),e[Ut]=t.current,Vn(e.nodeType===8?e.parentNode:e),new qo(t)};dt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(W(188)):(e=Object.keys(e).join(","),Error(W(268,e)));return e=nd(t),e=e===null?null:e.stateNode,e};dt.flushSync=function(e){return Mr(e)};dt.hydrate=function(e,t,n){if(!_l(t))throw Error(W(200));return Ml(null,e,t,!0,n)};dt.hydrateRoot=function(e,t,n){if(!Jo(e))throw Error(W(405));var s=n!=null&&n.hydratedSources||null,l=!1,i="",o=Au;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=zu(t,null,e,1,n??null,l,!1,i,o),e[Ut]=t.current,Vn(e),s)for(e=0;e<s.length;e++)n=s[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Cl(t)};dt.render=function(e,t,n){if(!_l(t))throw Error(W(200));return Ml(null,e,t,!1,n)};dt.unmountComponentAtNode=function(e){if(!_l(e))throw Error(W(40));return e._reactRootContainer?(Mr(function(){Ml(null,null,e,!1,function(){e._reactRootContainer=null,e[Ut]=null})}),!0):!1};dt.unstable_batchedUpdates=Zo;dt.unstable_renderSubtreeIntoContainer=function(e,t,n,s){if(!_l(n))throw Error(W(200));if(e==null||e._reactInternals===void 0)throw Error(W(38));return Ml(e,t,n,!1,s)};dt.version="18.3.1-next-f1338f8080-20240426";function Iu(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Iu)}catch(e){console.error(e)}}Iu(),Ic.exports=dt;var E0=Ic.exports,gc=E0;ui.createRoot=gc.createRoot,ui.hydrateRoot=gc.hydrateRoot;var L0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const T0=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),P0=(e,t)=>{const n=C.forwardRef(({color:s="currentColor",size:l=24,strokeWidth:i=2,absoluteStrokeWidth:o,children:a,...c},u)=>C.createElement("svg",{ref:u,...L0,width:l,height:l,stroke:s,strokeWidth:o?Number(i)*24/Number(l):i,className:`lucide lucide-${T0(e)}`,...c},[...t.map(([m,g])=>C.createElement(m,g)),...(Array.isArray(a)?a:[a])||[]]));return n.displayName=`${e}`,n};var q=P0;const ln=q("Activity",[["path",{d:"M22 12h-4l-3 9L9 3l-3 9H2",key:"d5dnw9"}]]),W0=q("AlertCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]),yc=q("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),ol=q("CheckCircle2",[["path",{d:"M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z",key:"14v8dr"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]),z0=q("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["polyline",{points:"22 4 12 14.01 9 11.01",key:"6xbx8j"}]]),A0=q("CheckSquare",[["polyline",{points:"9 11 12 14 22 4",key:"19ybtz"}],["path",{d:"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",key:"1jnkn4"}]]),so=q("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]),I0=q("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),O0=q("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]),R0=q("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]),Vr=q("Compass",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76",key:"m9r19z"}]]),ea=q("Cpu",[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"9",y:"9",width:"6",height:"6",key:"o3kz5p"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]),F0=q("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]),D0=q("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]),U0=q("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]),al=q("Droplets",[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]),$0=q("FileSpreadsheet",[["path",{d:"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",key:"1nnpy2"}],["polyline",{points:"14 2 14 8 20 8",key:"1ew0cm"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M14 17h2",key:"10kma7"}]]),vc=q("FileText",[["path",{d:"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",key:"1nnpy2"}],["polyline",{points:"14 2 14 8 20 8",key:"1ew0cm"}],["line",{x1:"16",x2:"8",y1:"13",y2:"13",key:"14keom"}],["line",{x1:"16",x2:"8",y1:"17",y2:"17",key:"17nazh"}],["line",{x1:"10",x2:"8",y1:"9",y2:"9",key:"1a5vjj"}]]),H0=q("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]),cl=q("FlaskConical",[["path",{d:"M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2",key:"pzvekw"}],["path",{d:"M8.5 2h7",key:"csnxdl"}],["path",{d:"M7 16h10",key:"wp8him"}]]),dl=q("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]),jc=q("GitCompare",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]]),V0=q("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"2",x2:"22",y1:"12",y2:"12",key:"1dnqot"}],["path",{d:"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",key:"nb9nel"}]]),B0=q("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]),Z0=q("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]),G0=q("List",[["line",{x1:"8",x2:"21",y1:"6",y2:"6",key:"7ey8pc"}],["line",{x1:"8",x2:"21",y1:"12",y2:"12",key:"rjfblc"}],["line",{x1:"8",x2:"21",y1:"18",y2:"18",key:"c3b1m8"}],["line",{x1:"3",x2:"3.01",y1:"6",y2:"6",key:"1g7gq3"}],["line",{x1:"3",x2:"3.01",y1:"12",y2:"12",key:"1pjlvk"}],["line",{x1:"3",x2:"3.01",y1:"18",y2:"18",key:"28t2mc"}]]),Y0=q("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]),K0=q("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]),ci=q("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z",key:"ymcmye"}]]),kc=q("Pin",[["line",{x1:"12",x2:"12",y1:"17",y2:"22",key:"1jrz49"}],["path",{d:"M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z",key:"13yl11"}]]),Q0=q("Play",[["polygon",{points:"5 3 19 12 5 21 5 3",key:"191637"}]]),X0=q("PlusCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]),q0=q("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]),Ou=q("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]),J0=q("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),wc=q("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]),Ru=q("Server",[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]),ul=q("ShieldAlert",[["path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",key:"3xmgem"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]),eh=q("Shield",[["path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",key:"3xmgem"}]]),Br=q("Sliders",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]),Fu=q("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]),th=q("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]),rh=q("Tag",[["path",{d:"M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z",key:"14b2ls"}],["path",{d:"M7 7h.01",key:"7u93v4"}]]),Du=q("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]),fl=q("Thermometer",[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",key:"17jzev"}]]),bc=q("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]),di=q("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),on=q("Zap",[["polygon",{points:"13 2 3 14 12 14 11 22 21 10 12 10 13 2",key:"45s27k"}]]),pr=()=>typeof window>"u"?"http://127.0.0.1:8000":window.location.port==="5173"||window.location.port==="3000"?`http://${window.location.hostname}:8000`:window.location.origin,nh=()=>{if(typeof window>"u")return"ws://127.0.0.1:8000/ws/telemetry";const e=window.location.protocol==="https:"?"wss:":"ws:";return window.location.port==="5173"||window.location.port==="3000"?`${e}//${window.location.hostname}:8000/ws/telemetry`:`${e}//${window.location.host}/ws/telemetry`},sh=({onActivated:e})=>{var Y;const t=pr(),[n,s]=C.useState([]),[l,i]=C.useState(""),[o,a]=C.useState(null),[c,u]=C.useState("127.0.0.1"),[m,g]=C.useState("502"),[h,k]=C.useState("IDLE"),[y,v]=C.useState("auto"),[_,p]=C.useState(null),[d,f]=C.useState(""),[S,M]=C.useState(!1),[T,L]=C.useState(!1),[b,Z]=C.useState(!1),[P,U]=C.useState(!1),$=C.useRef(null),re=C.useRef(null),de=[{value:"192.168.175.20",label:"Shadow Clone / Target CDU"},{value:"127.0.0.1",label:"Localhost Loopback Stub"},{value:"192.168.175.10",label:"Nexus Gateway"},{value:"192.168.188.10",label:"Nexus Wireless AP"}],ce=[{value:"502",label:"Modbus TCP"},{value:"5000",label:"Shadow Redfish HTTPS"},{value:"8000",label:"Local Redfish Stub"},{value:"443",label:"Standard HTTPS"}];C.useEffect(()=>{const R=te=>{$.current&&!$.current.contains(te.target)&&Z(!1),re.current&&!re.current.contains(te.target)&&U(!1)};return document.addEventListener("mousedown",R),()=>document.removeEventListener("mousedown",R)},[]),C.useEffect(()=>{let R=!0,te=null;const Ee=()=>{if(window.location.hostname.endsWith("github.io")){const ne=["cdu_30kw_modbus.json","cdu_30kw_redfish.json","cdu_75kw_modbus.json","cdu_75kw_redfish.json","cdu_100kw_modbus.json","cdu_100kw_redfish.json","cdu_300kw_modbus.json","cdu_300kw_redfish.json","cdu_2.5mw_modbus.json","cdu_2.5mw_redfish.json","dmtf_redfish_mock.json","standard_cdu_modbus.json","standard_cdu_redfish.json","vacuum_nitrogen_charger.json","liquid_fill_bot.json","feeder_kit.json"];s(ne),l||i(ne[0]);return}fetch(`${t}/api/profiles`).then(ne=>{if(!ne.ok)throw new Error("HTTP_CONNECT_FAILED");return ne.json()}).then(ne=>{R&&(s(ne),ne.length>0&&!l&&i(ne[0]))}).catch(ne=>{if(console.warn("Retrying profile link stream in 3s...",ne),R){const we=["cdu_30kw_modbus.json","cdu_30kw_redfish.json","cdu_75kw_modbus.json","cdu_75kw_redfish.json","cdu_100kw_modbus.json","cdu_100kw_redfish.json","cdu_300kw_modbus.json","cdu_300kw_redfish.json","cdu_2.5mw_modbus.json","cdu_2.5mw_redfish.json","dmtf_redfish_mock.json","standard_cdu_modbus.json","standard_cdu_redfish.json","vacuum_nitrogen_charger.json","liquid_fill_bot.json","feeder_kit.json"];s(J=>J.length===0?we:J),i(J=>J||we[0]),te=setTimeout(Ee,3e3)}})};return Ee(),()=>{R=!1,te&&clearTimeout(te)}},[]),C.useEffect(()=>{if(l){if(window.location.hostname.endsWith("github.io")){const R={profile_metadata:{name:l.replace(".json","").toUpperCase(),description:"Standalone simulation profile for GitHub Pages demonstration.",protocol:"modbus",manufacturer:"Simulator",version:"1.0.0",equipment_list:[]},parameters:{max_power:l.includes("75kw")?"75 kW":l.includes("2.5mw")?"2.5 MW":"30 kW",flow_range:"20 - 120 LPM",coolant:"PG25 (Propylene Glycol)"}};a(R);return}fetch(`${t}/api/profiles/details/${l}`).then(R=>R.json()).then(R=>{var te;a(R),(te=R==null?void 0:R.connection_defaults)!=null&&te.port&&g(String(R.connection_defaults.port))}).catch(R=>console.error("Failed to fetch profile details",R))}},[l]),C.useEffect(()=>{if(h!=="SUCCESS")return;const R=setInterval(()=>{L(te=>!te)},800);return()=>clearInterval(R)},[h]);const ue=async()=>{if(!l||!c){f("MISSING_CRITICAL_PARAMETERS");return}if(k("CONNECTING"),f(""),window.location.hostname.endsWith("github.io")){setTimeout(()=>{k("SUCCESS"),e&&e({status:"success",profile:o||{profile_metadata:{name:l.replace(".json","").toUpperCase(),description:"Simulated Profile",protocol:"modbus",manufacturer:"Simulator",version:"1.0.0"}},device:l.replace(".json","").toUpperCase()})},1e3);return}try{const te=await(await fetch(`${t}/api/profiles/activate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({profile:l,host:c,port:parseInt(m,10),use_simulator:S,transport_mode:y})})).json();te.status==="success"?(k("SUCCESS"),te.transport_protocol&&p(te.transport_protocol.toUpperCase()),e&&e({...te,activeHost:c,activePort:m})):(k("FAILED"),f(te.message||"CONNECTION_REFUSED"))}catch{k("FAILED"),f("NETWORK_PROTOCOL_ERROR")}},le=(o==null?void 0:o.profile_metadata)||{},A=le.protocol||"N/A",G=le.manufacturer||"N/A",D=le.version||"N/A",H=((Y=le.equipment_list)==null?void 0:Y.length)||0;return r.jsxs("div",{className:`hud-frame profile-selector-card ${h==="CONNECTING"?"pulse-glow":""}`,children:[r.jsxs("div",{className:"card-header",children:[r.jsx(ea,{className:"icon-cyan"}),r.jsx("h2",{children:"PROFILE SELECTOR"}),h==="SUCCESS"&&(A==="Redfish"||_==="HTTPS"||_==="HTTP")&&r.jsx("span",{className:`hud-label ${_==="HTTP"?"text-amber-400":"text-emerald-400"}`,title:_==="HTTP"?"Connected via plain HTTP (TLS fallback)":"Connected via encrypted HTTPS",children:_||"HTTPS"}),r.jsx("span",{className:"hud-label",children:"v1.0.4"})]}),r.jsxs("div",{className:"card-content selector-layout",children:[r.jsxs("div",{className:"controls-column",children:[r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"TARGET_PROFILE:"}),r.jsxs("select",{value:l,onChange:R=>i(R.target.value),disabled:h==="CONNECTING",children:[n.length===0&&r.jsx("option",{value:"",children:"NO_PROFILES_FOUND"}),n.map(R=>r.jsx("option",{value:R,children:R.replace(".json","").toUpperCase()},R))]})]}),r.jsxs("div",{className:"endpoint-inputs-row",children:[r.jsxs("div",{className:"input-group ip-group",ref:$,children:[r.jsx("label",{children:"IP_ENDPOINT:"}),r.jsxs("div",{className:"ip-input-wrapper combo-wrapper",children:[r.jsx(V0,{size:14,className:"input-icon"}),r.jsx("input",{type:"text",value:c,onChange:R=>u(R.target.value),placeholder:"0.0.0.0",disabled:h==="CONNECTING"}),r.jsx("button",{type:"button",className:"combo-toggle-btn",onClick:()=>{h!=="CONNECTING"&&(Z(R=>!R),U(!1))},disabled:h==="CONNECTING",title:"Select preset IP",children:r.jsx(so,{size:14,className:b?"chevron-open":""})}),b&&r.jsx("div",{className:"hud-combo-menu",children:de.map(R=>r.jsxs("div",{className:`hud-combo-item ${c===R.value?"active":""}`,onClick:()=>{u(R.value),Z(!1)},children:[r.jsx("span",{className:"combo-val",children:R.value}),r.jsx("span",{className:"combo-desc",children:R.label})]},R.value))})]})]}),r.jsxs("div",{className:"input-group port-group",ref:re,children:[r.jsx("label",{children:"PORT:"}),r.jsxs("div",{className:"ip-input-wrapper combo-wrapper",children:[r.jsx("input",{type:"text",className:"port-input",value:m,onChange:R=>g(R.target.value),placeholder:"502",disabled:h==="CONNECTING"}),r.jsx("button",{type:"button",className:"combo-toggle-btn",onClick:()=>{h!=="CONNECTING"&&(U(R=>!R),Z(!1))},disabled:h==="CONNECTING",title:"Select preset Port",children:r.jsx(so,{size:14,className:P?"chevron-open":""})}),P&&r.jsx("div",{className:"hud-combo-menu port-combo-menu",children:ce.map(R=>r.jsxs("div",{className:`hud-combo-item ${m===R.value?"active":""}`,onClick:()=>{g(R.value),U(!1)},children:[r.jsx("span",{className:"combo-val",children:R.value}),r.jsx("span",{className:"combo-desc",children:R.label})]},R.value))})]})]}),A.toLowerCase().includes("redfish")&&!S&&r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"TRANSPORT:"}),r.jsxs("select",{className:"hud-select",value:y,onChange:R=>v(R.target.value),disabled:h==="CONNECTING",children:[r.jsx("option",{value:"auto",children:"Auto (HTTPS → HTTP)"}),r.jsx("option",{value:"https",children:"HTTPS Only (Strict TLS)"}),r.jsx("option",{value:"http",children:"HTTP Only (Plaintext)"})]})]})]}),r.jsx("div",{className:"input-group checkbox-group",title:"Runs an in-process synthetic physics simulator inside the backend without making any network/TCP requests. Leave unchecked when connecting to a physical CDU or the Shadow Clone Pi.",children:r.jsxs("label",{className:"checkbox-label",children:[r.jsx("input",{type:"checkbox",checked:S,onChange:R=>M(R.target.checked),disabled:h==="CONNECTING"}),r.jsx("span",{className:"checkbox-text",children:"OFFLINE_MOCK (IN-PROCESS SIMULATOR)"})]})}),r.jsx("button",{className:`hud-button action-btn ${h==="SUCCESS"?"btn-success":""} ${h==="FAILED"?"btn-error":""}`,onClick:ue,disabled:h==="CONNECTING",children:h==="CONNECTING"?r.jsx("span",{className:"loading-text",children:"ESTABLISHING_LINK..."}):r.jsxs(r.Fragment,{children:[r.jsx(on,{size:16})," ACTIVATE_SYSTEM"]})}),r.jsxs("div",{className:"status-footer",children:[h==="SUCCESS"&&r.jsxs("div",{className:"status-msg success",children:[r.jsx(z0,{size:14})," LINK_ESTABLISHED"]}),h==="FAILED"&&r.jsxs("div",{className:"status-msg error",children:[r.jsx(W0,{size:14})," ",d]})]})]}),r.jsxs("div",{className:"diagnostics-column",children:[r.jsxs("div",{className:"diagnostic-header",children:[r.jsx(Du,{size:12,className:"diag-icon"}),r.jsx("span",{children:"[SYSTEM_DIAGNOSTICS_BUS]"}),r.jsx("div",{className:"diag-pulse-container",children:r.jsx("span",{className:`diag-pulse ${h==="SUCCESS"?"active":""}`})})]}),r.jsxs("div",{className:"diagnostic-body",children:[r.jsxs("div",{className:"diag-row",children:[r.jsx("span",{className:"diag-label",children:"PROTOCOL:"}),r.jsx("span",{className:"diag-value highlight",children:A.toUpperCase()})]}),r.jsxs("div",{className:"diag-row",children:[r.jsx("span",{className:"diag-label",children:"MANUFACTURER:"}),r.jsx("span",{className:"diag-value",children:G.toUpperCase()})]}),r.jsxs("div",{className:"diag-row",children:[r.jsx("span",{className:"diag-label",children:"PROFILE_VER:"}),r.jsxs("span",{className:"diag-value",children:["v",D]})]}),r.jsxs("div",{className:"diag-row",children:[r.jsx("span",{className:"diag-label",children:"ACTIVE_MODES:"}),r.jsx("span",{className:"diag-value",children:S?"OFFLINE_IN_PROCESS_SIM":c==="192.168.175.20"?"NETWORK_LINK (SHADOW / CDU)":"NETWORK_LINK (LIVE TCP)"})]}),r.jsxs("div",{className:"diag-row",children:[r.jsx("span",{className:"diag-label",children:"EQUIPMENT_LOADED:"}),r.jsxs("span",{className:"diag-value highlight",children:[H," MODULES"]})]})]}),r.jsxs("div",{className:"tx-rx-grid-container",children:[r.jsx("div",{className:"grid-header",children:"COMMUNICATION_LINK_TRAFFIC"}),r.jsxs("div",{className:"grid-leds",children:[r.jsxs("div",{className:`led-cell ${h==="SUCCESS"?"active-green":""}`,children:[r.jsx(q0,{size:12}),r.jsx("span",{children:"LINK"})]}),r.jsxs("div",{className:`led-cell ${h==="SUCCESS"&&T?"active-blue":""}`,children:[r.jsx(ln,{size:12}),r.jsx("span",{children:"TX"})]}),r.jsxs("div",{className:`led-cell ${h==="SUCCESS"&&!T?"active-blue":""}`,children:[r.jsx(ln,{size:12}),r.jsx("span",{children:"RX"})]}),r.jsxs("div",{className:`led-cell ${h==="FAILED"?"active-red":""}`,children:[r.jsx(ul,{size:12}),r.jsx("span",{children:"ERR"})]})]})]})]})]}),r.jsx("style",{children:`
                .profile-selector-card {
                    margin-bottom: 20px;
                    transition: box-shadow 0.3s ease;
                }

                .pulse-glow {
                    box-shadow: 0 0 20px var(--primary-glow);
                    animation: pulse-border 1.5s infinite;
                }

                @keyframes pulse-border {
                    0% { border-color: var(--primary-glow); }
                    50% { border-color: transparent; }
                    100% { border-color: var(--primary-glow); }
                }

                .selector-layout {
                    display: grid;
                    grid-template-columns: 1.1fr 0.9fr;
                    gap: 25px;
                    width: 100%;
                    box-sizing: border-box;
                }

                .endpoint-inputs-row {
                    display: flex;
                    flex-direction: row;
                    align-items: flex-end;
                    gap: 8px;
                    width: 100%;
                    box-sizing: border-box;
                }

                .endpoint-inputs-row .input-group.ip-group {
                    flex: 2;
                    min-width: 0;
                    width: 0;
                }

                .endpoint-inputs-row .input-group.port-group {
                    flex: 1;
                    min-width: 0;
                    width: 0;
                }

                @media (max-width: 768px), (orientation: portrait) {
                    .selector-layout {
                        grid-template-columns: 1fr;
                        gap: 14px;
                        width: 100%;
                    }
                    .endpoint-inputs-row {
                        flex-direction: row;
                        width: 100%;
                    }
                    .profile-selector-card {
                        margin-bottom: 14px;
                    }
                }

                @media (max-height: 550px) and (orientation: landscape) {
                    .selector-layout {
                        grid-template-columns: 1.2fr 0.8fr;
                        gap: 12px;
                    }
                    .profile-selector-card {
                        margin-bottom: 10px;
                    }
                }

                .controls-column {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    width: 100%;
                    box-sizing: border-box;
                }

                .input-group {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    width: 100%;
                    box-sizing: border-box;
                }

                .input-group label {
                    font-family: var(--font-header);
                    font-size: 0.7rem;
                    color: var(--text-muted);
                    letter-spacing: 1px;
                }

                .input-group select, .input-group input[type="text"] {
                    background: rgba(15, 23, 42, 0.9);
                    border: 1px solid rgba(0, 242, 255, 0.2);
                    color: var(--primary-glow);
                    padding: 8px 12px;
                    font-family: var(--font-data);
                    outline: none;
                    width: 100%;
                    max-width: 100%;
                    box-sizing: border-box;
                    appearance: none;
                    border-radius: 2px;
                }

                .input-group select option {
                    background: #0f172a;
                    color: var(--primary-glow);
                }

                .ip-input-wrapper {
                    position: relative;
                    display: flex;
                    align-items: center;
                    width: 100%;
                    box-sizing: border-box;
                }

                .input-icon {
                    position: absolute;
                    left: 10px;
                    color: var(--primary-glow);
                    opacity: 0.5;
                }

                .ip-input-wrapper input {
                    padding-left: 30px;
                    padding-right: 28px;
                    width: 100%;
                    max-width: 100%;
                    box-sizing: border-box;
                }

                .ip-input-wrapper input.port-input {
                    padding-left: 8px;
                    padding-right: 26px;
                }

                .combo-toggle-btn {
                    position: absolute;
                    right: 2px;
                    top: 2px;
                    bottom: 2px;
                    width: 24px;
                    background: rgba(0, 242, 255, 0.06);
                    border: none;
                    border-left: 1px solid rgba(0, 242, 255, 0.15);
                    color: var(--primary-glow);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    padding: 0;
                    transition: background 0.15s ease;
                }

                .combo-toggle-btn:hover:not(:disabled) {
                    background: rgba(0, 242, 255, 0.18);
                }

                .combo-toggle-btn:disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                }

                .chevron-open {
                    transform: rotate(180deg);
                }

                .hud-combo-menu {
                    position: absolute;
                    top: calc(100% + 4px);
                    left: 0;
                    min-width: 100%;
                    width: max-content;
                    max-width: 260px;
                    background: rgba(10, 15, 30, 0.98);
                    border: 1px solid var(--primary-glow);
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.85), 0 0 12px rgba(0, 242, 255, 0.2);
                    border-radius: 3px;
                    z-index: 200;
                    overflow: hidden;
                }

                .hud-combo-menu.port-combo-menu {
                    left: auto;
                    right: 0;
                }

                .hud-combo-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 7px 10px;
                    cursor: pointer;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    transition: background 0.12s ease;
                }

                .hud-combo-item:last-child {
                    border-bottom: none;
                }

                .hud-combo-item:hover {
                    background: rgba(0, 242, 255, 0.15);
                }

                .hud-combo-item.active {
                    background: rgba(0, 242, 255, 0.22);
                    border-left: 2px solid var(--primary-glow);
                }

                .combo-val {
                    font-family: var(--font-data);
                    font-size: 0.78rem;
                    font-weight: bold;
                    color: var(--primary-glow);
                }

                .combo-desc {
                    font-size: 0.65rem;
                    color: var(--text-muted);
                    white-space: nowrap;
                }

                .action-btn {
                    margin-top: 5px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                }

                .hud-button.action-btn.btn-success {
                    background: var(--status-ok);
                    color: #000;
                    border-color: #fff;
                }

                .hud-button.action-btn.btn-error {
                    background: var(--status-critical);
                    color: #fff;
                }

                .status-footer {
                    height: 20px;
                    margin-top: 2px;
                }

                .status-msg {
                    font-size: 0.75rem;
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    font-weight: bold;
                }

                .status-msg.success { color: var(--status-ok); }
                .status-msg.error { color: var(--status-critical); }

                .loading-text {
                    letter-spacing: 2px;
                    animation: blink 0.8s infinite;
                }

                .input-group.checkbox-group {
                    flex-direction: row;
                    align-items: center;
                    gap: 12px;
                    padding: 8px 12px;
                    background: rgba(0, 242, 255, 0.05);
                    border: 1px solid rgba(0, 242, 255, 0.1);
                    border-radius: 4px;
                    transition: all 0.3s ease;
                }

                .checkbox-group:hover {
                    background: rgba(0, 242, 255, 0.1);
                    border-color: rgba(0, 242, 255, 0.3);
                }

                .checkbox-label {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                    width: 100%;
                }

                .checkbox-label input {
                    width: 16px;
                    height: 16px;
                    cursor: pointer;
                    margin: 0;
                }

                .checkbox-text {
                    font-family: var(--font-header);
                    font-size: 0.75rem;
                    color: var(--primary-glow);
                    letter-spacing: 2px;
                    text-transform: uppercase;
                }

                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.3; }
                }

                /* Diagnostics Panel Styling */
                .diagnostics-column {
                    background: rgba(0, 0, 0, 0.25);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 4px;
                    padding: 12px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }

                .diagnostic-header {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-family: var(--font-header);
                    font-size: 0.75rem;
                    color: var(--text-muted);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                    padding-bottom: 6px;
                    margin-bottom: 10px;
                }

                .diag-icon {
                    color: var(--secondary-glow);
                }

                .diag-pulse-container {
                    margin-left: auto;
                    display: flex;
                    align-items: center;
                }

                .diag-pulse {
                    display: inline-block;
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.15);
                    transition: background 0.3s ease;
                }

                .diag-pulse.active {
                    background: var(--status-ok);
                    box-shadow: 0 0 8px var(--status-ok);
                    animation: blink 1s infinite;
                }

                .diagnostic-body {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    margin-bottom: 15px;
                }

                .diag-row {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.75rem;
                    font-family: var(--font-data);
                }

                .diag-label {
                    color: var(--text-muted);
                    font-size: 0.7rem;
                }

                .diag-value {
                    color: var(--text-main);
                    font-weight: 500;
                }

                .diag-value.highlight {
                    color: var(--primary-glow);
                    text-shadow: 0 0 8px var(--primary-dim);
                }

                .tx-rx-grid-container {
                    border-top: 1px solid rgba(255,255,255,0.08);
                    padding-top: 8px;
                }

                .grid-header {
                    font-family: var(--font-header);
                    font-size: 0.65rem;
                    color: var(--text-muted);
                    letter-spacing: 0.5px;
                    margin-bottom: 8px;
                    text-transform: uppercase;
                }

                .grid-leds {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 6px;
                }

                .led-cell {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    background: rgba(255,255,255,0.02);
                    border: 1px solid rgba(255,255,255,0.05);
                    padding: 6px 4px;
                    border-radius: 2px;
                    font-size: 0.55rem;
                    font-family: var(--font-header);
                    color: var(--text-muted);
                    opacity: 0.5;
                    transition: all 0.2s ease;
                }

                .led-cell span {
                    margin-top: 2px;
                    font-size: 0.5rem;
                    letter-spacing: 0.5px;
                }

                .active-green {
                    background: rgba(34, 197, 94, 0.05);
                    border-color: rgba(34, 197, 94, 0.3);
                    color: var(--status-ok);
                    opacity: 1;
                    box-shadow: inset 0 0 4px rgba(34, 197, 94, 0.2);
                }

                .active-blue {
                    background: rgba(0, 242, 255, 0.05);
                    border-color: rgba(0, 242, 255, 0.3);
                    color: var(--primary-glow);
                    opacity: 1;
                    box-shadow: inset 0 0 4px rgba(0, 242, 255, 0.2);
                }

                .active-red {
                    background: rgba(239, 68, 68, 0.05);
                    border-color: rgba(239, 68, 68, 0.3);
                    color: var(--status-critical);
                    opacity: 1;
                    box-shadow: inset 0 0 4px rgba(239, 68, 68, 0.2);
                }
            `})]})},lh="v1.2.0-rc2",ih="81a78b5",oh="2026-11-30 22:43:57 UTC",ah="edge-gateway",Is={version:lh,commit:ih,build_time:oh,environment:ah},ch=({activeProfile:e,theme:t,toggleTheme:n,statusLabel:s,statusColor:l})=>{const i=e?`ACTIVATION PROTOCOL: ${e.profile_metadata.name.toUpperCase()} COMMISSIONING`:"ACTIVATION PROTOCOL: AWAITING SYSTEM INITIALIZATION",o=Is.version,a=Is.commit,c=Is.build_time,u=pr(),m=u.includes("localhost")||u.includes("127.0.0.1"),g=u.replace(/^https?:\/\//,"");return r.jsxs("header",{className:"hud-header-bar title-card-one-col",children:[r.jsxs("div",{className:"title-top-row",children:[r.jsx("h1",{className:"main-title",children:i}),r.jsxs("div",{className:"ui-version-badge-container",children:[r.jsxs("span",{className:"ui-version-pill",title:`Built: ${c} | Git: ${a}`,children:[r.jsx(rh,{size:11,className:"pill-icon"}),r.jsx("span",{className:"pill-label",children:"UI"}),r.jsx("span",{className:"pill-version",children:o}),r.jsxs("span",{className:"pill-commit",children:["(",a,")"]})]}),r.jsxs("span",{className:"ui-build-time-pill",title:"Frontend Build Timestamp",children:[r.jsx(R0,{size:11,className:"pill-icon"}),r.jsx("span",{children:c})]}),r.jsxs("span",{className:"ui-version-pill",title:`Connected Backend API: ${u}`,children:[r.jsx(Ru,{size:11,className:"pill-icon"}),r.jsx("span",{className:"pill-label",children:m?"LOCAL":"NEXUS PI"}),r.jsxs("span",{className:"pill-commit",children:["(",g,")"]})]})]})]}),r.jsxs("div",{className:"header-status",children:[r.jsxs("a",{href:"./builder/index.html",className:"hud-action-link",title:"Open CDU Schematic CAD Builder",style:{display:"inline-flex",alignItems:"center",gap:"6px",color:"var(--primary-glow)",fontSize:"0.8rem",fontFamily:"'Rajdhani', sans-serif",fontWeight:700,textDecoration:"none",border:"1px solid var(--primary-glow)",padding:"3px 10px",borderRadius:"4px",marginRight:"15px",transition:"all 0.2s ease",background:"rgba(0, 210, 255, 0.05)"},children:[r.jsx(B0,{size:15}),r.jsx("span",{children:"CAD_BUILDER"})]}),r.jsx("button",{onClick:n,className:"theme-toggle-btn",title:"Toggle UI Theme",style:{background:"none",border:"none",cursor:"pointer",color:"var(--primary-glow)",marginRight:"20px",display:"flex",alignItems:"center",padding:"4px"},children:t==="default"?r.jsx(th,{size:18}):r.jsx(K0,{size:18})}),r.jsx("span",{className:"status-label",children:"STATUS:"}),r.jsx("span",{className:"status-value pulse",style:{color:l},children:s})]}),r.jsx("style",{children:`
        .title-card-one-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-align: center;
          padding: 16px 24px;
          background-image: none;
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(30, 41, 59, 0.88) 100%);
          border: 1.5px solid rgba(0, 242, 255, 0.45);
          border-radius: 2px;
          box-shadow:
            0 0 18px rgba(0, 242, 255, 0.18),
            inset 0 0 22px rgba(0, 242, 255, 0.1),
            inset 0 1px 0 rgba(168, 85, 247, 0.35);
          clip-path: polygon(
            14px 0%, calc(100% - 14px) 0%,
            100% 14px, 100% calc(100% - 14px),
            calc(100% - 14px) 100%, 14px 100%,
            0% calc(100% - 14px), 0% 14px
          );
        }
        .title-top-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .title-card-one-col .main-title {
          margin: 0;
          font-size: 1.35rem;
          line-height: 1.2;
          word-break: break-word;
        }

        .ui-version-badge-container {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .ui-version-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(0, 242, 255, 0.08);
          border: 1px solid rgba(0, 242, 255, 0.3);
          border-radius: 4px;
          padding: 2px 7px;
          font-family: monospace;
          font-size: 0.7rem;
          color: #38bdf8;
        }

        .pill-label {
          color: var(--text-muted, #94a3b8);
          font-weight: 700;
          margin-right: 2px;
        }

        .pill-version {
          font-weight: 700;
          color: #38bdf8;
        }

        .pill-commit {
          color: #a78bfa;
          font-size: 0.65rem;
        }

        .ui-build-time-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 4px;
          padding: 2px 7px;
          font-family: monospace;
          font-size: 0.65rem;
          color: var(--text-muted, #94a3b8);
        }

        .pill-icon {
          opacity: 0.8;
        }

        .title-card-one-col .header-status {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
        }
        @media (max-width: 768px) {
          .title-card-one-col {
            padding: 10px 12px;
            gap: 8px;
          }
          .title-card-one-col .main-title {
            font-size: 1.05rem;
            letter-spacing: 0.8px;
          }
          .title-card-one-col .header-status {
            font-size: 0.8rem;
          }
        }
        @media (max-height: 550px) and (orientation: landscape) {
          .title-card-one-col {
            padding: 6px 12px;
            gap: 4px;
          }
          .title-card-one-col .main-title {
            font-size: 0.95rem;
          }
        }
      `})]})},dh=({activeProfile:e})=>{var S,M,T,L;const t=pr(),[n,s]=C.useState({nexus:null,shadow:null}),[l,i]=C.useState(!1),[o,a]=C.useState(!1),[c,u]=C.useState(""),[m,g]=C.useState({provider:"simulation",is_hardware:!1,hardware_active:!1}),[h,k]=C.useState(!1),y=()=>{window.location.hostname.endsWith("github.io")||(i(!0),fetch(`${t}/api/hil/nodes`).then(b=>b.json()).then(b=>{var Z,P;b.status==="ok"&&(s({nexus:b.nexus,shadow:b.shadow}),(Z=b.shadow)!=null&&Z.service_running&&((P=b.shadow)!=null&&P.active_model)?u(b.shadow.active_model):b.shadow&&!b.shadow.service_running&&u("none"))}).catch(b=>console.warn("Could not fetch HIL nodes status",b)).finally(()=>i(!1)),fetch(`${t}/api/redfish-server/provider`).then(b=>b.json()).then(b=>{b&&b.provider&&b.provider!=="unreachable"&&g(b)}).catch(()=>{}))};C.useEffect(()=>{y();const b=setInterval(y,4e3);return()=>clearInterval(b)},[t]);const v=async b=>{var Z;if(b){a(!0),u(b);try{const P=b.toLowerCase()==="none";await(await fetch(`${t}/api/redfish-server/control`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({host:((Z=n.shadow)==null?void 0:Z.ip)||"192.168.175.20",action:P?"stop":"start",profile:b})})).json(),setTimeout(y,400)}catch(P){console.error("Failed to switch model on Shadow Pi",P)}finally{a(!1)}}},_=async b=>{var Z;k(!0);try{(await(await fetch(`${t}/api/redfish-server/provider`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({host:((Z=n.shadow)==null?void 0:Z.ip)||"192.168.175.20",mode:b})})).json()).status==="success"&&setTimeout(y,250)}catch(P){console.error("Failed to switch sensor provider on Shadow Pi",P)}finally{k(!1)}},p=n.nexus||{name:"NEXUS GATEWAY",ip:"192.168.175.10",online:!0,latency_ms:1},d=n.shadow||{name:"SHADOW CLONE",ip:"192.168.175.20",online:!0,service_running:!1,active_model:null,redfish_port:5e3,modbus_port:502},f=b=>{if(!b)return"NONE (SERVICE STOPPED)";switch(b.toLowerCase()){case"30kw":return"Cooler Master 30kW CDU (ITC R08)";case"100kw":return"Cooler Master 100kW Dual-Loop CDU";case"300kw":return"Cooler Master 300kW Floor CDU";case"dmtf":return"Standard DMTF 1U Server Mock";default:return b.toUpperCase()}};return r.jsxs("div",{className:"hil-nodes-bar",children:[r.jsxs("div",{className:`hil-node-card ${p.online?"node-online":(S=p.power_state)!=null&&S.startsWith("POWERED ON")?"node-standby":"node-offline"}`,children:[r.jsxs("div",{className:"node-card-header",children:[r.jsxs("div",{className:"node-title-group",children:[r.jsx(ea,{size:15,className:"node-icon icon-cyan"}),r.jsx("span",{className:"node-name",children:p.name}),r.jsx("span",{className:"node-tag",children:"RPi 3B+"})]}),r.jsxs("div",{className:"node-status-badge",children:[r.jsx("span",{className:`status-dot ${p.online?"pulse-green":(M=p.power_state)!=null&&M.startsWith("POWERED ON")?"dot-yellow":"dot-red"}`}),r.jsx("span",{children:p.power_state||(p.online?`ONLINE (${p.latency_ms||1}ms)`:"OFFLINE")})]})]}),r.jsxs("div",{className:"node-card-body",children:[r.jsxs("div",{className:"node-metric-row",children:[r.jsx("span",{className:"metric-label",children:"WIRED FIELD IP:"}),r.jsx("span",{className:"metric-value code-font",children:p.ip})]}),r.jsxs("div",{className:"node-metric-row",children:[r.jsx("span",{className:"metric-label",children:"WIRELESS AP:"}),r.jsx("span",{className:"metric-value code-font",children:"192.168.188.10 (SSID: TheCommissioner)"})]}),r.jsxs("div",{className:"node-metric-row",children:[r.jsx("span",{className:"metric-label",children:"NODE BUILD:"}),r.jsxs("span",{className:"metric-value version-tag-val",children:[r.jsx("span",{className:"ver-badge",children:p.version||"v1.2.0-rc2"}),r.jsxs("span",{className:"ver-commit",children:["(",p.commit||"3393b42",")"]}),r.jsx("span",{className:"ver-time",children:p.build_timestamp||"2026-10-08 00:20:00 UTC"})]})]})]})]}),r.jsxs("div",{className:`hil-node-card ${d.online?d.service_running?"node-active":"node-standby":(T=d.power_state)!=null&&T.startsWith("POWERED ON")?"node-standby":"node-offline"}`,children:[r.jsxs("div",{className:"node-card-header",children:[r.jsxs("div",{className:"node-title-group",children:[r.jsx(Ru,{size:15,className:"node-icon icon-purple"}),r.jsx("span",{className:"node-name",children:d.name}),r.jsx("span",{className:"node-tag",children:"RPi 3B+"})]}),r.jsxs("div",{className:"node-status-badge",children:[r.jsx("span",{className:`status-dot ${d.service_running?"pulse-green":d.online||(L=d.power_state)!=null&&L.startsWith("POWERED ON")?"dot-yellow":"dot-red"}`}),r.jsx("span",{children:d.power_state||(d.service_running?"REDFISH ACTIVE":d.online?"STANDBY (STOPPED)":"OFFLINE")})]})]}),r.jsxs("div",{className:"node-card-body",children:[r.jsxs("div",{className:"node-metric-row",children:[r.jsx("span",{className:"metric-label",children:"SURROGATE IP:"}),r.jsxs("span",{className:"metric-value code-font",children:[d.ip," (Ports: HTTPS :5000 / Modbus :502)"]})]}),r.jsxs("div",{className:"node-metric-row",children:[r.jsx("span",{className:"metric-label",children:"RUNNING MODEL:"}),r.jsx("span",{className:`metric-value ${d.service_running?"highlight-model":"dim-model"}`,children:f(d.active_model)})]}),r.jsxs("div",{className:"node-metric-row",children:[r.jsx("span",{className:"metric-label",children:"NODE BUILD:"}),r.jsxs("span",{className:"metric-value version-tag-val",children:[r.jsx("span",{className:"ver-badge",children:d.version||"v1.2.0-rc2"}),r.jsxs("span",{className:"ver-commit",children:["(",d.commit||"3393b42",")"]}),r.jsx("span",{className:"ver-time",children:d.build_timestamp||"2026-10-08 00:20:00 UTC"})]})]}),r.jsxs("div",{className:"node-actions-row",children:[r.jsxs("div",{className:"node-model-select-group",children:[r.jsx("span",{className:"select-label",children:"SWITCH MODEL:"}),r.jsxs("select",{className:"node-model-select",value:d.service_running?d.active_model||c||"30kw":c||"none",onChange:b=>v(b.target.value),disabled:o||!d.online,children:[r.jsx("option",{value:"none",children:"NONE (Direct Physical CDU / Service Stopped)"}),r.jsx("option",{value:"30kw",children:"Cooler Master 30kW CDU (ITC R08)"}),r.jsx("option",{value:"100kw",children:"Cooler Master 100kW Dual-Loop CDU"}),r.jsx("option",{value:"300kw",children:"Cooler Master 300kW Floor CDU"}),r.jsx("option",{value:"dmtf",children:"Standard DMTF 1U Server Mock"})]})]}),o&&r.jsx("span",{className:"action-spinner-tag",children:"APPLYING..."}),r.jsx("button",{className:"node-refresh-btn",onClick:y,disabled:l,title:"Refresh HIL nodes status",children:r.jsx(Ou,{size:12,className:l?"spinning":""})})]}),d.service_running&&r.jsxs("div",{className:"node-actions-row",children:[r.jsxs("div",{className:"node-model-select-group",children:[r.jsx("span",{className:"select-label",children:"SENSOR SOURCE:"}),r.jsxs("select",{className:"node-model-select",value:m.is_hardware?"hardware":"simulation",onChange:b=>_(b.target.value),disabled:h||!d.online,children:[r.jsx("option",{value:"simulation",children:"Simulated Physics Engine"}),r.jsx("option",{value:"hardware",children:"Physical HIL Hardware (ADS1115 / GPIO)"})]})]}),m.is_hardware&&r.jsx("span",{className:`provider-hw-badge ${m.hardware_active?"hw-ok":"hw-fallback"}`,children:m.hardware_active?"I2C ONLINE":"FALLBACK"}),h&&r.jsx("span",{className:"action-spinner-tag",children:"SWITCHING..."})]})]})]}),r.jsx("style",{children:`
        .hil-nodes-bar {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 20px;
          width: 100%;
        }

        .hil-node-card {
          background: var(--bg-panel, rgba(15, 23, 42, 0.85));
          border: 1px solid rgba(0, 242, 255, 0.2);
          border-radius: var(--border-radius, 4px);
          padding: 12px 16px;
          backdrop-filter: var(--glass-blur, blur(12px));
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          position: relative;
          transition: all 0.25s ease;
        }

        .hil-node-card.node-active {
          border-color: rgba(34, 197, 94, 0.5);
          box-shadow: 0 0 14px rgba(34, 197, 94, 0.15);
        }

        .hil-node-card.node-standby {
          border-color: rgba(234, 179, 8, 0.35);
        }

        .hil-node-card.node-offline {
          border-color: rgba(239, 68, 68, 0.35);
          opacity: 0.8;
        }

        .node-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding-bottom: 8px;
          margin-bottom: 8px;
        }

        .node-title-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .node-name {
          font-family: var(--font-header, 'Rajdhani', sans-serif);
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.8px;
          color: var(--text-main, #f0f9ff);
        }

        .node-tag {
          font-size: 0.65rem;
          padding: 1px 6px;
          border-radius: 3px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-muted, #94a3b8);
          font-family: monospace;
        }

        .node-status-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-family: monospace;
          color: var(--text-main, #f0f9ff);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
        }

        .status-dot.pulse-green {
          background: #22c55e;
          box-shadow: 0 0 8px #22c55e;
        }

        .status-dot.dot-yellow {
          background: #eab308;
          box-shadow: 0 0 6px #eab308;
        }

        .status-dot.dot-red {
          background: #ef4444;
          box-shadow: 0 0 6px #ef4444;
        }

        .node-card-body {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .node-metric-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.75rem;
        }

        .metric-label {
          color: var(--text-muted, #94a3b8);
          font-size: 0.7rem;
          letter-spacing: 0.5px;
        }

        .metric-value {
          color: var(--text-main, #f0f9ff);
        }

        .metric-value.code-font {
          font-family: monospace;
          color: #38bdf8;
        }

        .metric-value.highlight {
          color: #a78bfa;
          font-weight: 600;
        }

        .metric-value.highlight-model {
          color: #4ade80;
          font-family: monospace;
          font-weight: 700;
        }

        .metric-value.dim-model {
          color: #94a3b8;
          font-family: monospace;
          font-style: italic;
        }

        .version-tag-val {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: monospace;
          font-size: 0.68rem;
          flex-wrap: wrap;
        }

        .ver-badge {
          background: rgba(0, 242, 255, 0.1);
          border: 1px solid rgba(0, 242, 255, 0.25);
          color: #38bdf8;
          padding: 1px 5px;
          border-radius: 3px;
          font-weight: 700;
        }

        .ver-commit {
          color: #a78bfa;
        }

        .ver-time {
          color: var(--text-muted, #94a3b8);
          font-size: 0.65rem;
        }

        .node-actions-row {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 4px;
          padding-top: 6px;
          border-top: 1px dashed rgba(255, 255, 255, 0.05);
        }

        .node-model-select-group {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .select-label {
          font-size: 0.68rem;
          color: var(--text-muted, #94a3b8);
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .node-model-select {
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(0, 242, 255, 0.3);
          color: #38bdf8;
          font-size: 0.72rem;
          font-family: monospace;
          padding: 2px 8px;
          border-radius: 4px;
          outline: none;
          cursor: pointer;
          transition: border-color 0.2s ease;
        }

        .node-model-select:hover:not(:disabled) {
          border-color: rgba(0, 242, 255, 0.6);
        }

        .node-model-select:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .action-spinner-tag {
          font-size: 0.65rem;
          color: #fbbf24;
          font-family: monospace;
          animation: pulse 1s infinite alternate;
        }

        @keyframes pulse {
          from { opacity: 0.6; }
          to { opacity: 1; }
        }

        .node-refresh-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: var(--text-muted, #94a3b8);
          border-radius: 4px;
          padding: 4px 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .node-refresh-btn:hover {
          color: var(--text-main, #f0f9ff);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 900px) {
          .hil-nodes-bar {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }
      `})]})},uh=({data:e,profile:t,isFlowing:n,pumpSpeed:s,themeColorMaps:l,activeAlarms:i={},activePoint:o=null})=>r.jsxs("svg",{viewBox:"0 0 1533 578",className:"cdu-svg",children:[r.jsx("g",{id:"schematic-pipes"}),r.jsxs("g",{id:"schematic-components",children:[r.jsxs("g",{id:"schematic-pipes",children:[r.jsxs("g",{id:"pipe-119",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"820","data-y1":"260","data-x2":"820","data-y2":"240","data-color":"#38bdf8","data-start-conn":"item-120:conn","data-end-conn":"","data-mid-offset":"820",children:[r.jsx("path",{d:"M 820 260 L 820 240",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 820 260 L 820 240",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"820",cy:"260",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"820",cy:"260",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"820",cy:"240",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-121",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"769.5","data-y1":"375","data-x2":"851.5","data-y2":"374.4","data-color":"#ef4444","data-start-conn":"item-128:out","data-end-conn":"item-116:in","data-mid-offset":"",children:[r.jsx("path",{d:"M 769.5 375 L 851.5 374.4",stroke:"#b91c1c",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 769.5 375 L 851.5 374.4",stroke:"#ef4444",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"769.5",cy:"375",r:"5",fill:"#ef4444",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"810.5",cy:"377.2",r:"4.5",fill:"#ffffff",stroke:"#ef4444",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"851.5",cy:"374.4",r:"5",fill:"#ef4444",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-122",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"888.5","data-y1":"374.4","data-x2":"971","data-y2":"375","data-color":"#ef4444","data-start-conn":"item-116:out","data-end-conn":"item-115:p1_out","data-mid-offset":"",children:[r.jsx("path",{d:"M 888.5 374.4 L 971 375",stroke:"#b91c1c",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 888.5 374.4 L 971 375",stroke:"#ef4444",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"888.5",cy:"374.4",r:"5",fill:"#ef4444",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"929.75",cy:"377.2",r:"4.5",fill:"#ffffff",stroke:"#ef4444",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"971",cy:"375",r:"5",fill:"#ef4444",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-124",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"555","data-y1":"375.7","data-x2":"630","data-y2":"375.4","data-color":"#ef4444","data-start-conn":"item-143:tap","data-end-conn":"item-123:tap","data-mid-offset":"",children:[r.jsx("path",{d:"M 555 375.7 L 630 375.4",stroke:"#b91c1c",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 555 375.7 L 630 375.4",stroke:"#ef4444",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"555",cy:"375.7",r:"5",fill:"#ef4444",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"593",cy:"376.54999999999995",r:"4.5",fill:"#ffffff",stroke:"#ef4444",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"630",cy:"375.4",r:"5",fill:"#ef4444",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-125",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"971","data-y1":"215","data-x2":"870","data-y2":"215","data-color":"#38bdf8","data-start-conn":"item-115:p1_in","data-end-conn":"item-117:out","data-mid-offset":"",children:[r.jsx("path",{d:"M 971 215 L 870 215",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 971 215 L 870 215",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"971",cy:"215",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"920.5",cy:"215.5",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"870",cy:"215",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-129",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"770","data-y1":"215","data-x2":"657.6","data-y2":"160","data-color":"#38bdf8","data-start-conn":"item-117:in","data-end-conn":"item-131:out","data-mid-offset":"",children:[r.jsx("path",{d:"M 770 215 L 713.8 215 L 713.8 160 L 657.6 160",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 770 215 L 713.8 215 L 713.8 160 L 657.6 160",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"770",cy:"215",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"713.8",cy:"187.5",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"block"}}),r.jsx("circle",{cx:"657.6",cy:"160",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-130",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"630","data-y1":"375.4","data-x2":"750.5","data-y2":"375","data-color":"#ef4444","data-start-conn":"item-123:tap","data-end-conn":"item-128:in","data-mid-offset":"",children:[r.jsx("path",{d:"M 630 375.4 L 750.5 375",stroke:"#b91c1c",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 630 375.4 L 750.5 375",stroke:"#ef4444",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"630",cy:"375.4",r:"5",fill:"#ef4444",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"691.25",cy:"374.2",r:"4.5",fill:"#ffffff",stroke:"#ef4444",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"750.5",cy:"375",r:"5",fill:"#ef4444",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-133",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"622.4","data-y1":"160","data-x2":"588.8","data-y2":"160","data-color":"#38bdf8","data-start-conn":"item-131:in","data-end-conn":"item-132:out","data-mid-offset":"",children:[r.jsx("path",{d:"M 622.4 160 L 588.8 160",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 622.4 160 L 588.8 160",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"622.4",cy:"160",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"584.4",cy:"180",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"588.8",cy:"160",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-134",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"571.2","data-y1":"160","data-x2":"450","data-y2":"215.6","data-color":"#38bdf8","data-start-conn":"item-132:in","data-end-conn":"item-140:tap","data-mid-offset":"",children:[r.jsx("path",{d:"M 571.2 160 L 510.6 160 L 510.6 215.6 L 450 215.6",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 571.2 160 L 510.6 160 L 510.6 215.6 L 450 215.6",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"571.2",cy:"160",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"510.6",cy:"187.8",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"block"}}),r.jsx("circle",{cx:"450",cy:"215.6",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-136",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"770","data-y1":"215","data-x2":"658","data-y2":"260","data-color":"#38bdf8","data-start-conn":"item-117:in","data-end-conn":"item-135:out","data-mid-offset":"",children:[r.jsx("path",{d:"M 770 215 L 714 215 L 714 260 L 658 260",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 770 215 L 714 215 L 714 260 L 658 260",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"770",cy:"215",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"714",cy:"237.5",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"block"}}),r.jsx("circle",{cx:"658",cy:"260",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-137",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"622","data-y1":"260","data-x2":"588.8","data-y2":"260","data-color":"#38bdf8","data-start-conn":"item-135:in","data-end-conn":"item-138:out","data-mid-offset":"",children:[r.jsx("path",{d:"M 622 260 L 588.8 260",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 622 260 L 588.8 260",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"622",cy:"260",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"551",cy:"250",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"588.8",cy:"260",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-139",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"571.2","data-y1":"260","data-x2":"450","data-y2":"215.6","data-color":"#38bdf8","data-start-conn":"item-138:in","data-end-conn":"item-140:tap","data-mid-offset":"",children:[r.jsx("path",{d:"M 571.2 260 L 510.6 260 L 510.6 215.6 L 450 215.6",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 571.2 260 L 510.6 260 L 510.6 215.6 L 450 215.6",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"571.2",cy:"260",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"510.6",cy:"237.8",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"block"}}),r.jsx("circle",{cx:"450",cy:"215.6",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-141",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"450","data-y1":"215.6","data-x2":"380","data-y2":"215","data-color":"#38bdf8","data-start-conn":"item-140:tap","data-end-conn":"item-142:tap","data-mid-offset":"",children:[r.jsx("path",{d:"M 450 215.6 L 380 215",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 450 215.6 L 380 215",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"450",cy:"215.6",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"415",cy:"220.3",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"380",cy:"215",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-144",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"477","data-y1":"376","data-x2":"555","data-y2":"375.7","data-color":"#ef4444","data-start-conn":"item-147:out","data-end-conn":"item-143:tap","data-mid-offset":"",children:[r.jsx("path",{d:"M 477 376 L 555 375.7",stroke:"#b91c1c",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 477 376 L 555 375.7",stroke:"#ef4444",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"477",cy:"376",r:"5",fill:"#ef4444",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"516",cy:"374.85",r:"4.5",fill:"#ffffff",stroke:"#ef4444",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"555",cy:"375.7",r:"5",fill:"#ef4444",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-145",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"380","data-y1":"215","data-x2":"331","data-y2":"215","data-color":"#38bdf8","data-start-conn":"item-142:tap","data-end-conn":"","data-mid-offset":"",children:[r.jsx("path",{d:"M 380 215 L 331 215",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 380 215 L 331 215",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"380",cy:"215",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"355.5",cy:"215.5",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"331",cy:"215",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-148",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"335","data-y1":"376","data-x2":"447","data-y2":"376","data-color":"#ef4444","data-start-conn":"","data-end-conn":"item-147:in","data-mid-offset":"",children:[r.jsx("path",{d:"M 335 376 L 447 376",stroke:"#b91c1c",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 335 376 L 447 376",stroke:"#ef4444",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"335",cy:"376",r:"5",fill:"#ef4444",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"391",cy:"375.5",r:"4.5",fill:"#ffffff",stroke:"#ef4444",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"447",cy:"376",r:"5",fill:"#ef4444",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-151",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"460","data-y1":"60","data-x2":"622","data-y2":"60","data-color":"#38bdf8","data-start-conn":"","data-end-conn":"item-150:in","data-mid-offset":"",children:[r.jsx("path",{d:"M 460 60 L 622 60",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 460 60 L 622 60",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"460",cy:"60",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"491",cy:"70",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"none"}}),r.jsx("circle",{cx:"622",cy:"60",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]}),r.jsxs("g",{id:"pipe-152",className:"draggable-item pipe-item","data-component-type":"pipe","data-x1":"658","data-y1":"60","data-x2":"820","data-y2":"155","data-color":"#38bdf8","data-start-conn":"item-150:out","data-end-conn":"item-117:top_fill","data-mid-offset":"820",children:[r.jsx("path",{d:"M 658 60 L 820 60 L 820 155 L 820 155",stroke:"#0284c7",strokeWidth:"5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"pipe-base-path"}),r.jsx("path",{d:"M 658 60 L 820 60 L 820 155 L 820 155",stroke:"#38bdf8",strokeWidth:"2",fill:"none",className:"flow-target flow-active pipe-flow-path",strokeLinecap:"round",strokeLinejoin:"round"}),r.jsx("circle",{cx:"658",cy:"60",r:"5",fill:"#38bdf8",className:"pipe-handle handle-start cursor-move"}),r.jsx("circle",{cx:"820",cy:"107.5",r:"4.5",fill:"#ffffff",stroke:"#38bdf8",strokeWidth:"2",className:"pipe-handle handle-mid",style:{display:"block"}}),r.jsx("circle",{cx:"820",cy:"155",r:"5",fill:"#38bdf8",className:"pipe-handle handle-end cursor-move"})]})]}),r.jsxs("g",{id:"schematic-components",children:[r.jsxs("g",{id:"item-100",transform:"translate(1140, 120) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1140","data-y":"120","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 1"})]}),r.jsxs("g",{id:"item-101",transform:"translate(1180, 120) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1180","data-y":"120","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 2"})]}),r.jsxs("g",{id:"item-102",transform:"translate(1220, 120) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1220","data-y":"120","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 3"})]}),r.jsxs("g",{id:"item-103",transform:"translate(1140, 180) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1140","data-y":"180","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 4"})]}),r.jsxs("g",{id:"item-104",transform:"translate(1180, 180) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1180","data-y":"180","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 5"})]}),r.jsxs("g",{id:"item-105",transform:"translate(1220, 180) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1220","data-y":"180","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 6"})]}),r.jsxs("g",{id:"item-106",transform:"translate(1140, 240) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1140","data-y":"240","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 7"})]}),r.jsxs("g",{id:"item-107",transform:"translate(1180, 240) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1180","data-y":"240","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 8"})]}),r.jsxs("g",{id:"item-108",transform:"translate(1220, 240) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1220","data-y":"240","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 9"})]}),r.jsxs("g",{id:"item-109",transform:"translate(1140, 300) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1140","data-y":"300","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 10"})]}),r.jsxs("g",{id:"item-110",transform:"translate(1180, 300) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1180","data-y":"300","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 11"})]}),r.jsxs("g",{id:"item-111",transform:"translate(1220, 300) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1220","data-y":"300","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 12"})]}),r.jsxs("g",{id:"item-112",transform:"translate(1140, 360) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1140","data-y":"360","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 13"})]}),r.jsxs("g",{id:"item-113",transform:"translate(1180, 360) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1180","data-y":"360","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 14"})]}),r.jsxs("g",{id:"item-114",transform:"translate(1220, 360) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1220","data-y":"360","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"16",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsxs("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:[r.jsxs("g",{fill:"#3b82f6",opacity:"0.85",children:[r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(45)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(90)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(135)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(180)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(225)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(270)"}),r.jsx("path",{d:"M 0,-4 C 3,-9 7,-12 3,-14 C 0,-13 -1,-8 0,-4 Z",transform:"rotate(315)"})]}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#3b82f6"})]}),r.jsx("text",{x:"0",y:"28",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"FAN 15"})]}),r.jsxs("g",{id:"item-115",transform:"translate(1001, 295) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1001","data-y":"295","data-rot":"0","data-scale":"1",children:[r.jsx("rect",{x:"-30",y:"-120",width:"60",height:"240",fill:"#0f172a",opacity:"0.1",stroke:"#3b82f6",strokeWidth:"1"}),r.jsx("path",{d:"M -30 -80 L 30 -60 M -30 -40 L 30 -20 M -30 0 L 30 20 M -30 40 L 30 60 M -30 80 L 30 100",stroke:"#3b82f6",strokeWidth:"0.5",opacity:"0.4"}),r.jsx("text",{x:"0",y:"0",fill:"#3b82f6",fontSize:"9",fontWeight:"bold",fontFamily:"sans-serif",textAnchor:"middle",dominantBaseline:"central",transform:"rotate(-90 0 0)",children:"HEAT_EXCHANGER"}),r.jsx("circle",{cx:"-30",cy:"-80",r:"4.5",className:"port-dot","data-port":"p1_in"}),r.jsx("circle",{cx:"-30",cy:"80",r:"4.5",className:"port-dot","data-port":"p1_out"}),r.jsx("circle",{cx:"30",cy:"-80",r:"4.5",className:"port-dot","data-port":"p2_out"}),r.jsx("circle",{cx:"30",cy:"80",r:"4.5",className:"port-dot","data-port":"p2_in"})]}),r.jsxs("g",{id:"item-116",transform:"translate(870, 360) rotate(0) scale(1.03)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"870","data-y":"360","data-rot":"0","data-scale":"1.03","data-text-scale":"1.05",children:[r.jsx("circle",{cx:"0",cy:"-14",r:"13",fill:"#0f172a",stroke:"#6366f1",strokeWidth:"2"}),r.jsx("text",{x:"0",y:"-10",textAnchor:"middle",fill:"#6366f1",fontSize:"8.4",fontWeight:"bold",transform:"translate(0, -10) scale(0.970873786407767, 0.970873786407767) rotate(0) translate(0, 10)","data-base-size":"8",children:"FT"}),r.jsx("line",{x1:"0",y1:"-1",x2:"0",y2:"12",stroke:"#6366f1",strokeWidth:"2"}),r.jsx("rect",{x:"-18",y:"10",width:"36",height:"8",rx:"2",fill:"#0f172a",stroke:"#818cf8",strokeWidth:"1.5"}),r.jsx("path",{d:"M -10 14 Q 0 10 10 14",fill:"none",stroke:"#6366f1",strokeWidth:"1.5"}),r.jsx("text",{x:"0",y:"30",textAnchor:"middle",fill:"#94a3b8",fontSize:"8.4",fontWeight:"bold",transform:"translate(0, 30) scale(0.970873786407767, 0.970873786407767) rotate(0) translate(0, -30)","data-base-size":"8",children:"FLOW"}),r.jsx("circle",{cx:"-18",cy:"14",r:"4.37",className:"port-dot","data-port":"in",strokeWidth:"1.46"}),r.jsx("circle",{cx:"18",cy:"14",r:"4.37",className:"port-dot","data-port":"out",strokeWidth:"1.46"})]}),r.jsxs("g",{id:"item-117",transform:"translate(820, 200) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"820","data-y":"200","data-rot":"0","data-scale":"1",children:[r.jsx("rect",{x:"-50",y:"-45",width:"100",height:"90",rx:"4",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("rect",{x:"-48",y:"-5",width:"96",height:"48",fill:"#3b82f6",opacity:"0.1"}),r.jsx("path",{d:"M -48 -5 Q -25 -7, 0 -5 T 48 -5",fill:"none",stroke:"#3b82f6",strokeWidth:"1",opacity:"0.3"}),r.jsx("text",{x:"0",y:"-22",textAnchor:"middle",fill:"#3b82f6",fontSize:"8",fontWeight:"bold",children:"WATER_TANK"}),r.jsx("circle",{cx:"-50",cy:"15",r:"4.5",className:"port-dot","data-port":"in"}),r.jsx("circle",{cx:"50",cy:"15",r:"4.5",className:"port-dot","data-port":"out"}),r.jsx("circle",{cx:"0",cy:"-45",r:"4.5",className:"port-dot","data-port":"top_fill"}),r.jsx("circle",{cx:"0",cy:"45",r:"4.5",className:"port-dot","data-port":"drain"})]}),r.jsxs("g",{id:"item-120",transform:"translate(820, 260) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"820","data-y":"260","data-rot":"0","data-scale":"1",children:[r.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"10",stroke:"#818cf8",strokeWidth:"1.5"}),r.jsx("rect",{x:"-9",y:"10",width:"18",height:"25",rx:"9",fill:"#0f172a",stroke:"#818cf8",strokeWidth:"1.2"}),r.jsx("line",{x1:"-6",y1:"20",x2:"6",y2:"20",stroke:"#818cf8",strokeWidth:"0.8",strokeDasharray:"1.5 1",opacity:"0.6"}),r.jsx("text",{x:"0",y:"45",textAnchor:"middle",fill:"#818cf8",fontSize:"7",fontWeight:"bold",children:"EXP_TANK"}),r.jsx("circle",{cx:"0",cy:"0",r:"4.5",className:"port-dot","data-port":"conn"})]}),r.jsxs("g",{id:"item-123",transform:"translate(630, 328) rotate(0) scale(1.58)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"630","data-y":"328","data-rot":"0","data-scale":"1.58","data-text-scale":"0.93",children:[r.jsx("line",{x1:"0",y1:"10",x2:"0",y2:"30",stroke:"#38bdf8",strokeWidth:"2"}),r.jsx("circle",{cx:"0",cy:"0",r:"14",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"2"}),r.jsx("line",{x1:"-14",y1:"0",x2:"14",y2:"0",stroke:"#38bdf8",strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-4",textAnchor:"middle",fill:"#38bdf8",fontSize:"7.4",fontWeight:"bold","data-base-size":"8",transform:"translate(0, -4) scale(0.6329113924050632, 0.6329113924050632) rotate(0) translate(0, 4)",children:"PRESSURE"}),r.jsx("text",{x:"0",y:"8",textAnchor:"middle",fill:"#f8fafc",fontSize:"6.5","data-base-size":"7",transform:"translate(0, 8) scale(0.6329113924050632, 0.6329113924050632) rotate(0) translate(0, -8)",children:"P2"}),r.jsx("circle",{cx:"0",cy:"30",r:"2.85",className:"port-dot","data-port":"tap",strokeWidth:"0.95"})]}),r.jsxs("g",{id:"item-126",transform:"translate(790, 135) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"790","data-y":"135","data-rot":"0","data-scale":"1",children:[r.jsx("line",{x1:"0",y1:"5",x2:"0",y2:"20",stroke:"#f43f5e",strokeWidth:"2"}),r.jsx("polygon",{points:"-8,5 8,5 0,-12",fill:"#0f172a",stroke:"#f43f5e",strokeWidth:"2"}),r.jsx("path",{d:"M -4 -16 L 0 -22 L 4 -16",fill:"none",stroke:"#f43f5e",strokeWidth:"1.5"}),r.jsx("text",{x:"0",y:"32",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"AIR VENT"}),r.jsx("circle",{cx:"0",cy:"20",r:"4.5",className:"port-dot","data-port":"conn"})]}),r.jsxs("g",{id:"item-127",transform:"translate(1005, 175) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1005","data-y":"175","data-rot":"0","data-scale":"1",children:[r.jsx("path",{d:"M -10 -10 L 10 10 L -10 10 L 10 -10 Z",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"1.8"}),r.jsx("line",{x1:"0",y1:"-10",x2:"0",y2:"-16",stroke:"#94a3b8",strokeWidth:"1.8"}),r.jsx("line",{x1:"-6",y1:"-16",x2:"6",y2:"-16",stroke:"#94a3b8",strokeWidth:"1.8"}),r.jsx("text",{x:"0",y:"24",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"HAND VALVE"}),r.jsx("circle",{cx:"-10",cy:"0",r:"4.5",className:"port-dot","data-port":"in"}),r.jsx("circle",{cx:"10",cy:"0",r:"4.5",className:"port-dot","data-port":"out"})]}),r.jsxs("g",{id:"item-128",transform:"translate(760, 375) rotate(0) scale(-1.58, 1.58)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"760","data-y":"375","data-rot":"0","data-scale":"1.58","data-text-scale":"0.72","data-flip-x":"-1",children:[r.jsx("polygon",{points:"6,-6 6,6 -6,0",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("line",{x1:"-6",y1:"-6",x2:"-6",y2:"6",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("text",{x:"0",y:"18",textAnchor:"middle",fill:"#94a3b8",fontSize:"5.8",fontWeight:"bold","data-base-size":"8",transform:"translate(0, 18) scale(-0.6329113924050632, 0.6329113924050632) rotate(0) translate(0, -18)",children:"CKV-101"}),r.jsx("circle",{cx:"-6",cy:"0",r:"2.85",className:"port-dot","data-port":"in",strokeWidth:"0.95"}),r.jsx("circle",{cx:"6",cy:"0",r:"2.85",className:"port-dot","data-port":"out",strokeWidth:"0.95"})]}),r.jsxs("g",{id:"item-131",transform:"translate(640, 160) rotate(0) scale(-0.98, 0.98)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"640","data-y":"160","data-rot":"0","data-scale":"0.98","data-flip-x":"-1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"18",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:r.jsx("path",{d:"M -12 0 L 12 0 M 0 -12 L 0 12",stroke:"#3b82f6",strokeWidth:"2"})}),r.jsx("text",{x:"0",y:"30",textAnchor:"middle",fill:"#94a3b8",fontSize:"9",fontWeight:"bold",transform:"translate(0, 30) scale(-1.0204081632653061, 1.0204081632653061) rotate(0) translate(0, -30)",children:"PUMP 1"}),r.jsx("circle",{cx:"-18",cy:"0",r:"4.59",className:"port-dot","data-port":"in",strokeWidth:"1.53"}),r.jsx("circle",{cx:"18",cy:"0",r:"4.59",className:"port-dot","data-port":"out",strokeWidth:"1.53"})]}),r.jsxs("g",{id:"item-132",transform:"translate(580, 160) rotate(0) scale(1.46)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"580","data-y":"160","data-rot":"0","data-scale":"1.46","data-text-scale":"0.83",children:[r.jsx("polygon",{points:"6,-6 6,6 -6,0",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("line",{x1:"-6",y1:"-6",x2:"-6",y2:"6",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("text",{x:"0",y:"18",textAnchor:"middle",fill:"#94a3b8",fontSize:"6.6",fontWeight:"bold","data-base-size":"8",children:"CKV-101"}),r.jsx("circle",{cx:"-6",cy:"0",r:"3.08",className:"port-dot","data-port":"in",strokeWidth:"1.03"}),r.jsx("circle",{cx:"6",cy:"0",r:"3.08",className:"port-dot","data-port":"out",strokeWidth:"1.03"})]}),r.jsxs("g",{id:"item-135",transform:"translate(640, 260) rotate(0) scale(-1, 1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"640","data-y":"260","data-rot":"0","data-scale":"1","data-flip-x":"-1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"18",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("g",{className:"spin-target spin-active",style:{transformOrigin:"0px 0px"},children:r.jsx("path",{d:"M -12 0 L 12 0 M 0 -12 L 0 12",stroke:"#3b82f6",strokeWidth:"2"})}),r.jsx("text",{x:"0",y:"30",textAnchor:"middle",fill:"#94a3b8",fontSize:"9",fontWeight:"bold",transform:"translate(0, 30) scale(-1, 1) rotate(0) translate(0, -30)",children:"PUMP 2"}),r.jsx("circle",{cx:"-18",cy:"0",r:"4.5",className:"port-dot","data-port":"in"}),r.jsx("circle",{cx:"18",cy:"0",r:"4.5",className:"port-dot","data-port":"out"})]}),r.jsxs("g",{id:"item-138",transform:"translate(580, 260) rotate(0) scale(1.46)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"580","data-y":"260","data-rot":"0","data-scale":"1.46","data-text-scale":"0.83",children:[r.jsx("polygon",{points:"6,-6 6,6 -6,0",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("line",{x1:"-6",y1:"-6",x2:"-6",y2:"6",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("text",{x:"0",y:"18",textAnchor:"middle",fill:"#94a3b8",fontSize:"6.6",fontWeight:"bold","data-base-size":"8",children:"CKV-101"}),r.jsx("circle",{cx:"-6",cy:"0",r:"3.08",className:"port-dot","data-port":"in",strokeWidth:"1.03"}),r.jsx("circle",{cx:"6",cy:"0",r:"3.08",className:"port-dot","data-port":"out",strokeWidth:"1.03"})]}),r.jsxs("g",{id:"item-140",transform:"translate(450, 170) rotate(0) scale(1.52)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"450","data-y":"170","data-rot":"0","data-scale":"1.52","data-text-scale":"0.87",children:[r.jsx("line",{x1:"0",y1:"10",x2:"0",y2:"30",stroke:"#38bdf8",strokeWidth:"2"}),r.jsx("circle",{cx:"0",cy:"0",r:"14",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"2"}),r.jsx("line",{x1:"-14",y1:"0",x2:"14",y2:"0",stroke:"#38bdf8",strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-4",textAnchor:"middle",fill:"#38bdf8",fontSize:"7.0",fontWeight:"bold","data-base-size":"8",transform:"translate(0, -4) scale(0.6578947368421053, 0.6578947368421053) rotate(0) translate(0, 4)",children:"PRESSURE"}),r.jsx("text",{x:"0",y:"8",textAnchor:"middle",fill:"#f8fafc",fontSize:"6.1","data-base-size":"7",transform:"translate(0, 8) scale(0.6578947368421053, 0.6578947368421053) rotate(0) translate(0, -8)",children:"P1"}),r.jsx("circle",{cx:"0",cy:"30",r:"2.96",className:"port-dot","data-port":"tap",strokeWidth:"0.99"})]}),r.jsxs("g",{id:"item-142",transform:"translate(380, 170) rotate(0) scale(1.5)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"380","data-y":"170","data-rot":"0","data-scale":"1.5",children:[r.jsx("line",{x1:"0",y1:"10",x2:"0",y2:"30",stroke:"#a855f7",strokeWidth:"2"}),r.jsx("circle",{cx:"0",cy:"0",r:"14",fill:"#0f172a",stroke:"#a855f7",strokeWidth:"2"}),r.jsx("line",{x1:"-14",y1:"0",x2:"14",y2:"0",stroke:"#a855f7",strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-4",textAnchor:"middle",fill:"#a855f7",fontSize:"8",fontWeight:"bold",transform:"translate(0, -4) scale(0.6666666666666666, 0.6666666666666666) rotate(0) translate(0, 4)",children:"TEMP"}),r.jsx("text",{x:"0",y:"8",textAnchor:"middle",fill:"#f8fafc",fontSize:"7",transform:"translate(0, 8) scale(0.6666666666666666, 0.6666666666666666) rotate(0) translate(0, -8)",children:"T1"}),r.jsx("circle",{cx:"0",cy:"30",r:"3.00",className:"port-dot","data-port":"tap",strokeWidth:"1.00"})]}),r.jsxs("g",{id:"item-143",transform:"translate(555, 328) rotate(0) scale(1.59)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"555","data-y":"328","data-rot":"0","data-scale":"1.59",children:[r.jsx("line",{x1:"0",y1:"10",x2:"0",y2:"30",stroke:"#a855f7",strokeWidth:"2"}),r.jsx("circle",{cx:"0",cy:"0",r:"14",fill:"#0f172a",stroke:"#a855f7",strokeWidth:"2"}),r.jsx("line",{x1:"-14",y1:"0",x2:"14",y2:"0",stroke:"#a855f7",strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-4",textAnchor:"middle",fill:"#a855f7",fontSize:"8",fontWeight:"bold",transform:"translate(0, -4) scale(0.6289308176100629, 0.6289308176100629) rotate(0) translate(0, 4)",children:"TEMP"}),r.jsx("text",{x:"0",y:"8",textAnchor:"middle",fill:"#f8fafc",fontSize:"7",transform:"translate(0, 8) scale(0.6289308176100629, 0.6289308176100629) rotate(0) translate(0, -8)",children:"T2"}),r.jsx("circle",{cx:"0",cy:"30",r:"2.83",className:"port-dot","data-port":"tap",strokeWidth:"0.94"})]}),r.jsxs("g",{id:"item-147",transform:"translate(462, 376) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"462","data-y":"376","data-rot":"0","data-scale":"1",children:[r.jsx("rect",{x:"-15",y:"-12",width:"30",height:"24",rx:"2",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1"}),r.jsx("line",{x1:"-15",y1:"-12",x2:"15",y2:"12",stroke:"#3b82f6",strokeWidth:"0.75",opacity:"0.5"}),r.jsx("line",{x1:"-15",y1:"12",x2:"15",y2:"-12",stroke:"#3b82f6",strokeWidth:"0.75",opacity:"0.5"}),r.jsx("text",{x:"0",y:"22",textAnchor:"middle",fill:"#3b82f6",fontSize:"7",fontWeight:"bold",children:"FILTER"}),r.jsx("circle",{cx:"-15",cy:"0",r:"4.5",className:"port-dot","data-port":"in"}),r.jsx("circle",{cx:"15",cy:"0",r:"4.5",className:"port-dot","data-port":"out"})]}),r.jsxs("g",{id:"item-149",transform:"translate(850, 155) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"850","data-y":"155","data-rot":"0","data-scale":"1",children:[r.jsx("path",{d:"M -10 -10 L 10 10 L -10 10 L 10 -10 Z",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"1.8"}),r.jsx("line",{x1:"0",y1:"-10",x2:"0",y2:"-16",stroke:"#94a3b8",strokeWidth:"1.8"}),r.jsx("line",{x1:"-6",y1:"-16",x2:"6",y2:"-16",stroke:"#94a3b8",strokeWidth:"1.8"}),r.jsx("text",{x:"0",y:"24",textAnchor:"middle",fill:"#94a3b8",fontSize:"8",fontWeight:"bold",children:"RELIEF VALVE"}),r.jsx("circle",{cx:"-10",cy:"0",r:"4.5",className:"port-dot","data-port":"in"}),r.jsx("circle",{cx:"10",cy:"0",r:"4.5",className:"port-dot","data-port":"out"})]}),r.jsxs("g",{id:"item-150",transform:"translate(640, 60) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"640","data-y":"60","data-rot":"0","data-scale":"1",children:[r.jsx("circle",{cx:"0",cy:"0",r:"18",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1.8"}),r.jsx("polygon",{points:"-6,-8 -6,8 10,0",fill:"#3b82f6",className:"spin-target spin-active",style:{transformOrigin:"0px 0px"}}),r.jsx("text",{x:"0",y:"30",textAnchor:"middle",fill:"#94a3b8",fontSize:"9",fontWeight:"bold",children:"FILL PUMP"}),r.jsx("circle",{cx:"-18",cy:"0",r:"4.5",className:"port-dot","data-port":"in"}),r.jsx("circle",{cx:"18",cy:"0",r:"4.5",className:"port-dot","data-port":"out"})]}),r.jsx("g",{id:"item-153",transform:"translate(1180, 80) rotate(0) scale(1)",className:"draggable-item comp-item","data-component-type":"comp","data-x":"1180","data-y":"80","data-rot":"0","data-scale":"1",children:r.jsx("text",{x:"0",y:"0",fill:"#94a3b8",fontSize:"11",fontWeight:"bold",fontFamily:"sans-serif",textAnchor:"middle",dominantBaseline:"central",children:"15x FAN MATRIX"})})]})]})]}),fh=({data:e,profile:t,isFlowing:n,pumpSpeed:s,themeColorMaps:l})=>{const{coldColor:i,hotColor:o,primaryPipeColor:a,secondaryPipeColor:c,hexColor:u,pumpColor:m,tankColor:g,flowMeterColor:h,valveColor:k}=l,y=e.inlet_temp||0;e.facility_return_temp||e.outlet_temp;const v=e.it_return_temp||e.outlet_temp||0;e.outlet_temp;const _=e.p1_pressure||0;e.p2_pressure;const p=e.p3_pressure||0;e.p4_pressure;const d=e.flow_rate||0,[f,S]=C.useState(!1);C.useEffect(()=>{if(!n)return;const T=setInterval(()=>{S(L=>!L)},500);return()=>clearInterval(T)},[n]);const M=()=>{const T=[];for(let U=0;U<8;U++)for(let $=0;$<2;$++){const re=U*2+$,de=790+$*28,ce=150+U*28;T.push(r.jsxs("g",{transform:`translate(${de}, ${ce})`,children:[r.jsx("circle",{r:"12",fill:"rgba(15, 23, 42, 0.9)",stroke:"#475569",strokeWidth:"1"}),r.jsx("g",{className:n?"fan-spin":"",children:r.jsx("path",{d:"M -8 0 H 8 M 0 -8 V 8 M -6 -6 L 6 6 M -6 6 L 6 -6",stroke:"#64748b",strokeWidth:"1"})}),r.jsx("circle",{r:"3",fill:"#334155"})]},`fan-left-${re}`))}return T};return r.jsxs("svg",{viewBox:"0 0 850 500",className:"cdu-svg",children:[r.jsx("defs",{children:r.jsxs("filter",{id:"glow-effect",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[r.jsx("feGaussianBlur",{stdDeviation:"2",result:"blur"}),r.jsxs("feMerge",{children:[r.jsx("feMergeNode",{in:"blur"}),r.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),r.jsx("path",{d:"M 220 390 H 300 V 410",fill:"none",stroke:a,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 220 390 H 300 V 410",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 220 430 H 300 V 410",fill:"none",stroke:a,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 220 430 H 300 V 410",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 300 410 H 700",fill:"none",stroke:a,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 300 410 H 700",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 670 410 V 390",fill:"none",stroke:a,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 670 410 V 390",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 670 410 H 740 V 390",fill:"none",stroke:a,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 670 410 H 740 V 390",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 670 110 V 90 H 600",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 670 110 V 90 H 600",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 740 110 V 90 H 670",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 740 110 V 90 H 670",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 400 90 H 220",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 400 90 H 220",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 600 90 V 30 H 550",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 600 90 V 30 H 550",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 550 30 V 50 H 520",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 550 30 V 50 H 520",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 480 50 H 450 V 30",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 480 50 H 450 V 30",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 550 30 V 10 H 520",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 550 30 V 10 H 520",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 480 10 H 450 V 30",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 480 10 H 450 V 30",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 450 30 H 400 V 90",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 450 30 H 400 V 90",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 600 90 H 550",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 600 90 H 550",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 550 90 V 70 H 520",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 550 90 V 70 H 520",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 480 70 H 450 V 90",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 480 70 H 450 V 90",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 550 90 V 110 H 520",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 550 90 V 110 H 520",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 480 110 H 450 V 90",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 480 110 H 450 V 90",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 450 90 H 400",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 450 90 H 400",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 600 90 V 150 H 550",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 600 90 V 150 H 550",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 550 150 V 130 H 520",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 550 150 V 130 H 520",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 480 130 H 450 V 150",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 480 130 H 450 V 150",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 550 150 V 170 H 520",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 550 150 V 170 H 520",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 480 170 H 450 V 150",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 480 170 H 450 V 150",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 450 150 H 400 V 90",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 450 150 H 400 V 90",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 120 220 H 90",fill:"none",stroke:"rgba(255,255,255,0.15)",strokeWidth:"1",strokeDasharray:"3 3"}),r.jsx("path",{d:"M 120 380 H 90",fill:"none",stroke:"rgba(255,255,255,0.15)",strokeWidth:"1",strokeDasharray:"3 3"}),M(),r.jsx("text",{x:"805",y:"130",fill:"var(--text-muted)",fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",children:"16x_FANS"}),r.jsxs("g",{transform:"translate(480, 310)",children:[r.jsx("rect",{width:"110",height:"70",rx:"8",fill:"rgba(15, 23, 42, 0.95)",stroke:g,strokeWidth:"2",filter:"url(#glow-effect)"}),r.jsx("rect",{x:"5",y:"30",width:"100",height:"35",fill:i,opacity:"0.1"}),r.jsx("path",{d:"M 5 30 Q 30 28, 55 30 T 105 30",fill:"none",stroke:i,strokeWidth:"0.8",opacity:"0.4"}),r.jsx("text",{x:"55",y:"20",fill:g,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",children:"COOLANT_TANK"})]}),r.jsxs("g",{transform:"translate(630, 40)",children:[r.jsx("line",{x1:"0",y1:"35",x2:"0",y2:"50",stroke:g,strokeWidth:"1.5"}),r.jsx("rect",{x:"-9",y:"10",width:"18",height:"25",rx:"9",fill:"#0f172a",stroke:g,strokeWidth:"1.2"}),r.jsx("line",{x1:"-6",y1:"20",x2:"6",y2:"20",stroke:g,strokeWidth:"0.8",strokeDasharray:"1.5 1",opacity:"0.6"}),r.jsx("text",{x:"0",y:"6",textAnchor:"middle",fill:g,fontSize:"7",fontWeight:"bold",fontFamily:"var(--font-header)",children:"EXP_TANK"})]}),r.jsxs("g",{transform:"translate(650, 110)",children:[r.jsx("rect",{width:"45",height:"280",fill:u,opacity:"0.08",stroke:u,strokeWidth:"2",filter:"url(#glow-effect)"}),r.jsx("path",{d:"M 0 30 L 45 45 M 0 70 L 45 85 M 0 110 L 45 125 M 0 150 L 45 165 M 0 190 L 45 205 M 0 230 L 45 245 M 0 270 L 45 285",stroke:u,strokeWidth:"1",opacity:"0.3"}),r.jsx("text",{x:"22.5",y:"140",fill:u,fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",transform:"rotate(-90 22.5 140)",children:"HEAT_EXCHANGER_1"})]}),r.jsxs("g",{transform:"translate(715, 110)",children:[r.jsx("rect",{width:"45",height:"280",fill:u,opacity:"0.08",stroke:u,strokeWidth:"2",filter:"url(#glow-effect)"}),r.jsx("path",{d:"M 0 30 L 45 45 M 0 70 L 45 85 M 0 110 L 45 125 M 0 150 L 45 165 M 0 190 L 45 205 M 0 230 L 45 245 M 0 270 L 45 285",stroke:u,strokeWidth:"1",opacity:"0.3"}),r.jsx("text",{x:"22.5",y:"140",fill:u,fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",transform:"rotate(-90 22.5 140)",children:"HEAT_EXCHANGER_2"})]}),r.jsxs("g",{transform:"translate(500, 10)",children:[r.jsx("circle",{r:"12",fill:"#0f172a",stroke:m,strokeWidth:"1.5"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -8 0 L 8 0 M 0 -8 L 0 8",stroke:m,strokeWidth:"1.5"})}),r.jsx("text",{x:"0",y:"-17",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",textAnchor:"middle",children:"PUMP_1"})]}),r.jsxs("g",{transform:"translate(500, 50)",children:[r.jsx("circle",{r:"12",fill:"#0f172a",stroke:m,strokeWidth:"1.5"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -8 0 L 8 0 M 0 -8 L 0 8",stroke:m,strokeWidth:"1.5"})}),r.jsx("text",{x:"0",y:"-17",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",textAnchor:"middle",children:"PUMP_1"})]}),r.jsxs("g",{transform:"translate(500, 70)",children:[r.jsx("circle",{r:"12",fill:"#0f172a",stroke:m,strokeWidth:"1.5"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -8 0 L 8 0 M 0 -8 L 0 8",stroke:m,strokeWidth:"1.5"})}),r.jsx("text",{x:"0",y:"-17",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",textAnchor:"middle",children:"PUMP_2"})]}),r.jsxs("g",{transform:"translate(500, 110)",children:[r.jsx("circle",{r:"12",fill:"#0f172a",stroke:m,strokeWidth:"1.5"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -8 0 L 8 0 M 0 -8 L 0 8",stroke:m,strokeWidth:"1.5"})}),r.jsx("text",{x:"0",y:"-17",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",textAnchor:"middle",children:"PUMP_2"})]}),r.jsxs("g",{transform:"translate(500, 130)",children:[r.jsx("circle",{r:"12",fill:"#0f172a",stroke:m,strokeWidth:"1.5"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -8 0 L 8 0 M 0 -8 L 0 8",stroke:m,strokeWidth:"1.5"})}),r.jsx("text",{x:"0",y:"-17",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",textAnchor:"middle",children:"PUMP_3"})]}),r.jsxs("g",{transform:"translate(500, 170)",children:[r.jsx("circle",{r:"12",fill:"#0f172a",stroke:m,strokeWidth:"1.5"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -8 0 L 8 0 M 0 -8 L 0 8",stroke:m,strokeWidth:"1.5"})}),r.jsx("text",{x:"0",y:"-17",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",textAnchor:"middle",children:"PUMP_3"})]}),r.jsxs("g",{transform:"translate(180, 60)",children:[r.jsx("rect",{x:"-35",y:"-12",width:"70",height:"24",rx:"2",fill:"rgba(15,23,42,0.9)",stroke:i,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-16",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"6.5",fontWeight:"bold",fontFamily:"var(--font-header)",children:"T5/T6_OUT"}),r.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:"var(--text-main)",fontSize:"9.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[v.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(260, 60)",children:[r.jsx("rect",{x:"-35",y:"-12",width:"70",height:"24",rx:"2",fill:"rgba(15,23,42,0.9)",stroke:i,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-16",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"6.5",fontWeight:"bold",fontFamily:"var(--font-header)",children:"P5/P6_OUT"}),r.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:"var(--text-main)",fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(p*14.5038).toFixed(1)," psi"]})]}),r.jsxs("g",{transform:"translate(180, 440)",children:[r.jsx("rect",{x:"-35",y:"-12",width:"70",height:"24",rx:"2",fill:"rgba(15,23,42,0.9)",stroke:o,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-16",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"6.5",fontWeight:"bold",fontFamily:"var(--font-header)",children:"T1/T2_RET"}),r.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:"var(--text-main)",fontSize:"9.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[y.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(260, 440)",children:[r.jsx("rect",{x:"-35",y:"-12",width:"70",height:"24",rx:"2",fill:"rgba(15,23,42,0.9)",stroke:o,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-16",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"6.5",fontWeight:"bold",fontFamily:"var(--font-header)",children:"P1/P2_RET"}),r.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:"var(--text-main)",fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(_*14.5038).toFixed(1)," psi"]})]}),r.jsxs("g",{transform:"translate(350, 240)",children:[r.jsx("rect",{x:"-35",y:"-12",width:"70",height:"24",rx:"2",fill:"rgba(15,23,42,0.95)",stroke:h,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-16",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"6.5",fontWeight:"bold",fontFamily:"var(--font-header)",children:"F1_FLOW"}),r.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:h,fontSize:"9.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[d.toFixed(1)," LPM"]})]}),r.jsxs("g",{transform:"translate(480, 180)",children:[r.jsx("rect",{width:"130",height:"50",rx:"3",fill:"rgba(15,23,42,0.95)",stroke:h,strokeWidth:"1"}),r.jsx("text",{x:"10",y:"15",fill:h,fontSize:"7",fontWeight:"bold",fontFamily:"var(--font-header)",children:"75kW_DIAGNOSTICS"}),r.jsx("text",{x:"10",y:"30",fill:"var(--text-main)",fontSize:"7.5",fontFamily:"var(--font-data)",children:"EC1: 110.5 µS/cm"}),r.jsx("text",{x:"10",y:"42",fill:"var(--text-main)",fontSize:"7.5",fontFamily:"var(--font-data)",children:"PH1: 7.25 pH"})]}),r.jsxs("g",{transform:"translate(70, 190)",children:[r.jsx("circle",{r:"6",fill:"#0f172a",stroke:k,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"3",textAnchor:"middle",fill:k,fontSize:"7",fontWeight:"bold",children:"TT"}),r.jsx("text",{x:"10",y:"3",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",children:"AMB_T5"})]}),r.jsxs("g",{transform:"translate(70, 350)",children:[r.jsx("circle",{r:"6",fill:"#0f172a",stroke:k,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"3",textAnchor:"middle",fill:k,fontSize:"7",fontWeight:"bold",children:"TT"}),r.jsx("text",{x:"10",y:"3",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",children:"AMB_T6"})]})]})},bs=({data:e,profile:t,isFlowing:n,pumpSpeed:s,themeColorMaps:l,activeAlarms:i={},activePoint:o=null})=>{const{coldColor:a,hotColor:c,primaryPipeColor:u,secondaryPipeColor:m,hexColor:g,pumpColor:h,tankColor:k,flowMeterColor:y,valveColor:v}=l,_=e.inlet_temp||0,p=e.facility_return_temp||e.outlet_temp||0,d=e.it_return_temp||e.outlet_temp||0,f=e.outlet_temp||0,S=e.p1_pressure||0,M=e.p2_pressure||0,T=e.p3_pressure||0,L=e.p4_pressure||0,b=i.t1,Z=i.t2,P=i.p1,U=i.flow,$=(o||"").toLowerCase(),re=$.includes("p1")||$.includes("supply_press"),de=$.includes("p2")||$.includes("return_press"),ce=$.includes("p3"),ue=$.includes("p4"),le=$.includes("t1")||$.includes("inlet_water_temp")||$.includes("inlet_temp"),A=$.includes("t2")||$.includes("facility_return_temp")||$.includes("return_temp"),G=$.includes("t3")||$.includes("it_return_temp"),D=$.includes("t4")||$.includes("outlet_water_temp")||$.includes("outlet_temp"),H=$.includes("flow"),Y=$.includes("pump")||$.includes("speed");return r.jsxs("svg",{viewBox:"0 0 600 400",className:"cdu-svg",children:[r.jsxs("g",{transform:"translate(270, 80)",children:[r.jsx("rect",{x:"0",y:"0",width:"60",height:"240",fill:g,opacity:"0.05",stroke:g,strokeWidth:"1"}),r.jsx("path",{d:"M 0 40 L 60 60 M 0 80 L 60 100 M 0 120 L 60 140 M 0 160 L 60 180 M 0 200 L 60 220",stroke:g,strokeWidth:"0.5",opacity:"0.3"}),r.jsx("text",{x:"30",y:"120",fill:g,fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",dominantBaseline:"central",transform:"rotate(-90 30 120)",children:"HEAT_EXCHANGER"})]}),r.jsx("text",{x:"105",y:"60",fill:"var(--text-muted)",fontSize:"10",fontWeight:"bold",fontFamily:"var(--font-header)",children:"PRIMARY_FACILITY_LOOP"}),r.jsx("text",{x:"485",y:"60",fill:"var(--text-muted)",fontSize:"10",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"end",children:"SECONDARY_IT_LOOP"}),r.jsx("path",{d:"M 55 280 H 280 V 200",fill:"none",stroke:u,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 55 280 H 280 V 200",fill:"none",stroke:a,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 60 280 L 45 285 L 45 275 Z",fill:a}),r.jsx("path",{d:"M 280 200 V 120 H 55",fill:"none",stroke:u,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 280 200 V 120 H 55",fill:"none",stroke:c,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 45 120 L 60 125 L 60 115 Z",fill:c}),r.jsx("line",{x1:"160",y1:"120",x2:"160",y2:"280",stroke:"rgba(255,255,255,0.1)",strokeWidth:"4",strokeDasharray:"4 2"}),r.jsxs("g",{transform:"translate(160, 200)",children:[r.jsx("path",{d:"M -10 -15 L 10 15 L -10 15 L 10 -15 Z",fill:"#1e293b",stroke:v,strokeWidth:"1.5"}),r.jsx("line",{x1:"0",y1:"-15",x2:"0",y2:"-20",stroke:v,strokeWidth:"1.5"}),r.jsx("line",{x1:"-5",y1:"-20",x2:"5",y2:"-20",stroke:v,strokeWidth:"1.5"}),r.jsx("text",{x:"15",y:"5",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"BYPASS"})]}),r.jsx("path",{d:"M 550 280 H 320 V 200",fill:"none",stroke:m,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 550 280 H 320 V 200",fill:"none",stroke:c,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 540 280 L 555 285 L 555 275 Z",fill:c}),r.jsx("path",{d:"M 320 200 V 120 H 550",fill:"none",stroke:m,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 320 200 V 120 H 550",fill:"none",stroke:a,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsxs("g",{transform:"translate(367, 120)",children:[r.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"10",stroke:k,strokeWidth:"1.5"}),r.jsx("rect",{x:"-9",y:"10",width:"18",height:"25",rx:"9",fill:"#0f172a",stroke:k,strokeWidth:"1.2"}),r.jsx("line",{x1:"-6",y1:"20",x2:"6",y2:"20",stroke:k,strokeWidth:"0.8",strokeDasharray:"1.5 1",opacity:"0.6"}),r.jsx("text",{x:"0",y:"45",textAnchor:"middle",fill:k,fontSize:"7",fontWeight:"bold",fontFamily:"var(--font-header)",children:"EXP_TANK"})]}),r.jsx("path",{d:"M 410 120 V 180 H 490 V 120",fill:"none",stroke:m,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 410 120 V 180 H 490 V 120",fill:"none",stroke:a,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 555 120 L 540 125 L 540 115 Z",fill:a}),r.jsxs("g",{className:`pump-unit ${Y?"active-inspection-node":""}`,transform:"translate(450, 120)",children:[r.jsx("circle",{r:"18",fill:"#0f172a",stroke:h,strokeWidth:Y?"2.5":"1.5"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -12 0 L 12 0 M 0 -12 L 0 12",stroke:h,strokeWidth:"2"})}),r.jsx("text",{x:"0",y:"30",textAnchor:"middle",fill:Y?"var(--primary-glow)":"var(--text-muted)",fontSize:"8",fontWeight:Y?"bold":"normal",fontFamily:"var(--font-header)",children:"PUMP_1"})]}),r.jsxs("g",{className:`pump-unit ${Y?"active-inspection-node":""}`,transform:"translate(450, 180)",children:[r.jsx("circle",{r:"18",fill:"#0f172a",stroke:h,strokeWidth:Y?"2.5":"1.5"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -12 0 L 12 0 M 0 -12 L 0 12",stroke:h,strokeWidth:"2"})}),r.jsx("text",{x:"0",y:"30",textAnchor:"middle",fill:Y?"var(--primary-glow)":"var(--text-muted)",fontSize:"8",fontWeight:Y?"bold":"normal",fontFamily:"var(--font-header)",children:"PUMP_2"})]}),r.jsxs("g",{transform:"translate(60, 300)",className:`${b||P?"schematic-alarm-node":""} ${le||re?"active-inspection-node":""}`,children:[(b||P)&&r.jsx("circle",{cx:"-12",cy:"6",r:"4",fill:"var(--status-critical)",className:"alarm-dot-pulse"}),(le||re)&&r.jsx("circle",{cx:"-12",cy:"6",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsxs("text",{fill:b?"var(--status-critical)":le?"var(--primary-glow)":a,fontSize:"10",fontWeight:b||le?"bold":"normal",fontFamily:"var(--font-data)",children:["T1: ",_,"°C"]}),r.jsxs("text",{y:"12",fill:P?"var(--status-critical)":re?"var(--primary-glow)":a,fontSize:"9",fontWeight:P||re?"bold":"normal",opacity:P||re?1:.8,fontFamily:"var(--font-data)",children:["P1: ",(S*14.5038).toFixed(1)," psi"]})]}),r.jsxs("g",{transform:"translate(60, 90)",className:`${Z?"schematic-alarm-node":""} ${A||de?"active-inspection-node":""}`,children:[Z&&r.jsx("circle",{cx:"-12",cy:"6",r:"4",fill:"var(--status-critical)",className:"alarm-dot-pulse"}),(A||de)&&r.jsx("circle",{cx:"-12",cy:"6",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsxs("text",{fill:Z?"var(--status-critical)":A?"var(--primary-glow)":c,fontSize:"10",fontWeight:Z||A?"bold":"normal",fontFamily:"var(--font-data)",children:["T2: ",p.toFixed(1),"°C"]}),r.jsxs("text",{y:"12",fill:de?"var(--primary-glow)":c,fontSize:"9",fontWeight:de?"bold":"normal",opacity:de?1:.8,fontFamily:"var(--font-data)",children:["P2: ",(M*14.5038).toFixed(1)," psi"]})]}),r.jsxs("g",{transform:"translate(490, 300)",className:G||ce?"active-inspection-node":"",children:[(G||ce)&&r.jsx("circle",{cx:"-12",cy:"6",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsxs("text",{fill:G?"var(--primary-glow)":c,fontSize:"10",fontWeight:G?"bold":"normal",fontFamily:"var(--font-data)",children:["T3: ",d,"°C"]}),r.jsxs("text",{y:"12",fill:ce?"var(--primary-glow)":c,fontSize:"9",fontWeight:ce?"bold":"normal",opacity:ce?1:.8,fontFamily:"var(--font-data)",children:["P3: ",(T*14.5038).toFixed(1)," psi"]})]}),r.jsxs("g",{transform:"translate(490, 90)",className:D||ue?"active-inspection-node":"",children:[(D||ue)&&r.jsx("circle",{cx:"-12",cy:"6",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsxs("text",{fill:D?"var(--primary-glow)":a,fontSize:"10",fontWeight:D?"bold":"normal",fontFamily:"var(--font-data)",children:["T4: ",f,"°C"]}),r.jsxs("text",{y:"12",fill:ue?"var(--primary-glow)":a,fontSize:"9",fontWeight:ue?"bold":"normal",opacity:ue?1:.8,fontFamily:"var(--font-data)",children:["P4: ",(L*14.5038).toFixed(1)," psi"]})]}),r.jsxs("g",{transform:"translate(420, 280)",className:`${U?"schematic-alarm-node":""} ${H?"active-inspection-node":""}`,children:[r.jsx("rect",{x:"-35",y:"-12",width:"70",height:"24",rx:"2",fill:"rgba(0,0,0,0.8)",stroke:U?"var(--status-critical)":H?"var(--primary-glow)":y,strokeWidth:U||H?"2":"1"}),r.jsxs("text",{x:"0",y:"4",textAnchor:"middle",fill:U?"var(--status-critical)":H?"var(--primary-glow)":y,fontSize:"10",fontWeight:"bold",fontFamily:"var(--font-data)",children:[e.flow_rate," LPM"]}),r.jsx("line",{x1:"0",y1:"12",x2:"0",y2:"25",stroke:U?"var(--status-critical)":H?"var(--primary-glow)":y,strokeWidth:"1"}),r.jsx("circle",{cx:"0",cy:"35",r:"12",fill:"#0f172a",stroke:U?"var(--status-critical)":H?"var(--primary-glow)":y,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"38",textAnchor:"middle",fill:U?"var(--status-critical)":H?"var(--primary-glow)":y,fontSize:"7",fontWeight:"bold",fontFamily:"var(--font-header)",children:"FLOW"})]})]})},ph=({data:e,profile:t,isFlowing:n,pumpSpeed:s,themeColorMaps:l,activeAlarms:i={},activePoint:o=null})=>{const{coldColor:a,hotColor:c,primaryPipeColor:u,secondaryPipeColor:m,hexColor:g,pumpColor:h,tankColor:k,flowMeterColor:y,valveColor:v}=l,_=(o||"").toLowerCase(),p=_.includes("p1")||_.includes("supply_press"),d=_.includes("p2")||_.includes("return_press"),f=_.includes("p3"),S=_.includes("p4"),M=_.includes("t1")||_.includes("inlet_water_temp")||_.includes("inlet_temp"),T=_.includes("t2")||_.includes("outlet_water_temp")||_.includes("outlet_temp")||_.includes("return_temp"),L=_.includes("flow")||_.includes("f1"),b=_.includes("pump")||_.includes("speed"),Z=_.includes("level")||_.includes("tank"),P=e.inlet_water_temp??e.inlet_temp??0,U=e.outlet_water_temp??e.outlet_temp??0,$=e.flow_rate??0,re=e.p1_pressure??0,de=e.p2_pressure??0,ce=e.p3_pressure??0,ue=e.p4_pressure??0,le=e.coolant_level??45,A=e.ph_level??7.2,G=e.humidity??35,D=e.pump1_speed??(s||0),H=e.pump2_speed??(s>0?s-2:0),Y=e.pump3_speed??(s>0?s+1:0),R=e.fan_rack_a_temp_inlet??24.5,te=e.fan_rack_a_temp_outlet??28.2;return r.jsxs("svg",{viewBox:"0 0 640 440",className:"cdu-svg",children:[r.jsxs("g",{transform:"translate(290, 70)",children:[r.jsx("rect",{x:"0",y:"0",width:"60",height:"260",fill:g,opacity:"0.06",stroke:g,strokeWidth:"1.5",rx:"4"}),r.jsx("path",{d:"M 0 30 L 60 50 M 0 70 L 60 90 M 0 110 L 60 130 M 0 150 L 60 170 M 0 190 L 60 210 M 0 230 L 60 250",stroke:g,strokeWidth:"0.5",opacity:"0.35"}),r.jsx("text",{x:"30",y:"130",fill:g,fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",dominantBaseline:"central",transform:"rotate(-90 30 130)",children:"300kW_HEX_DUAL_CORE"})]}),r.jsx("text",{x:"100",y:"45",fill:"var(--text-muted)",fontSize:"10",fontWeight:"bold",fontFamily:"var(--font-header)",children:"PRIMARY_FACILITY_LOOP"}),r.jsx("text",{x:"540",y:"45",fill:"var(--text-muted)",fontSize:"10",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"end",children:"SECONDARY_IT_LOOP (300kW)"}),r.jsx("path",{d:"M 45 290 H 300 V 200",fill:"none",stroke:u,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 45 290 H 300 V 200",fill:"none",stroke:a,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 50 290 L 35 295 L 35 285 Z",fill:a}),r.jsx("path",{d:"M 300 200 V 110 H 45",fill:"none",stroke:u,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 300 200 V 110 H 45",fill:"none",stroke:c,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 35 110 L 50 115 L 50 105 Z",fill:c}),r.jsxs("g",{transform:"translate(110, 290)",className:L?"active-inspection-node":"",children:[L&&r.jsx("circle",{cx:"-22",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsx("circle",{cx:"0",cy:"0",r:"14",fill:"#0f172a",stroke:L?"var(--primary-glow)":y,strokeWidth:L?"2.5":"1.5"}),r.jsx("path",{d:"M -7 -4 L 7 4 M -7 4 L 7 -4",stroke:L?"var(--primary-glow)":y,strokeWidth:"1",opacity:"0.8"}),r.jsx("rect",{x:"-18",y:"16",width:"36",height:"13",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"23",fill:L?"var(--primary-glow)":y,fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:["F1:",Number($).toFixed(1),"LPM"]})]}),r.jsxs("g",{transform:"translate(190, 200)",children:[r.jsx("path",{d:"M -10 -15 L 10 15 L -10 15 L 10 -15 Z",fill:"#1e293b",stroke:v,strokeWidth:"1.5"}),r.jsx("line",{x1:"0",y1:"-15",x2:"0",y2:"-20",stroke:v,strokeWidth:"1.5"}),r.jsx("line",{x1:"-5",y1:"-20",x2:"5",y2:"-20",stroke:v,strokeWidth:"1.5"}),r.jsx("text",{x:"14",y:"3",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"BYPASS"})]}),r.jsx("path",{d:"M 590 290 H 340 V 200",fill:"none",stroke:m,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 590 290 H 340 V 200",fill:"none",stroke:c,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 580 290 L 595 295 L 595 285 Z",fill:c}),r.jsx("path",{d:"M 340 200 V 110 H 590",fill:"none",stroke:m,strokeWidth:"8",opacity:"0.2"}),r.jsx("path",{d:"M 340 200 V 110 H 590",fill:"none",stroke:a,strokeWidth:"2",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 595 110 L 580 115 L 580 105 Z",fill:a}),r.jsxs("g",{transform:"translate(420, 290)",className:b?"active-inspection-node":"",children:[b&&r.jsx("circle",{cx:"-85",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsxs("g",{transform:"translate(-50, 0)",children:[r.jsx("circle",{cx:"0",cy:"0",r:"15",fill:"#0f172a",stroke:b?"var(--primary-glow)":h,strokeWidth:b?"2.5":"1.5"}),r.jsx("g",{className:D>0?"pump-spin":"",children:r.jsx("path",{d:"M -8 0 A 8 8 0 0 1 8 0 Z",fill:b?"var(--primary-glow)":h,opacity:"0.8"})}),r.jsx("rect",{x:"-18",y:"18",width:"36",height:"12",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"24",fill:b?"var(--primary-glow)":h,fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:["P1:",Math.round(D),"%"]})]}),r.jsxs("g",{transform:"translate(0, 0)",children:[r.jsx("circle",{cx:"0",cy:"0",r:"15",fill:"#0f172a",stroke:b?"var(--primary-glow)":h,strokeWidth:b?"2.5":"1.5"}),r.jsx("g",{className:H>0?"pump-spin":"",children:r.jsx("path",{d:"M -8 0 A 8 8 0 0 1 8 0 Z",fill:b?"var(--primary-glow)":h,opacity:"0.8"})}),r.jsx("rect",{x:"-18",y:"18",width:"36",height:"12",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"24",fill:b?"var(--primary-glow)":h,fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:["P2:",Math.round(H),"%"]})]}),r.jsxs("g",{transform:"translate(50, 0)",children:[r.jsx("circle",{cx:"0",cy:"0",r:"15",fill:"#0f172a",stroke:b?"var(--primary-glow)":h,strokeWidth:b?"2.5":"1.5"}),r.jsx("g",{className:Y>0?"pump-spin":"",children:r.jsx("path",{d:"M -8 0 A 8 8 0 0 1 8 0 Z",fill:b?"var(--primary-glow)":h,opacity:"0.8"})}),r.jsx("rect",{x:"-18",y:"18",width:"36",height:"12",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"24",fill:b?"var(--primary-glow)":h,fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:["P3:",Math.round(Y),"%"]})]}),r.jsx("text",{x:"0",y:"-22",fill:b?"var(--primary-glow)":"var(--text-muted)",fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",children:"TRIPLE_REDUNDANT_PUMP_RACK"})]}),r.jsxs("g",{transform:"translate(520, 150)",className:Z?"active-inspection-node":"",children:[Z&&r.jsx("circle",{cx:"-15",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsx("rect",{x:"0",y:"0",width:"36",height:"70",rx:"3",fill:"#0f172a",stroke:Z?"var(--primary-glow)":k,strokeWidth:Z?"2.5":"1.5"}),r.jsx("rect",{x:"3",y:70-Math.min(Math.max(le,10),100)*.6,width:"30",height:Math.min(Math.max(le,10),100)*.6,fill:k,opacity:"0.3",rx:"1"}),r.jsx("rect",{x:"-35",y:"8",width:"30",height:"12",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"-20",y:"14",fill:k,fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:["L1:",Number(le).toFixed(0),"cm"]}),r.jsx("rect",{x:"-35",y:"26",width:"30",height:"12",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"-20",y:"32",fill:"#38bdf8",fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:["pH:",Number(A).toFixed(1)]}),r.jsx("rect",{x:"-35",y:"44",width:"30",height:"12",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"-20",y:"50",fill:"#a7f3d0",fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:["H1:",Number(G).toFixed(0),"%"]}),r.jsx("text",{x:"18",y:"78",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",textAnchor:"middle",children:"EXP_TANK"})]}),r.jsxs("g",{transform:"translate(130, 360)",children:[r.jsx("rect",{x:"0",y:"0",width:"120",height:"40",fill:"rgba(15,23,42,0.6)",stroke:"rgba(255,255,255,0.1)",rx:"4"}),r.jsx("text",{x:"60",y:"12",fill:"var(--text-muted)",fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",children:"FAN_RACK_A (8x FANS)"}),r.jsxs("text",{x:"25",y:"28",fill:"#4ade80",fontSize:"7",fontFamily:"var(--font-data)",children:["T_in:",R,"°C"]}),r.jsxs("text",{x:"75",y:"28",fill:"#f87171",fontSize:"7",fontFamily:"var(--font-data)",children:["T_out:",te,"°C"]})]}),r.jsxs("g",{transform:"translate(380, 380)",children:[r.jsx("circle",{cx:"0",cy:"0",r:"5",fill:"none",stroke:"#f43f5e",strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"0",r:"2",fill:"#f43f5e"}),r.jsx("text",{x:"10",y:"3",fill:"#f43f5e",fontSize:"7",fontFamily:"var(--font-header)",children:"LD1_NORMAL"})]}),r.jsxs("g",{transform:"translate(75, 290)",className:M?"active-inspection-node":"",children:[M&&r.jsx("circle",{cx:"-18",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsx("circle",{cx:"0",cy:"0",r:"10",fill:"#0f172a",stroke:M?"var(--primary-glow)":a,strokeWidth:M?"2.5":"1.5"}),r.jsx("text",{x:"0",y:"0",fill:M?"var(--primary-glow)":a,fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",dominantBaseline:"central",children:"T1"}),r.jsx("rect",{x:"-18",y:"-22",width:"36",height:"13",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"-15",fill:M?"var(--primary-glow)":a,fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:[Number(P).toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(75, 110)",className:T?"active-inspection-node":"",children:[T&&r.jsx("circle",{cx:"-18",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsx("circle",{cx:"0",cy:"0",r:"10",fill:"#0f172a",stroke:T?"var(--primary-glow)":c,strokeWidth:T?"2.5":"1.5"}),r.jsx("text",{x:"0",y:"0",fill:T?"var(--primary-glow)":c,fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",dominantBaseline:"central",children:"T2"}),r.jsx("rect",{x:"-18",y:"-22",width:"36",height:"13",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"-15",fill:T?"var(--primary-glow)":c,fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:[Number(U).toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(230, 290)",className:p?"active-inspection-node":"",children:[p&&r.jsx("circle",{cx:"-18",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsx("circle",{cx:"0",cy:"0",r:"10",fill:"#0f172a",stroke:p?"var(--primary-glow)":"var(--secondary-glow)",strokeWidth:p?"2.5":"1.5"}),r.jsx("text",{x:"0",y:"0",fill:p?"var(--primary-glow)":"var(--secondary-glow)",fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",dominantBaseline:"central",children:"P1"}),r.jsx("rect",{x:"-18",y:"-22",width:"36",height:"13",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"-15",fill:p?"var(--primary-glow)":"var(--secondary-glow)",fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:[Number(re).toFixed(1),"bar"]})]}),r.jsxs("g",{transform:"translate(230, 110)",className:d?"active-inspection-node":"",children:[d&&r.jsx("circle",{cx:"-18",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsx("circle",{cx:"0",cy:"0",r:"10",fill:"#0f172a",stroke:d?"var(--primary-glow)":"var(--secondary-glow)",strokeWidth:d?"2.5":"1.5"}),r.jsx("text",{x:"0",y:"0",fill:d?"var(--primary-glow)":"var(--secondary-glow)",fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",dominantBaseline:"central",children:"P2"}),r.jsx("rect",{x:"-18",y:"-22",width:"36",height:"13",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"-15",fill:d?"var(--primary-glow)":"var(--secondary-glow)",fontSize:"7",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:[Number(de).toFixed(1),"bar"]})]}),r.jsxs("g",{transform:"translate(350, 290)",className:f?"active-inspection-node":"",children:[f&&r.jsx("circle",{cx:"-18",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsx("circle",{cx:"0",cy:"0",r:"9",fill:"#0f172a",stroke:f?"var(--primary-glow)":"#cbd5e1",strokeWidth:f?"2.5":"1"}),r.jsx("text",{x:"0",y:"0",fill:f?"var(--primary-glow)":"#cbd5e1",fontSize:f?"7.5":"7",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",dominantBaseline:"central",children:"P3"}),r.jsx("rect",{x:"-16",y:"-20",width:"32",height:"12",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"-14",fill:f?"var(--primary-glow)":"#cbd5e1",fontSize:"6.5",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:[Number(ce).toFixed(1),"bar"]})]}),r.jsxs("g",{transform:"translate(500, 290)",className:S?"active-inspection-node":"",children:[S&&r.jsx("circle",{cx:"-18",cy:"0",r:"4",fill:"var(--primary-glow)",className:"inspection-dot-pulse"}),r.jsx("circle",{cx:"0",cy:"0",r:"9",fill:"#0f172a",stroke:S?"var(--primary-glow)":"#cbd5e1",strokeWidth:S?"2.5":"1"}),r.jsx("text",{x:"0",y:"0",fill:S?"var(--primary-glow)":"#cbd5e1",fontSize:S?"7.5":"7",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",dominantBaseline:"central",children:"P4"}),r.jsx("rect",{x:"-16",y:"-20",width:"32",height:"12",fill:"#0f172a",rx:"2",stroke:"rgba(255,255,255,0.1)"}),r.jsxs("text",{x:"0",y:"-14",fill:S?"var(--primary-glow)":"#cbd5e1",fontSize:"6.5",fontFamily:"var(--font-data)",textAnchor:"middle",dominantBaseline:"central",children:[Number(ue).toFixed(1),"bar"]})]})]})},hh=({data:e,profile:t,isFlowing:n,pumpSpeed:s,themeColorMaps:l})=>{const{coldColor:i,hotColor:o,primaryPipeColor:a,secondaryPipeColor:c,hexColor:u,pumpColor:m,tankColor:g,flowMeterColor:h,valveColor:k}=l,y=e.inlet_temp||0,v=e.facility_return_temp||e.outlet_temp||0,_=e.it_return_temp||e.outlet_temp||0,p=e.outlet_temp||0,d=e.p1_pressure||0,f=e.p2_pressure||0,S=e.p3_pressure||0,M=e.p4_pressure||0,T=7.32+Math.sin(Date.now()/6e4)*.04,L=117.8+Math.cos(Date.now()/45e3)*1.8,b=244+Math.sin(Date.now()/5e4)*4,Z=.35+Math.cos(Date.now()/35e3)*.03;return r.jsxs("svg",{viewBox:"0 0 850 500",className:"cdu-svg",children:[r.jsx("defs",{children:r.jsxs("filter",{id:"glow-effect",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[r.jsx("feGaussianBlur",{stdDeviation:"2",result:"blur"}),r.jsxs("feMerge",{children:[r.jsx("feMergeNode",{in:"blur"}),r.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),r.jsx("rect",{x:"50",y:"45",width:"280",height:"260",fill:"none",stroke:"rgba(0, 242, 255, 0.15)",strokeWidth:"1",strokeDasharray:"3 3"}),r.jsx("text",{x:"60",y:"65",fill:"var(--text-muted)",fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",children:"PRIMARY_FACILITY"}),r.jsx("rect",{x:"390",y:"45",width:"410",height:"260",fill:"none",stroke:"rgba(188, 19, 254, 0.15)",strokeWidth:"1",strokeDasharray:"3 3"}),r.jsx("text",{x:"790",y:"65",fill:"var(--text-muted)",fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"end",children:"SECONDARY_IT_SYSTEM"}),r.jsx("rect",{x:"10",y:"315",width:"370",height:"175",fill:"none",stroke:"rgba(255, 255, 255, 0.1)",strokeWidth:"1",strokeDasharray:"4 2"}),r.jsx("text",{x:"20",y:"335",fill:"var(--text-muted)",fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",children:"FILL_AND_DRAIN_SYSTEM"}),r.jsx("path",{d:"M 50 100 H 330",fill:"none",stroke:a,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 50 100 H 330",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 55 100 L 45 95 V 105 Z",fill:i}),r.jsx("path",{d:"M 330 250 H 50",fill:"none",stroke:a,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 330 250 H 50",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 45 250 L 55 245 V 255 Z",fill:o}),r.jsx("path",{d:"M 800 250 H 390",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 800 250 H 390",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 795 250 L 805 245 V 255 Z",fill:o}),r.jsx("path",{d:"M 390 100 H 800",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 390 100 H 800",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 805 100 L 795 95 V 105 Z",fill:i}),r.jsxs("g",{transform:"translate(345, 80)",children:[r.jsx("rect",{width:"35",height:"195",fill:u,opacity:"0.08",stroke:u,strokeWidth:"2",filter:"url(#glow-effect)"}),r.jsx("path",{d:"M 0 25 L 35 40 M 0 60 L 35 75 M 0 95 L 35 110 M 0 130 L 35 145 M 0 165 L 35 180",stroke:u,strokeWidth:"1",opacity:"0.4"}),r.jsx("text",{x:"17.5",y:"97",fill:u,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",transform:"rotate(-90 17.5 97)",children:"BRAZED_PLATE_HEX"})]}),r.jsx("path",{d:"M 60 450 H 345",fill:"none",stroke:"rgba(255,255,255,0.05)",strokeWidth:"6"}),r.jsx("path",{d:"M 60 450 H 345",fill:"none",stroke:i,strokeWidth:"1.5",opacity:"0.5"}),r.jsx("path",{d:"M 60 380 H 220",fill:"none",stroke:"rgba(255,255,255,0.05)",strokeWidth:"6"}),r.jsx("path",{d:"M 60 380 H 220",fill:"none",stroke:i,strokeWidth:"1.5",opacity:"0.5"}),r.jsx("path",{d:"M 500 100 V 200 H 560 V 100",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 500 100 V 200 H 560 V 100",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsxs("g",{className:"pump-unit",transform:"translate(530, 100)",children:[r.jsx("circle",{r:"14",fill:"#0f172a",stroke:m,strokeWidth:"1.5",filter:"url(#glow-effect)"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -9 0 L 9 0 M 0 -9 L 0 9",stroke:m,strokeWidth:"1.8"})}),r.jsx("text",{x:"0",y:"-18",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"PUMP_1"})]}),r.jsxs("g",{className:"pump-unit",transform:"translate(530, 160)",children:[r.jsx("circle",{r:"14",fill:"#0f172a",stroke:m,strokeWidth:"1.5",filter:"url(#glow-effect)"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -9 0 L 9 0 M 0 -9 L 0 9",stroke:m,strokeWidth:"1.8"})}),r.jsx("text",{x:"0",y:"24",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"PUMP_2"})]}),r.jsxs("g",{transform:"translate(220, 360)",children:[r.jsx("rect",{width:"90",height:"60",rx:"4",fill:"rgba(15, 23, 42, 0.95)",stroke:g,strokeWidth:"1.8",filter:"url(#glow-effect)"}),r.jsx("rect",{x:"2",y:"25",width:"86",height:"32",fill:i,opacity:"0.1"}),r.jsx("text",{x:"45",y:"16",fill:g,fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",children:"WATER_TANK"})]}),r.jsxs("g",{transform:"translate(90, 75)",children:[r.jsx("text",{fill:"var(--text-muted)",fontSize:"6.5",fontFamily:"var(--font-header)",children:"P1/P2_IN"}),r.jsxs("text",{y:"10",fill:i,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(d*14.5038).toFixed(1)," psi"]}),r.jsxs("text",{y:"20",fill:i,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[y.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(90, 225)",children:[r.jsx("text",{fill:"var(--text-muted)",fontSize:"6.5",fontFamily:"var(--font-header)",children:"P3/P4_OUT"}),r.jsxs("text",{y:"10",fill:o,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(f*14.5038).toFixed(1)," psi"]}),r.jsxs("text",{y:"20",fill:o,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[v.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(730, 225)",children:[r.jsx("text",{fill:"var(--text-muted)",fontSize:"6.5",fontFamily:"var(--font-header)",children:"P5/P6_IN"}),r.jsxs("text",{y:"10",fill:o,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(S*14.5038).toFixed(1)," psi"]}),r.jsxs("text",{y:"20",fill:o,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[_.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(730, 75)",children:[r.jsx("text",{fill:"var(--text-muted)",fontSize:"6.5",fontFamily:"var(--font-header)",children:"P7/P8_OUT"}),r.jsxs("text",{y:"10",fill:i,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(M*14.5038).toFixed(1)," psi"]}),r.jsxs("text",{y:"20",fill:i,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[p.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(480, 50)",children:[r.jsx("rect",{x:"-10",y:"-8",width:"180",height:"28",rx:"2",fill:"rgba(15,23,42,0.95)",stroke:h,strokeWidth:"1"}),r.jsxs("text",{x:"0",y:"8",fill:"var(--text-main)",fontSize:"7.5",fontFamily:"var(--font-data)",children:["pH: ",r.jsx("tspan",{fill:h,children:T.toFixed(2)})]}),r.jsxs("text",{x:"40",y:"8",fill:"var(--text-main)",fontSize:"7.5",fontFamily:"var(--font-data)",children:["EC: ",r.jsx("tspan",{fill:h,children:L.toFixed(0)})]}),r.jsxs("text",{x:"80",y:"8",fill:"var(--text-main)",fontSize:"7.5",fontFamily:"var(--font-data)",children:["ORP: ",r.jsx("tspan",{fill:h,children:b.toFixed(0)})]}),r.jsxs("text",{x:"120",y:"8",fill:"var(--text-main)",fontSize:"7.5",fontFamily:"var(--font-data)",children:["TURB: ",r.jsx("tspan",{fill:h,children:Z.toFixed(2)})]}),r.jsx("text",{x:"0",y:"16",fill:"var(--text-muted)",fontSize:"6",fontFamily:"var(--font-header)",children:"COOLANT_QUALITY_GRID"})]}),r.jsxs("g",{transform:"translate(260, 250)",children:[r.jsx("circle",{cx:"0",cy:"0",r:"10",fill:"#0f172a",stroke:h,strokeWidth:"1.2"}),r.jsx("rect",{x:"15",y:"-10",width:"55",height:"20",rx:"2",fill:"rgba(15,23,42,0.95)",stroke:h,strokeWidth:"0.8"}),r.jsxs("text",{x:"42.5",y:"3",textAnchor:"middle",fill:h,fontSize:"8.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[e.flow_rate," LPM"]}),r.jsx("text",{x:"0",y:"18",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"6.5",fontFamily:"var(--font-header)",children:"FLOW_F1"})]})]})},mh=({data:e,profile:t,isFlowing:n,pumpSpeed:s,themeColorMaps:l})=>{const{coldColor:i,hotColor:o,primaryPipeColor:a,secondaryPipeColor:c,hexColor:u,pumpColor:m,tankColor:g,flowMeterColor:h,valveColor:k}=l,y=e.inlet_temp||0,v=e.outlet_temp||0,_=e.flow_rate||0,p=e.p1_pressure||0,d=e.p2_pressure||0,f=e.p3_pressure||0,S=e.p4_pressure||0;return r.jsxs("svg",{viewBox:"0 0 650 420",className:"cdu-svg",children:[r.jsx("defs",{children:r.jsxs("filter",{id:"glow-effect",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[r.jsx("feGaussianBlur",{stdDeviation:"2",result:"blur"}),r.jsxs("feMerge",{children:[r.jsx("feMergeNode",{in:"blur"}),r.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),r.jsxs("g",{transform:"translate(100, 130)",children:[r.jsx("rect",{width:"130",height:"180",rx:"8",fill:"rgba(15, 23, 42, 0.85)",stroke:g,strokeWidth:"2",filter:"url(#glow-effect)"}),r.jsx("rect",{x:"5",y:"5",width:"120",height:"170",rx:"4",fill:"none",stroke:"rgba(255,255,255,0.05)",strokeWidth:"1"}),r.jsx("circle",{cx:"65",cy:"90",r:"25",fill:"none",stroke:g,strokeWidth:"1",strokeDasharray:"3 2"}),r.jsx("g",{className:n?"fan-spin":"",style:{transformOrigin:"65px 90px"},children:r.jsx("path",{d:"M 65 65 V 115 M 40 90 H 90 M 47 72 L 83 108 M 47 108 L 83 72",stroke:g,strokeWidth:"1.5"})}),r.jsx("text",{x:"65",y:"30",fill:g,fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",children:"VACUUM_CHAMBER"})]}),r.jsxs("g",{transform:"translate(480, 100)",children:[r.jsx("rect",{x:"0",y:"30",width:"80",height:"210",rx:"10",fill:"none",stroke:u,strokeWidth:"2",filter:"url(#glow-effect)"}),r.jsx("path",{d:"M 0 50 C 0 10, 80 10, 80 50",fill:"rgba(15, 23, 42, 0.95)",stroke:u,strokeWidth:"2"}),r.jsx("rect",{x:"25",y:"10",width:"30",height:"20",fill:"none",stroke:u,strokeWidth:"1.5"}),r.jsx("text",{x:"40",y:"120",fill:u,fontSize:"10",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",transform:"rotate(-90 40 120)",children:"NITROGEN_N2"})]}),r.jsx("path",{d:"M 165 310 V 360 H 300",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 165 310 V 360 H 300",fill:"none",stroke:i,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 480 180 H 300",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 480 180 H 300",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsx("path",{d:"M 300 180 V 220 H 230",fill:"none",stroke:c,strokeWidth:"6",opacity:"0.3"}),r.jsx("path",{d:"M 300 180 V 220 H 230",fill:"none",stroke:o,strokeWidth:"1.8",className:n?"flow-fwd":""}),r.jsxs("g",{transform:"translate(330, 360)",children:[r.jsx("circle",{r:"16",fill:"#0f172a",stroke:m,strokeWidth:"1.5",filter:"url(#glow-effect)"}),r.jsx("g",{className:n?"pump-spin":"",style:{transformOrigin:"0 0"},children:r.jsx("path",{d:"M -10 0 L 10 0 M 0 -10 L 0 10",stroke:m,strokeWidth:"1.8"})}),r.jsx("text",{x:"0",y:"24",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"VAC_PUMP"})]}),r.jsxs("g",{transform:"translate(300, 180)",children:[r.jsx("path",{d:"M -8 -8 L 8 8 L -8 8 L 8 -8 Z",fill:"#0f172a",stroke:k,strokeWidth:"1.5"}),r.jsx("line",{x1:"0",y1:"-8",x2:"0",y2:"-15",stroke:k,strokeWidth:"1.5"}),r.jsx("circle",{cx:"0",cy:"-17",r:"2",fill:k}),r.jsx("text",{x:"0",y:"-22",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"N2_REGULATOR"})]}),r.jsxs("g",{transform:"translate(230, 220)",children:[r.jsx("path",{d:"M -8 -8 L 8 8 L -8 8 L 8 -8 Z",fill:"#0f172a",stroke:k,strokeWidth:"1.5"}),r.jsx("text",{x:"0",y:"-12",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"ISO_V1"})]}),r.jsxs("g",{transform:"translate(100, 75)",children:[r.jsx("rect",{x:"-10",y:"-15",width:"120",height:"38",rx:"2",fill:"rgba(15,23,42,0.9)",stroke:g,strokeWidth:"1"}),r.jsx("text",{x:"50",y:"-4",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7.5",fontWeight:"bold",fontFamily:"var(--font-header)",children:"CHAMBER_STATUS"}),r.jsxs("text",{x:"10",y:"14",fill:"var(--text-main)",fontSize:"10",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(p*14.5038).toFixed(1)," psi"]}),r.jsxs("text",{x:"100",y:"14",textAnchor:"end",fill:g,fontSize:"10",fontWeight:"bold",fontFamily:"var(--font-data)",children:[y.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(470, 70)",children:[r.jsx("text",{fill:"var(--text-muted)",fontSize:"7",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"end",children:"N2_INLET_LINE"}),r.jsxs("text",{y:"12",fill:o,fontSize:"9.5",fontWeight:"bold",fontFamily:"var(--font-data)",textAnchor:"end",children:["P3: ",(f*14.5038).toFixed(1)," psi"]}),r.jsxs("text",{y:"24",fill:o,fontSize:"9",fontFamily:"var(--font-data)",textAnchor:"end",children:["T_GAS: ",v.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(340, 130)",children:[r.jsx("rect",{x:"-35",y:"-12",width:"70",height:"24",rx:"2",fill:"rgba(15,23,42,0.95)",stroke:h,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-16",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"TARGET_P2"}),r.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:h,fontSize:"9.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(d*14.5038).toFixed(1)," psi"]})]}),r.jsxs("g",{transform:"translate(345, 235)",children:[r.jsx("rect",{x:"-35",y:"-12",width:"70",height:"24",rx:"2",fill:"rgba(15,23,42,0.95)",stroke:h,strokeWidth:"1"}),r.jsx("text",{x:"0",y:"-16",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"REG_OUTLET_P4"}),r.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:h,fontSize:"9.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[(S*14.5038).toFixed(1)," psi"]})]}),r.jsxs("g",{transform:"translate(300, 290)",children:[r.jsx("rect",{x:"-40",y:"-12",width:"80",height:"24",rx:"2",fill:"rgba(15,23,42,0.9)",stroke:h,strokeWidth:"1"}),r.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:h,fontSize:"9.5",fontWeight:"bold",fontFamily:"var(--font-data)",children:[_.toFixed(1)," LPM"]}),r.jsx("text",{x:"0",y:"-17",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"7",fontFamily:"var(--font-header)",children:"N2_FLOW_RATE"})]})]})},xh=({data:e={}})=>{const t=e.cpu_1_temperature??e.cpu1_temp??42.5,n=e.cpu_2_temperature??e.cpu2_temp??44,s=e.front_panel_intake_temperature??e.intake_temp??21,l=e.fan_bay_1_exhaust_temperature??e.exhaust_temp??38.5,i=e.cpu_1_fan_speed??e.chassis_fan_1??65,o=e.cpu_2_fan_speed??e.chassis_fan_2??68,a=e.dimm_1_temperature??36.2,c=e.dimm_2_temperature??37.1,u=e.power_supply_1_input_power??240,m=e.power_supply_1_input_voltage??208,g=e.power_supply_2_input_power??235,h=e.power_reading_for_the_chassis??u+g;return r.jsxs("svg",{viewBox:"0 0 620 400",className:"cdu-svg",children:[r.jsxs("defs",{children:[r.jsxs("linearGradient",{id:"airflowGrad",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[r.jsx("stop",{offset:"0%",stopColor:"#00f2ff",stopOpacity:"0.15"}),r.jsx("stop",{offset:"50%",stopColor:"#818cf8",stopOpacity:"0.08"}),r.jsx("stop",{offset:"100%",stopColor:"#ff3131",stopOpacity:"0.2"})]}),r.jsxs("linearGradient",{id:"pcbGrad",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[r.jsx("stop",{offset:"0%",stopColor:"#0f172a"}),r.jsx("stop",{offset:"100%",stopColor:"#090d16"})]}),r.jsxs("pattern",{id:"gridPattern",width:"20",height:"20",patternUnits:"userSpaceOnUse",children:[r.jsx("line",{x1:"0",y1:"0",x2:"20",y2:"0",stroke:"rgba(255,255,255,0.03)",strokeWidth:"1"}),r.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"20",stroke:"rgba(255,255,255,0.03)",strokeWidth:"1"})]})]}),r.jsx("rect",{x:"20",y:"30",width:"580",height:"340",rx:"6",fill:"url(#pcbGrad)",stroke:"#334155",strokeWidth:"2"}),r.jsx("rect",{x:"20",y:"30",width:"580",height:"340",fill:"url(#gridPattern)"}),r.jsx("rect",{x:"20",y:"30",width:"30",height:"340",fill:"#1e293b",stroke:"#475569",strokeWidth:"1"}),r.jsx("text",{x:"35",y:"200",fill:"var(--text-muted)",fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",transform:"rotate(-90 35 200)",children:"FRONT BEZEL / AIR INTAKE"}),r.jsx("rect",{x:"570",y:"30",width:"30",height:"340",fill:"#1e293b",stroke:"#475569",strokeWidth:"1"}),r.jsx("text",{x:"585",y:"200",fill:"var(--text-muted)",fontSize:"9",fontWeight:"bold",fontFamily:"var(--font-header)",textAnchor:"middle",transform:"rotate(90 585 200)",children:"REAR EXHAUST / IO"}),r.jsx("rect",{x:"50",y:"45",width:"520",height:"310",fill:"url(#airflowGrad)",rx:"4"}),r.jsxs("g",{opacity:"0.35",stroke:"#00f2ff",strokeWidth:"1.5",fill:"none",children:[r.jsx("path",{d:"M 60 70 H 120 M 115 66 L 122 70 L 115 74"}),r.jsx("path",{d:"M 60 200 H 120 M 115 196 L 122 200 L 115 204"}),r.jsx("path",{d:"M 60 330 H 120 M 115 326 L 122 330 L 115 334"})]}),r.jsxs("g",{opacity:"0.35",stroke:"#ff3131",strokeWidth:"1.5",fill:"none",children:[r.jsx("path",{d:"M 500 70 H 560 M 555 66 L 562 70 L 555 74"}),r.jsx("path",{d:"M 500 200 H 560 M 555 196 L 562 200 L 555 204"}),r.jsx("path",{d:"M 500 330 H 560 M 555 326 L 562 330 L 555 334"})]}),r.jsxs("g",{transform:"translate(60, 45)",children:[r.jsx("rect",{width:"85",height:"42",rx:"4",fill:"#0f172a",stroke:"#00f2ff",strokeWidth:"1"}),r.jsx("text",{x:"8",y:"16",fill:"var(--text-muted)",fontSize:"8",fontWeight:"bold",children:"AIR INTAKE"}),r.jsxs("text",{x:"8",y:"32",fill:"#00f2ff",fontSize:"13",fontWeight:"bold",fontFamily:"var(--font-mono)",children:[s.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(160, 55)",children:[r.jsx("rect",{x:"0",y:"0",width:"55",height:"290",rx:"4",fill:"#111827",stroke:"#475569",strokeWidth:"1"}),r.jsx("text",{x:"27",y:"20",fill:"var(--text-muted)",fontSize:"8",fontWeight:"bold",textAnchor:"middle",children:"FAN WALL"}),r.jsxs("g",{transform:"translate(8, 35)",children:[r.jsx("rect",{width:"38",height:"48",rx:"3",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1"}),r.jsx("circle",{cx:"19",cy:"24",r:"14",fill:"#0f172a",stroke:"#60a5fa",strokeWidth:"1.5",strokeDasharray:"3 2"}),r.jsxs("text",{x:"19",y:"44",fill:"#93c5fd",fontSize:"7",textAnchor:"middle",children:[i,"%"]}),r.jsx("text",{x:"19",y:"14",fill:"var(--text-muted)",fontSize:"6",textAnchor:"middle",children:"FAN 1"})]}),r.jsxs("g",{transform:"translate(8, 95)",children:[r.jsx("rect",{width:"38",height:"48",rx:"3",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1"}),r.jsx("circle",{cx:"19",cy:"24",r:"14",fill:"#0f172a",stroke:"#60a5fa",strokeWidth:"1.5",strokeDasharray:"3 2"}),r.jsxs("text",{x:"19",y:"44",fill:"#93c5fd",fontSize:"7",textAnchor:"middle",children:[o,"%"]}),r.jsx("text",{x:"19",y:"14",fill:"var(--text-muted)",fontSize:"6",textAnchor:"middle",children:"FAN 2"})]}),r.jsxs("g",{transform:"translate(8, 155)",children:[r.jsx("rect",{width:"38",height:"48",rx:"3",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1"}),r.jsx("circle",{cx:"19",cy:"24",r:"14",fill:"#0f172a",stroke:"#60a5fa",strokeWidth:"1.5",strokeDasharray:"3 2"}),r.jsxs("text",{x:"19",y:"44",fill:"#93c5fd",fontSize:"7",textAnchor:"middle",children:[i,"%"]}),r.jsx("text",{x:"19",y:"14",fill:"var(--text-muted)",fontSize:"6",textAnchor:"middle",children:"FAN 3"})]}),r.jsxs("g",{transform:"translate(8, 215)",children:[r.jsx("rect",{width:"38",height:"48",rx:"3",fill:"#1e293b",stroke:"#3b82f6",strokeWidth:"1"}),r.jsx("circle",{cx:"19",cy:"24",r:"14",fill:"#0f172a",stroke:"#60a5fa",strokeWidth:"1.5",strokeDasharray:"3 2"}),r.jsxs("text",{x:"19",y:"44",fill:"#93c5fd",fontSize:"7",textAnchor:"middle",children:[o,"%"]}),r.jsx("text",{x:"19",y:"14",fill:"var(--text-muted)",fontSize:"6",textAnchor:"middle",children:"FAN 4"})]})]}),r.jsxs("g",{transform:"translate(245, 65)",children:[r.jsx("rect",{x:"0",y:"0",width:"85",height:"85",rx:"5",fill:"#1e293b",stroke:t>75?"#ef4444":"#ffde59",strokeWidth:"1.5"}),r.jsx("rect",{x:"8",y:"8",width:"69",height:"69",fill:"#0f172a",stroke:"#ffde59",strokeWidth:"0.5",strokeDasharray:"4 2"}),r.jsx("text",{x:"42",y:"32",fill:"#ffde59",fontSize:"9",fontWeight:"bold",textAnchor:"middle",children:"CPU 1"}),r.jsxs("text",{x:"42",y:"52",fill:t>75?"#ef4444":"#ffffff",fontSize:"13",fontWeight:"bold",fontFamily:"var(--font-mono)",textAnchor:"middle",children:[t.toFixed(1),"°C"]}),r.jsx("text",{x:"42",y:"68",fill:"var(--text-muted)",fontSize:"7",textAnchor:"middle",children:"TDP LIMIT: 250W"}),r.jsxs("g",{transform:"translate(95, 5)",children:[r.jsx("rect",{x:"0",y:"0",width:"8",height:"75",rx:"2",fill:"#065f46",stroke:"#10b981",strokeWidth:"1"}),r.jsx("rect",{x:"14",y:"0",width:"8",height:"75",rx:"2",fill:"#065f46",stroke:"#10b981",strokeWidth:"1"}),r.jsx("text",{x:"11",y:"86",fill:"#10b981",fontSize:"7",textAnchor:"middle",children:"DIMM 1/2"}),r.jsxs("text",{x:"11",y:"96",fill:"var(--text-muted)",fontSize:"7",textAnchor:"middle",children:[a.toFixed(1),"°C"]})]})]}),r.jsxs("g",{transform:"translate(245, 185)",children:[r.jsx("rect",{x:"0",y:"0",width:"85",height:"85",rx:"5",fill:"#1e293b",stroke:n>75?"#ef4444":"#ffde59",strokeWidth:"1.5"}),r.jsx("rect",{x:"8",y:"8",width:"69",height:"69",fill:"#0f172a",stroke:"#ffde59",strokeWidth:"0.5",strokeDasharray:"4 2"}),r.jsx("text",{x:"42",y:"32",fill:"#ffde59",fontSize:"9",fontWeight:"bold",textAnchor:"middle",children:"CPU 2"}),r.jsxs("text",{x:"42",y:"52",fill:n>75?"#ef4444":"#ffffff",fontSize:"13",fontWeight:"bold",fontFamily:"var(--font-mono)",textAnchor:"middle",children:[n.toFixed(1),"°C"]}),r.jsx("text",{x:"42",y:"68",fill:"var(--text-muted)",fontSize:"7",textAnchor:"middle",children:"TDP LIMIT: 250W"}),r.jsxs("g",{transform:"translate(95, 5)",children:[r.jsx("rect",{x:"0",y:"0",width:"8",height:"75",rx:"2",fill:"#065f46",stroke:"#10b981",strokeWidth:"1"}),r.jsx("rect",{x:"14",y:"0",width:"8",height:"75",rx:"2",fill:"#065f46",stroke:"#10b981",strokeWidth:"1"}),r.jsx("text",{x:"11",y:"86",fill:"#10b981",fontSize:"7",textAnchor:"middle",children:"DIMM 3/4"}),r.jsxs("text",{x:"11",y:"96",fill:"var(--text-muted)",fontSize:"7",textAnchor:"middle",children:[c.toFixed(1),"°C"]})]})]}),r.jsxs("g",{transform:"translate(245, 290)",children:[r.jsx("rect",{x:"0",y:"0",width:"120",height:"45",rx:"4",fill:"#1e1e2e",stroke:"#c084fc",strokeWidth:"1"}),r.jsx("text",{x:"10",y:"18",fill:"#c084fc",fontSize:"8",fontWeight:"bold",children:"FPGA1 / ACCELERATOR"}),r.jsx("text",{x:"10",y:"32",fill:"var(--text-muted)",fontSize:"7",children:"TPM-0 • SPDM SECURE ROOT"})]}),r.jsxs("g",{transform:"translate(390, 65)",children:[r.jsx("rect",{x:"0",y:"0",width:"70",height:"100",rx:"4",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1"}),r.jsx("text",{x:"35",y:"16",fill:"#93c5fd",fontSize:"8",fontWeight:"bold",textAnchor:"middle",children:"PSU BAY 1"}),r.jsxs("text",{x:"35",y:"36",fill:"#ffffff",fontSize:"12",fontWeight:"bold",fontFamily:"var(--font-mono)",textAnchor:"middle",children:[u," W"]}),r.jsxs("text",{x:"35",y:"52",fill:"var(--text-muted)",fontSize:"7",textAnchor:"middle",children:[m,"V AC IN"]}),r.jsx("text",{x:"35",y:"68",fill:"#10b981",fontSize:"7",fontWeight:"bold",textAnchor:"middle",children:"12V / 5V DC OK"}),r.jsx("circle",{cx:"35",cy:"85",r:"4",fill:"#10b981"}),r.jsxs("g",{transform:"translate(0, 120)",children:[r.jsx("rect",{x:"0",y:"0",width:"70",height:"100",rx:"4",fill:"#0f172a",stroke:"#3b82f6",strokeWidth:"1"}),r.jsx("text",{x:"35",y:"16",fill:"#93c5fd",fontSize:"8",fontWeight:"bold",textAnchor:"middle",children:"PSU BAY 2"}),r.jsxs("text",{x:"35",y:"36",fill:"#ffffff",fontSize:"12",fontWeight:"bold",fontFamily:"var(--font-mono)",textAnchor:"middle",children:[g," W"]}),r.jsxs("text",{x:"35",y:"52",fill:"var(--text-muted)",fontSize:"7",textAnchor:"middle",children:[m,"V AC IN"]}),r.jsx("text",{x:"35",y:"68",fill:"#10b981",fontSize:"7",fontWeight:"bold",textAnchor:"middle",children:"12V / 5V DC OK"}),r.jsx("circle",{cx:"35",cy:"85",r:"4",fill:"#10b981"})]})]}),r.jsxs("g",{transform:"translate(475, 130)",children:[r.jsx("rect",{width:"85",height:"50",rx:"4",fill:"#0f172a",stroke:"#ff3131",strokeWidth:"1"}),r.jsx("text",{x:"8",y:"16",fill:"var(--text-muted)",fontSize:"8",fontWeight:"bold",children:"AIR EXHAUST"}),r.jsxs("text",{x:"8",y:"36",fill:"#ff3131",fontSize:"14",fontWeight:"bold",fontFamily:"var(--font-mono)",children:[l.toFixed(1),"°C"]})]}),r.jsxs("g",{transform:"translate(475, 200)",children:[r.jsx("rect",{width:"85",height:"50",rx:"4",fill:"#0f172a",stroke:"#ffde59",strokeWidth:"1"}),r.jsx("text",{x:"8",y:"16",fill:"var(--text-muted)",fontSize:"8",fontWeight:"bold",children:"TOTAL POWER"}),r.jsxs("text",{x:"8",y:"36",fill:"#ffde59",fontSize:"14",fontWeight:"bold",fontFamily:"var(--font-mono)",children:[h," W"]})]}),r.jsx("text",{x:"310",y:"360",fill:"var(--text-muted)",fontSize:"8",fontFamily:"var(--font-mono)",textAnchor:"middle",children:"DMTF REDFISH MOCK • 1U RACKMOUNT COMPUTE ARCHITECTURE (437XR1138R2)"})]})},gh=({data:e,profile:t,activePoint:n=null})=>{var ce,ue,le,A,G;const s=((ce=t==null?void 0:t.profile_metadata)==null?void 0:ce.schematic_theme)||{},l=e.pump_speed||0,i=l>5;kr.useEffect(()=>{const D=document.getElementById("cdu-schematic-anchor");if(!D||(D.querySelectorAll(".cdu-spotlight-active").forEach(te=>te.classList.remove("cdu-spotlight-active")),!n))return;const H=n.toLowerCase(),Y=[H];(H.includes("inlet_temp")||H.includes("t1"))&&Y.push("t1"),(H.includes("outlet_temp")||H.includes("t2"))&&Y.push("t2"),(H.includes("t3")||H.includes("ambient"))&&Y.push("t3"),H.includes("p1")&&Y.push("p1"),H.includes("p2")&&Y.push("p2"),H.includes("p3")&&Y.push("p3"),(H.includes("flow")||H.includes("f1"))&&Y.push("f1","flow"),(H.includes("pump_speed")||H.includes("pump_1")||H.includes("pump1"))&&Y.push("pump 1","pump1"),(H.includes("pump_2")||H.includes("pump2"))&&Y.push("pump 2","pump2"),H.includes("leak")&&Y.push("leak");const R=H.match(/fan_(\d+)/);R&&Y.push(`fan ${R[1]}`,`fan${R[1]}`),D.querySelectorAll("svg text").forEach(te=>{const Ee=(te.textContent||"").trim().toLowerCase();if(Y.some(ne=>Ee===ne||Ee.startsWith(ne+" ")||Ee.startsWith(ne+":"))){const ne=te.closest("g");ne&&ne.classList.add("cdu-spotlight-active")}})},[n]);const o=s.cold_liquid||"#00f2ff",a=s.hot_liquid||"#ff3131",c=(t==null?void 0:t.operating_limits)||((ue=t==null?void 0:t.profile_metadata)==null?void 0:ue.operating_limits)||{max_supply_temp:45,max_return_temp:50,max_pressure:6,min_flow_rate:10},u=Number(e.inlet_temp||e.t1_temp||0),m=Number(e.facility_return_temp||e.outlet_temp||e.t2_temp||0),g=Number(e.flow_rate||0),h=Number(e.p1_pressure||0),k=e.watchdog_tripped===!0,y=String(e.status||""),v=y.includes("Safe_State")||y.includes("Degraded"),_={t1:u>c.max_supply_temp&&u>0,t2:m>c.max_return_temp&&m>0,flow:i&&g<c.min_flow_rate&&g>0,p1:h>c.max_pressure&&h>0,interlock:k||v},p=Object.values(_).some(Boolean),d=s.primary_pipe||"#334155",f=s.secondary_pipe||"#475569",S=s.hex_color||"#ffde59",M=s.pump_color||"#818cf8",T=s.tank_color||"#818cf8",L=s.flow_meter_color||"#10b981",b=s.valve_color||"#94a3b8",Z={coldColor:o,hotColor:a,primaryPipeColor:d,secondaryPipeColor:f,hexColor:S,pumpColor:M,tankColor:T,flowMeterColor:L,valveColor:b},P=((le=t==null?void 0:t.profile_metadata)==null?void 0:le.schematic_layout)||"100kw";let U=bs,$="SYSTEM_P&ID_SCHEMATIC (100kW Dual Loop)";P==="30kw"?(U=uh,$="CDU_SCHEMATIC (30kW Liquid-to-Air)"):P==="75kw"?(U=fh,$="CDU_SCHEMATIC (75kW Liquid-to-Air)"):P==="100kw"?(U=bs,$="CDU_SCHEMATIC (100kW Dual Loop)"):P==="300kw"?(U=ph,$="CDU_SCHEMATIC (300kW High-Capacity Dual Loop)"):P==="2.5mw"?(U=hh,$="CDU_SCHEMATIC (2.5MW Liquid-to-Liquid)"):P==="vacuum_n2"?(U=mh,$="CDU_SCHEMATIC (Vacuum N2 Charger)"):P==="feeder_kit"?(U=bs,$="CDU_SCHEMATIC (Meta Feeder Kit Flow)"):P==="liquid_fill_bot"?(U=bs,$="CDU_SCHEMATIC (Liquid Fill Bot Flow)"):P==="1u_server"&&(U=xh,$="SYSTEM_SCHEMATIC (1U Compute Server Architecture)");const[re,de]=kr.useState(null);return kr.useEffect(()=>{try{const D=localStorage.getItem("cdu_schematic_custom_"+P);de(D?JSON.parse(D):null)}catch{de(null)}},[P]),r.jsxs("div",{className:`hud-frame schematic-container ${p?"schematic-alarm-active":""}`,children:[r.jsx("div",{className:"hud-corner-bracket top-left"}),r.jsx("div",{className:"hud-corner-bracket top-right"}),r.jsx("div",{className:"hud-corner-bracket bottom-left"}),r.jsx("div",{className:"hud-corner-bracket bottom-right"}),r.jsxs("div",{className:"card-header",style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[r.jsx("h2",{children:$}),_.interlock&&r.jsxs("span",{className:"alarm-active-badge interlock",children:[r.jsx(ul,{size:11,className:"alarm-bell-ring"})," INTERLOCK TRIP"]}),!_.interlock&&p&&r.jsxs("span",{className:"alarm-active-badge",children:[r.jsx(H0,{size:11,className:"alarm-bell-ring"})," SAFETY BOUNDARY BREACH"]})]}),r.jsx("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:r.jsx("a",{href:`./builder/index.html?schematic=${P}&fromLive=1`,onClick:()=>{try{const D=document.querySelector("#cdu-schematic-anchor svg");D&&localStorage.setItem("commissioner_builder_live_svg",D.outerHTML)}catch{}},className:"schematic-edit-link",title:"Edit this schematic in CAD Builder",children:r.jsx("span",{children:"🛠️ EDIT"})})})]}),p&&r.jsxs("div",{className:"schematic-alarm-banner",children:[r.jsx(ul,{size:14}),r.jsxs("span",{children:["SAFETY WARNING: ",_.interlock?"Hardware Safe-State Fallback Engaged (Watchdog / E-Stop Trip) ":"",_.t1&&`Supply Temp T1 (${u}°C > ${c.max_supply_temp}°C) `,_.t2&&`Return Temp T2 (${m}°C > ${c.max_return_temp}°C) `,_.flow&&`Low Flow Interlock (${g} LPM < ${c.min_flow_rate} LPM) `,_.p1&&`Pressure Boundary Breach (${h} bar > ${c.max_pressure} bar)`]})]}),r.jsx("div",{className:"schematic-view",children:re?r.jsxs("div",{className:"custom-schematic-wrapper",children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"2px 6px",marginBottom:"4px",fontSize:"10px",color:"#38bdf8",fontFamily:"monospace"},children:[r.jsx("span",{children:"● CUSTOM PROFILE SCHEMATIC ACTIVE"}),r.jsx("button",{onClick:()=>{localStorage.removeItem("cdu_schematic_custom_"+P),de(null)},style:{background:"none",border:"1px solid #ef4444",color:"#f87171",padding:"1px 6px",borderRadius:"3px",cursor:"pointer",fontSize:"9px"},title:"Revert to standard default schematic",children:"REVERT TO DEFAULT"})]}),r.jsxs("svg",{viewBox:`0 0 ${((A=re.dims)==null?void 0:A.width)||1200} ${((G=re.dims)==null?void 0:G.height)||580}`,className:"cdu-svg",children:[r.jsx("g",{id:"schematic-pipes",dangerouslySetInnerHTML:{__html:re.pipesHtml}}),r.jsx("g",{id:"schematic-components",dangerouslySetInnerHTML:{__html:re.itemsHtml}})]})]}):r.jsx(U,{data:e,profile:t,isFlowing:i,pumpSpeed:l,themeColorMaps:Z,activeAlarms:_,activePoint:n})}),r.jsx("style",{children:`
                @keyframes cdu-spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .spin-active {
                    animation: cdu-spin 1.8s linear infinite;
                }
                @keyframes cdu-flow {
                    to { stroke-dashoffset: -24; }
                }
                .flow-active {
                    animation: cdu-flow 1.2s linear infinite;
                }
                .pipe-flow-path {
                    stroke-dasharray: 8 6;
                }
                @keyframes cdu-spotlight {
                    0%, 100% { filter: drop-shadow(0 0 6px #22d3ee); }
                    50% { filter: drop-shadow(0 0 18px #facc15); }
                }
                .cdu-spotlight-active {
                    animation: cdu-spotlight 0.85s ease-in-out infinite;
                }
                .hud-frame.schematic-container {
                    display: flex;
                    flex-direction: column;
                    padding: 12px 14px;
                    transition: border-color 0.3s ease, box-shadow 0.3s ease;
                }

                .active-inspection-node {
                    animation: inspection-spotlight 1.4s infinite ease-in-out;
                }

                .active-inspection-node circle,
                .active-inspection-node rect,
                .active-inspection-node path {
                    stroke: var(--primary-glow);
                    stroke-width: 2.5px;
                    filter: drop-shadow(0 0 6px var(--primary-glow));
                }

                .active-inspection-node text {
                    fill: var(--primary-glow);
                    font-weight: 700;
                    filter: drop-shadow(0 0 4px var(--primary-glow));
                }

                @keyframes inspection-spotlight {
                    0%, 100% { 
                        filter: drop-shadow(0 0 3px var(--primary-glow)); 
                    }
                    50% { 
                        filter: drop-shadow(0 0 12px var(--primary-glow)) drop-shadow(0 0 20px var(--primary-dim)); 
                    }
                }

                .inspection-dot-pulse {
                    animation: inspection-ping 1.2s cubic-bezier(0, 0, 0.2, 1) infinite;
                    filter: drop-shadow(0 0 4px var(--primary-glow));
                }

                @keyframes inspection-ping {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(1.6); }
                }

                .schematic-alarm-active {
                    border-color: var(--status-critical);
                    box-shadow: 0 0 16px rgba(239, 68, 68, 0.25);
                }

                .alarm-active-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    padding: 2px 7px;
                    border-radius: 4px;
                    background: rgba(239, 68, 68, 0.15);
                    border: 1px solid var(--status-critical);
                    color: var(--status-critical);
                    font-size: 9.5px;
                    font-family: var(--font-header);
                    letter-spacing: 1px;
                    font-weight: 700;
                    animation: alarm-badge-pulse 1.2s infinite ease-in-out;
                }

                .alarm-bell-ring {
                    animation: bell-shake 0.8s infinite ease-in-out;
                }

                @keyframes bell-shake {
                    0%, 100% { transform: rotate(0deg); }
                    20% { transform: rotate(-15deg); }
                    40% { transform: rotate(15deg); }
                    60% { transform: rotate(-10deg); }
                    80% { transform: rotate(10deg); }
                }

                @keyframes alarm-badge-pulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.6; transform: scale(0.97); }
                }

                .schematic-alarm-banner {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 6px 12px;
                    margin-top: 8px;
                    background: rgba(239, 68, 68, 0.12);
                    border: 1px solid var(--status-critical);
                    border-radius: 4px;
                    color: #fca5a5;
                    font-size: 11px;
                    font-family: var(--font-data);
                    letter-spacing: 0.3px;
                }

                .hud-schematic-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    background: rgba(0, 242, 255, 0.06);
                    border: 1px solid rgba(0, 242, 255, 0.3);
                    border-radius: 4px;
                    color: var(--primary-glow);
                    padding: 2px 8px;
                    font-size: 0.75rem;
                    font-family: var(--font-header);
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .hud-schematic-btn:hover {
                    background: rgba(0, 242, 255, 0.15);
                    border-color: var(--primary-glow);
                    box-shadow: 0 0 8px rgba(0, 242, 255, 0.3);
                }

                .schematic-alarm-node {
                    animation: node-flash 1s infinite alternate;
                }

                @keyframes node-flash {
                    from { filter: drop-shadow(0 0 2px rgba(239, 68, 68, 0.3)); }
                    to { filter: drop-shadow(0 0 8px rgba(239, 68, 68, 0.9)); }
                }

                .alarm-dot-pulse {
                    animation: alarm-dot-ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
                }

                @keyframes alarm-dot-ping {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.4; transform: scale(1.4); }
                }

                .schematic-edit-link {
                    font-size: 0.75rem;
                    font-family: 'Rajdhani', sans-serif;
                    font-weight: 700;
                    color: var(--primary-glow);
                    text-decoration: none;
                    border: 1px solid var(--primary-glow);
                    padding: 2px 8px;
                    border-radius: 4px;
                    background: rgba(0, 210, 255, 0.05);
                    transition: all 0.2s ease;
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                }
                .schematic-edit-link:hover {
                    background: rgba(0, 210, 255, 0.15);
                    box-shadow: 0 0 8px rgba(0, 210, 255, 0.3);
                }

                .schematic-view {
                    background: rgba(15, 23, 42, 0.4);
                    border-radius: 8px;
                    padding: 4px;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    margin-top: 8px;
                }

                .cdu-svg {
                    width: 100%;
                    height: auto;
                    display: block;
                }

                .flow-fwd {
                    stroke-dasharray: 10, 5;
                    animation: flow-move-fwd 1s linear infinite;
                }

                @keyframes flow-move-fwd {
                    from { stroke-dashoffset: 15; }
                    to { stroke-dashoffset: 0; }
                }

                .pump-spin {
                    animation: rotate-center linear infinite;
                    animation-duration: ${l>0?1/(l/50):0}s;
                }

                .fan-spin {
                    animation: rotate-center linear infinite;
                    animation-duration: ${l>0?1/(l/25):0}s;
                }

                @keyframes rotate-center {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                @keyframes pulse {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 1; }
                }

                .pump-pulse {
                    animation: pulse 1.5s infinite;
                }
            `})]})},yh=({equipment:e})=>{const[t,n]=C.useState({}),s=(l,i)=>{l.stopPropagation(),n(o=>({...o,[i]:!o[i]}))};return!e||e.length===0?null:r.jsxs("div",{className:"equipment-sublist",children:[e.map(l=>r.jsxs("div",{className:`sublist-item ${t[l.id]?"checked":""}`,onClick:i=>s(i,l.id),children:[r.jsx("div",{className:"sublist-status",children:t[l.id]?r.jsx(ol,{size:14,className:"icon-green"}):r.jsx(O0,{size:14,className:"icon-dim"})}),r.jsxs("div",{className:"sublist-info",children:[r.jsx("span",{className:"sublist-name",children:l.name}),r.jsxs("span",{className:"sublist-id",children:["[",l.id,"]"]})]})]},l.id)),r.jsx("style",{children:`
                .equipment-sublist {
                    margin-top: 10px;
                    padding-left: 33px;
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    border-left: 1px dashed rgba(255, 255, 255, 0.1);
                    margin-left: 9px;
                }

                .sublist-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                    padding: 4px 8px;
                    border-radius: 2px;
                    transition: background 0.2s;
                }

                .sublist-item:hover {
                    background: rgba(255, 255, 255, 0.05);
                }

                .sublist-info {
                    display: flex;
                    gap: 8px;
                    align-items: center;
                }

                .sublist-name {
                    font-size: 0.7rem;
                    color: var(--text-main);
                }

                .sublist-id {
                    font-family: var(--font-data);
                    font-size: 0.6rem;
                    color: var(--text-muted);
                    opacity: 0.5;
                }

                .icon-green { color: var(--status-ok); }
                .icon-dim { color: rgba(255, 255, 255, 0.2); }
            `})]})},vh=({onComplete:e,profile:t})=>{var u;const[n,s]=C.useState(!1),[l,i]=C.useState([{id:"fluid",label:"FLUID_LEVELS_VERIFIED",completed:!1,info:"Check secondary loop reservoir is at >80%."},{id:"leaks",label:"LEAK_INSPECTION_CLEARED",completed:!1,info:"Visual inspection of pump seals and manifold joints."},{id:"equipment",label:"EQUIPMENT_LIST_VERIFIED",completed:!1,info:"Confirm all physical BOM items are present and mounted.",isExpandable:!0},{id:"power",label:"POWER_PHASE_STABILITY",completed:!1,info:"Verify 480V input phase alignment is within +/- 5%."},{id:"estop",label:"E-STOP_CIRCUIT_TESTED",completed:!1,info:"Manually trigger and reset master emergency stop."}]),o=(m,g)=>{m.stopPropagation();const h=l.map(y=>y.id===g?{...y,completed:!y.completed}:y);i(h);const k=h.every(y=>y.completed);e&&e(k,h.filter(y=>y.completed).length/l.length*100)},a=m=>{m==="equipment"&&s(!n)},c=((u=t==null?void 0:t.profile_metadata)==null?void 0:u.equipment_list)||[];return r.jsxs("div",{className:"checklist-container",children:[r.jsx("div",{className:"pre-flight-tasks",children:l.map(m=>r.jsxs("div",{className:"checklist-item-wrapper",children:[r.jsxs("div",{className:`checklist-item ${m.completed?"completed":""}`,onClick:()=>a(m.id),children:[r.jsx("div",{className:"item-checkbox",onClick:g=>o(g,m.id),children:m.completed?r.jsx(A0,{className:"icon-green",size:18}):r.jsx(Fu,{className:"icon-dim",size:18})}),r.jsxs("div",{className:"item-text",children:[r.jsxs("div",{className:"label-row",children:[r.jsx("span",{className:"item-label",children:m.label}),m.isExpandable&&r.jsx("div",{className:"expand-toggle",children:n?r.jsx(so,{size:14}):r.jsx(I0,{size:14})})]}),r.jsx("p",{className:"item-info",children:m.info})]})]}),m.id==="equipment"&&n&&r.jsx(yh,{equipment:c})]},m.id))}),r.jsx("style",{children:`
                .checklist-container {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    margin-top: 15px;
                }

                .pre-flight-tasks {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .checklist-item-wrapper {
                    display: flex;
                    flex-direction: column;
                }

                .checklist-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 15px;
                    padding: 12px;
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 4px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .checklist-item:hover {
                    background: rgba(255, 255, 255, 0.06);
                    border-color: rgba(0, 242, 255, 0.2);
                }

                .checklist-item.completed {
                    background: rgba(34, 197, 94, 0.05);
                    border-color: rgba(34, 197, 94, 0.2);
                }

                .item-checkbox {
                    padding-top: 2px;
                    transition: transform 0.1s ease;
                }

                .item-checkbox:hover {
                    transform: scale(1.1);
                }

                .item-text {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    flex-grow: 1;
                }

                .label-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }

                .item-label {
                    font-family: var(--font-header);
                    font-size: 0.85rem;
                    letter-spacing: 1px;
                    color: var(--text-main);
                }

                .expand-toggle {
                    color: var(--text-muted);
                    opacity: 0.5;
                }

                .checklist-item.completed .item-label {
                    color: var(--status-ok);
                    text-decoration: line-through;
                    opacity: 0.7;
                }

                .item-info {
                    margin: 0;
                    font-size: 0.7rem;
                    color: var(--text-muted);
                    line-height: 1.2;
                }

                .icon-green { color: var(--status-ok); }
                .icon-dim { color: var(--text-muted); opacity: 0.4; }
            `})]})},jh=({minimal:e=!1,onStateChange:t,onSelectStep:n})=>{var k;const s=pr(),[l,i]=C.useState(null),[o,a]=C.useState({is_running:!1,current_step:0,total_steps:0,steps:[],step_results:[],logs:[],progress:0,overall_success:null}),[c,u]=C.useState(!0);C.useEffect(()=>{if(t){const y=o.step_results.filter(d=>d===!0).length,v=o.steps&&o.current_step>=0&&o.current_step<o.steps.length?o.steps[o.current_step]:null,_=o.logs&&o.logs.length>0?o.logs[o.logs.length-1]:"",p=_.includes("STEP_FAILED")||_.includes("CRITICAL_ERROR");t({running:o.is_running,complete:o.total_steps>0&&o.current_step===o.total_steps&&!o.is_running,success:o.overall_success,passed_count:y,total_steps:o.total_steps,current_step_obj:v,has_active_failure:p||o.overall_success===!1&&!o.is_running,last_failure_log:p?_:null})}},[o,t]),C.useEffect(()=>{if(window.location.hostname.endsWith("github.io")){a({is_running:!1,current_step:0,total_steps:5,steps:[{description:"Verify System Loop Pressure",type:"verify",point:"p1_pressure",operator:"<=",expected:5,duration:5},{description:"Check Parallel Pump Activation",type:"set",point:"pump_speed_cmd",value:50,duration:5},{description:"Validate Flow Meter Calibration",type:"verify",point:"flow_rate",operator:">=",expected:40,duration:5},{description:"Inspect Primary Heat Exchangers",type:"verify",point:"inlet_water_temp",operator:"<=",expected:45,duration:5},{description:"Perform High-Load Stress Simulation",type:"verify",point:"outlet_water_temp",operator:"<=",expected:50,duration:10}],step_results:[],logs:["Simulator initialized."],progress:0,overall_success:null});return}fetch(`${s}/api/automation/settings`).then(v=>v.json()).then(v=>u(v.stop_on_error)).catch(v=>console.warn("Failed to load initial automation settings:",v));const y=setInterval(()=>{fetch(`${s}/api/automation/status`).then(v=>v.json()).then(v=>a(v)).catch(v=>console.error("Status poll failed",v))},1e3);return()=>clearInterval(y)},[]);const m=()=>{if(window.location.hostname.endsWith("github.io")){a(_=>({..._,is_running:!0,current_step:0,step_results:[],logs:["Starting simulated tests..."],progress:0,overall_success:null}));let y=0;const v=()=>{a(_=>{if(y>=_.total_steps)return{..._,is_running:!1,overall_success:!0,logs:[..._.logs,"All simulated tests passed successfully!"]};const p=[..._.step_results,!0],d=[..._.logs,`Step ${y+1}: ${_.steps[y].description} - PASSED`];return y++,setTimeout(v,1500),{..._,current_step:y,step_results:p,logs:d,progress:Math.round(y/_.total_steps*100)}})};setTimeout(v,1500);return}fetch(`${s}/api/automation/start`,{method:"POST"}).then(y=>y.json()).then(y=>{y.status==="error"&&alert(y.message)})},g=()=>{if(window.location.hostname.endsWith("github.io")){a(y=>({...y,is_running:!1,logs:[...y.logs,"Test execution halted by user."]}));return}fetch(`${s}/api/automation/stop`,{method:"POST"})},h=()=>{const y=!c;u(y),!window.location.hostname.endsWith("github.io")&&fetch(`${s}/api/automation/settings`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stop_on_error:y})})};return r.jsxs("div",{className:`${e?"":"hud-frame"} test-runner-card`,children:[!e&&r.jsxs("div",{className:"card-header",children:[r.jsx(ln,{className:"icon-purple"}),r.jsx("h2",{children:"AUTOMATION_ENGINE"}),r.jsx("span",{className:`hud-label ${o.is_running?"pulse-green":""}`,children:o.is_running?"RUNNING":"IDLE"})]}),r.jsxs("div",{className:"card-content",children:[r.jsxs("div",{className:"sequence-plan",children:[r.jsxs("div",{className:"console-header",children:[r.jsx(G0,{size:14})," ",r.jsx("span",{children:"SEQUENCE_PLAN"})]}),r.jsxs("div",{className:"steps-list",children:[o.steps&&o.steps.map((y,v)=>{const _=v===o.current_step&&o.is_running,p=o.step_results[v]!==void 0,d=o.step_results[v],f=v<o.current_step||v===o.current_step&&!o.is_running&&p,S=l===v;return r.jsxs("div",{className:`step-row ${_?"active":""} ${f?"past":""} ${p&&!d?"has-failure":""} ${S?"is-inspected":""}`,onClick:()=>{i(S?null:v),n&&n(S?null:y)},title:"Click to view & spotlight corresponding hardware component in CDU Schematic",style:{cursor:"pointer"},children:[r.jsx("div",{className:"step-index",children:v+1}),r.jsxs("div",{className:"step-details",children:[r.jsx("div",{className:"step-desc",children:y.description||y.type.toUpperCase()}),r.jsxs("div",{className:"step-meta",children:[r.jsx("span",{children:y.type}),y.duration&&r.jsxs("span",{children:[" • ",y.duration,"s"]}),y.point&&r.jsxs("span",{className:"inspect-point-pill",children:[" • point: ",y.point]}),y.expected!==void 0&&r.jsxs("span",{children:[" • expect: ",y.operator||"=="," ",y.expected]})]})]}),p&&f&&r.jsx("div",{className:`step-status ${d?"pass":"fail"}`,children:d?"✓ PASS":"✗ FAIL"}),_&&r.jsx("div",{className:"step-status pulse",children:"RUNNING..."})]},v)}),!((k=o.steps)!=null&&k.length)&&r.jsx("div",{className:"empty-msg",children:"No sequence loaded"})]})]}),r.jsx("div",{className:"test-controls",children:o.is_running?r.jsxs("button",{className:"hud-button abort-btn",onClick:g,children:[r.jsx(Fu,{size:16})," ABORT_TEST"]}):r.jsxs("button",{className:"hud-button start-btn",onClick:m,children:[r.jsx(Q0,{size:16})," START_SEQUENCE"]})}),r.jsx("div",{className:"settings-row",children:r.jsxs("label",{className:"toggle-label",children:[r.jsx("input",{type:"checkbox",checked:c,onChange:h,disabled:o.is_running}),r.jsx("span",{className:"toggle-text",children:"STOP_ON_ERROR"})]})}),r.jsxs("div",{className:"log-console",children:[r.jsxs("div",{className:"console-header",children:[r.jsx(Du,{size:14})," ",r.jsx("span",{children:"ENGINE_LOGS"})]}),r.jsxs("div",{className:"log-entries",children:[o.logs.length===0&&r.jsx("div",{className:"log-entry empty",children:"Awaiting initialization..."}),o.logs.map((y,v)=>r.jsx("div",{className:`log-entry ${y.includes("ERROR")?"err":""}`,children:y},v))]})]})]})]})},kh=({phase1Complete:e,phase2Complete:t,phase2Success:n,onGenerateReport:s})=>r.jsxs("div",{className:`hud-frame phase-card ${t?"active":""} reveal-card delay-3`,children:[r.jsxs("div",{className:"card-header",children:[r.jsx(vc,{className:"icon-cyan"}),r.jsx("h2",{children:"REPORT GENERATOR"}),r.jsx("span",{className:`status-badge ${t?n?"ok":"err":"pending"}`,children:t?n?"READY_FOR_SIGN_OFF":"CRITICAL_FAILURE":"AWAITING_VALIDATION"})]}),r.jsx("div",{className:"card-content",children:r.jsxs("div",{className:"validation-panel",children:[r.jsxs("div",{className:"validation-summary",children:[r.jsxs("div",{className:"summary-item",children:[r.jsx("span",{children:"AUTOMATION_STATUS:"}),r.jsx("span",{className:n===null?"value-cyan":n?"value-green":"value-red",children:n===null?"NO_DATA_AVAILABLE":n?"VERIFIED_PASS":"FAILED_CHECKS"})]}),r.jsxs("div",{className:"summary-item",children:[r.jsx("span",{children:"DATA_LOGS:"}),r.jsx("span",{className:t?"value-cyan":"value-dim",children:t?"LOCAL_STORAGE_SYNCED":"AWAITING_SYNC"})]})]}),r.jsxs("button",{className:"hud-button primary-btn pulse-glow-btn",onClick:s,children:[r.jsx(vc,{size:18})," GENERATE_COMMISSIONING_REPORT"]}),r.jsx("p",{className:"footer-note",children:"Report will include all Phase I and II telemetry and results."})]})})]}),wh=({value:e=0,max:t=100,title:n="",unit:s="",color:l="var(--primary-glow)",size:i=130})=>{const c=Math.min(Math.max(e,0),t),u=2*Math.PI*50,m=u-c/t*u;return r.jsxs("div",{className:"circular-gauge-container",children:[r.jsxs("svg",{width:i,height:i,viewBox:"0 0 120 120",className:"hud-radial-svg",children:[r.jsx("defs",{children:r.jsxs("filter",{id:"gauge-glow",x:"-20%",y:"-20%",width:"140%",height:"140%",children:[r.jsx("feGaussianBlur",{stdDeviation:"3",result:"blur"}),r.jsxs("feMerge",{children:[r.jsx("feMergeNode",{in:"blur"}),r.jsx("feMergeNode",{in:"SourceGraphic"})]})]})}),r.jsx("circle",{cx:"60",cy:"60",r:"56",fill:"none",stroke:"rgba(255, 255, 255, 0.05)",strokeWidth:"1",strokeDasharray:"4 6"}),r.jsx("circle",{cx:"60",cy:"60",r:50,fill:"none",stroke:"rgba(255, 255, 255, 0.05)",strokeWidth:6}),r.jsx("circle",{cx:"60",cy:"60",r:50,fill:"none",stroke:l,strokeWidth:6,strokeDasharray:u,strokeDashoffset:m,strokeLinecap:"round",transform:"rotate(-90 60 60)",filter:"url(#gauge-glow)",style:{transition:"stroke-dashoffset 0.5s ease-out"}}),r.jsx("text",{x:"60",y:"56",textAnchor:"middle",fill:"var(--text-main)",fontSize:"19",fontWeight:"bold",fontFamily:"var(--font-data)",children:e.toFixed(1)}),r.jsx("text",{x:"60",y:"70",textAnchor:"middle",fill:l,fontSize:"11",fontWeight:"bold",fontFamily:"var(--font-header)",letterSpacing:"1",children:s.toUpperCase()}),r.jsx("text",{x:"60",y:"110",textAnchor:"middle",fill:"var(--text-muted)",fontSize:"8",fontWeight:"bold",fontFamily:"var(--font-header)",letterSpacing:"1.5",children:n.toUpperCase()})]}),r.jsx("style",{children:`
        .circular-gauge-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 10px;
        }
        .hud-radial-svg {
          filter: drop-shadow(0 0 5px rgba(0, 0, 0, 0.5));
        }
      `})]})},bh=({data:e=[],dataKey:t=null,width:n=120,height:s=28,strokeColor:l="var(--primary-glow)",fillGradientId:i=null,minVal:o=null,maxVal:a=null,showDot:c=!0,showAvgLine:u=!1,showAxes:m=!1,inspectIdx:g=void 0,onInspectIdxChange:h=null,strokeWidth:k=1.8,className:y=""})=>{var Ee,ne,we;const v=(e||[]).map(J=>typeof J=="number"?J:J&&t&&typeof J[t]=="number"?J[t]:J&&t&&!isNaN(Number(J[t]))?Number(J[t]):0);if(v.length<2)return r.jsx("div",{className:`sparkline-placeholder ${y}`,style:{width:`${n}px`,height:`${s}px`,display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx("span",{style:{fontSize:"0.65rem",color:"var(--text-muted)",letterSpacing:"0.5px"},children:"--"})});const _=Math.min(...v),p=Math.max(...v),d=o!==null?Math.min(o,_):_,f=a!==null?Math.max(a,p):p,S=f-d===0?1:f-d,M=m?44:4,T=8,L=8,b=m?18:4,Z=n-M-T,P=s-L-b,U=v.map((J,Te)=>{const Fe=M+Te/(v.length-1)*Z,_t=(J-d)/S,ft=L+(P-_t*P);return{x:Number(Fe.toFixed(1)),y:Number(ft.toFixed(1))}}),$=U.reduce((J,Te,Fe)=>Fe===0?`M ${Te.x} ${Te.y}`:`${J} L ${Te.x} ${Te.y}`,""),re=U[U.length-1].x,de=U[0].x,ce=s-1,ue=`${$} L ${re} ${ce} L ${de} ${ce} Z`,le=i||`spark-grad-${Math.random().toString(36).substring(2,9)}`,A=U[U.length-1],G=v.reduce((J,Te)=>J+Te,0)/v.length,D=Number((L+(P-(G-d)/S*P)).toFixed(1)),[H,Y]=C.useState(null),R=g!==void 0?g:H,te=J=>{if(!m)return;const Te=J.currentTarget.getBoundingClientRect(),Fe=(J.clientX-Te.left)/Te.width*n,ft=(Math.max(M,Math.min(n-T,Fe))-M)/Z,Be=Math.round(ft*(v.length-1)),K=Math.max(0,Math.min(v.length-1,Be));h?h(K):Y(K)};return r.jsxs("svg",{className:`hud-sparkline ${y}`,width:n,height:s,viewBox:`0 0 ${n} ${s}`,style:{overflow:"visible",display:"block",width:"100%",cursor:m?"crosshair":"default"},onClick:te,onMouseMove:J=>{J.buttons===1&&te(J)},children:[r.jsx("defs",{children:r.jsxs("linearGradient",{id:le,x1:"0",y1:"0",x2:"0",y2:"1",children:[r.jsx("stop",{offset:"0%",stopColor:l,stopOpacity:"0.35"}),r.jsx("stop",{offset:"100%",stopColor:l,stopOpacity:"0.0"})]})}),r.jsx("path",{d:ue,fill:`url(#${le})`}),m&&r.jsxs("g",{style:{fontSize:"9px",fill:"#94a3b8",fontFamily:"monospace"},children:[r.jsx("line",{x1:M,y1:L,x2:n-T,y2:L,stroke:"rgba(148,163,184,0.2)",strokeWidth:"1"}),r.jsx("text",{x:M-4,y:L+3,textAnchor:"end",children:f.toFixed(1)}),r.jsx("line",{x1:M,y1:L+P,x2:n-T,y2:L+P,stroke:"rgba(148,163,184,0.2)",strokeWidth:"1"}),r.jsx("text",{x:M-4,y:L+P+3,textAnchor:"end",children:d.toFixed(1)}),r.jsx("text",{x:M,y:s-3,textAnchor:"start",children:(Ee=e==null?void 0:e[0])!=null&&Ee.timestamp?new Date(e[0].timestamp).toLocaleTimeString([],{hour12:!1}):`-${v.length}s`}),r.jsx("text",{x:M+Z/2,y:s-3,textAnchor:"middle",children:(ne=e==null?void 0:e[Math.floor(v.length/2)])!=null&&ne.timestamp?new Date(e[Math.floor(v.length/2)].timestamp).toLocaleTimeString([],{hour12:!1}):`-${Math.round(v.length/2)}s`}),r.jsx("text",{x:n-T,y:s-3,textAnchor:"end",children:(we=e==null?void 0:e[v.length-1])!=null&&we.timestamp?new Date(e[v.length-1].timestamp).toLocaleTimeString([],{hour12:!1}):"Now"})]}),u&&r.jsx("line",{x1:M,y1:D,x2:n-M,y2:D,stroke:"#facc15",strokeWidth:"1",strokeDasharray:"4 3",opacity:"0.75"}),r.jsx("path",{d:$,fill:"none",stroke:l,strokeWidth:k,vectorEffect:"non-scaling-stroke",strokeLinecap:"round",strokeLinejoin:"round"}),c&&r.jsx("circle",{cx:A.x,cy:A.y,r:2.2,fill:l,stroke:"var(--bg-color)",strokeWidth:"1"}),m&&R!==null&&U[R]&&(()=>{var K;const J=U[R],Te=v[R],Fe=(K=e==null?void 0:e[R])==null?void 0:K.timestamp,_t=Fe?new Date(Fe).toLocaleTimeString([],{hour12:!1}):v.length-1-R===0?"Now":`-${v.length-1-R}s`,ft=`${Number(Te).toFixed(2)} @ ${_t}`,Be=Math.min(n-T-125,Math.max(M,J.x-62));return r.jsxs("g",{children:[r.jsx("line",{x1:J.x,y1:L,x2:J.x,y2:L+P,stroke:"#22d3ee",strokeWidth:"1",strokeDasharray:"3 2",opacity:"0.8"}),r.jsx("circle",{cx:J.x,cy:J.y,r:4,fill:"#22d3ee",stroke:"#0f172a",strokeWidth:"1.5"}),r.jsx("rect",{x:Be,y:2,width:124,height:16,rx:3,fill:"#0f172a",stroke:"#22d3ee",strokeWidth:"1"}),r.jsx("text",{x:Be+62,y:13,textAnchor:"middle",style:{fontSize:"10px",fill:"#e2e8f0",fontFamily:"monospace",fontWeight:700},children:ft})]})})()]})},Sc=kr.memo(bh),Sh=({kind:e="temp",id:t="",size:n=28})=>{const s=()=>t==="outlet_temp"?"#ef4444":e==="press"?"#a855f7":e==="flow"?"#4ade80":"#38bdf8";return r.jsxs("svg",{width:n,height:n,viewBox:"0 0 40 40",style:{flexShrink:0},children:[e==="pump"&&r.jsxs("g",{children:[r.jsx("rect",{x:"6",y:"6",width:"28",height:"28",rx:"6",fill:"rgba(15, 23, 42, 0.9)",stroke:"#38bdf8",strokeWidth:"2"}),r.jsx("circle",{cx:"20",cy:"20",r:"10",fill:"rgba(59, 130, 246, 0.15)",stroke:"#3b82f6",strokeWidth:"1.5"}),r.jsx("polygon",{points:"16,13 28,20 16,27",fill:"#3b82f6"})]}),e==="fan"&&r.jsxs("g",{children:[r.jsx("rect",{x:"4",y:"4",width:"32",height:"32",rx:"5",fill:"rgba(15, 23, 42, 0.9)",stroke:"#22d3ee",strokeWidth:"2"}),r.jsx("circle",{cx:"20",cy:"20",r:"12",fill:"none",stroke:"rgba(34, 211, 238, 0.45)",strokeWidth:"1.2"}),r.jsx("path",{d:"M20 20 C20 11, 26 11, 24 18 C31 18, 31 24, 23 22 C23 29, 17 29, 18 22 C11 22, 11 16, 20 20 Z",fill:"rgba(34, 211, 238, 0.55)",stroke:"#22d3ee",strokeWidth:"1"}),r.jsx("circle",{cx:"20",cy:"20",r:"2.5",fill:"#0f172a",stroke:"#22d3ee",strokeWidth:"1.2"})]}),(e==="temp"||e==="press"||e==="flow")&&(()=>{const l=s();return r.jsxs("g",{children:[r.jsx("rect",{x:"4",y:"10",width:"32",height:"20",rx:"4",fill:"rgba(15, 23, 42, 0.9)",stroke:l,strokeWidth:"2"}),r.jsx("circle",{cx:"12",cy:"20",r:"3",fill:l}),r.jsx("line",{x1:"18",y1:"17",x2:"31",y2:"17",stroke:l,strokeWidth:"2",strokeLinecap:"round"}),r.jsx("line",{x1:"18",y1:"23",x2:"27",y2:"23",stroke:l,strokeWidth:"1.5",strokeLinecap:"round",opacity:"0.65"})]})})(),e==="leak"&&r.jsxs("g",{children:[r.jsx("rect",{x:"6",y:"6",width:"28",height:"28",rx:"5",fill:"rgba(15, 23, 42, 0.9)",stroke:"#f87171",strokeWidth:"2"}),r.jsx("path",{d:"M20 10 C20 10, 13 19, 13 23.5 A7 7 0 0 0 27 23.5 C27 19, 20 10, 20 10 Z",fill:"rgba(248, 113, 113, 0.35)",stroke:"#f87171",strokeWidth:"1.8"})]})]})},Nh=({data:e={},history:t=[],profile:n=null,discoveryResults:s=null,onLocatePoint:l=null,schematicBindings:i={},onBindSchematicSlot:o=null,onSaveSchematicLinks:a=null})=>{var aa;const c=pr(),u=e||{},m=t||[],g=(n==null?void 0:n.data_points)||null,[h,k]=C.useState("profile"),[y,v]=C.useState("all"),[_,p]=C.useState("uri_asc"),[d,f]=C.useState({}),[S,M]=C.useState({}),[T,L]=C.useState({}),[b,Z]=C.useState("4"),[P,U]=C.useState(null),[$,re]=C.useState(!1),[de,ce]=C.useState([]),[ue,le]=C.useState(0),[A,G]=C.useState("datapoint"),[D,H]=C.useState(null),[Y,R]=C.useState(null),[te,Ee]=C.useState(null),[ne,we]=C.useState(()=>{try{const j=localStorage.getItem("commissioner_pinned_charts");return j!==null?JSON.parse(j):["inlet_temp","outlet_temp","flow_rate","p1_pressure"]}catch{return["inlet_temp","outlet_temp","flow_rate","p1_pressure"]}}),[J,Te]=C.useState(()=>{try{const j=localStorage.getItem("commissioner_pinned_chart_types");return j?JSON.parse(j):{}}catch{return{}}}),Fe=j=>{if(J[j])return J[j];const x=j.toLowerCase();return x.includes("leak")||x.includes("fill_pump")||typeof u[j]=="boolean"?"boolean":x.includes("mode")||x.includes("cooling_control")&&!x.includes("duty")?"enum":x==="pump_speed"?"gauge":"sparkline"},_t=(j,x)=>{Te(N=>{const E={...N,[j]:x};try{localStorage.setItem("commissioner_pinned_chart_types",JSON.stringify(E))}catch{}return E})},ft=j=>{we(x=>{const N=x.includes(j)?x.filter(E=>E!==j):[...x,j];try{localStorage.setItem("commissioner_pinned_charts",JSON.stringify(N))}catch{}return N})},[Be,K]=C.useState("setpoint"),[X,Ze]=C.useState("sine"),[ye,lt]=C.useState("30"),[Mt,hr]=C.useState("5"),[Bt,ss]=C.useState("20"),[un,Zt]=C.useState("");C.useEffect(()=>{if(window.location.hostname.endsWith("github.io"))return;const j=()=>{fetch(`${c}/api/redfish-server/provider`).then(N=>N.ok?N.json():null).then(N=>{N&&N.sensor_sources&&f(N.sensor_sources)}).catch(()=>{}),fetch(`${c}/api/redfish-server/waveform`).then(N=>N.ok?N.json():null).then(N=>{N&&N.waveforms&&M(N.waveforms)}).catch(()=>{})};j();const x=setInterval(j,4e3);return()=>clearInterval(x)},[c]);const[w,Q]=C.useState(null),[F,ve]=C.useState(50),[Ce,mr]=C.useState(!1),[vt,fn]=C.useState(null),[pn,El]=C.useState("Manual"),[hn,ta]=C.useState("Single"),[Ll,ra]=C.useState(50),[Tl,na]=C.useState(50);C.useEffect(()=>{k("profile"),v("all"),Q(null)},[n]),C.useEffect(()=>{s!=null&&s.endpoints&&s.endpoints.length>0&&k("discovered")},[s]);const sa=(j="",x=[])=>{const N=Array.isArray(x)?x.join(" "):String(x),E=(j+" "+N).toLowerCase();return E.includes("readingunits: cel")||E.includes("unit: cel")||E.includes("°c")||E.includes("celsius")?"temp":E.includes("readingunits: kpa")||E.includes("unit: kpa")||E.includes("kpa")||E.includes("bar")||E.includes("psi")?"press":E.includes("readingunits: l/min")||E.includes("unit: l/min")||E.includes("l/min")||E.includes("lpm")||E.includes("gpm")?"flow":E.includes("ph")||E.includes("us/cm")||E.includes("ms/cm")||E.includes("ppm")||E.includes("conductivity")?"ph":E.includes("rpm")||E.includes("speedrpm")||E.includes("readingunits: rpm")||E.includes("dutypercent")||E.includes("fanspeed")||E.includes("pumpspeed")?"speed":E.includes("readingunits: w")||E.includes("readingunits: kw")||E.includes("powerwatts")||E.includes("watts")||E.includes("volts")||E.includes("amps")?"power":E.includes("temp")?"temp":E.includes("press")?"press":E.includes("flow")?"flow":E.includes("speed")||E.includes("duty")?"speed":E.includes("power")||E.includes("energy")||E.includes("volt")||E.includes("curr")?"power":"other"},Pl=(j="",x=[])=>{const N=sa(j,x);return N==="ph"?r.jsx(cl,{size:14,className:"sensor-icon ph"}):N==="temp"?r.jsx(fl,{size:14,className:"sensor-icon temp"}):N==="press"?r.jsx(dl,{size:14,className:"sensor-icon press"}):N==="flow"?r.jsx(al,{size:14,className:"sensor-icon flow"}):N==="speed"?r.jsx(Br,{size:14,className:"sensor-icon speed"}):N==="power"?r.jsx(on,{size:14,className:"sensor-icon power"}):r.jsx(ln,{size:14,className:"sensor-icon default"})},Wl=(j="",x=null)=>{var E,I,z,V;if(y==="all")return!0;if(y==="sensors")return x?x.is_sensor&&!((E=x.uri)!=null&&E.includes("ControlModes")||(I=x.name)!=null&&I.includes("ControlModes")):!0;if(y==="controls")return x?x.is_control||((z=x.uri)==null?void 0:z.includes("ControlModes"))||((V=x.name)==null?void 0:V.includes("ControlModes"))||x.writable:!0;const N=sa(j,x?x.attributes:[]);return y===N},zl=(j,x,N=0,E=100)=>{const I=j.toLowerCase();let z=Math.min(Math.max(N/E*100,2),100),V="var(--secondary-glow)";return I.includes("temp")?(z=Math.min(Math.max(N/70*100,3),100),V=N>35?"var(--status-critical)":N>28?"var(--hex-color)":"var(--secondary-glow)"):I.includes("flow")?(z=Math.min(Math.max(N/200*100,3),100),V="var(--status-ok)"):I.includes("press")?(z=Math.min(Math.max(N/6*100,3),100),V="#a855f7"):(I.includes("speed")||I.includes("level")||I.includes("pct"))&&(z=Math.min(Math.max(N,3),100),V="#38bdf8"),r.jsx("div",{className:"mini-bar-track",children:r.jsx("div",{className:"mini-bar-fill",style:{width:`${z}%`,background:V}})})},Uu=(j,x,N={})=>{if(typeof x=="string"&&isNaN(Number(x)))return x.toUpperCase();if(N.mapping&&typeof N.mapping=="object"){const z=Number(x??0),V=Object.entries(N.mapping).find(([,ee])=>ee===z);if(V)return V[0].toUpperCase()}const E=Number(x||0),I=N.unit||"";return j.includes("press")||j.startsWith("p1")||j.startsWith("p2")||j.startsWith("p3")||j.startsWith("p4")?`${E.toFixed(1)} ${I||"bar"}`:j.includes("temp")?`${E.toFixed(1)} ${I||"°C"}`:j.includes("flow")?`${E.toFixed(1)} ${I||"LPM"}`:j.includes("speed")||j.includes("duty")||j.includes("level")||j.includes("humidity")?`${E.toFixed(0)} ${I||"%"}`:j.includes("ph")?`${E.toFixed(1)} ${I||"pH"}`:`${E.toFixed(1)} ${I}`.trim()},Al=(j,x,N={})=>{if(typeof x=="string"&&isNaN(Number(x))){const I=x.toUpperCase();return I==="OK"||I==="NORMAL"||I==="ON"?"value-green":I==="CRITICAL"||I==="ABNORMAL"||I==="LEAK"?"value-red":"value-cyan"}const E=Number(x||0);return N!=null&&N.mapping?j.includes("leak")||j.includes("alarm")?E===0?"value-green":"value-red":E>0?"value-green":"value-cyan":j.includes("outlet")||j.includes("return")||j.includes("temp")&&E>30||(j.includes("alarm")||j.includes("leak"))&&E>0?"value-red":j.includes("flow")||j.includes("ok")||j.includes("level")?"value-green":"value-cyan"},la=j=>{Q(j),ve(j.currentValue??50),fn(null),Zt(""),K(j.isWritable===!1?"waveform":"setpoint")},$u=async()=>{var V,ee,O,ie,qe,je,he;if(!w)return;mr(!0),fn(null);const j=((V=n==null?void 0:n.connection_defaults)==null?void 0:V.host)||"127.0.0.1",x=((ee=n==null?void 0:n.connection_defaults)==null?void 0:ee.port)||8e3,N=((O=n==null?void 0:n.connection_defaults)==null?void 0:O.username)||"",E=((ie=n==null?void 0:n.connection_defaults)==null?void 0:ie.password)||"",z=((qe=w==null?void 0:w.uri)==null?void 0:qe.includes("ControlModes"))||((je=w==null?void 0:w.name)==null?void 0:je.includes("ControlModes"))?{host:j,port:Number(x),username:N,password:E,uri:w.uri||"/redfish/v1/Oem/CoolerMaster/ControlModes",http_method:"PATCH",payload:{CurrentMode:pn==="AUTO"?"Auto1":pn==="CONST dT"?"Auto2":"Manual","PumpRackMode/SingleOrGroup":hn!=null&&hn.toUpperCase().includes("SINGLE")?"Single":"Group",PumpTargetDutyPercent:Number(Ll),FanRackTargetDutyPercent:Number(Tl)}}:{host:j,port:Number(x),username:N,password:E,uri:w.uri,json_path:w.json_path||"SetPoint",value:Number(F),http_method:(he=w.uri)!=null&&he.includes("Actions")?"POST":"PATCH"};try{const De=await fetch(`${c}/api/redfish/setpoint`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(z)}),oe=await De.json();De.ok&&oe.status==="success"?(fn({type:"success",text:oe.message||"SetPoint updated successfully!"}),w!=null&&w.uri&&L(me=>({...me,[w.uri]:!0}))):fn({type:"error",text:oe.message||oe.detail||"Failed to update setpoint."})}catch(De){fn({type:"error",text:"Network request error. Ensure backend & Redfish server are reachable."}),console.error("PATCH error:",De)}finally{mr(!1)}},ls=j=>{if(!j)return"";if(j.patch_uri)return j.patch_uri;const x=j.uri||"",N=(j.json_path||"").match(/^(Fans|Pumps)\.(\d+)\./);return N&&x.endsWith(`/${N[1]}`)?`${x}/${parseInt(N[2],10)+1}`:x},ia=j=>{const x=j.toLowerCase();return x.includes("t1")||x.includes("inlet")?"t1_supply_temp_c":x.includes("t2")||x.includes("outlet")?"t2_return_temp_c":x.includes("t3")||x.includes("ambient")?"t3_ambient_temp_c":x.includes("p1")?"p1_supply_bar":x.includes("p2")?"p2_return_bar":x.includes("p3")?"p3_reservoir_bar":x.includes("flow")?"flow_rate_lpm":x.includes("reservoir")?"reservoir_level_pct":x.includes("capacity")?"cooling_capacity_kw":x.includes("leak")?"leak_detected":x.includes("diff")||x.includes("delta_p")?"filter_differential_bar":x.includes("pump_1")||x.includes("pump1")||x==="pump_speed_cmd"?"pump1_duty_pct":x.includes("pump_2")||x.includes("pump2")?"pump2_duty_pct":x.match(/^fan_\d+_(speed_rpm|electrical_current)$/)||x.match(/^pump_\d+_(speed_rpm|electrical_current)$/)?j:x.includes("fan")&&x.includes("duty")?"fan_matrix_duty_pct":null},oa=async(j=!1)=>{const x=w==null?void 0:w.shadowKey;if(!x)return;Zt("APPLYING...");const N={sensor:j?"all":x,mode:j?"physics":X};j||(X==="constant"?N.value=parseFloat(ye)||0:X==="sine"?(N.base=parseFloat(ye)||25,N.amplitude=parseFloat(Mt)||5,N.period_sec=parseFloat(Bt)||20):X==="ramp"?(N.start=parseFloat(ye)||20,N.end=parseFloat(Mt)||50,N.duration_sec=parseFloat(Bt)||30):X==="random"&&(N.min=parseFloat(ye)||20,N.max=parseFloat(Mt)||30));try{const I=await(await fetch(`${c}/api/redfish-server/waveform`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(N)})).json();I.status==="success"&&I.waveforms&&M(I.waveforms),Zt(I.status==="success"?j?"Reset to Physics":"Waveform Applied!":I.message||"Error")}catch{Zt("Network Error")}},Hu=()=>{if(!g)return null;const j=Object.keys(g).filter(x=>{if(x==="system_alarm")return!1;const N=g[x]||{},E=N.writable===!0||x.includes("control_mode")||(N.uri||"").includes("CoolingControl");return Wl(x+" "+(N.description||""),{name:x,uri:N.uri||"",is_sensor:!E,is_control:E,writable:E,attributes:N.unit?[`Unit: ${N.unit}`]:[]})});return _!=="default"&&j.sort((x,N)=>{const E=g[x]||{},I=g[N]||{};if(_==="name_asc"){const z=E.name||E.description||x,V=I.name||I.description||N;return z.localeCompare(V)}if(_==="uri_asc"){const z=ls(E)||`Reg ${E.register??E.address??""}`,V=ls(I)||`Reg ${I.register??I.address??""}`;return z.localeCompare(V,void 0,{numeric:!0})||x.localeCompare(N)}if(_==="controls_first"){const z=E.writable?0:1,V=I.writable?0:1;return z!==V?z-V:(E.name||x).localeCompare(I.name||N)}return 0}),j.length===0?r.jsxs("div",{className:"empty-discovery-notice",children:[r.jsx(Vr,{size:24,className:"icon-dim",style:{marginBottom:"8px"}}),r.jsx("div",{children:"No profile sensors match the selected filter."})]}):j.map(x=>{const N=g[x],E=u[x]??0,I=N.description||x.replace(/_/g," ").toUpperCase(),z=Al(x,E,N),V=Uu(x,E,N),ee=N.writable===!0||x.includes("control_mode")||(N.uri||"").includes("CoolingControl");return r.jsxs("div",{className:"telemetry-item visual-item",children:[r.jsxs("div",{className:"grid-card-row",children:[r.jsx("div",{className:"grid-col-tag",children:r.jsx("span",{className:`tag-badge ${ee?"control-badge":"sensor-badge"}`,children:ee?"CONTROL":"SENSOR"})}),r.jsxs("div",{className:"grid-col-name",children:[Pl(x+" "+I,N.units||N.unit||[]),r.jsxs("div",{style:{display:"flex",flexDirection:"column",minWidth:0},children:[r.jsx("span",{className:"sensor-label",title:I,children:I}),(N.uri||N.register!==void 0||N.address!==void 0)&&r.jsx("span",{style:{fontSize:"0.65rem",color:"var(--text-muted, #94a3b8)",fontFamily:"monospace",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:N.uri?`${ls(N)}${N.json_path?` (${N.json_path})`:""}`:`Register ${N.register??N.address}`,children:N.uri?ls(N):`Reg ${N.register??N.address}`})]})]}),r.jsx("div",{className:"grid-col-val",children:r.jsx("span",{className:`sensor-value ${z}`,children:V})}),r.jsx("div",{className:"grid-col-status",children:(()=>{const O=x.toLowerCase();let ie=d[x];ie||(O.includes("t1")||O.includes("inlet")?ie=d.t1_supply_temp_c:O.includes("t2")||O.includes("outlet")?ie=d.t2_return_temp_c:O.includes("t3")||O.includes("ambient")?ie=d.t3_ambient_temp_c:O.includes("p1")?ie=d.p1_supply_bar:O.includes("p2")?ie=d.p2_return_bar:O.includes("p3")?ie=d.p3_reservoir_bar:O.includes("flow")?ie=d.flow_rate_lpm:O.includes("capacity")?ie=d.cooling_capacity_kw:O.includes("reservoir")?ie=d.reservoir_level_pct:O.includes("diff")||O.includes("delta_p")?ie=d.filter_differential_bar:O.includes("leak")&&(ie=d.leak_detected));const qe=ia(x),je=qe?S[qe]:null,he=N.patch_uri||N.uri,De=he?T[he]:!1;return!ie&&!je&&!De?null:r.jsxs("span",{style:{display:"inline-flex",gap:"4px",alignItems:"center"},children:[ie&&r.jsx("span",{className:`sensor-src-badge ${ie==="HW"?"hw":"sim"}`,title:ie==="HW"?"Live Physical HIL Hardware Signal":"Simulated / Synthesized Signal",children:ie}),je&&r.jsxs("span",{style:{fontSize:"0.6rem",fontWeight:700,padding:"1px 5px",borderRadius:"3px",background:"rgba(168, 85, 247, 0.2)",color:"#c084fc",border:"1px solid rgba(168, 85, 247, 0.5)"},title:`Active Shadow Pi Waveform: ${je.mode}`,children:["WF: ",String(je.mode||"").toUpperCase()]}),De&&r.jsx("span",{style:{fontSize:"0.6rem",fontWeight:700,padding:"1px 5px",borderRadius:"3px",background:"rgba(0, 242, 255, 0.15)",color:"#22d3ee",border:"1px solid rgba(0, 242, 255, 0.45)"},title:"Setpoint modified via Redfish PATCH",children:"MOD"})]})})()}),r.jsxs("div",{className:"grid-col-action",style:{display:"flex",gap:"4px",justifyContent:"flex-end"},children:[l&&r.jsx("button",{className:"tune-btn",onClick:()=>l(x),title:"Scroll to CDU Schematic and highlight component",children:r.jsx(F0,{size:11})}),r.jsx("button",{className:"tune-btn",onClick:()=>ft(x),title:ne.includes(x)?"Unpin from Real-Time Charts":"Pin to Real-Time Charts",style:ne.includes(x)?{borderColor:"#22d3ee",color:"#22d3ee",background:"rgba(0, 242, 255, 0.15)"}:{},children:r.jsx(kc,{size:11})}),(()=>{const O=ia(x);if(!ee&&!O)return null;const ie=ee&&O?"tune-btn tune-btn-both":!ee&&O?"tune-btn tune-btn-wf":"tune-btn",qe=ee&&O?"Modify SetPoint or Shadow Waveform":ee?"Modify SetPoint":"Set Shadow Pi Signal Waveform";return r.jsxs("button",{className:ie,onClick:()=>la({key:x,name:I,uri:N.patch_uri||N.uri,json_path:N.json_path||"SetPoint",currentValue:Number(E)||0,isWritable:ee,shadowKey:O}),title:qe,children:[r.jsx(ci,{size:11})," SET"]})})()]})]}),zl(x+" "+I,V,Number(E)||0)]},x)})},Vu=(j=[])=>{let x=null,N=null,E="",I=null,z=null,V=null,ee=null;for(const O of j){if(typeof O!="string")continue;const ie=O.toLowerCase();if(ie.includes("reading:")||ie.includes("readingvalue:")){const oe=O.match(/[-+]?\d*\.?\d+/);oe&&(x=parseFloat(oe[0]))}if(ie.includes("setpoint:")){const oe=O.match(/[-+]?\d*\.?\d+/);oe&&(N=parseFloat(oe[0]))}if(ie.includes("readingunits:")||ie.includes("unit:")){const oe=O.split(":");oe.length>1&&(E=oe[1].trim(),E==="Cel"&&(E="°C"),E==="L/min"&&(E="LPM"))}const qe=O.match(/['"]?Health['"]?\s*:\s*['"]?([A-Za-z]+)['"]?/i)||O.match(/['"]?Status['"]?\s*:\s*['"]?([A-Za-z]+)['"]?/i);if(qe){const oe=qe[1].toUpperCase();oe==="OK"||oe==="GOOD"||oe==="NORMAL"?I="OK":oe==="WARNING"||oe==="WARN"?I="Warning":(oe==="CRITICAL"||oe==="CRIT"||oe==="FAIL"||oe==="FAILED")&&(I="Critical")}const je=O.match(/['"]?State['"]?\s*:\s*['"]?([A-Za-z]+)['"]?/i);if(je){const oe=je[1].toUpperCase();oe==="ENABLED"?z="Enabled":oe==="DISABLED"?z="Disabled":oe==="ABSENT"&&(z="Absent")}const he=O.match(/['"]?DetectorState['"]?\s*:\s*['"]?([A-Za-z]+)['"]?/i);he&&(V=he[1]);const De=O.match(/['"]?CurrentMode['"]?\s*:\s*['"]?([A-Za-z0-9_\s]+)['"]?/i);De&&(ee=De[1].trim())}return{reading:x,setPoint:N,unit:E,health:I,state:z,detectorState:V,currentMode:ee}},Bu=()=>{if(!s||!s.endpoints||s.endpoints.length===0)return r.jsxs("div",{className:"empty-discovery-notice",children:[r.jsx(Vr,{size:24,className:"icon-dim",style:{marginBottom:"8px"}}),r.jsx("div",{children:"No live discovery data active."}),r.jsx("div",{className:"sub-text",children:'Click "RUN DISCOVERY" in the Redfish Endpoint Crawler panel below.'})]});const j=s.endpoints.filter(x=>x.odata_type==="AuthRequired"||!x.attributes||x.attributes.length===0?!1:Wl(x.name+" "+x.uri,x)).sort((x,N)=>{const E=V=>{var ee,O;return((ee=V.uri)==null?void 0:ee.includes("ControlModes"))||((O=V.name)==null?void 0:O.includes("ControlModes"))},I=V=>V.is_sensor&&!E(V)?1:V.is_control||E(V)?2:3,z=I(x)-I(N);return z!==0?z:x.name.localeCompare(N.name)||x.uri.localeCompare(N.uri)});return j.length===0?r.jsxs("div",{className:"empty-discovery-notice",children:[r.jsx(Vr,{size:24,className:"icon-dim",style:{marginBottom:"8px"}}),r.jsx("div",{children:"No discovered endpoints match the selected category filter."})]}):j.map((x,N)=>{var De,oe,me,Ge;const E=((De=x.uri)==null?void 0:De.includes("ControlModes"))||((oe=x.name)==null?void 0:oe.includes("ControlModes")),I=x.is_sensor&&!E,z=x.is_control||E,V=I?"SENSOR":z?"CONTROL":"RESOURCE",ee=I?"sensor-badge":z?"control-badge":"resource-badge",O=Vu(x.attributes),ie=O.reading!==null?O.reading:O.setPoint!==null?O.setPoint:0,qe=((me=x.name)==null?void 0:me.toLowerCase().includes("leak"))||((Ge=x.uri)==null?void 0:Ge.toLowerCase().includes("leak"))||O.detectorState!==null;let je="N/A",he="value-muted";if(E&&O.currentMode)je=O.currentMode.toUpperCase(),he="value-cyan";else if(qe&&O.detectorState){je=O.detectorState.toUpperCase();const Je=O.detectorState.toUpperCase();Je==="OK"||Je==="NORMAL"?he="value-green":Je==="CRITICAL"||Je==="ABNORMAL"||Je==="LEAK"?he="value-red":he="value-cyan"}else if(O.reading!==null)je=O.unit?`${O.reading.toFixed(1)} ${O.unit}`:`${O.reading.toFixed(1)}`,he=Al(x.name+" "+x.uri,O.reading);else if(O.setPoint!==null)je=O.unit?`${O.setPoint.toFixed(1)} ${O.unit}`:`${O.setPoint.toFixed(1)}`,he=Al(x.name+" "+x.uri,O.setPoint);else if(O.health){je=O.health.toUpperCase();const Je=O.health.toUpperCase();Je==="OK"?he="value-green":Je==="WARNING"||Je==="WARN"?he="value-yellow":Je==="CRITICAL"||Je==="CRIT"?he="value-red":he="value-cyan"}else O.unit?(je=`-- ${O.unit}`,he="value-muted"):(je="--",he="value-muted");return r.jsxs("div",{className:`telemetry-item discovered-item visual-item ${I?"sensor-border":z?"control-border":""}`,title:`Endpoint URI: ${x.uri}`,children:[r.jsxs("div",{className:"grid-card-row",children:[r.jsx("div",{className:"grid-col-tag",children:r.jsx("span",{className:`tag-badge ${ee}`,children:V})}),r.jsxs("div",{className:"grid-col-name",children:[Pl(x.name||x.uri,x.attributes),r.jsx("span",{className:"sensor-label",title:x.name,children:x.name})]}),r.jsx("div",{className:"grid-col-val",children:r.jsx("span",{className:`sensor-value ${he}`,children:je})}),r.jsxs("div",{className:"grid-col-status",children:[O.health&&r.jsxs("span",{className:`health-pill ${O.health.toLowerCase()}`,children:[O.health==="OK"?r.jsx(ol,{size:10}):r.jsx(ul,{size:10}),O.health]}),O.state&&r.jsx("span",{className:`state-pill ${O.state.toLowerCase()}`,children:O.state.toUpperCase()})]}),r.jsx("div",{className:"grid-col-action",children:z&&r.jsxs("button",{className:"tune-btn",onClick:()=>la({name:x.name,uri:x.uri,json_path:"SetPoint",currentValue:ie}),title:"Modify Redfish SetPoint",children:[r.jsx(ci,{size:11})," TUNE"]})})]}),zl(x.name||x.uri,je,ie)]},N)})},Zu=()=>{const j=u.t1_temp||u.inlet_temp||0,x=u.t2_temp||u.facility_return_temp||u.outlet_temp||0,N=u.t3_temp||u.it_return_temp||u.outlet_temp||0,E=u.t4_temp||u.outlet_temp||0;return[{key:"t1",label:"T1 (FAC_SUPPLY)",val:j,unit:"°C",color:"value-cyan"},{key:"t2",label:"T2 (FAC_RETURN)",val:x,unit:"°C",color:"value-red"},{key:"t3",label:"T3 (IT_RETURN)",val:N,unit:"°C",color:"value-red"},{key:"t4",label:"T4 (IT_SUPPLY)",val:E,unit:"°C",color:"value-cyan"},{key:"p1",label:"P1 (FAC_SUPPLY)",val:u.p1_pressure||0,unit:"bar",color:"value-cyan"},{key:"p2",label:"P2 (FAC_RETURN)",val:u.p2_pressure||0,unit:"bar",color:"value-red"},{key:"p3",label:"P3 (PUMP_1_INLET)",val:u.p3_pressure||0,unit:"bar",color:"value-cyan"},{key:"p4",label:"P4 (PUMP_1_OUTLET)",val:u.p4_pressure||0,unit:"bar",color:"value-cyan"}].filter(z=>Wl(z.key+" "+z.label)).map(z=>r.jsxs("div",{className:"telemetry-item visual-item",children:[r.jsxs("div",{className:"grid-card-row",children:[r.jsx("div",{className:"grid-col-tag",children:r.jsx("span",{className:"tag-badge sensor-badge",children:"SENSOR"})}),r.jsxs("div",{className:"grid-col-name",children:[Pl(z.key),r.jsx("span",{className:"sensor-label",children:z.label})]}),r.jsx("div",{className:"grid-col-val",children:r.jsxs("span",{className:`sensor-value ${z.color}`,children:[Number(z.val).toFixed(1),z.unit]})}),r.jsx("div",{className:"grid-col-status"}),r.jsx("div",{className:"grid-col-action"})]}),zl(z.key,`${z.val}${z.unit}`,Number(z.val))]},z.key))},Gu=((aa=n==null?void 0:n.profile_metadata)==null?void 0:aa.name)||"CDU HARDWARE",zt=h==="discovered"?((s==null?void 0:s.endpoints)||[]).filter(j=>j.attributes&&j.attributes.length>0&&j.odata_type!=="AuthRequired"):g?Object.keys(g).filter(j=>j!=="system_alarm").map(j=>{var x,N,E,I;return{name:j,uri:((x=g[j])==null?void 0:x.description)||"",is_sensor:!((N=g[j])!=null&&N.writable),is_control:((E=g[j])==null?void 0:E.writable)===!0,writable:((I=g[j])==null?void 0:I.writable)===!0}}):[],Il=zt.length,Yu=zt.filter(j=>{var x,N;return j.is_sensor&&!((x=j.uri)!=null&&x.includes("ControlModes")||(N=j.name)!=null&&N.includes("ControlModes"))}).length,Ku=zt.filter(j=>{var x,N;return j.is_control||((x=j.uri)==null?void 0:x.includes("ControlModes"))||((N=j.name)==null?void 0:N.includes("ControlModes"))||j.writable}).length,Qu=zt.filter(j=>{const x=(j.name+" "+j.uri).toLowerCase();return x.includes("ph")||x.includes("quality")||x.includes("conductivity")}).length,Xu=zt.filter(j=>(j.name+" "+j.uri).toLowerCase().includes("temp")).length,qu=zt.filter(j=>(j.name+" "+j.uri).toLowerCase().includes("press")).length,Ju=zt.filter(j=>(j.name+" "+j.uri).toLowerCase().includes("flow")).length,ef=zt.filter(j=>{const x=(j.name+" "+j.uri).toLowerCase();return(x.includes("speed")||x.includes("fan")||x.includes("pump")||x.includes("level"))&&!x.includes("ph")}).length,tf=zt.filter(j=>{const x=(j.name+" "+j.uri).toLowerCase();return x.includes("power")||x.includes("energy")||x.includes("volt")||x.includes("curr")}).length;return r.jsxs("div",{className:"hud-frame info-card",children:[r.jsx("div",{className:"hud-corner-bracket top-left"}),r.jsx("div",{className:"hud-corner-bracket top-right"}),r.jsx("div",{className:"hud-corner-bracket bottom-left"}),r.jsx("div",{className:"hud-corner-bracket bottom-right"}),r.jsxs("div",{className:"card-header-row",children:[r.jsxs("h3",{children:[r.jsx(ln,{size:18})," TELEMETRY PANEL"]}),r.jsx("span",{className:"cdu-tag-badge",children:Gu.toUpperCase()})]}),r.jsxs("div",{className:"telemetry-mode-tabs",children:[r.jsxs("button",{className:`mode-tab ${h==="profile"?"active":""}`,onClick:()=>k("profile"),children:[r.jsx(D0,{size:12})," PROFILE SENSORS"]}),r.jsxs("button",{className:`mode-tab ${h==="discovered"?"active":""}`,onClick:()=>k("discovered"),children:[r.jsx(Vr,{size:12})," DISCOVERED TELEMETRY ",Il>0&&`(${Il})`]})]}),r.jsxs("div",{className:"telemetry-icon-filters",children:[r.jsxs("button",{className:`icon-filter-btn ${y==="all"?"active":""}`,onClick:()=>v("all"),children:["ALL (",Il,")"]}),r.jsxs("button",{className:`icon-filter-btn sensors ${y==="sensors"?"active":""}`,onClick:()=>v("sensors"),children:[r.jsx(ea,{size:11})," SENSORS (",Yu,")"]}),r.jsxs("button",{className:`icon-filter-btn controls ${y==="controls"?"active":""}`,onClick:()=>v("controls"),children:[r.jsx(Br,{size:11})," CONTROLS (",Ku,")"]}),r.jsxs("button",{className:`icon-filter-btn ph ${y==="ph"?"active":""}`,onClick:()=>v("ph"),children:[r.jsx(cl,{size:11})," pH / CHEM (",Qu,")"]}),r.jsxs("button",{className:`icon-filter-btn temp ${y==="temp"?"active":""}`,onClick:()=>v("temp"),children:[r.jsx(fl,{size:11})," TEMP (",Xu,")"]}),r.jsxs("button",{className:`icon-filter-btn press ${y==="press"?"active":""}`,onClick:()=>v("press"),children:[r.jsx(dl,{size:11})," PRESS (",qu,")"]}),r.jsxs("button",{className:`icon-filter-btn flow ${y==="flow"?"active":""}`,onClick:()=>v("flow"),children:[r.jsx(al,{size:11})," FLOW (",Ju,")"]}),r.jsxs("button",{className:`icon-filter-btn speed ${y==="speed"?"active":""}`,onClick:()=>v("speed"),children:[r.jsx(Br,{size:11})," SPEED (",ef,")"]}),r.jsxs("button",{className:`icon-filter-btn power ${y==="power"?"active":""}`,onClick:()=>v("power"),children:[r.jsx(on,{size:11})," POWER (",tf,")"]}),r.jsxs("div",{style:{marginLeft:"auto",display:"flex",gap:"6px",alignItems:"center",flexWrap:"wrap"},children:[Object.keys(S).length>0&&r.jsxs("button",{className:"tune-btn",onClick:async()=>{try{(await(await fetch(`${c}/api/redfish-server/waveform`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sensor:"all",mode:"physics"})})).json()).status==="success"&&M({})}catch{}},title:"Reset all Shadow Pi waveform overrides to normal physics",style:{borderColor:"rgba(168, 85, 247, 0.6)",color:"#c084fc"},children:["CLEAR WAVEFORMS (",Object.keys(S).length,")"]}),Object.keys(T).length>0&&r.jsxs("button",{className:"tune-btn",onClick:()=>L({}),title:"Clear MOD modification tracking badges",children:["CLEAR MOD BADGES (",Object.keys(T).length,")"]}),r.jsxs("select",{className:"crawler-sort-select",value:_,onChange:j=>p(j.target.value),title:"Sort telemetry sensors",children:[r.jsx("option",{value:"default",children:"Sort: Profile Order"}),r.jsx("option",{value:"name_asc",children:"Sort: Name (A → Z)"}),r.jsx("option",{value:"uri_asc",children:"Sort: Endpoint Path (A → Z)"}),r.jsx("option",{value:"controls_first",children:"Sort: Controls First"})]})]})]}),ne.length>0&&r.jsxs("div",{className:"hud-sparklines-strip",style:{marginBottom:"10px"},children:[r.jsxs("div",{className:"sparklines-header",children:[r.jsxs("span",{className:"sparklines-title",children:[r.jsx(kc,{size:12})," PINNED REAL-TIME CHARTS (",ne.length,")"]}),r.jsxs("span",{style:{display:"inline-flex",gap:"6px",alignItems:"center"},children:[r.jsxs("select",{className:"crawler-sort-select",value:b,onChange:j=>Z(j.target.value),title:"Charts per row",style:{padding:"2px 6px",fontSize:"9px"},children:[r.jsx("option",{value:"8",children:"8 / Row"}),r.jsx("option",{value:"7",children:"7 / Row"}),r.jsx("option",{value:"6",children:"6 / Row"}),r.jsx("option",{value:"5",children:"5 / Row"}),r.jsx("option",{value:"4",children:"4 / Row"}),r.jsx("option",{value:"3",children:"3 / Row"}),r.jsx("option",{value:"2",children:"2 / Row"}),r.jsx("option",{value:"auto",children:"Auto"})]}),r.jsx("button",{className:"tune-btn",onClick:()=>{we([]);try{localStorage.setItem("commissioner_pinned_charts",JSON.stringify([]))}catch{}},title:"Clear all pinned charts",style:{padding:"2px 7px",fontSize:"9px"},children:"CLEAR ALL"})]})]}),r.jsx("div",{className:"sparklines-grid",style:b==="auto"?{gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))"}:{gridTemplateColumns:`repeat(${b}, minmax(0, 1fr))`},children:ne.map(j=>{const x=(g==null?void 0:g[j])||{},N=x.name||x.description||j,E=x.unit||x.units||"",I=u[j];return r.jsxs("div",{className:"sparkline-card",onClick:()=>{U({title:N,dataKey:j,unit:E,color:"#22d3ee"}),re(!1),le(0)},style:{cursor:"pointer"},title:"Click to expand chart",children:[r.jsxs("div",{className:"sparkline-label-row",children:[r.jsx("span",{className:"sparkline-metric-name",title:N,children:N}),r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px"},children:[r.jsxs("select",{className:"crawler-sort-select",value:Fe(j),onClick:z=>z.stopPropagation(),onChange:z=>_t(j,z.target.value),title:"Select visualizer type",style:{padding:"1px 4px",fontSize:"8px"},children:[r.jsx("option",{value:"sparkline",children:"Line"}),r.jsx("option",{value:"gauge",children:"Gauge"}),r.jsx("option",{value:"boolean",children:"Bool"}),r.jsx("option",{value:"enum",children:"Enum"})]}),r.jsx("button",{onClick:z=>{z.stopPropagation(),ft(j)},title:"Unpin from Real-Time Charts",style:{background:"none",border:"none",color:"#94a3b8",cursor:"pointer",padding:0,display:"flex"},children:r.jsx(di,{size:12})})]})]}),(()=>{const z=Fe(j);if(z==="gauge"){const V=Number(b),ee=V===2?110:V===3?96:V>=5?64:82;return r.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",flex:1},children:r.jsx(wh,{value:Number(I)||0,max:x.max||100,title:"",unit:E,size:ee})})}if(z==="boolean"){const V=I===!0||I===1||I==="1"||String(I).toLowerCase()==="true"||String(I).toLowerCase()==="critical";return r.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"32px"},children:r.jsx("span",{style:{fontSize:"0.75rem",fontWeight:700,padding:"3px 10px",borderRadius:"4px",background:V?"rgba(239, 68, 68, 0.2)":"rgba(34, 197, 94, 0.15)",color:V?"#f87171":"#4ade80",border:`1px solid ${V?"rgba(239, 68, 68, 0.5)":"rgba(34, 197, 94, 0.4)"}`},children:V?"ACTIVE / TRIP (1)":"OK / NORMAL (0)"})})}return z==="enum"?r.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"32px"},children:r.jsx("span",{style:{fontSize:"0.75rem",fontWeight:700,padding:"3px 10px",borderRadius:"4px",background:"rgba(168, 85, 247, 0.18)",color:"#c084fc",border:"1px solid rgba(168, 85, 247, 0.45)",fontFamily:"monospace"},children:I!=null?String(I).toUpperCase():"--"})}):r.jsxs(r.Fragment,{children:[r.jsx("div",{style:{fontSize:"0.78rem",fontWeight:700,color:"#22d3ee",textAlign:"right"},children:I!=null?`${I} ${E}`:"--"}),r.jsx(Sc,{data:m,dataKey:j,color:"#22d3ee",height:32})]})})()]},j)})})]}),r.jsx("div",{className:"telemetry-list",children:h==="discovered"?Bu():g?Hu():Zu()}),w&&(()=>{var N,E,I;const j=((N=w==null?void 0:w.uri)==null?void 0:N.includes("ControlModes"))||((E=w==null?void 0:w.uri)==null?void 0:E.includes("CoolingControl"))||((I=w==null?void 0:w.name)==null?void 0:I.includes("ControlModes")),x=!j&&Be==="waveform"&&!!w.shadowKey;return r.jsx("div",{className:"tuner-modal-overlay",children:r.jsxs("div",{className:`hud-frame tuner-modal ${x?"waveform-theme":""}`,children:[r.jsxs("div",{className:"tuner-header",children:[r.jsxs("h4",{children:[j?r.jsx(Br,{size:16}):x?r.jsx(bc,{size:16}):r.jsx(ci,{size:16}),j?"MASTER CONTROL MODES TUNER":x?"SHADOW PI WAVEFORM GENERATOR":"MODIFY REDFISH PARAMETER"]}),r.jsx("button",{className:"close-btn",onClick:()=>Q(null),children:r.jsx(di,{size:16})})]}),r.jsxs("div",{className:"tuner-body",children:[r.jsx("div",{className:"control-target-title",children:w.name}),r.jsx("div",{className:"control-target-uri",children:w.uri}),o&&w.key&&(()=>{const z=Array.isArray(i[w.key])?i[w.key]:[],V=[{id:"inlet_temp",label:"T1",desc:"T1 — Supply Water Temp (to Rack)",kind:"temp"},{id:"outlet_temp",label:"T2",desc:"T2 — Return Water Temp (from Rack)",kind:"temp"},{id:"t3_ambient_temp",label:"T3",desc:"T3 — Ambient Air Intake Temp",kind:"temp"},{id:"p1_pressure",label:"P1",desc:"P1 — Supply Coolant Pressure",kind:"press"},{id:"p2_pressure",label:"P2",desc:"P2 — Return Coolant Pressure",kind:"press"},{id:"p3_pressure",label:"P3",desc:"P3 — Reservoir / Pump Head Pressure",kind:"press"},{id:"flow_rate",label:"F1",desc:"F1 — Secondary Coolant Flow Meter",kind:"flow"},{id:"pump_speed",label:"Pump 1",desc:"Pump 1 — Primary Circulation Pump",kind:"pump"},{id:"pump2_speed",label:"Pump 2",desc:"Pump 2 — Redundant Circulation Pump",kind:"pump"},{id:"fan_matrix_duty",label:"Fans (All)",desc:"Fan Matrix — All 15 Radiator Fans",kind:"fan"},{id:"leak_detected",label:"Leak",desc:"Leak Detector — Drip Pan Dry Contact",kind:"leak"},...Array.from({length:15},(ee,O)=>({id:`fan_${O+1}`,label:`Fan ${O+1}`,desc:`Fan ${O+1} — EC Radiator Fan Module #${O+1}`,kind:"fan"}))];return r.jsxs("div",{style:{marginBottom:"10px",padding:"6px 8px",background:"rgba(15, 23, 42, 0.6)",border:"1px solid rgba(0, 242, 255, 0.2)",borderRadius:"4px"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"5px"},children:[r.jsx("span",{style:{fontSize:"0.68rem",color:"#94a3b8",fontWeight:600},children:"SCHEMATIC LINKS (MULTI-SELECT):"}),a&&r.jsx("button",{type:"button",className:"tune-btn",onClick:async()=>{const ee=await a();Zt((ee==null?void 0:ee.status)==="success"?"Links Saved to Profile!":(ee==null?void 0:ee.message)||"Save Failed")},style:{padding:"1px 6px",fontSize:"0.62rem"},title:"Save schematic links into the profile JSON file",children:"SAVE TO PROFILE"})]}),r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"4px"},children:V.map(ee=>{const O=z.includes(ee.id);return r.jsxs("button",{type:"button",className:"tune-btn",onClick:()=>o(ee.id,w.key),title:ee.desc,style:O?{borderColor:"#22d3ee",color:"#22d3ee",background:"rgba(0, 242, 255, 0.18)",padding:"5px 8px",fontSize:"0.66rem",display:"inline-flex",flexDirection:"column",alignItems:"center",gap:"4px",minWidth:"54px"}:{padding:"5px 8px",fontSize:"0.66rem",opacity:.78,display:"inline-flex",flexDirection:"column",alignItems:"center",gap:"4px",minWidth:"54px"},children:[r.jsx("span",{children:ee.label}),r.jsx(Sh,{kind:ee.kind,id:ee.id,size:28})]},ee.id)})})]})})(),!j&&w.shadowKey&&w.isWritable!==!1&&r.jsxs("div",{style:{marginBottom:"12px"},children:[r.jsxs("div",{className:"mode-btn-row",children:[r.jsx("button",{className:`mode-btn ${Be==="setpoint"?"active":""}`,onClick:()=>K("setpoint"),title:"Send a live Redfish PATCH command to the target device",children:"DIRECT SETPOINT (PATCH)"}),r.jsx("button",{className:`mode-btn ${Be==="waveform"?"active":""}`,onClick:()=>K("waveform"),title:"Override this signal on the Shadow Pi simulator with a waveform",children:"SHADOW WAVEFORM"})]}),r.jsx("div",{style:{fontSize:"0.7rem",color:"#94a3b8",marginTop:"5px"},children:Be==="waveform"?"Overrides this signal on the Shadow Pi simulator with a programmable waveform.":"Sends a live Redfish PATCH command to the target CDU or Shadow Pi."})]}),!j&&Be==="waveform"&&w.shadowKey?(()=>{const z=w.shadowKey==="leak_detected";return r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:[r.jsxs("label",{style:{fontSize:"0.75rem",color:"#94a3b8"},children:["WAVEFORM MODE (",w.shadowKey,")",r.jsx("select",{className:"crawler-sort-select",value:z&&!["constant","physics"].includes(X)?"constant":X,onChange:V=>{Ze(V.target.value),z&&V.target.value==="constant"&&ye!=="0"&&ye!=="1"&&lt("1")},style:{width:"100%",marginTop:"4px",padding:"6px"},children:z?r.jsxs(r.Fragment,{children:[r.jsx("option",{value:"constant",children:"Constant (Discrete State)"}),r.jsx("option",{value:"physics",children:"Physics (Normal)"})]}):r.jsxs(r.Fragment,{children:[r.jsx("option",{value:"sine",children:"Sine Wave"}),r.jsx("option",{value:"constant",children:"Constant"}),r.jsx("option",{value:"ramp",children:"Ramp"}),r.jsx("option",{value:"random",children:"Random"}),r.jsx("option",{value:"physics",children:"Physics (Normal)"})]})})]}),X!=="physics"&&z&&r.jsxs("label",{style:{fontSize:"0.72rem",color:"#94a3b8"},children:["DISCRETE STATE",r.jsxs("select",{className:"crawler-sort-select",value:ye==="0"?"0":"1",onChange:V=>lt(V.target.value),style:{width:"100%",marginTop:"4px",padding:"6px"},children:[r.jsx("option",{value:"0",children:"OK (No Leak)"}),r.jsx("option",{value:"1",children:"CRITICAL (Leak Detected)"})]})]}),X!=="physics"&&!z&&r.jsxs("div",{style:{display:"flex",gap:"8px"},children:[r.jsxs("label",{style:{flex:1,fontSize:"0.72rem",color:"#94a3b8"},children:[X==="constant"?"Value":X==="sine"?"Base":X==="ramp"?"Start":"Min",r.jsx("input",{type:"number",value:ye,onChange:V=>lt(V.target.value),style:{width:"100%",marginTop:"3px",padding:"5px",background:"#0f172a",border:"1px solid #334155",color:"#fff",borderRadius:"4px"}})]}),(X==="sine"||X==="ramp"||X==="random")&&r.jsxs("label",{style:{flex:1,fontSize:"0.72rem",color:"#94a3b8"},children:[X==="sine"?"Amplitude":X==="ramp"?"End":"Max",r.jsx("input",{type:"number",value:Mt,onChange:V=>hr(V.target.value),style:{width:"100%",marginTop:"3px",padding:"5px",background:"#0f172a",border:"1px solid #334155",color:"#fff",borderRadius:"4px"}})]}),(X==="sine"||X==="ramp")&&r.jsxs("label",{style:{flex:1,fontSize:"0.72rem",color:"#94a3b8"},children:[X==="sine"?"Period (s)":"Duration (s)",r.jsx("input",{type:"number",value:Bt,onChange:V=>ss(V.target.value),style:{width:"100%",marginTop:"3px",padding:"5px",background:"#0f172a",border:"1px solid #334155",color:"#fff",borderRadius:"4px"}})]})]}),un&&r.jsx("div",{style:{fontSize:"0.78rem",color:"#38bdf8",fontWeight:600},children:un}),r.jsxs("div",{style:{display:"flex",gap:"8px",marginTop:"6px"},children:[r.jsx("button",{className:"cancel-btn",onClick:()=>Q(null),style:{padding:"8px 12px"},children:"CLOSE"}),r.jsx("button",{className:"tune-btn",onClick:()=>oa(!0),style:{padding:"8px 12px"},children:"RESET ALL"}),r.jsxs("button",{className:"send-patch-btn",onClick:()=>oa(!1),style:{flex:1,padding:"8px"},children:[r.jsx(wc,{size:12})," APPLY WAVEFORM"]})]})]})})():j?r.jsxs("div",{className:"controlmodes-section",children:[r.jsxs("div",{className:"mode-selector-group",children:[r.jsx("label",{className:"section-label",children:"SYSTEM OPERATING MODE:"}),r.jsxs("div",{className:"mode-btn-row",children:[r.jsx("button",{className:`mode-btn ${pn==="Manual"?"active":""}`,onClick:()=>El("Manual"),children:"MANUAL"}),r.jsx("button",{className:`mode-btn ${pn==="Auto"?"active":""}`,onClick:()=>El("Auto"),children:"AUTO"}),r.jsx("button",{className:`mode-btn ${pn==="ConstdT"?"active":""}`,onClick:()=>El("ConstdT"),children:"CONST dT"})]})]}),r.jsxs("div",{className:"mode-selector-group",style:{marginTop:"12px"},children:[r.jsx("label",{className:"section-label",children:"PUMP CONTROL SCOPE:"}),r.jsxs("div",{className:"mode-btn-row",children:[r.jsx("button",{className:`mode-btn scope ${hn==="Single"?"active":""}`,onClick:()=>ta("Single"),children:"SINGLE (Unlocks Individual Pumps)"}),r.jsx("button",{className:`mode-btn scope ${hn==="Group"?"active":""}`,onClick:()=>ta("Group"),children:"GROUP (Synchronized Speed)"})]})]}),r.jsxs("div",{className:"duty-sliders-group",style:{marginTop:"14px"},children:[r.jsxs("div",{className:"tune-input-row",children:[r.jsx("label",{children:"GROUP PUMP TARGET DUTY:"}),r.jsx("input",{type:"number",className:"tune-num-input",value:Ll,onChange:z=>ra(z.target.value)})," %"]}),r.jsx("input",{type:"range",min:"0",max:"100",value:Ll,onChange:z=>ra(z.target.value),className:"tune-range-slider"}),r.jsxs("div",{className:"tune-input-row",style:{marginTop:"10px"},children:[r.jsx("label",{children:"GROUP FAN TARGET DUTY:"}),r.jsx("input",{type:"number",className:"tune-num-input",value:Tl,onChange:z=>na(z.target.value)})," %"]}),r.jsx("input",{type:"range",min:"0",max:"100",value:Tl,onChange:z=>na(z.target.value),className:"tune-range-slider"})]})]}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"tune-input-row",children:[r.jsx("label",{children:"SETPOINT VALUE:"}),r.jsx("input",{type:"number",className:"tune-num-input",value:F,onChange:z=>ve(z.target.value)})]}),r.jsxs("div",{className:"slider-container",children:[r.jsx("input",{type:"range",min:"0",max:"100",value:F,onChange:z=>ve(z.target.value),className:"tune-range-slider"}),r.jsxs("div",{className:"slider-range-labels",children:[r.jsx("span",{children:"0"}),r.jsx("span",{children:"50"}),r.jsx("span",{children:"100"})]})]})]}),vt&&r.jsx("div",{className:`patch-msg ${vt.type}`,children:vt.text}),!x&&r.jsxs("div",{className:"tuner-actions",children:[r.jsx("button",{className:"cancel-btn",onClick:()=>Q(null),children:"CLOSE"}),!j&&r.jsx("button",{className:"tune-btn",onClick:()=>ve((w==null?void 0:w.defaultValue)??50),disabled:Ce,title:"Set input to default nominal value (50)",style:{padding:"8px 12px"},children:"SET DEFAULT"}),r.jsxs("button",{className:"send-patch-btn",onClick:$u,disabled:Ce,children:[r.jsx(wc,{size:13})," ",Ce?"APPLYING MODES...":j?"APPLY MASTER MODES":"SEND REDFISH PATCH"]})]})]})]})})})(),r.jsx("style",{children:`
                .card-header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 8px;
                }
                .cdu-tag-badge {
                    font-size: 13px;
                    font-weight: 700;
                    letter-spacing: 0.6px;
                    font-family: var(--font-header);
                    color: #e2e8f0;
                    background: rgba(148, 163, 184, 0.12);
                    border: 1px solid rgba(148, 163, 184, 0.35);
                    padding: 3px 10px;
                    border-radius: 4px;
                }
                .telemetry-mode-tabs {
                    display: flex;
                    gap: 6px;
                    margin-bottom: 8px;
                }
                .mode-tab {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 5px;
                    background: rgba(15, 23, 42, 0.6);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    color: var(--text-muted);
                    padding: 5px 8px;
                    border-radius: 4px;
                    font-size: 10px;
                    font-family: var(--font-header);
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .mode-tab.active {
                    background: var(--primary-glow);
                    color: #0f172a;
                    font-weight: bold;
                    border-color: var(--primary-glow);
                }
                .telemetry-icon-filters {
                    display: flex;
                    gap: 4px;
                    flex-wrap: wrap;
                    margin-bottom: 12px;
                }
                .icon-filter-btn {
                    display: flex;
                    align-items: center;
                    gap: 3px;
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    color: var(--text-muted);
                    padding: 3px 7px;
                    border-radius: 4px;
                    font-size: 9.5px;
                    font-family: var(--font-header);
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .icon-filter-btn.active {
                    background: var(--secondary-glow);
                    color: #0f172a;
                    font-weight: bold;
                }
                .icon-filter-btn.active.temp { background: #f87171; color: #0f172a; }
                .icon-filter-btn.active.press { background: #c084fc; color: #0f172a; }
                .icon-filter-btn.active.flow { background: #4ade80; color: #0f172a; }
                .icon-filter-btn.active.speed { background: #38bdf8; color: #0f172a; }
                .icon-filter-btn.active.power { background: #facc15; color: #0f172a; }

                .radial-gauges-row {
                    display: flex;
                    justify-content: space-around;
                    flex-wrap: wrap;
                    gap: 12px;
                    margin-bottom: 12px;
                    padding-bottom: 12px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }

                /* HUD Real-Time Sparklines Strip */
                .hud-sparklines-strip {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    margin-bottom: 12px;
                    padding: 8px 10px;
                    background: rgba(10, 18, 36, 0.6);
                    border: 1px solid rgba(0, 242, 255, 0.15);
                    border-radius: 6px;
                }
                .sparklines-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-bottom: 4px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
                }
                .sparklines-title {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    font-size: 10px;
                    font-family: var(--font-header);
                    letter-spacing: 1px;
                    color: var(--primary-glow);
                }
                .sparklines-badge {
                    font-size: 8.5px;
                    padding: 1px 6px;
                    border-radius: 3px;
                    background: rgba(0, 242, 255, 0.1);
                    color: var(--primary-glow);
                    letter-spacing: 0.5px;
                    font-family: var(--font-header);
                }
                .sparklines-grid {
                    display: grid;
                    grid-template-columns: repeat(4, minmax(0, 1fr));
                    gap: 8px;
                }
                @media (max-width: 768px) {
                    .sparklines-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }
                .sparkline-card {
                    display: flex;
                    flex-direction: column;
                    gap: 3px;
                    padding: 6px 8px;
                    background: rgba(15, 23, 42, 0.45);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 4px;
                    overflow: hidden;
                }
                .sparkline-label-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                    font-size: 9px;
                    font-family: var(--font-header);
                    letter-spacing: 0.5px;
                }
                .sparkline-metric-name {
                    color: var(--text-muted);
                    font-size: 8.5px;
                }
                .sparkline-val {
                    font-family: var(--font-data);
                    font-weight: 600;
                    font-size: 10px;
                }
                .hud-sparkline {
                    width: 100%;
                    max-width: 100%;
                    height: auto;
                }
                .telemetry-list {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    max-height: 460px;
                    overflow-y: auto;
                    padding-right: 4px;
                    scrollbar-width: thin;
                    scrollbar-color: rgba(0, 242, 255, 0.45) rgba(15, 23, 42, 0.6);
                }
                .telemetry-list::-webkit-scrollbar {
                    width: 6px;
                }
                .telemetry-list::-webkit-scrollbar-track {
                    background: rgba(15, 23, 42, 0.6);
                    border-radius: 3px;
                }
                .telemetry-list::-webkit-scrollbar-thumb {
                    background: rgba(0, 242, 255, 0.4);
                    border-radius: 3px;
                    border: 1px solid rgba(0, 242, 255, 0.2);
                }
                .telemetry-list::-webkit-scrollbar-thumb:hover {
                    background: rgba(0, 242, 255, 0.75);
                }
                .telemetry-item.visual-item {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    padding: 8px 12px;
                    background: rgba(15, 23, 42, 0.5);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 6px;
                    transition: all 0.2s ease;
                }
                .telemetry-item.visual-item:hover {
                    background: rgba(15, 23, 42, 0.8);
                    border-color: rgba(0, 242, 255, 0.3);
                    box-shadow: 0 0 10px rgba(0, 242, 255, 0.1);
                }

                /* 5-Column Desktop Grid Layout (Tag, Name, Value, Status, Action) */
                .grid-card-row {
                    display: grid;
                    grid-template-columns: 68px 1fr 90px 115px 55px;
                    align-items: center;
                    gap: 8px;
                    width: 100%;
                }
                .grid-col-tag {
                    display: flex;
                    align-items: center;
                }
                .grid-col-name {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    min-width: 140px;
                    overflow: hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                }
                .grid-col-val {
                    text-align: right;
                }
                .grid-col-status {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                .grid-col-action {
                    display: flex;
                    justify-content: flex-end;
                }

                /* Responsive Portrait Mode Layout Adaptations (Swaps Value & Action in Portrait ONLY) */
                @media (orientation: portrait), (max-width: 900px) {
                    .telemetry-mode-tabs {
                        flex-wrap: wrap;
                    }
                    .telemetry-icon-filters {
                        flex-wrap: wrap;
                    }
                    .grid-card-row {
                        grid-template-columns: auto minmax(130px, 1fr) auto;
                        grid-template-areas:
                            "tag name val"
                            "action status status";
                        row-gap: 6px;
                    }
                    .grid-col-tag { grid-area: tag; }
                    .grid-col-name { grid-area: name; min-width: 130px; }
                    .grid-col-val { 
                        grid-area: val; 
                        text-align: right; 
                        justify-self: end;
                    }
                    .grid-col-action { 
                        grid-area: action; 
                        justify-content: flex-start; 
                    }
                    .grid-col-status { 
                        grid-area: status; 
                        justify-content: flex-end; 
                    }
                    .sensor-label { min-width: 100px; }
                }

                .tune-btn {
                    display: flex;
                    align-items: center;
                    gap: 3px;
                    background: rgba(168, 85, 247, 0.2);
                    border: 1px solid #c084fc;
                    color: #c084fc;
                    font-size: 9px;
                    font-family: var(--font-header);
                    font-weight: bold;
                    padding: 2px 6px;
                    border-radius: 3px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .tune-btn:hover {
                    background: #c084fc;
                    color: #0f172a;
                    box-shadow: 0 0 8px rgba(192, 132, 252, 0.4);
                }
                .sensor-icon {
                    flex-shrink: 0;
                }
                .sensor-icon.ph { color: #e879f9; }
                .sensor-icon.temp { color: #f87171; }
                .sensor-icon.press { color: #c084fc; }
                .sensor-icon.flow { color: #4ade80; }
                .sensor-icon.speed { color: #38bdf8; }
                .sensor-icon.power { color: #facc15; }
                .sensor-icon.default { color: var(--secondary-glow); }
                
                .mini-bar-track {
                    width: 100%;
                    height: 3px;
                    background: rgba(255, 255, 255, 0.08);
                    border-radius: 2px;
                    overflow: hidden;
                }
                .mini-bar-fill {
                    height: 100%;
                    border-radius: 2px;
                    transition: width 0.4s ease, background 0.4s ease;
                }
                .telemetry-item.discovered-item {
                    gap: 6px;
                }
                .health-pill {
                    display: flex;
                    align-items: center;
                    gap: 3px;
                    font-size: 8.5px;
                    font-family: var(--font-header);
                    font-weight: bold;
                    padding: 1px 5px;
                    border-radius: 3px;
                }
                .health-pill.ok {
                    background: rgba(34, 197, 94, 0.15);
                    color: #4ade80;
                    border: 1px solid rgba(34, 197, 94, 0.3);
                }
                .health-pill.warning {
                    background: rgba(234, 179, 8, 0.15);
                    color: #facc15;
                    border: 1px solid rgba(234, 179, 8, 0.3);
                }
                .health-pill.critical {
                    background: rgba(239, 68, 68, 0.15);
                    color: #f87171;
                    border: 1px solid rgba(239, 68, 68, 0.3);
                }
                .state-pill {
                    font-size: 8.5px;
                    font-family: var(--font-header);
                    font-weight: bold;
                    padding: 1px 5px;
                    border-radius: 3px;
                }
                .state-pill.enabled {
                    background: rgba(0, 242, 255, 0.1);
                    color: var(--secondary-glow);
                    border: 1px solid rgba(0, 242, 255, 0.2);
                }
                .state-pill.disabled {
                    background: rgba(148, 163, 184, 0.1);
                    color: #94a3b8;
                    border: 1px solid rgba(148, 163, 184, 0.2);
                }
                .tag-badge {
                    font-size: 8px;
                    font-family: var(--font-header);
                    padding: 1px 5px;
                    border-radius: 3px;
                    font-weight: bold;
                }
                .sensor-badge { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
                .control-badge { background: rgba(168, 85, 247, 0.2); color: #c084fc; }
                .resource-badge { background: rgba(56, 189, 248, 0.2); color: #38bdf8; }
                .sensor-border { border-left: 3px solid #4ade80; }
                .control-border { border-left: 3px solid #c084fc; }
                .empty-discovery-notice {
                    padding: 24px;
                    text-align: center;
                    color: var(--text-muted);
                    font-size: 11px;
                    font-family: var(--font-header);
                    background: rgba(15, 23, 42, 0.3);
                    border-radius: 6px;
                    border: 1px strokeDasharray="4 2" stroke="rgba(255,255,255,0.1)";
                }
                .empty-discovery-notice .sub-text {
                    font-size: 10px;
                    margin-top: 4px;
                    opacity: 0.7;
                }
                .sensor-label {
                    color: var(--text-main);
                    font-family: var(--font-header);
                    font-size: 13px;
                    font-weight: bold;
                    letter-spacing: 0.2px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .sensor-value {
                    font-family: var(--font-data);
                    font-weight: bold;
                    font-size: 13px;
                }
                .value-cyan { color: var(--secondary-glow); }
                .value-red { color: var(--status-critical); }
                .value-green { color: var(--status-ok); }
                .value-muted { color: var(--text-muted); opacity: 0.6; }

                /* SetPoint Tuner Modal Styles */
                .tuner-modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(15, 23, 42, 0.8);
                    backdrop-filter: blur(6px);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 9999;
                }
                .tuner-modal {
                    width: 90%;
                    max-width: 440px;
                    max-height: 90vh;
                    overflow-y: auto;
                    background: #0f172a;
                    border: 1px solid var(--secondary-glow);
                    box-shadow: 0 0 30px rgba(0, 242, 255, 0.25);
                    padding: 20px;
                    border-radius: 8px;
                }
                .tuner-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 16px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    padding-bottom: 10px;
                }
                .tuner-header h4 {
                    margin: 0;
                    font-family: var(--font-header);
                    color: var(--secondary-glow);
                    font-size: 13px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .close-btn {
                    background: none;
                    border: none;
                    color: var(--text-muted);
                    cursor: pointer;
                }
                .close-btn:hover { color: var(--text-main); }
                .control-target-title {
                    font-family: var(--font-header);
                    font-size: 14px;
                    font-weight: bold;
                    color: var(--text-main);
                    margin-bottom: 4px;
                }
                .control-target-uri {
                    font-family: var(--font-data);
                    font-size: 11px;
                    color: var(--secondary-glow);
                    margin-bottom: 16px;
                    word-break: break-all;
                }
                .section-label {
                    font-family: var(--font-header);
                    font-size: 10px;
                    color: var(--secondary-glow);
                    letter-spacing: 0.5px;
                    margin-bottom: 6px;
                    display: block;
                    font-weight: bold;
                }
                .mode-btn-row {
                    display: flex;
                    gap: 6px;
                }
                .mode-btn {
                    flex: 1;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    color: var(--text-muted);
                    padding: 6px 10px;
                    border-radius: 4px;
                    font-size: 10.5px;
                    font-family: var(--font-header);
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .mode-btn:hover {
                    background: rgba(0, 242, 255, 0.1);
                    color: var(--text-main);
                    border-color: rgba(0, 242, 255, 0.3);
                }
                .mode-btn.active {
                    background: rgba(0, 242, 255, 0.2);
                    color: #ffffff;
                    border-color: var(--secondary-glow);
                    box-shadow: 0 0 10px rgba(0, 242, 255, 0.3);
                }
                .mode-btn.scope {
                    font-size: 9.5px;
                }
                .tune-input-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 12px;
                }
                .tune-input-row label {
                    font-family: var(--font-header);
                    font-size: 11px;
                    color: var(--text-muted);
                }
                .tune-num-input {
                    background: rgba(15, 23, 42, 0.8);
                    border: 1px solid var(--secondary-glow);
                    color: var(--secondary-glow);
                    font-family: var(--font-data);
                    font-size: 16px;
                    font-weight: bold;
                    padding: 6px 12px;
                    border-radius: 4px;
                    width: 100px;
                    text-align: right;
                }
                .slider-container {
                    margin-bottom: 20px;
                }
                .tune-range-slider {
                    width: 100%;
                    accent-color: var(--secondary-glow);
                    cursor: pointer;
                }
                .slider-range-labels {
                    display: flex;
                    justify-content: space-between;
                    font-size: 10px;
                    font-family: var(--font-data);
                    color: var(--text-muted);
                    margin-top: 4px;
                }
                .patch-msg {
                    padding: 8px 12px;
                    border-radius: 4px;
                    font-size: 11px;
                    font-family: var(--font-header);
                    margin-bottom: 16px;
                }
                .patch-msg.success {
                    background: rgba(34, 197, 94, 0.15);
                    border: 1px solid #4ade80;
                    color: #4ade80;
                }
                .patch-msg.error {
                    background: rgba(239, 68, 68, 0.15);
                    border: 1px solid #f87171;
                    color: #f87171;
                }
                .tuner-actions {
                    display: flex;
                    justify-content: flex-end;
                    gap: 10px;
                }
                .cancel-btn {
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    color: var(--text-muted);
                    padding: 6px 14px;
                    border-radius: 4px;
                    font-size: 11px;
                    font-family: var(--font-header);
                    cursor: pointer;
                }
                .send-patch-btn {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    background: var(--primary-glow);
                    border: 1px solid var(--primary-glow);
                    color: #0f172a;
                    font-weight: bold;
                    padding: 6px 16px;
                    border-radius: 4px;
                    font-size: 11px;
                    font-family: var(--font-header);
                    cursor: pointer;
                }
                .send-patch-btn:disabled { opacity: 0.6; cursor: not-allowed; }
                .tuner-modal.waveform-theme {
                    border-color: rgba(168, 85, 247, 0.55);
                    box-shadow: 0 0 24px rgba(168, 85, 247, 0.2);
                }
                .tuner-modal.waveform-theme .tuner-header h4 {
                    color: #c084fc;
                }
                .tuner-modal.waveform-theme .send-patch-btn {
                    background: rgba(168, 85, 247, 0.2);
                    border-color: #a855f7;
                    color: #e9d5ff;
                }
                .tuner-modal.waveform-theme .send-patch-btn:hover {
                    background: #a855f7;
                    color: #0f172a;
                }
                .tune-btn.tune-btn-wf {
                    border-color: rgba(168, 85, 247, 0.55);
                    color: #c084fc;
                    background: rgba(168, 85, 247, 0.12);
                }
                .tune-btn.tune-btn-wf:hover {
                    background: #a855f7;
                    color: #0f172a;
                }
                .tune-btn.tune-btn-both {
                    border-color: rgba(168, 85, 247, 0.65);
                    background: linear-gradient(90deg, rgba(0, 242, 255, 0.15) 0%, rgba(168, 85, 247, 0.18) 100%);
                    color: #e2e8f0;
                }
            `}),P&&(()=>{var he,De,oe;const j=$?de:m,x=30,N=Math.max(0,j.length-x),E=Math.min(ue,N),I=$&&j.length>x?j.length-x-E:0,z=$&&j.length>x?j.slice(I,j.length-E):j,V=A==="datapoint"?$?D!==null&&D>=I&&D<I+z.length?D-I:null:te?(()=>{const me=z.findIndex(Ge=>(Ge==null?void 0:Ge.timestamp)===te);return me>=0?me:null})():Y:Y,ee=z.map(me=>Number(me==null?void 0:me[P.dataKey])).filter(me=>!Number.isNaN(me)),O=ee.length?Math.min(...ee).toFixed(2):"--",ie=ee.length?Math.max(...ee).toFixed(2):"--",qe=ee.length?(ee.reduce((me,Ge)=>me+Ge,0)/ee.length).toFixed(2):"--",je=z.length?(he=z[z.length-1])==null?void 0:he[P.dataKey]:u[P.dataKey];return r.jsx("div",{className:"tuner-modal-overlay",onClick:()=>U(null),children:r.jsxs("div",{className:"hud-frame tuner-modal",onClick:me=>me.stopPropagation(),style:{maxWidth:"900px",width:"94%",maxHeight:"90vh",overflow:"hidden"},children:[r.jsxs("div",{className:"tuner-header",children:[r.jsxs("h4",{children:[r.jsx(bc,{size:16})," ",P.title," ",$?"(PAUSED)":"(LIVE)"]}),r.jsx("button",{className:"close-btn",onClick:()=>U(null),children:r.jsx(di,{size:16})})]}),r.jsxs("div",{className:"tuner-body",style:{padding:"10px 14px"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"10px",marginBottom:"8px",fontSize:"0.8rem"},children:[r.jsxs("span",{children:["CURRENT: ",r.jsx("strong",{style:{color:"#22d3ee"},children:je!=null?`${je} ${P.unit}`:"--"})]}),r.jsxs("span",{children:["MIN: ",r.jsxs("strong",{children:[O," ",P.unit]})]}),r.jsxs("span",{children:["AVG: ",r.jsxs("strong",{children:[qe," ",P.unit]})]}),r.jsxs("span",{children:["MAX: ",r.jsxs("strong",{children:[ie," ",P.unit]})]})]}),r.jsx("div",{style:{background:"rgba(15, 23, 42, 0.7)",border:"1px solid rgba(0, 242, 255, 0.2)",borderRadius:"6px",padding:"8px 10px"},children:r.jsx(Sc,{data:z,dataKey:P.dataKey,color:P.color,height:240,width:780,showAvgLine:!0,showAxes:!0,inspectIdx:V,onInspectIdxChange:me=>{var Ge;R(me),H(I+me),Ee(((Ge=z[me])==null?void 0:Ge.timestamp)||null)}})}),$&&N>0&&r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",marginTop:"8px",fontSize:"0.75rem",color:"#94a3b8",fontFamily:"monospace"},children:[r.jsx("span",{children:(De=j[0])!=null&&De.timestamp?new Date(j[0].timestamp).toLocaleTimeString([],{hour12:!1}):"START"}),r.jsx("input",{type:"range",min:0,max:N,value:N-E,onChange:me=>le(N-Number(me.target.value)),style:{flex:1}}),r.jsx("span",{children:(oe=z[z.length-1])!=null&&oe.timestamp?new Date(z[z.length-1].timestamp).toLocaleTimeString([],{hour12:!1}):"END"})]}),r.jsxs("div",{className:"tuner-actions",style:{marginTop:"8px",alignItems:"center"},children:[r.jsxs("select",{className:"crawler-sort-select",value:A,onChange:me=>{var Je;const Ge=me.target.value;Ge==="view"&&V!==null?R(V):Ge==="datapoint"&&V!==null&&(H(I+V),Ee(((Je=z[V])==null?void 0:Je.timestamp)||null)),G(Ge)},title:"Crosshair behavior when scrolling history",style:{marginRight:"auto"},children:[r.jsx("option",{value:"datapoint",children:"Crosshair: Lock to Datapoint"}),r.jsx("option",{value:"view",children:"Crosshair: View-Relative"})]}),r.jsx("button",{className:"tune-btn",onClick:()=>{$?(re(!1),le(0)):(ce([...m]),le(0),re(!0))},style:{padding:"8px 14px",borderColor:$?"#22d3ee":"#facc15",color:$?"#22d3ee":"#facc15"},children:$?"RESUME LIVE":"PAUSE"}),r.jsx("button",{className:"cancel-btn",onClick:()=>U(null),children:"CLOSE"})]})]})]})})})()]})},Ch=({profile:e,connection:t,onDiscoveryComplete:n,onProfileUpdated:s})=>{var ye,lt,Mt,hr,Bt,ss,un,Zt;const l=pr(),[i,o]=C.useState("127.0.0.1"),[a,c]=C.useState("8000"),[u,m]=C.useState("auto"),[g,h]=C.useState("/redfish/v1/"),[k,y]=C.useState(""),[v,_]=C.useState(""),[p,d]=C.useState(!1),[f,S]=C.useState(null),[M,T]=C.useState(""),[L,b]=C.useState("all"),[Z,P]=C.useState(""),[U,$]=C.useState("uri_asc"),[re,de]=C.useState("discovered"),[ce,ue]=C.useState("ALL"),[le,A]=C.useState(!1),[G,D]=C.useState(!0),[H,Y]=C.useState(null);C.useEffect(()=>{var w,Q,F,ve;S(null),b("all"),P(""),T(""),de("discovered"),ue("ALL"),Y(null),t!=null&&t.host?o(t.host):(w=e==null?void 0:e.connection_defaults)!=null&&w.host&&o(e.connection_defaults.host),t!=null&&t.port?c(String(t.port)):(Q=e==null?void 0:e.connection_defaults)!=null&&Q.port&&c(String(e.connection_defaults.port)),(F=e==null?void 0:e.connection_defaults)!=null&&F.username?y(e.connection_defaults.username):y(""),(ve=e==null?void 0:e.connection_defaults)!=null&&ve.password?_(e.connection_defaults.password):_("")},[e,t]);const R=()=>{if(!f)return;const w="data:text/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(f,null,2)),Q=document.createElement("a"),F=new Date().toISOString().replace(/[:.]/g,"-");Q.setAttribute("href",w),Q.setAttribute("download",`redfish_endpoints_${i}_${F}.json`),document.body.appendChild(Q),Q.click(),Q.remove()},te=()=>{if(!f||!f.endpoints)return;const w=["Type","URI","Name","Attributes"],Q=f.endpoints.map(vt=>[vt.is_sensor?"SENSOR":vt.is_control?"CONTROL":"RESOURCE",`"${vt.uri}"`,`"${vt.name.replace(/"/g,'""')}"`,`"${(vt.attributes||[]).join("; ").replace(/"/g,'""')}"`]),F="data:text/csv;charset=utf-8,"+[w.join(","),...Q.map(vt=>vt.join(","))].join(`
`),ve=encodeURI(F),Ce=document.createElement("a"),mr=new Date().toISOString().replace(/[:.]/g,"-");Ce.setAttribute("href",ve),Ce.setAttribute("download",`redfish_endpoints_${i}_${mr}.csv`),document.body.appendChild(Ce),Ce.click(),Ce.remove()},Ee=async()=>{var w;if(d(!0),T(""),window.location.hostname.endsWith("github.io")){setTimeout(()=>{S({target_host:`http://${i}:${a}`,total_uris_scanned:42,sensors_found:18,controls_found:6,endpoints:[{uri:"/redfish/v1/Chassis/CDU1/Sensors/InletTemp",name:"Inlet Temperature Sensor",is_sensor:!0,is_control:!1,attributes:["ReadingValue: 22.4","Unit: C"]},{uri:"/redfish/v1/Chassis/CDU1/Sensors/OutletTemp",name:"Outlet Temperature Sensor",is_sensor:!0,is_control:!1,attributes:["ReadingValue: 26.8","Unit: C"]},{uri:"/redfish/v1/Chassis/CDU1/Sensors/SystemFlow",name:"Primary Loop Flow Sensor",is_sensor:!0,is_control:!1,attributes:["ReadingValue: 68.5","Unit: LPM"]},{uri:"/redfish/v1/Chassis/CDU1/Controls/PumpSpeed",name:"Pump Speed Setpoint",is_sensor:!1,is_control:!0,attributes:["SetPoint: 60.0","Unit: %"]},{uri:"/redfish/v1/Chassis/CDU1/Sensors/Pressure1",name:"P1 Supply Pressure",is_sensor:!0,is_control:!1,attributes:["ReadingValue: 2.05","Unit: bar"]}]}),d(!1)},1200);return}try{const Q=((w=e==null?void 0:e.connection_defaults)==null?void 0:w.use_ssl)??(a==="443"||a==="5000"||(t==null?void 0:t.use_ssl)),F=u==="auto"?Q?"https":"http":u,ve=await fetch(`${l}/api/crawler/run`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({host:i,port:parseInt(a,10),protocol:F,start_uri:g,username:k,password:v})});if(!ve.ok)throw new Error("CRAWLER_REQUEST_FAILED");const Ce=await ve.json();S(Ce),Y(null),n&&n(Ce)}catch(Q){T("Failed to execute crawler. Ensure Redfish server is listening."),console.error("Crawl error:",Q)}finally{d(!1)}},ne=async()=>{if(f){A(!0),Y(null);try{const w=await fetch(`${l}/api/profiles/adopt-discovered`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({host:i,port:parseInt(a,10),include_extra:G,crawl_results:f})}),Q=await w.json();w.ok&&Q.status==="success"?(Y({type:"ok",text:Q.message}),Q.reconciliation&&S(F=>F&&{...F,reconciliation:Q.reconciliation}),s&&Q.profile&&s(Q.profile)):Y({type:"err",text:Q.detail||Q.message||"Failed to adopt discovered endpoints."})}catch{Y({type:"err",text:"Network error while binding discovered endpoints."})}finally{A(!1)}}},we=(f==null?void 0:f.endpoints)||[],J=w=>{const Q=Array.isArray(w==null?void 0:w.attributes)?w.attributes.join(" "):"",F=((w==null?void 0:w.name)+" "+(w==null?void 0:w.uri)+" "+Q).toLowerCase();return F.includes("readingunits: cel")||F.includes("unit: cel")||F.includes("°c")||F.includes("celsius")?"temp":F.includes("readingunits: kpa")||F.includes("unit: kpa")||F.includes("kpa")||F.includes("bar")||F.includes("psi")?"press":F.includes("readingunits: l/min")||F.includes("unit: l/min")||F.includes("l/min")||F.includes("lpm")||F.includes("gpm")?"flow":F.includes("ph")||F.includes("us/cm")||F.includes("ms/cm")||F.includes("ppm")||F.includes("conductivity")?"ph":F.includes("rpm")||F.includes("speedrpm")||F.includes("readingunits: rpm")||F.includes("dutypercent")||F.includes("fanspeed")||F.includes("pumpspeed")?"speed":F.includes("readingunits: w")||F.includes("readingunits: kw")||F.includes("powerwatts")||F.includes("watts")||F.includes("volts")||F.includes("amps")?"power":F.includes("temp")?"temp":F.includes("press")?"press":F.includes("flow")?"flow":F.includes("speed")||F.includes("duty")?"speed":F.includes("power")||F.includes("energy")||F.includes("volt")||F.includes("curr")?"power":"other"},Te=we.filter(w=>J(w)==="ph").length,Fe=we.filter(w=>J(w)==="temp").length,_t=we.filter(w=>J(w)==="press").length,ft=we.filter(w=>J(w)==="flow").length,Be=we.filter(w=>J(w)==="speed").length,K=we.filter(w=>J(w)==="power").length,X=(we.filter(w=>{var ve,Ce,mr;let Q=!0;L==="all"?Q=!0:L==="sensors"?Q=w.is_sensor&&!((ve=w.uri)!=null&&ve.includes("ControlModes")):L==="controls"?Q=w.is_control||((Ce=w.uri)==null?void 0:Ce.includes("ControlModes"))||((mr=w.name)==null?void 0:mr.includes("ControlModes")):Q=J(w)===L;const F=w.uri.toLowerCase().includes(Z.toLowerCase())||w.name.toLowerCase().includes(Z.toLowerCase());return Q&&F})||[]).sort((w,Q)=>{if(U==="uri_asc")return(w.uri||"").localeCompare(Q.uri||"");if(U==="uri_desc")return(Q.uri||"").localeCompare(w.uri||"");const F=Ce=>Ce.is_sensor?1:Ce.is_control?2:3,ve=F(w)-F(Q);return ve!==0?ve:w.name.localeCompare(Q.name)||w.uri.localeCompare(Q.uri)}),Ze=w=>{const Q=J(typeof w=="object"?w:{name:w});return Q==="ph"?r.jsx(cl,{size:14,className:"sensor-icon ph"}):Q==="temp"?r.jsx(fl,{size:14,className:"sensor-icon temp"}):Q==="press"?r.jsx(dl,{size:14,className:"sensor-icon press"}):Q==="flow"?r.jsx(al,{size:14,className:"sensor-icon flow"}):Q==="speed"?r.jsx(Br,{size:14,className:"sensor-icon speed"}):Q==="power"?r.jsx(on,{size:14,className:"sensor-icon power"}):r.jsx(ln,{size:14,className:"sensor-icon default"})};return r.jsxs("div",{className:"hud-frame crawler-card",children:[r.jsx("div",{className:"hud-corner-bracket top-left"}),r.jsx("div",{className:"hud-corner-bracket top-right"}),r.jsx("div",{className:"hud-corner-bracket bottom-left"}),r.jsx("div",{className:"hud-corner-bracket bottom-right"}),r.jsxs("div",{className:"card-header",children:[r.jsx(Vr,{className:"icon-cyan animate-pulse",size:20}),r.jsx("h2",{children:"REDFISH ENDPOINT CRAWLER"}),f&&r.jsx("span",{className:"status-badge ok",children:"DISCOVERY_COMPLETE"})]}),r.jsxs("div",{className:"crawler-controls",children:[r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"TARGET HOST / IP"}),r.jsx("input",{type:"text",value:i,onChange:w=>o(w.target.value),placeholder:"127.0.0.1"})]}),r.jsxs("div",{className:"input-group short",children:[r.jsx("label",{children:"PORT"}),r.jsx("input",{type:"text",value:a,onChange:w=>c(w.target.value),placeholder:"8000"})]}),r.jsxs("div",{className:"input-group",children:[r.jsx("label",{children:"START URI"}),r.jsx("input",{type:"text",value:g,onChange:w=>h(w.target.value),placeholder:"/redfish/v1/"})]}),r.jsxs("div",{className:"input-group short",children:[r.jsx("label",{children:"USER"}),r.jsx("input",{type:"text",value:k,onChange:w=>y(w.target.value),placeholder:"admin"})]}),r.jsxs("div",{className:"input-group short",children:[r.jsx("label",{children:"PASSWORD"}),r.jsx("input",{type:"password",value:v,onChange:w=>_(w.target.value),placeholder:"••••••"})]}),r.jsxs("div",{className:"input-group short",children:[r.jsx("label",{children:"TRANSPORT"}),r.jsxs("select",{className:"hud-select",value:u,onChange:w=>m(w.target.value),disabled:p,children:[r.jsx("option",{value:"auto",children:"Auto"}),r.jsx("option",{value:"https",children:"HTTPS"}),r.jsx("option",{value:"http",children:"HTTP"})]})]}),r.jsxs("button",{className:"action-button primary-glow-btn",onClick:Ee,disabled:p,children:[p?r.jsx(Ou,{className:"spin-icon",size:16}):r.jsx(J0,{size:16}),p?"CRAWLING...":"RUN DISCOVERY"]})]}),M&&r.jsx("div",{className:"crawler-error-msg",children:M}),f&&r.jsxs("div",{className:"crawler-results-panel",children:[r.jsxs("div",{className:"crawler-metrics-row",children:[r.jsxs("div",{className:"metric-badge",children:[r.jsx("span",{className:"metric-label",children:"URIs SCANNED"}),r.jsx("span",{className:"metric-val cyan",children:f.total_uris_scanned})]}),r.jsxs("div",{className:"metric-badge",children:[r.jsx("span",{className:"metric-label",children:"SENSORS FOUND"}),r.jsx("span",{className:"metric-val green",children:f.sensors_found})]}),r.jsxs("div",{className:"metric-badge",children:[r.jsx("span",{className:"metric-label",children:"CONTROLS FOUND"}),r.jsx("span",{className:"metric-val purple",children:f.controls_found})]}),((ye=f.reconciliation)==null?void 0:ye.summary)&&r.jsxs("div",{className:"metric-badge",children:[r.jsx("span",{className:"metric-label",children:"PROFILE COMPATIBILITY"}),r.jsxs("span",{className:"metric-val cyan",children:[f.reconciliation.summary.compatibility_pct,"%"]})]})]}),r.jsxs("div",{className:"crawler-view-switcher",children:[r.jsxs("button",{className:`view-switch-btn ${re==="discovered"?"active":""}`,onClick:()=>de("discovered"),children:[r.jsx(Vr,{size:14})," DISCOVERED ENDPOINTS (",((lt=f.endpoints)==null?void 0:lt.length)||0,")"]}),r.jsxs("button",{className:`view-switch-btn ${re==="reconcile"?"active":""}`,onClick:()=>de("reconcile"),children:[r.jsx(jc,{size:14})," PROFILE DIFF & RECONCILIATION",((Mt=f.reconciliation)==null?void 0:Mt.summary)&&r.jsxs("span",{className:"diff-count-pill",children:[f.reconciliation.summary.matched_count," MATCH / ",f.reconciliation.summary.aliased_count," ALIAS / ",f.reconciliation.summary.missing_count," MISSING"]})]})]}),re==="reconcile"&&f.reconciliation?r.jsxs("div",{className:"reconcile-panel",children:[r.jsxs("div",{className:"reconcile-toolbar",children:[r.jsxs("div",{className:"category-tabs",children:[r.jsxs("button",{className:ce==="ALL"?"active":"",onClick:()=>ue("ALL"),children:["ALL (",((hr=f.reconciliation.items)==null?void 0:hr.length)||0,")"]}),r.jsxs("button",{className:ce==="MATCHED"?"active match-tab":"",onClick:()=>ue("MATCHED"),children:[r.jsx(ol,{size:12})," MATCHED (",((Bt=f.reconciliation.summary)==null?void 0:Bt.matched_count)||0,")"]}),r.jsxs("button",{className:ce==="ALIASED"?"active alias-tab":"",onClick:()=>ue("ALIASED"),children:[r.jsx(jc,{size:12})," ALIASED / REMAPPED (",((ss=f.reconciliation.summary)==null?void 0:ss.aliased_count)||0,")"]}),r.jsxs("button",{className:ce==="MISSING"?"active missing-tab":"",onClick:()=>ue("MISSING"),children:[r.jsx(yc,{size:12})," MISSING IN TARGET (",((un=f.reconciliation.summary)==null?void 0:un.missing_count)||0,")"]}),r.jsxs("button",{className:ce==="EXTRA"?"active extra-tab":"",onClick:()=>ue("EXTRA"),children:[r.jsx(X0,{size:12})," EXTRA DISCOVERED (",((Zt=f.reconciliation.summary)==null?void 0:Zt.extra_count)||0,")"]})]}),r.jsxs("div",{className:"adopt-controls-group",children:[r.jsxs("label",{className:"adopt-extra-toggle",title:"Include extra untracked sensors/controls discovered on the target when binding",children:[r.jsx("input",{type:"checkbox",checked:G,onChange:w=>D(w.target.checked)}),r.jsx("span",{children:"INCLUDE EXTRA SENSORS"})]}),r.jsxs("button",{className:"adopt-btn",onClick:ne,disabled:le,title:"Bind active profile and 1Hz telemetry polling to the crawled system's discovered endpoints",children:[r.jsx(Z0,{size:13}),le?"BINDING ENDPOINTS...":"ADOPT / BIND DISCOVERED ENDPOINTS"]})]})]}),H&&r.jsxs("div",{className:`adopt-status-banner ${H.type}`,children:[H.type==="ok"?r.jsx(ol,{size:14}):r.jsx(yc,{size:14}),r.jsx("span",{children:H.text})]}),r.jsx("div",{className:"reconcile-table-wrapper",children:r.jsxs("table",{className:"reconcile-table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"STATUS"}),r.jsx("th",{children:"SIGNAL / DESCRIPTION"}),r.jsx("th",{children:"DEFAULT PROFILE URI (EXPECTED)"}),r.jsx("th",{children:"DISCOVERED TARGET URI (ACTUAL)"}),r.jsx("th",{children:"LIVE VALUE"})]})}),r.jsx("tbody",{children:(f.reconciliation.items||[]).filter(w=>ce==="ALL"||w.status===ce).map((w,Q)=>r.jsxs("tr",{className:`diff-row status-${w.status.toLowerCase()}`,children:[r.jsx("td",{children:r.jsx("span",{className:`diff-status-badge ${w.status.toLowerCase()}`,children:w.status})}),r.jsxs("td",{children:[r.jsx("div",{className:"diff-signal-name",children:w.description}),r.jsxs("div",{className:"diff-signal-key",children:[w.point_key," ",w.writable?"(CONTROL)":"(SENSOR)"]})]}),r.jsx("td",{className:"diff-uri-cell expected",children:w.expected_uri?r.jsxs(r.Fragment,{children:[r.jsx("code",{children:w.expected_uri}),w.expected_json_path&&r.jsxs("span",{className:"json-path-tag",children:[".",w.expected_json_path]})]}):r.jsx("span",{className:"dim-na",children:"— (Not in Default Profile)"})}),r.jsx("td",{className:"diff-uri-cell discovered",children:w.discovered_uri?r.jsxs(r.Fragment,{children:[r.jsx("code",{children:w.discovered_uri}),w.suggested_json_path&&r.jsxs("span",{className:"json-path-tag",children:[".",w.suggested_json_path]})]}):r.jsx("span",{className:"missing-na",children:"NOT FOUND ON TARGET"})}),r.jsx("td",{className:"diff-reading-cell",children:w.live_reading||"—"})]},Q))})]})})]}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"crawler-filter-bar",children:[r.jsxs("div",{className:"category-tabs",children:[r.jsxs("button",{className:L==="all"?"active":"",onClick:()=>b("all"),children:["ALL (",f.endpoints.length,")"]}),r.jsxs("button",{className:L==="sensors"?"active":"",onClick:()=>b("sensors"),children:["SENSORS (",f.sensors_found,")"]}),r.jsxs("button",{className:L==="controls"?"active":"",onClick:()=>b("controls"),children:["CONTROLS (",f.controls_found,")"]}),r.jsxs("button",{className:L==="ph"?"active ph-tab":"",onClick:()=>b("ph"),children:[r.jsx(cl,{size:12})," pH / CHEM (",Te,")"]}),r.jsxs("button",{className:L==="temp"?"active temp-tab":"",onClick:()=>b("temp"),children:[r.jsx(fl,{size:12})," TEMP (",Fe,")"]}),r.jsxs("button",{className:L==="press"?"active press-tab":"",onClick:()=>b("press"),children:[r.jsx(dl,{size:12})," PRESS (",_t,")"]}),r.jsxs("button",{className:L==="flow"?"active flow-tab":"",onClick:()=>b("flow"),children:[r.jsx(al,{size:12})," FLOW (",ft,")"]}),r.jsxs("button",{className:L==="speed"?"active speed-tab":"",onClick:()=>b("speed"),children:[r.jsx(Br,{size:12})," SPEED (",Be,")"]}),r.jsxs("button",{className:L==="power"?"active power-tab":"",onClick:()=>b("power"),children:[r.jsx(on,{size:12})," POWER (",K,")"]})]}),r.jsxs("div",{className:"filter-right-controls",children:[r.jsx("input",{type:"text",className:"search-input",placeholder:"Filter URIs or names...",value:Z,onChange:w=>P(w.target.value)}),r.jsxs("div",{className:"export-buttons-group",children:[r.jsxs("select",{className:"crawler-sort-select",value:U,onChange:w=>$(w.target.value),title:"Sort discovered endpoints",children:[r.jsx("option",{value:"default",children:"Sort: Type / Name"}),r.jsx("option",{value:"uri_asc",children:"Sort: Path (A → Z)"}),r.jsx("option",{value:"uri_desc",children:"Sort: Path (Z → A)"})]}),r.jsxs("button",{className:"export-btn",onClick:R,title:"Export full discovery map as JSON",children:[r.jsx(U0,{size:13})," EXPORT JSON"]}),r.jsxs("button",{className:"export-btn",onClick:te,title:"Export endpoint list as CSV",children:[r.jsx($0,{size:13})," EXPORT CSV"]})]})]})]}),r.jsx("div",{className:"endpoints-tree",children:X.map((w,Q)=>r.jsxs("div",{className:`endpoint-row ${w.is_sensor?"sensor":w.is_control?"control":""}`,children:[r.jsxs("div",{className:"endpoint-header",children:[r.jsx("span",{className:`tag ${w.is_sensor?"sensor-tag":w.is_control?"control-tag":"node-tag"}`,children:w.is_sensor?"SENSOR":w.is_control?"CONTROL":"RESOURCE"}),Ze(w),r.jsx("span",{className:"endpoint-name",children:w.name})]}),r.jsx("div",{className:"endpoint-uri",children:w.uri}),w.attributes&&w.attributes.length>0&&r.jsx("div",{className:"endpoint-attrs",children:w.attributes.map(F=>{if(typeof F!="string")return String(F);if(F.includes("{'")||F.includes('{"')){const ve=F.match(/['"]?Health['"]?\s*:\s*['"]?([A-Za-z]+)['"]?/i);if(ve&&ve[1].toUpperCase()!=="NONE")return`Health: ${ve[1]}`;const Ce=F.match(/['"]?State['"]?\s*:\s*['"]?([A-Za-z]+)['"]?/i);return Ce&&Ce[1].toUpperCase()!=="NONE"?`State: ${Ce[1]}`:null}return F}).filter(Boolean).map((F,ve)=>r.jsx("span",{className:"attr-pill",children:F},ve))})]},Q))})]})]}),r.jsx("style",{children:`
                .crawler-card {
                    margin-top: 16px;
                    padding: 16px;
                }
                .crawler-controls {
                    display: flex;
                    gap: 12px;
                    align-items: flex-end;
                    margin-top: 12px;
                    flex-wrap: wrap;
                }
                .input-group {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    flex: 1;
                    min-width: 140px;
                }
                .input-group.short {
                    max-width: 90px;
                    min-width: 70px;
                }
                .input-group label {
                    font-size: 10px;
                    font-family: var(--font-header);
                    color: var(--text-muted);
                    letter-spacing: 0.5px;
                }
                .input-group input {
                    background: rgba(15, 23, 42, 0.6);
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    border-radius: 4px;
                    padding: 6px 10px;
                    color: var(--text-main);
                    font-family: var(--font-data);
                    font-size: 13px;
                }
                .primary-glow-btn {
                    height: 34px;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 0 16px;
                    background: var(--primary-glow);
                    color: #0f172a;
                    font-weight: bold;
                    font-size: 11px;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                }
                .primary-glow-btn:hover {
                    filter: brightness(1.2);
                }
                .crawler-metrics-row {
                    display: flex;
                    gap: 12px;
                    margin: 16px 0;
                }
                .metric-badge {
                    flex: 1;
                    background: rgba(15, 23, 42, 0.5);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 6px;
                    padding: 8px 12px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
                .metric-label {
                    font-size: 9px;
                    color: var(--text-muted);
                    font-family: var(--font-header);
                }
                .metric-val {
                    font-size: 20px;
                    font-family: var(--font-data);
                    font-weight: bold;
                }
                .metric-val.cyan { color: var(--secondary-glow); }
                .metric-val.green { color: var(--status-ok); }
                .metric-val.purple { color: #a855f7; }
                .crawler-filter-bar {
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    margin-bottom: 12px;
                }
                .category-tabs {
                    display: flex;
                    gap: 4px;
                    flex-wrap: wrap;
                }
                .category-tabs button {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    flex: 0 0 auto;
                    flex-shrink: 0;
                    white-space: nowrap;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: var(--text-muted);
                    padding: 4px 10px;
                    border-radius: 4px;
                    font-size: 10px;
                    font-family: var(--font-header);
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .category-tabs button.active {
                    background: var(--secondary-glow);
                    color: #0f172a;
                    font-weight: bold;
                }
                .category-tabs button.active.temp-tab { background: #f87171; color: #0f172a; }
                .category-tabs button.active.press-tab { background: #c084fc; color: #0f172a; }
                .category-tabs button.active.flow-tab { background: #4ade80; color: #0f172a; }
                .category-tabs button.active.speed-tab { background: #38bdf8; color: #0f172a; }
                .category-tabs button.active.power-tab { background: #facc15; color: #0f172a; }
                .filter-right-controls {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .export-buttons-group {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    flex-shrink: 0;
                }
                .search-input {
                    background: rgba(15, 23, 42, 0.6);
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    border-radius: 4px;
                    padding: 4px 10px;
                    color: var(--text-main);
                    font-size: 11px;
                    width: 180px;
                }
                .export-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 5px;
                    min-width: 105px;
                    white-space: nowrap;
                    flex-shrink: 0;
                    background: rgba(0, 242, 255, 0.1);
                    border: 1px solid var(--secondary-glow);
                    color: var(--secondary-glow);
                    padding: 4px 10px;
                    border-radius: 4px;
                    font-size: 10px;
                    font-family: var(--font-header);
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .export-btn:hover {
                    background: var(--secondary-glow);
                    color: #0f172a;
                    box-shadow: 0 0 10px rgba(0, 242, 255, 0.4);
                }
                .crawler-sort-select {
                    background: rgba(15, 23, 42, 0.9);
                    border: 1px solid var(--secondary-glow);
                    color: var(--secondary-glow);
                    padding: 4px 10px;
                    border-radius: 4px;
                    font-size: 10px;
                    font-family: var(--font-header);
                    font-weight: bold;
                    letter-spacing: 0.5px;
                    cursor: pointer;
                    outline: none;
                    transition: all 0.2s ease;
                }
                .crawler-sort-select:hover,
                .crawler-sort-select:focus {
                    background: rgba(0, 242, 255, 0.15);
                    box-shadow: 0 0 10px rgba(0, 242, 255, 0.3);
                }
                .crawler-sort-select option {
                    background: #0f172a;
                    color: #e2e8f0;
                }
                .endpoints-tree {
                    max-height: 850px;
                    min-height: 500px;
                    overflow-y: auto;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding-right: 4px;
                }
                .endpoint-row {
                    background: rgba(15, 23, 42, 0.4);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 4px;
                    padding: 10px 14px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    flex-wrap: wrap;
                }
                .endpoint-row.sensor { border-left: 4px solid var(--status-ok); }
                .endpoint-row.control { border-left: 4px solid #a855f7; }
                .endpoint-header {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    min-width: 220px;
                }
                .tag {
                    font-size: 8px;
                    padding: 2px 6px;
                    border-radius: 3px;
                    font-family: var(--font-header);
                    font-weight: bold;
                }
                .sensor-tag { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
                .control-tag { background: rgba(168, 85, 247, 0.2); color: #c084fc; }
                .node-tag { background: rgba(148, 163, 184, 0.2); color: #cbd5e1; }
                .sensor-icon { flex-shrink: 0; }
                .sensor-icon.temp { color: #f87171; }
                .sensor-icon.press { color: #c084fc; }
                .sensor-icon.flow { color: #4ade80; }
                .sensor-icon.speed { color: #38bdf8; }
                .sensor-icon.power { color: #facc15; }
                .sensor-icon.default { color: var(--secondary-glow); }
                .endpoint-name {
                    font-size: 13px;
                    font-weight: bold;
                    color: var(--text-main);
                }
                .endpoint-uri {
                    font-family: var(--font-data);
                    font-size: 12px;
                    color: var(--secondary-glow);
                    flex: 1;
                    word-break: break-all;
                }
                .endpoint-attrs {
                    display: flex;
                    gap: 6px;
                    flex-wrap: wrap;
                }
                .attr-pill {
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 1px 6px;
                    border-radius: 3px;
                    font-size: 10px;
                    color: var(--text-muted);
                    font-family: var(--font-data);
                }
                .crawler-error-msg {
                    color: var(--status-critical);
                    font-size: 11px;
                    margin-top: 8px;
                }
                .spin-icon {
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                .crawler-view-switcher {
                    display: flex;
                    gap: 8px;
                    margin-bottom: 14px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    padding-bottom: 10px;
                    flex-wrap: wrap;
                }
                .view-switch-btn {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    background: rgba(15, 23, 42, 0.6);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    color: var(--text-muted);
                    padding: 7px 14px;
                    border-radius: 4px;
                    font-family: var(--font-header);
                    font-size: 11px;
                    font-weight: bold;
                    letter-spacing: 0.6px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .view-switch-btn.active {
                    background: rgba(0, 242, 255, 0.15);
                    border-color: var(--secondary-glow);
                    color: var(--secondary-glow);
                    box-shadow: 0 0 10px rgba(0, 242, 255, 0.2);
                }
                .diff-count-pill {
                    background: rgba(0, 0, 0, 0.35);
                    padding: 2px 7px;
                    border-radius: 3px;
                    font-family: var(--font-data);
                    font-size: 9.5px;
                    color: var(--text-main);
                }
                .reconcile-toolbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 12px;
                    flex-wrap: wrap;
                }
                .category-tabs button.active.match-tab { background: #22c55e; color: #0f172a; }
                .category-tabs button.active.alias-tab { background: #eab308; color: #0f172a; }
                .category-tabs button.active.missing-tab { background: #ef4444; color: #fff; }
                .category-tabs button.active.extra-tab { background: #38bdf8; color: #0f172a; }
                .adopt-controls-group {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    flex-wrap: wrap;
                }
                .adopt-extra-toggle {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-family: var(--font-header);
                    font-size: 10px;
                    color: var(--text-muted);
                    cursor: pointer;
                }
                .adopt-btn {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    background: rgba(34, 197, 94, 0.15);
                    border: 1px solid #22c55e;
                    color: #4ade80;
                    padding: 6px 12px;
                    border-radius: 4px;
                    font-family: var(--font-header);
                    font-size: 10.5px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .adopt-btn:hover:not(:disabled) {
                    background: #22c55e;
                    color: #0f172a;
                    box-shadow: 0 0 12px rgba(34, 197, 94, 0.4);
                }
                .adopt-status-banner {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 12px;
                    border-radius: 4px;
                    font-size: 11.5px;
                    font-family: var(--font-data);
                    margin-bottom: 12px;
                }
                .adopt-status-banner.ok {
                    background: rgba(34, 197, 94, 0.12);
                    border: 1px solid rgba(34, 197, 94, 0.4);
                    color: #4ade80;
                }
                .adopt-status-banner.err {
                    background: rgba(239, 68, 68, 0.12);
                    border: 1px solid rgba(239, 68, 68, 0.4);
                    color: #f87171;
                }
                .reconcile-table-wrapper {
                    max-height: 650px;
                    overflow-y: auto;
                    overflow-x: auto;
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 4px;
                }
                .reconcile-table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 11.5px;
                    text-align: left;
                }
                .reconcile-table th {
                    background: rgba(15, 23, 42, 0.9);
                    color: var(--text-muted);
                    font-family: var(--font-header);
                    font-size: 10px;
                    letter-spacing: 0.6px;
                    padding: 9px 12px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    position: sticky;
                    top: 0;
                    z-index: 2;
                }
                .reconcile-table td {
                    padding: 9px 12px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    vertical-align: middle;
                }
                .diff-row.status-matched { border-left: 3px solid #22c55e; }
                .diff-row.status-aliased { border-left: 3px solid #eab308; background: rgba(234, 179, 8, 0.04); }
                .diff-row.status-missing { border-left: 3px solid #ef4444; background: rgba(239, 68, 68, 0.04); }
                .diff-row.status-extra { border-left: 3px solid #38bdf8; }
                .diff-status-badge {
                    display: inline-block;
                    padding: 2px 7px;
                    border-radius: 3px;
                    font-family: var(--font-header);
                    font-size: 9.5px;
                    font-weight: bold;
                }
                .diff-status-badge.matched { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
                .diff-status-badge.aliased { background: rgba(234, 179, 8, 0.2); color: #facc15; }
                .diff-status-badge.missing { background: rgba(239, 68, 68, 0.2); color: #f87171; }
                .diff-status-badge.extra { background: rgba(56, 189, 248, 0.2); color: #38bdf8; }
                .diff-signal-name {
                    font-weight: bold;
                    color: var(--text-main);
                }
                .diff-signal-key {
                    font-family: var(--font-data);
                    font-size: 10px;
                    color: var(--text-muted);
                }
                .diff-uri-cell code {
                    font-family: var(--font-data);
                    font-size: 11px;
                    color: var(--secondary-glow);
                    word-break: break-all;
                }
                .json-path-tag {
                    display: inline-block;
                    margin-left: 6px;
                    padding: 1px 5px;
                    border-radius: 3px;
                    background: rgba(255, 255, 255, 0.07);
                    color: #cbd5e1;
                    font-family: var(--font-data);
                    font-size: 10px;
                }
                .dim-na { color: var(--text-muted); font-style: italic; font-size: 10.5px; }
                .missing-na { color: #f87171; font-weight: bold; font-size: 10.5px; }
                .diff-reading-cell {
                    font-family: var(--font-data);
                    font-weight: bold;
                    color: var(--status-ok);
                    white-space: nowrap;
                }

                @media (max-width: 900px), (orientation: portrait) {
                    .crawler-controls {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 10px;
                    }
                    .input-group, .input-group.short {
                        max-width: 100%;
                        min-width: 100%;
                    }
                    .primary-glow-btn {
                        grid-column: 1 / -1;
                        justify-content: center;
                        width: 100%;
                        height: 38px;
                        margin-top: 4px;
                    }
                    .crawler-filter-bar {
                        flex-direction: column;
                        align-items: stretch;
                        gap: 10px;
                    }
                    .category-tabs {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 4px;
                        width: 100%;
                    }
                    .category-tabs button {
                        flex: 0 0 auto;
                        text-align: center;
                        white-space: nowrap;
                    }
                    .filter-right-controls {
                        display: flex;
                        flex-direction: column;
                        align-items: stretch;
                        width: 100%;
                        gap: 8px;
                    }
                    .search-input {
                        width: 100%;
                        box-sizing: border-box;
                    }
                    .export-buttons-group {
                        display: flex;
                        flex-direction: row;
                        width: 100%;
                        gap: 8px;
                    }
                    .export-buttons-group .export-btn {
                        flex: 1;
                        min-width: 0;
                        justify-content: center;
                        white-space: nowrap;
                        padding: 8px 6px;
                        font-size: 9.5px;
                    }
                    .endpoint-row {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 8px;
                        padding: 12px;
                    }
                    .endpoint-header {
                        width: 100%;
                    }
                    .endpoint-uri {
                        font-size: 11px;
                        word-break: break-all;
                    }
                    .endpoint-attrs {
                        width: 100%;
                    }
                    .endpoints-tree {
                        max-height: 500px;
                        min-height: 300px;
                    }
                }
            `})]})},_h=(e,t=60)=>{const n=e||nh(),s=pr(),[l,i]=C.useState({inlet_temp:0,outlet_temp:0,flow_rate:0,pump_speed:0,p1_pressure:0,p2_pressure:0,p3_pressure:0,p4_pressure:0,status:"DISCONNECTED"}),[o,a]=C.useState([]),[c,u]=C.useState(!1),m=C.useRef(null),g=h=>{a(k=>{const y=[...k,h];return y.length>t?y.slice(y.length-t):y})};return C.useEffect(()=>{if(window.location.hostname.endsWith("github.io")||fetch(`${s}/api/telemetry/history?limit=${t}`).then(k=>k.ok?k.json():null).then(k=>{if(k!=null&&k.samples&&Array.isArray(k.samples)&&k.samples.length>0){a(k.samples);const y=k.samples[k.samples.length-1];i(v=>({...v,...y}))}}).catch(k=>{console.warn("Initial telemetry history fetch failed, relying on live stream:",k)}),window.location.hostname.endsWith("github.io")){console.log("GitHub Pages detected: Running in standalone local simulation mode."),u(!0);const k=(v,_)=>+(Math.round(v+"e"+_)+"e-"+_),y=setInterval(()=>{const v=20+Math.sin(Date.now()/1e4)*2,_={inlet_temp:k(v+Math.random()*.5,1),outlet_temp:k(v+4.2+Math.random()*.3,1),flow_rate:k(45.5+Math.random()*1.5,1),pump_speed:60,p1_pressure:k(2+Math.random()*.1,2),p2_pressure:k(1.5+Math.random()*.1,2),p3_pressure:k(2.5+Math.random()*.1,2),p4_pressure:k(4+Math.random()*.1,2),status:"Simulation_Active",timestamp:new Date().toISOString()};i(_),g(_)},1e3);return()=>clearInterval(y)}const h=()=>{console.log("Connecting to HUD telemetry stream...");try{m.current=new WebSocket(n),m.current.onopen=()=>{console.log("HUD Stream Connected."),u(!0)},m.current.onmessage=k=>{try{const y=JSON.parse(k.data);i(v=>({...v,...y})),g(y)}catch(y){console.error("Failed to parse telemetry packet:",y)}},m.current.onclose=()=>{console.log("HUD Stream Disconnected. Retrying in 3s..."),u(!1),setTimeout(h,3e3)},m.current.onerror=k=>{console.error("WebSocket Error:",k);try{m.current.close()}catch(y){console.error("Failed to close websocket:",y)}}}catch(k){console.error("WebSocket creation failed:",k),u(!1),setTimeout(h,5e3)}};return h(),()=>{m.current&&m.current.close()}},[n,s,t]),{data:l,history:o,isConnected:c}},Mh=()=>{var Be;const{data:e,history:t}=_h(),n=pr(),[s,l]=C.useState(null),[i,o]=C.useState({host:"127.0.0.1",port:"8000"}),[a,c]=C.useState(!1),[u,m]=C.useState(!1),[g,h]=C.useState("default"),[k,y]=C.useState(()=>{try{const K=localStorage.getItem("commissioner_schematic_bindings");return K?JSON.parse(K):{}}catch{return{}}}),v=((Be=s==null?void 0:s.profile_metadata)==null?void 0:Be.name)||"default",_=kr.useMemo(()=>({...(s==null?void 0:s.schematic_links)||{},...k[v]||{}}),[s,k,v]),p=async()=>{const K=(s==null?void 0:s.filename)||(i==null?void 0:i.profile);if(!K)return{status:"error",message:"No active profile file"};try{return await(await fetch(`${n}/api/profiles/schematic-links`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({profile:K,schematic_links:_})})).json()}catch(X){return{status:"error",message:X.message}}},d=(K,X)=>{y(Ze=>{const ye={...Ze[v]||{}},lt=Array.isArray(ye[X])?ye[X]:[];if(!K)delete ye[X];else if(lt.includes(K)){const hr=lt.filter(Bt=>Bt!==K);hr.length>0?ye[X]=hr:delete ye[X]}else ye[X]=[...lt,K];const Mt={...Ze,[v]:ye};try{localStorage.setItem("commissioner_schematic_bindings",JSON.stringify(Mt))}catch{}return Mt})},f=kr.useMemo(()=>{if(!e)return e;const K={...e};return Object.entries(_).forEach(([X,Ze])=>{Array.isArray(Ze)&&e[X]!==void 0&&Ze.forEach(ye=>{K[ye]=e[X]})}),K},[e,_]),S=()=>{const K=g==="default"?"industrial":"default";h(K),document.body.setAttribute("data-theme",K)},[M,T]=C.useState(!1),[L,b]=C.useState(0),[Z,P]=C.useState(!1),[U,$]=C.useState(!1),[re,de]=C.useState(null),[ce,ue]=C.useState(0),[le,A]=C.useState(0),[G,D]=C.useState(null),[H,Y]=C.useState(null),[R,te]=C.useState(null),[Ee,ne]=C.useState(null),we=K=>{ne(null),T(!1),b(0),P(!1),$(!1),de(null),m(!0),setTimeout(()=>{var X,Ze;l(K.profile),K.activeHost&&o({host:K.activeHost,port:String(K.activePort||((Ze=(X=K.profile)==null?void 0:X.connection_defaults)==null?void 0:Ze.port)||8e3)}),c(!0),window.location.hostname.endsWith("github.io")||fetch(`${n}/api/sessions/start`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({serial_number:"CDU-X1-"+Math.floor(1e3+Math.random()*9e3),profile_name:K.device})})},1e3),setTimeout(()=>m(!1),2e3)},J=(K,X)=>{T(K),b(X),K&&!window.location.hostname.endsWith("github.io")&&fetch(`${n}/api/sessions/audit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({items:[{id:"phase1_audit",label:"PHASE 1 COMPLETE",completed:!0}]})})},Te=()=>{if(window.location.hostname.endsWith("github.io")){alert("DEMO_MODE: Offline simulation report generated successfully in local memory.");return}window.open(`${n}/api/reports/generate`,"_blank")},Fe=(e==null?void 0:e.status)==="Hardware_Link_Down",_t=a?Fe?"HARDWARE_OFFLINE":Z?"ACTIVE_TEST":"READY_FOR_VALIDATION":"SYSTEM_LOCKED",ft=a?Fe?"#ef4444":Z?"var(--primary-glow)":"var(--status-ok)":"var(--text-muted)";return r.jsxs("div",{className:`app-container ${a?"unlocked":"locked"} ${u?"scan-active":""}`,children:[r.jsx("div",{className:"scan-line"}),r.jsx(ch,{activeProfile:s,theme:g,toggleTheme:S,statusLabel:_t,statusColor:ft}),r.jsx("div",{className:"hil-nodes-container",style:{maxWidth:"1600px",margin:"0 auto",width:"100%",padding:"0 20px"},children:r.jsx(dh,{activeProfile:s})}),r.jsx("div",{className:"master-control-bar boot-sequence",children:r.jsx(sh,{onActivated:we})}),r.jsxs("main",{className:"dashboard-grid",style:{position:"relative"},children:[!a&&r.jsxs("div",{className:"locked-overlay",children:[r.jsx(Y0,{size:40,className:"icon-dim",style:{marginBottom:"20px"}}),r.jsx("div",{className:"lock-text",children:"Awaiting Hardware Initialization..."})]}),r.jsxs("section",{className:"phases-panel reveal-card delay-1",children:[r.jsxs("div",{className:`hud-frame phase-card ${M?"completed":"active"}`,children:[r.jsxs("div",{className:"card-header",children:[r.jsx(eh,{className:"icon-cyan"}),r.jsx("h2",{children:"PHYSICAL INTEGRATION"}),r.jsx("span",{className:`status-badge ${M?"ok":"pending"}`,children:M?"READY_FOR_TEST":"IN_PROGRESS"})]}),r.jsxs("div",{className:"card-content",children:[r.jsxs("div",{className:"progress-container-mini",children:[r.jsxs("div",{className:"progress-labels-mini",children:[r.jsx("span",{children:"INTEGRATION_PROGRESS"}),r.jsxs("span",{children:[Math.round(L),"%"]})]}),r.jsx("div",{className:"progress-bar-mini",children:r.jsx("div",{className:"progress-fill-mini",style:{width:`${L}%`,background:M?"var(--status-ok)":"var(--primary-glow)",color:M?"var(--status-ok)":"var(--primary-glow)"}})})]}),r.jsx(vh,{onComplete:J,profile:s})]})]}),r.jsxs("div",{className:`hud-frame phase-card ${U?"completed":M?"active":""} reveal-card delay-2`,children:[r.jsxs("div",{className:"card-header",children:[r.jsx(on,{className:"icon-purple"}),r.jsx("h2",{children:"TEST RUNNER"}),r.jsx("span",{className:`status-badge ${Z?"pulse-glow":U?re?"ok":"err":"pending"}`,children:Z?"RUNNING":U?re?"PASSED":"FAILED":"READY"})]}),r.jsxs("div",{className:"card-content",children:[r.jsxs("div",{className:"progress-container-mini",children:[r.jsxs("div",{className:"progress-labels-mini",children:[r.jsx("span",{children:"ACTIVATION_SUCCESS_RATIO"}),r.jsxs("span",{children:[le>0?Math.round(ce/le*100):0,"%"]})]}),r.jsx("div",{className:"progress-bar-mini",children:r.jsx("div",{className:"progress-fill-mini",style:{width:`${le>0?ce/le*100:0}%`,background:U?re?"var(--status-ok)":"var(--status-critical)":"var(--secondary-glow)",color:U?re?"var(--status-ok)":"var(--status-critical)":"var(--secondary-glow)"}})})]}),r.jsx("div",{className:"active-msg",children:r.jsx(jh,{minimal:!0,profile:s,onStateChange:K=>{var X;P(K.running),$(K.complete),de(K.success),ue(K.passed_count||0),A(K.total_steps||0),D(K.has_active_failure?{step:K.current_step_obj,log:K.last_failure_log}:null),K.running&&((X=K.current_step_obj)!=null&&X.point)?Y(K.current_step_obj.point):K.running||Y(null)},onSelectStep:K=>{if(te(K?K.point||K.type:null),K){const X=document.querySelector(".schematic-container");X&&window.innerWidth<=900&&X.scrollIntoView({behavior:"smooth",block:"start"})}}})})]})]}),r.jsx(kh,{profile:s,phase1Complete:M,phase2Complete:U,phase2Success:re,onGenerateReport:Te})]}),r.jsxs("section",{className:"side-panel reveal-card delay-4",children:[r.jsx("div",{id:"cdu-schematic-anchor",children:r.jsx(gh,{data:f,profile:s,activePoint:R||H})}),r.jsx(Nh,{data:e,history:t,profile:s,discoveryResults:Ee,schematicBindings:_,onBindSchematicSlot:d,onSaveSchematicLinks:p,onLocatePoint:K=>{var ye;const X=_[K],Ze=Array.isArray(X)&&X[0]||K;te(Ze),(ye=document.getElementById("cdu-schematic-anchor"))==null||ye.scrollIntoView({behavior:"smooth",block:"center"}),setTimeout(()=>te(lt=>lt===Ze?null:lt),3500)}})]}),r.jsx("section",{className:"full-width-panel reveal-card delay-5",style:{gridColumn:"1 / -1"},children:r.jsx(Ch,{profile:s,connection:i,onDiscoveryComplete:ne,onProfileUpdated:K=>l(K)})})]}),r.jsxs("footer",{className:"hud-footer",style:{textAlign:"center",padding:"15px 40px",fontSize:"0.75rem",color:"var(--text-muted)",borderTop:"1px solid var(--border-color)",marginTop:"30px",display:"flex",justifyContent:"space-between",alignItems:"center",letterSpacing:"1px",fontFamily:"monospace"},children:[r.jsx("span",{children:"SYSTEM GATEWAY: RASPBERRY PI 3B EDGE"}),r.jsxs("span",{children:["DEPLOYED: ",Is.build_time]})]})]})};ui.createRoot(document.getElementById("root")).render(r.jsx(kr.StrictMode,{children:r.jsx(Mh,{})}));
