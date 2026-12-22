(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Zc={exports:{}},Va={},Jc={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function P_(){if(mm)return _t;mm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),S=Symbol.iterator;function g(F){return F===null||typeof F!="object"?null:(F=S&&F[S]||F["@@iterator"],typeof F=="function"?F:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,P={};function _(F,Q,ce){this.props=F,this.context=Q,this.refs=P,this.updater=ce||M}_.prototype.isReactComponent={},_.prototype.setState=function(F,Q){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,Q,"setState")},_.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function y(){}y.prototype=_.prototype;function L(F,Q,ce){this.props=F,this.context=Q,this.refs=P,this.updater=ce||M}var k=L.prototype=new y;k.constructor=L,E(k,_.prototype),k.isPureReactComponent=!0;var D=Array.isArray,N=Object.prototype.hasOwnProperty,R={current:null},x={key:!0,ref:!0,__self:!0,__source:!0};function A(F,Q,ce){var O,ae={},ve=null,Te=null;if(Q!=null)for(O in Q.ref!==void 0&&(Te=Q.ref),Q.key!==void 0&&(ve=""+Q.key),Q)N.call(Q,O)&&!x.hasOwnProperty(O)&&(ae[O]=Q[O]);var _e=arguments.length-2;if(_e===1)ae.children=ce;else if(1<_e){for(var He=Array(_e),xt=0;xt<_e;xt++)He[xt]=arguments[xt+2];ae.children=He}if(F&&F.defaultProps)for(O in _e=F.defaultProps,_e)ae[O]===void 0&&(ae[O]=_e[O]);return{$$typeof:s,type:F,key:ve,ref:Te,props:ae,_owner:R.current}}function W(F,Q){return{$$typeof:s,type:F.type,key:Q,ref:F.ref,props:F.props,_owner:F._owner}}function B(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function q(F){var Q={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(ce){return Q[ce]})}var Y=/\/+/g;function V(F,Q){return typeof F=="object"&&F!==null&&F.key!=null?q(""+F.key):Q.toString(36)}function ne(F,Q,ce,O,ae){var ve=typeof F;(ve==="undefined"||ve==="boolean")&&(F=null);var Te=!1;if(F===null)Te=!0;else switch(ve){case"string":case"number":Te=!0;break;case"object":switch(F.$$typeof){case s:case e:Te=!0}}if(Te)return Te=F,ae=ae(Te),F=O===""?"."+V(Te,0):O,D(ae)?(ce="",F!=null&&(ce=F.replace(Y,"$&/")+"/"),ne(ae,Q,ce,"",function(xt){return xt})):ae!=null&&(B(ae)&&(ae=W(ae,ce+(!ae.key||Te&&Te.key===ae.key?"":(""+ae.key).replace(Y,"$&/")+"/")+F)),Q.push(ae)),1;if(Te=0,O=O===""?".":O+":",D(F))for(var _e=0;_e<F.length;_e++){ve=F[_e];var He=O+V(ve,_e);Te+=ne(ve,Q,ce,He,ae)}else if(He=g(F),typeof He=="function")for(F=He.call(F),_e=0;!(ve=F.next()).done;)ve=ve.value,He=O+V(ve,_e++),Te+=ne(ve,Q,ce,He,ae);else if(ve==="object")throw Q=String(F),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return Te}function te(F,Q,ce){if(F==null)return F;var O=[],ae=0;return ne(F,O,"","",function(ve){return Q.call(ce,ve,ae++)}),O}function de(F){if(F._status===-1){var Q=F._result;Q=Q(),Q.then(function(ce){(F._status===0||F._status===-1)&&(F._status=1,F._result=ce)},function(ce){(F._status===0||F._status===-1)&&(F._status=2,F._result=ce)}),F._status===-1&&(F._status=0,F._result=Q)}if(F._status===1)return F._result.default;throw F._result}var $={current:null},K={transition:null},U={ReactCurrentDispatcher:$,ReactCurrentBatchConfig:K,ReactCurrentOwner:R};function G(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:te,forEach:function(F,Q,ce){te(F,function(){Q.apply(this,arguments)},ce)},count:function(F){var Q=0;return te(F,function(){Q++}),Q},toArray:function(F){return te(F,function(Q){return Q})||[]},only:function(F){if(!B(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},_t.Component=_,_t.Fragment=t,_t.Profiler=o,_t.PureComponent=L,_t.StrictMode=r,_t.Suspense=f,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U,_t.act=G,_t.cloneElement=function(F,Q,ce){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var O=E({},F.props),ae=F.key,ve=F.ref,Te=F._owner;if(Q!=null){if(Q.ref!==void 0&&(ve=Q.ref,Te=R.current),Q.key!==void 0&&(ae=""+Q.key),F.type&&F.type.defaultProps)var _e=F.type.defaultProps;for(He in Q)N.call(Q,He)&&!x.hasOwnProperty(He)&&(O[He]=Q[He]===void 0&&_e!==void 0?_e[He]:Q[He])}var He=arguments.length-2;if(He===1)O.children=ce;else if(1<He){_e=Array(He);for(var xt=0;xt<He;xt++)_e[xt]=arguments[xt+2];O.children=_e}return{$$typeof:s,type:F.type,key:ae,ref:ve,props:O,_owner:Te}},_t.createContext=function(F){return F={$$typeof:c,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},_t.createElement=A,_t.createFactory=function(F){var Q=A.bind(null,F);return Q.type=F,Q},_t.createRef=function(){return{current:null}},_t.forwardRef=function(F){return{$$typeof:h,render:F}},_t.isValidElement=B,_t.lazy=function(F){return{$$typeof:v,_payload:{_status:-1,_result:F},_init:de}},_t.memo=function(F,Q){return{$$typeof:p,type:F,compare:Q===void 0?null:Q}},_t.startTransition=function(F){var Q=K.transition;K.transition={};try{F()}finally{K.transition=Q}},_t.unstable_act=G,_t.useCallback=function(F,Q){return $.current.useCallback(F,Q)},_t.useContext=function(F){return $.current.useContext(F)},_t.useDebugValue=function(){},_t.useDeferredValue=function(F){return $.current.useDeferredValue(F)},_t.useEffect=function(F,Q){return $.current.useEffect(F,Q)},_t.useId=function(){return $.current.useId()},_t.useImperativeHandle=function(F,Q,ce){return $.current.useImperativeHandle(F,Q,ce)},_t.useInsertionEffect=function(F,Q){return $.current.useInsertionEffect(F,Q)},_t.useLayoutEffect=function(F,Q){return $.current.useLayoutEffect(F,Q)},_t.useMemo=function(F,Q){return $.current.useMemo(F,Q)},_t.useReducer=function(F,Q,ce){return $.current.useReducer(F,Q,ce)},_t.useRef=function(F){return $.current.useRef(F)},_t.useState=function(F){return $.current.useState(F)},_t.useSyncExternalStore=function(F,Q,ce){return $.current.useSyncExternalStore(F,Q,ce)},_t.useTransition=function(){return $.current.useTransition()},_t.version="18.3.1",_t}var gm;function Af(){return gm||(gm=1,Jc.exports=P_()),Jc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vm;function N_(){if(vm)return Va;vm=1;var s=Af(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(h,f,p){var v,S={},g=null,M=null;p!==void 0&&(g=""+p),f.key!==void 0&&(g=""+f.key),f.ref!==void 0&&(M=f.ref);for(v in f)r.call(f,v)&&!l.hasOwnProperty(v)&&(S[v]=f[v]);if(h&&h.defaultProps)for(v in f=h.defaultProps,f)S[v]===void 0&&(S[v]=f[v]);return{$$typeof:e,type:h,key:g,ref:M,props:S,_owner:o.current}}return Va.Fragment=t,Va.jsx=c,Va.jsxs=c,Va}var _m;function L_(){return _m||(_m=1,Zc.exports=N_()),Zc.exports}var b=L_(),Oe=Af(),gl={},Qc={exports:{}},Vn={},ed={exports:{}},td={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xm;function D_(){return xm||(xm=1,(function(s){function e(K,U){var G=K.length;K.push(U);e:for(;0<G;){var F=G-1>>>1,Q=K[F];if(0<o(Q,U))K[F]=U,K[G]=Q,G=F;else break e}}function t(K){return K.length===0?null:K[0]}function r(K){if(K.length===0)return null;var U=K[0],G=K.pop();if(G!==U){K[0]=G;e:for(var F=0,Q=K.length,ce=Q>>>1;F<ce;){var O=2*(F+1)-1,ae=K[O],ve=O+1,Te=K[ve];if(0>o(ae,G))ve<Q&&0>o(Te,ae)?(K[F]=Te,K[ve]=G,F=ve):(K[F]=ae,K[O]=G,F=O);else if(ve<Q&&0>o(Te,G))K[F]=Te,K[ve]=G,F=ve;else break e}}return U}function o(K,U){var G=K.sortIndex-U.sortIndex;return G!==0?G:K.id-U.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,h=c.now();s.unstable_now=function(){return c.now()-h}}var f=[],p=[],v=1,S=null,g=3,M=!1,E=!1,P=!1,_=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(K){for(var U=t(p);U!==null;){if(U.callback===null)r(p);else if(U.startTime<=K)r(p),U.sortIndex=U.expirationTime,e(f,U);else break;U=t(p)}}function D(K){if(P=!1,k(K),!E)if(t(f)!==null)E=!0,de(N);else{var U=t(p);U!==null&&$(D,U.startTime-K)}}function N(K,U){E=!1,P&&(P=!1,y(A),A=-1),M=!0;var G=g;try{for(k(U),S=t(f);S!==null&&(!(S.expirationTime>U)||K&&!q());){var F=S.callback;if(typeof F=="function"){S.callback=null,g=S.priorityLevel;var Q=F(S.expirationTime<=U);U=s.unstable_now(),typeof Q=="function"?S.callback=Q:S===t(f)&&r(f),k(U)}else r(f);S=t(f)}if(S!==null)var ce=!0;else{var O=t(p);O!==null&&$(D,O.startTime-U),ce=!1}return ce}finally{S=null,g=G,M=!1}}var R=!1,x=null,A=-1,W=5,B=-1;function q(){return!(s.unstable_now()-B<W)}function Y(){if(x!==null){var K=s.unstable_now();B=K;var U=!0;try{U=x(!0,K)}finally{U?V():(R=!1,x=null)}}else R=!1}var V;if(typeof L=="function")V=function(){L(Y)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,te=ne.port2;ne.port1.onmessage=Y,V=function(){te.postMessage(null)}}else V=function(){_(Y,0)};function de(K){x=K,R||(R=!0,V())}function $(K,U){A=_(function(){K(s.unstable_now())},U)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(K){K.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,de(N))},s.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<K?Math.floor(1e3/K):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(K){switch(g){case 1:case 2:case 3:var U=3;break;default:U=g}var G=g;g=U;try{return K()}finally{g=G}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(K,U){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var G=g;g=K;try{return U()}finally{g=G}},s.unstable_scheduleCallback=function(K,U,G){var F=s.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?F+G:F):G=F,K){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=G+Q,K={id:v++,callback:U,priorityLevel:K,startTime:G,expirationTime:Q,sortIndex:-1},G>F?(K.sortIndex=G,e(p,K),t(f)===null&&K===t(p)&&(P?(y(A),A=-1):P=!0,$(D,G-F))):(K.sortIndex=Q,e(f,K),E||M||(E=!0,de(N))),K},s.unstable_shouldYield=q,s.unstable_wrapCallback=function(K){var U=g;return function(){var G=g;g=U;try{return K.apply(this,arguments)}finally{g=G}}}})(td)),td}var ym;function I_(){return ym||(ym=1,ed.exports=D_()),ed.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sm;function U_(){if(Sm)return Vn;Sm=1;var s=Af(),e=I_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},S={};function g(n){return f.call(S,n)?!0:f.call(v,n)?!1:p.test(n)?S[n]=!0:(v[n]=!0,!1)}function M(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,u){if(i===null||typeof i>"u"||M(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function P(n,i,a,u,d,m,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=w}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_[n]=new P(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];_[i]=new P(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){_[n]=new P(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_[n]=new P(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_[n]=new P(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){_[n]=new P(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){_[n]=new P(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){_[n]=new P(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){_[n]=new P(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,L);_[i]=new P(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,L);_[i]=new P(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,L);_[i]=new P(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){_[n]=new P(n,1,!1,n.toLowerCase(),null,!1,!1)}),_.xlinkHref=new P("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){_[n]=new P(n,1,!1,n.toLowerCase(),null,!0,!0)});function k(n,i,a,u){var d=_.hasOwnProperty(i)?_[i]:null;(d!==null?d.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,d,u)&&(a=null),u||d===null?g(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,u=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var D=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),R=Symbol.for("react.portal"),x=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),q=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),$=Symbol.for("react.offscreen"),K=Symbol.iterator;function U(n){return n===null||typeof n!="object"?null:(n=K&&n[K]||n["@@iterator"],typeof n=="function"?n:null)}var G=Object.assign,F;function Q(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var ce=!1;function O(n,i){if(!n||ce)return"";ce=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(fe){var u=fe}Reflect.construct(n,[],i)}else{try{i.call()}catch(fe){u=fe}n.call(i.prototype)}else{try{throw Error()}catch(fe){u=fe}n()}}catch(fe){if(fe&&u&&typeof fe.stack=="string"){for(var d=fe.stack.split(`
`),m=u.stack.split(`
`),w=d.length-1,z=m.length-1;1<=w&&0<=z&&d[w]!==m[z];)z--;for(;1<=w&&0<=z;w--,z--)if(d[w]!==m[z]){if(w!==1||z!==1)do if(w--,z--,0>z||d[w]!==m[z]){var j=`
`+d[w].replace(" at new "," at ");return n.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",n.displayName)),j}while(1<=w&&0<=z);break}}}finally{ce=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?Q(n):""}function ae(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=O(n.type,!1),n;case 11:return n=O(n.type.render,!1),n;case 1:return n=O(n.type,!0),n;default:return""}}function ve(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case x:return"Fragment";case R:return"Portal";case W:return"Profiler";case A:return"StrictMode";case V:return"Suspense";case ne:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case q:return(n.displayName||"Context")+".Consumer";case B:return(n._context.displayName||"Context")+".Provider";case Y:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case te:return i=n.displayName||null,i!==null?i:ve(n.type)||"Memo";case de:i=n._payload,n=n._init;try{return ve(n(i))}catch{}}return null}function Te(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ve(i);case 8:return i===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function He(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function xt(n){var i=He(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(w){u=""+w,m.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(w){u=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function tt(n){n._valueTracker||(n._valueTracker=xt(n))}function Mt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=He(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function Ct(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ft(n,i){var a=i.checked;return G({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function $t(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ot(n,i){i=i.checked,i!=null&&k(n,"checked",i,!1)}function ln(n,i){Ot(n,i);var a=_e(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?vn(n,i.type,a):i.hasOwnProperty("defaultValue")&&vn(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Nt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function vn(n,i,a){(i!=="number"||Ct(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var kt=Array.isArray;function zt(n,i,a,u){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&u&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,u&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function un(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return G({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function _n(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(kt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function Z(n,i){var a=_e(i.value),u=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function sn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function mt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?mt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,Bt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Qe(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var nt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I=["Webkit","ms","Moz","O"];Object.keys(nt).forEach(function(n){I.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),nt[i]=nt[n]})});function T(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||nt.hasOwnProperty(n)&&nt[n]?(""+i).trim():i+"px"}function ee(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,d=T(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,d):n[a]=d}}var xe=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function he(n,i){if(i){if(xe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function we(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ne=null;function ge(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var me=null,Ce=null,Be=null;function H(n){if(n=Ra(n)){if(typeof me!="function")throw Error(t(280));var i=n.stateNode;i&&(i=No(i),me(n.stateNode,n.type,i))}}function pe(n){Ce?Be?Be.push(n):Be=[n]:Ce=n}function Se(){if(Ce){var n=Ce,i=Be;if(Be=Ce=null,H(n),i)for(n=0;n<i.length;n++)H(i[n])}}function Re(n,i){return n(i)}function be(){}var De=!1;function et(n,i,a){if(De)return n(i,a);De=!0;try{return Re(n,i,a)}finally{De=!1,(Ce!==null||Be!==null)&&(be(),Se())}}function ye(n,i){var a=n.stateNode;if(a===null)return null;var u=No(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var at=!1;if(h)try{var Ve={};Object.defineProperty(Ve,"passive",{get:function(){at=!0}}),window.addEventListener("test",Ve,Ve),window.removeEventListener("test",Ve,Ve)}catch{at=!1}function Fe(n,i,a,u,d,m,w,z,j){var fe=Array.prototype.slice.call(arguments,3);try{i.apply(a,fe)}catch(Ee){this.onError(Ee)}}var ot=!1,Ut=null,Jt=!1,os=null,la={onError:function(n){ot=!0,Ut=n}};function Su(n,i,a,u,d,m,w,z,j){ot=!1,Ut=null,Fe.apply(la,arguments)}function fo(n,i,a,u,d,m,w,z,j){if(Su.apply(this,arguments),ot){if(ot){var fe=Ut;ot=!1,Ut=null}else throw Error(t(198));Jt||(Jt=!0,os=fe)}}function Ti(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function wi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ls(n){if(Ti(n)!==n)throw Error(t(188))}function ho(n){var i=n.alternate;if(!i){if(i=Ti(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(u=d.return,u!==null){a=u;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return ls(d),n;if(m===u)return ls(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==u.return)a=d,u=m;else{for(var w=!1,z=d.child;z;){if(z===a){w=!0,a=d,u=m;break}if(z===u){w=!0,u=d,a=m;break}z=z.sibling}if(!w){for(z=m.child;z;){if(z===a){w=!0,a=m,u=d;break}if(z===u){w=!0,u=m,a=d;break}z=z.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ua(n){return n=ho(n),n!==null?Fr(n):null}function Fr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Fr(n);if(i!==null)return i;n=n.sibling}return null}var ca=e.unstable_scheduleCallback,da=e.unstable_cancelCallback,Or=e.unstable_shouldYield,Mu=e.unstable_requestPaint,qt=e.unstable_now,po=e.unstable_getCurrentPriorityLevel,fa=e.unstable_ImmediatePriority,mo=e.unstable_UserBlockingPriority,us=e.unstable_NormalPriority,go=e.unstable_LowPriority,C=e.unstable_IdlePriority,X=null,le=null;function re(n){if(le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(X,n,void 0,(n.current.flags&128)===128)}catch{}}var ie=Math.clz32?Math.clz32:Ue,Ie=Math.log,Xe=Math.LN2;function Ue(n){return n>>>=0,n===0?32:31-(Ie(n)/Xe|0)|0}var ke=64,Je=4194304;function it(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ht(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,d=n.suspendedLanes,m=n.pingedLanes,w=a&268435455;if(w!==0){var z=w&~d;z!==0?u=it(z):(m&=w,m!==0&&(u=it(m)))}else w=a&~d,w!==0?u=it(w):m!==0&&(u=it(m));if(u===0)return 0;if(i!==0&&i!==u&&(i&d)===0&&(d=u&-u,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-ie(i),d=1<<a,u|=n[a],i&=~d;return u}function Ye(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var w=31-ie(m),z=1<<w,j=d[w];j===-1?((z&a)===0||(z&u)!==0)&&(d[w]=Ye(z,i)):j<=i&&(n.expiredLanes|=z),m&=~z}}function Ht(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Dt(){var n=ke;return ke<<=1,(ke&4194240)===0&&(ke=64),n}function Pt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Qt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ie(i),n[i]=a}function je(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-ie(a),m=1<<d;i[d]=0,u[d]=-1,n[d]=-1,a&=~m}}function cn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-ie(a),d=1<<u;d&i|n[u]&i&&(n[u]|=i),a&=~d}}var Ke=0;function Ai(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var dn,or,ui,Ci,St,en=!1,wn=[],Tt=null,Ft=null,fn=null,lr=new Map,ha=new Map,ur=[],J0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jf(n,i){switch(n){case"focusin":case"focusout":Tt=null;break;case"dragenter":case"dragleave":Ft=null;break;case"mouseover":case"mouseout":fn=null;break;case"pointerover":case"pointerout":lr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ha.delete(i.pointerId)}}function pa(n,i,a,u,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:m,targetContainers:[d]},i!==null&&(i=Ra(i),i!==null&&or(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function Q0(n,i,a,u,d){switch(i){case"focusin":return Tt=pa(Tt,n,i,a,u,d),!0;case"dragenter":return Ft=pa(Ft,n,i,a,u,d),!0;case"mouseover":return fn=pa(fn,n,i,a,u,d),!0;case"pointerover":var m=d.pointerId;return lr.set(m,pa(lr.get(m)||null,n,i,a,u,d)),!0;case"gotpointercapture":return m=d.pointerId,ha.set(m,pa(ha.get(m)||null,n,i,a,u,d)),!0}return!1}function Qf(n){var i=kr(n.target);if(i!==null){var a=Ti(i);if(a!==null){if(i=a.tag,i===13){if(i=wi(a),i!==null){n.blockedOn=i,St(n.priority,function(){ui(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function vo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Tu(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Ne=u,a.target.dispatchEvent(u),Ne=null}else return i=Ra(a),i!==null&&or(i),n.blockedOn=a,!1;i.shift()}return!0}function eh(n,i,a){vo(n)&&a.delete(i)}function ev(){en=!1,Tt!==null&&vo(Tt)&&(Tt=null),Ft!==null&&vo(Ft)&&(Ft=null),fn!==null&&vo(fn)&&(fn=null),lr.forEach(eh),ha.forEach(eh)}function ma(n,i){n.blockedOn===i&&(n.blockedOn=null,en||(en=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,ev)))}function ga(n){function i(d){return ma(d,n)}if(0<wn.length){ma(wn[0],n);for(var a=1;a<wn.length;a++){var u=wn[a];u.blockedOn===n&&(u.blockedOn=null)}}for(Tt!==null&&ma(Tt,n),Ft!==null&&ma(Ft,n),fn!==null&&ma(fn,n),lr.forEach(i),ha.forEach(i),a=0;a<ur.length;a++)u=ur[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<ur.length&&(a=ur[0],a.blockedOn===null);)Qf(a),a.blockedOn===null&&ur.shift()}var cs=D.ReactCurrentBatchConfig,_o=!0;function tv(n,i,a,u){var d=Ke,m=cs.transition;cs.transition=null;try{Ke=1,Eu(n,i,a,u)}finally{Ke=d,cs.transition=m}}function nv(n,i,a,u){var d=Ke,m=cs.transition;cs.transition=null;try{Ke=4,Eu(n,i,a,u)}finally{Ke=d,cs.transition=m}}function Eu(n,i,a,u){if(_o){var d=Tu(n,i,a,u);if(d===null)Hu(n,i,u,xo,a),Jf(n,u);else if(Q0(d,n,i,a,u))u.stopPropagation();else if(Jf(n,u),i&4&&-1<J0.indexOf(n)){for(;d!==null;){var m=Ra(d);if(m!==null&&dn(m),m=Tu(n,i,a,u),m===null&&Hu(n,i,u,xo,a),m===d)break;d=m}d!==null&&u.stopPropagation()}else Hu(n,i,u,null,a)}}var xo=null;function Tu(n,i,a,u){if(xo=null,n=ge(u),n=kr(n),n!==null)if(i=Ti(n),i===null)n=null;else if(a=i.tag,a===13){if(n=wi(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return xo=n,null}function th(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(po()){case fa:return 1;case mo:return 4;case us:case go:return 16;case C:return 536870912;default:return 16}default:return 16}}var cr=null,wu=null,yo=null;function nh(){if(yo)return yo;var n,i=wu,a=i.length,u,d="value"in cr?cr.value:cr.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var w=a-n;for(u=1;u<=w&&i[a-u]===d[m-u];u++);return yo=d.slice(n,1<u?1-u:void 0)}function So(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Mo(){return!0}function ih(){return!1}function qn(n){function i(a,u,d,m,w){this._reactName=a,this._targetInst=d,this.type=u,this.nativeEvent=m,this.target=w,this.currentTarget=null;for(var z in n)n.hasOwnProperty(z)&&(a=n[z],this[z]=a?a(m):m[z]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Mo:ih,this.isPropagationStopped=ih,this}return G(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Mo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Mo)},persist:function(){},isPersistent:Mo}),i}var ds={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Au=qn(ds),va=G({},ds,{view:0,detail:0}),iv=qn(va),Cu,Ru,_a,Eo=G({},va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==_a&&(_a&&n.type==="mousemove"?(Cu=n.screenX-_a.screenX,Ru=n.screenY-_a.screenY):Ru=Cu=0,_a=n),Cu)},movementY:function(n){return"movementY"in n?n.movementY:Ru}}),rh=qn(Eo),rv=G({},Eo,{dataTransfer:0}),sv=qn(rv),av=G({},va,{relatedTarget:0}),bu=qn(av),ov=G({},ds,{animationName:0,elapsedTime:0,pseudoElement:0}),lv=qn(ov),uv=G({},ds,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),cv=qn(uv),dv=G({},ds,{data:0}),sh=qn(dv),fv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=pv[n])?!!i[n]:!1}function Pu(){return mv}var gv=G({},va,{key:function(n){if(n.key){var i=fv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=So(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?hv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pu,charCode:function(n){return n.type==="keypress"?So(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?So(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),vv=qn(gv),_v=G({},Eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ah=qn(_v),xv=G({},va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pu}),yv=qn(xv),Sv=G({},ds,{propertyName:0,elapsedTime:0,pseudoElement:0}),Mv=qn(Sv),Ev=G({},Eo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Tv=qn(Ev),wv=[9,13,27,32],Nu=h&&"CompositionEvent"in window,xa=null;h&&"documentMode"in document&&(xa=document.documentMode);var Av=h&&"TextEvent"in window&&!xa,oh=h&&(!Nu||xa&&8<xa&&11>=xa),lh=" ",uh=!1;function ch(n,i){switch(n){case"keyup":return wv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var fs=!1;function Cv(n,i){switch(n){case"compositionend":return dh(i);case"keypress":return i.which!==32?null:(uh=!0,lh);case"textInput":return n=i.data,n===lh&&uh?null:n;default:return null}}function Rv(n,i){if(fs)return n==="compositionend"||!Nu&&ch(n,i)?(n=nh(),yo=wu=cr=null,fs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return oh&&i.locale!=="ko"?null:i.data;default:return null}}var bv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!bv[n.type]:i==="textarea"}function hh(n,i,a,u){pe(u),i=Ro(i,"onChange"),0<i.length&&(a=new Au("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var ya=null,Sa=null;function Pv(n){Nh(n,0)}function To(n){var i=vs(n);if(Mt(i))return n}function Nv(n,i){if(n==="change")return i}var ph=!1;if(h){var Lu;if(h){var Du="oninput"in document;if(!Du){var mh=document.createElement("div");mh.setAttribute("oninput","return;"),Du=typeof mh.oninput=="function"}Lu=Du}else Lu=!1;ph=Lu&&(!document.documentMode||9<document.documentMode)}function gh(){ya&&(ya.detachEvent("onpropertychange",vh),Sa=ya=null)}function vh(n){if(n.propertyName==="value"&&To(Sa)){var i=[];hh(i,Sa,n,ge(n)),et(Pv,i)}}function Lv(n,i,a){n==="focusin"?(gh(),ya=i,Sa=a,ya.attachEvent("onpropertychange",vh)):n==="focusout"&&gh()}function Dv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return To(Sa)}function Iv(n,i){if(n==="click")return To(i)}function Uv(n,i){if(n==="input"||n==="change")return To(i)}function Fv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ci=typeof Object.is=="function"?Object.is:Fv;function Ma(n,i){if(ci(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var d=a[u];if(!f.call(i,d)||!ci(n[d],i[d]))return!1}return!0}function _h(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function xh(n,i){var a=_h(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=_h(a)}}function yh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?yh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Sh(){for(var n=window,i=Ct();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Ct(n.document)}return i}function Iu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Ov(n){var i=Sh(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&yh(a.ownerDocument.documentElement,a)){if(u!==null&&Iu(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(u.start,d);u=u.end===void 0?m:Math.min(u.end,d),!n.extend&&m>u&&(d=u,u=m,m=d),d=xh(a,m);var w=xh(a,u);d&&w&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>u?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var kv=h&&"documentMode"in document&&11>=document.documentMode,hs=null,Uu=null,Ea=null,Fu=!1;function Mh(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Fu||hs==null||hs!==Ct(u)||(u=hs,"selectionStart"in u&&Iu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Ea&&Ma(Ea,u)||(Ea=u,u=Ro(Uu,"onSelect"),0<u.length&&(i=new Au("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=hs)))}function wo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ps={animationend:wo("Animation","AnimationEnd"),animationiteration:wo("Animation","AnimationIteration"),animationstart:wo("Animation","AnimationStart"),transitionend:wo("Transition","TransitionEnd")},Ou={},Eh={};h&&(Eh=document.createElement("div").style,"AnimationEvent"in window||(delete ps.animationend.animation,delete ps.animationiteration.animation,delete ps.animationstart.animation),"TransitionEvent"in window||delete ps.transitionend.transition);function Ao(n){if(Ou[n])return Ou[n];if(!ps[n])return n;var i=ps[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Eh)return Ou[n]=i[a];return n}var Th=Ao("animationend"),wh=Ao("animationiteration"),Ah=Ao("animationstart"),Ch=Ao("transitionend"),Rh=new Map,bh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dr(n,i){Rh.set(n,i),l(i,[n])}for(var ku=0;ku<bh.length;ku++){var Bu=bh[ku],Bv=Bu.toLowerCase(),zv=Bu[0].toUpperCase()+Bu.slice(1);dr(Bv,"on"+zv)}dr(Th,"onAnimationEnd"),dr(wh,"onAnimationIteration"),dr(Ah,"onAnimationStart"),dr("dblclick","onDoubleClick"),dr("focusin","onFocus"),dr("focusout","onBlur"),dr(Ch,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ta));function Ph(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,fo(u,i,void 0,n),n.currentTarget=null}function Nh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],d=u.event;u=u.listeners;e:{var m=void 0;if(i)for(var w=u.length-1;0<=w;w--){var z=u[w],j=z.instance,fe=z.currentTarget;if(z=z.listener,j!==m&&d.isPropagationStopped())break e;Ph(d,z,fe),m=j}else for(w=0;w<u.length;w++){if(z=u[w],j=z.instance,fe=z.currentTarget,z=z.listener,j!==m&&d.isPropagationStopped())break e;Ph(d,z,fe),m=j}}}if(Jt)throw n=os,Jt=!1,os=null,n}function Vt(n,i){var a=i[qu];a===void 0&&(a=i[qu]=new Set);var u=n+"__bubble";a.has(u)||(Lh(i,n,2,!1),a.add(u))}function zu(n,i,a){var u=0;i&&(u|=4),Lh(a,n,u,i)}var Co="_reactListening"+Math.random().toString(36).slice(2);function wa(n){if(!n[Co]){n[Co]=!0,r.forEach(function(a){a!=="selectionchange"&&(Hv.has(a)||zu(a,!1,n),zu(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Co]||(i[Co]=!0,zu("selectionchange",!1,i))}}function Lh(n,i,a,u){switch(th(i)){case 1:var d=tv;break;case 4:d=nv;break;default:d=Eu}a=d.bind(null,i,a,n),d=void 0,!at||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),u?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function Hu(n,i,a,u,d){var m=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var w=u.tag;if(w===3||w===4){var z=u.stateNode.containerInfo;if(z===d||z.nodeType===8&&z.parentNode===d)break;if(w===4)for(w=u.return;w!==null;){var j=w.tag;if((j===3||j===4)&&(j=w.stateNode.containerInfo,j===d||j.nodeType===8&&j.parentNode===d))return;w=w.return}for(;z!==null;){if(w=kr(z),w===null)return;if(j=w.tag,j===5||j===6){u=m=w;continue e}z=z.parentNode}}u=u.return}et(function(){var fe=m,Ee=ge(a),Ae=[];e:{var Me=Rh.get(n);if(Me!==void 0){var Ge=Au,qe=n;switch(n){case"keypress":if(So(a)===0)break e;case"keydown":case"keyup":Ge=vv;break;case"focusin":qe="focus",Ge=bu;break;case"focusout":qe="blur",Ge=bu;break;case"beforeblur":case"afterblur":Ge=bu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ge=rh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ge=sv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ge=yv;break;case Th:case wh:case Ah:Ge=lv;break;case Ch:Ge=Mv;break;case"scroll":Ge=iv;break;case"wheel":Ge=Tv;break;case"copy":case"cut":case"paste":Ge=cv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ge=ah}var $e=(i&4)!==0,rn=!$e&&n==="scroll",se=$e?Me!==null?Me+"Capture":null:Me;$e=[];for(var J=fe,ue;J!==null;){ue=J;var Le=ue.stateNode;if(ue.tag===5&&Le!==null&&(ue=Le,se!==null&&(Le=ye(J,se),Le!=null&&$e.push(Aa(J,Le,ue)))),rn)break;J=J.return}0<$e.length&&(Me=new Ge(Me,qe,null,a,Ee),Ae.push({event:Me,listeners:$e}))}}if((i&7)===0){e:{if(Me=n==="mouseover"||n==="pointerover",Ge=n==="mouseout"||n==="pointerout",Me&&a!==Ne&&(qe=a.relatedTarget||a.fromElement)&&(kr(qe)||qe[Hi]))break e;if((Ge||Me)&&(Me=Ee.window===Ee?Ee:(Me=Ee.ownerDocument)?Me.defaultView||Me.parentWindow:window,Ge?(qe=a.relatedTarget||a.toElement,Ge=fe,qe=qe?kr(qe):null,qe!==null&&(rn=Ti(qe),qe!==rn||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(Ge=null,qe=fe),Ge!==qe)){if($e=rh,Le="onMouseLeave",se="onMouseEnter",J="mouse",(n==="pointerout"||n==="pointerover")&&($e=ah,Le="onPointerLeave",se="onPointerEnter",J="pointer"),rn=Ge==null?Me:vs(Ge),ue=qe==null?Me:vs(qe),Me=new $e(Le,J+"leave",Ge,a,Ee),Me.target=rn,Me.relatedTarget=ue,Le=null,kr(Ee)===fe&&($e=new $e(se,J+"enter",qe,a,Ee),$e.target=ue,$e.relatedTarget=rn,Le=$e),rn=Le,Ge&&qe)t:{for($e=Ge,se=qe,J=0,ue=$e;ue;ue=ms(ue))J++;for(ue=0,Le=se;Le;Le=ms(Le))ue++;for(;0<J-ue;)$e=ms($e),J--;for(;0<ue-J;)se=ms(se),ue--;for(;J--;){if($e===se||se!==null&&$e===se.alternate)break t;$e=ms($e),se=ms(se)}$e=null}else $e=null;Ge!==null&&Dh(Ae,Me,Ge,$e,!1),qe!==null&&rn!==null&&Dh(Ae,rn,qe,$e,!0)}}e:{if(Me=fe?vs(fe):window,Ge=Me.nodeName&&Me.nodeName.toLowerCase(),Ge==="select"||Ge==="input"&&Me.type==="file")var Ze=Nv;else if(fh(Me))if(ph)Ze=Uv;else{Ze=Dv;var rt=Lv}else(Ge=Me.nodeName)&&Ge.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(Ze=Iv);if(Ze&&(Ze=Ze(n,fe))){hh(Ae,Ze,a,Ee);break e}rt&&rt(n,Me,fe),n==="focusout"&&(rt=Me._wrapperState)&&rt.controlled&&Me.type==="number"&&vn(Me,"number",Me.value)}switch(rt=fe?vs(fe):window,n){case"focusin":(fh(rt)||rt.contentEditable==="true")&&(hs=rt,Uu=fe,Ea=null);break;case"focusout":Ea=Uu=hs=null;break;case"mousedown":Fu=!0;break;case"contextmenu":case"mouseup":case"dragend":Fu=!1,Mh(Ae,a,Ee);break;case"selectionchange":if(kv)break;case"keydown":case"keyup":Mh(Ae,a,Ee)}var st;if(Nu)e:{switch(n){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else fs?ch(n,a)&&(lt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(lt="onCompositionStart");lt&&(oh&&a.locale!=="ko"&&(fs||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&fs&&(st=nh()):(cr=Ee,wu="value"in cr?cr.value:cr.textContent,fs=!0)),rt=Ro(fe,lt),0<rt.length&&(lt=new sh(lt,n,null,a,Ee),Ae.push({event:lt,listeners:rt}),st?lt.data=st:(st=dh(a),st!==null&&(lt.data=st)))),(st=Av?Cv(n,a):Rv(n,a))&&(fe=Ro(fe,"onBeforeInput"),0<fe.length&&(Ee=new sh("onBeforeInput","beforeinput",null,a,Ee),Ae.push({event:Ee,listeners:fe}),Ee.data=st))}Nh(Ae,i)})}function Aa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ro(n,i){for(var a=i+"Capture",u=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=ye(n,a),m!=null&&u.unshift(Aa(n,m,d)),m=ye(n,i),m!=null&&u.push(Aa(n,m,d))),n=n.return}return u}function ms(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Dh(n,i,a,u,d){for(var m=i._reactName,w=[];a!==null&&a!==u;){var z=a,j=z.alternate,fe=z.stateNode;if(j!==null&&j===u)break;z.tag===5&&fe!==null&&(z=fe,d?(j=ye(a,m),j!=null&&w.unshift(Aa(a,j,z))):d||(j=ye(a,m),j!=null&&w.push(Aa(a,j,z)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var Gv=/\r\n?/g,Vv=/\u0000|\uFFFD/g;function Ih(n){return(typeof n=="string"?n:""+n).replace(Gv,`
`).replace(Vv,"")}function bo(n,i,a){if(i=Ih(i),Ih(n)!==i&&a)throw Error(t(425))}function Po(){}var Gu=null,Vu=null;function Wu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Xu=typeof setTimeout=="function"?setTimeout:void 0,Wv=typeof clearTimeout=="function"?clearTimeout:void 0,Uh=typeof Promise=="function"?Promise:void 0,Xv=typeof queueMicrotask=="function"?queueMicrotask:typeof Uh<"u"?function(n){return Uh.resolve(null).then(n).catch(jv)}:Xu;function jv(n){setTimeout(function(){throw n})}function ju(n,i){var a=i,u=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(u===0){n.removeChild(d),ga(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=d}while(a);ga(i)}function fr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Fh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var gs=Math.random().toString(36).slice(2),Ri="__reactFiber$"+gs,Ca="__reactProps$"+gs,Hi="__reactContainer$"+gs,qu="__reactEvents$"+gs,qv="__reactListeners$"+gs,Yv="__reactHandles$"+gs;function kr(n){var i=n[Ri];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Hi]||a[Ri]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Fh(n);n!==null;){if(a=n[Ri])return a;n=Fh(n)}return i}n=a,a=n.parentNode}return null}function Ra(n){return n=n[Ri]||n[Hi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function vs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function No(n){return n[Ca]||null}var Yu=[],_s=-1;function hr(n){return{current:n}}function Wt(n){0>_s||(n.current=Yu[_s],Yu[_s]=null,_s--)}function Gt(n,i){_s++,Yu[_s]=n.current,n.current=i}var pr={},An=hr(pr),kn=hr(!1),Br=pr;function xs(n,i){var a=n.type.contextTypes;if(!a)return pr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Bn(n){return n=n.childContextTypes,n!=null}function Lo(){Wt(kn),Wt(An)}function Oh(n,i,a){if(An.current!==pr)throw Error(t(168));Gt(An,i),Gt(kn,a)}function kh(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var d in u)if(!(d in i))throw Error(t(108,Te(n)||"Unknown",d));return G({},a,u)}function Do(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||pr,Br=An.current,Gt(An,n),Gt(kn,kn.current),!0}function Bh(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=kh(n,i,Br),u.__reactInternalMemoizedMergedChildContext=n,Wt(kn),Wt(An),Gt(An,n)):Wt(kn),Gt(kn,a)}var Gi=null,Io=!1,$u=!1;function zh(n){Gi===null?Gi=[n]:Gi.push(n)}function $v(n){Io=!0,zh(n)}function mr(){if(!$u&&Gi!==null){$u=!0;var n=0,i=Ke;try{var a=Gi;for(Ke=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}Gi=null,Io=!1}catch(d){throw Gi!==null&&(Gi=Gi.slice(n+1)),ca(fa,mr),d}finally{Ke=i,$u=!1}}return null}var ys=[],Ss=0,Uo=null,Fo=0,ti=[],ni=0,zr=null,Vi=1,Wi="";function Hr(n,i){ys[Ss++]=Fo,ys[Ss++]=Uo,Uo=n,Fo=i}function Hh(n,i,a){ti[ni++]=Vi,ti[ni++]=Wi,ti[ni++]=zr,zr=n;var u=Vi;n=Wi;var d=32-ie(u)-1;u&=~(1<<d),a+=1;var m=32-ie(i)+d;if(30<m){var w=d-d%5;m=(u&(1<<w)-1).toString(32),u>>=w,d-=w,Vi=1<<32-ie(i)+d|a<<d|u,Wi=m+n}else Vi=1<<m|a<<d|u,Wi=n}function Ku(n){n.return!==null&&(Hr(n,1),Hh(n,1,0))}function Zu(n){for(;n===Uo;)Uo=ys[--Ss],ys[Ss]=null,Fo=ys[--Ss],ys[Ss]=null;for(;n===zr;)zr=ti[--ni],ti[ni]=null,Wi=ti[--ni],ti[ni]=null,Vi=ti[--ni],ti[ni]=null}var Yn=null,$n=null,Yt=!1,di=null;function Gh(n,i){var a=ai(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Vh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Yn=n,$n=fr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Yn=n,$n=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=zr!==null?{id:Vi,overflow:Wi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ai(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Yn=n,$n=null,!0):!1;default:return!1}}function Ju(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Qu(n){if(Yt){var i=$n;if(i){var a=i;if(!Vh(n,i)){if(Ju(n))throw Error(t(418));i=fr(a.nextSibling);var u=Yn;i&&Vh(n,i)?Gh(u,a):(n.flags=n.flags&-4097|2,Yt=!1,Yn=n)}}else{if(Ju(n))throw Error(t(418));n.flags=n.flags&-4097|2,Yt=!1,Yn=n}}}function Wh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Yn=n}function Oo(n){if(n!==Yn)return!1;if(!Yt)return Wh(n),Yt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Wu(n.type,n.memoizedProps)),i&&(i=$n)){if(Ju(n))throw Xh(),Error(t(418));for(;i;)Gh(n,i),i=fr(i.nextSibling)}if(Wh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){$n=fr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}$n=null}}else $n=Yn?fr(n.stateNode.nextSibling):null;return!0}function Xh(){for(var n=$n;n;)n=fr(n.nextSibling)}function Ms(){$n=Yn=null,Yt=!1}function ec(n){di===null?di=[n]:di.push(n)}var Kv=D.ReactCurrentBatchConfig;function ba(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var d=u,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(w){var z=d.refs;w===null?delete z[m]:z[m]=w},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function ko(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function jh(n){var i=n._init;return i(n._payload)}function qh(n){function i(se,J){if(n){var ue=se.deletions;ue===null?(se.deletions=[J],se.flags|=16):ue.push(J)}}function a(se,J){if(!n)return null;for(;J!==null;)i(se,J),J=J.sibling;return null}function u(se,J){for(se=new Map;J!==null;)J.key!==null?se.set(J.key,J):se.set(J.index,J),J=J.sibling;return se}function d(se,J){return se=Er(se,J),se.index=0,se.sibling=null,se}function m(se,J,ue){return se.index=ue,n?(ue=se.alternate,ue!==null?(ue=ue.index,ue<J?(se.flags|=2,J):ue):(se.flags|=2,J)):(se.flags|=1048576,J)}function w(se){return n&&se.alternate===null&&(se.flags|=2),se}function z(se,J,ue,Le){return J===null||J.tag!==6?(J=Xc(ue,se.mode,Le),J.return=se,J):(J=d(J,ue),J.return=se,J)}function j(se,J,ue,Le){var Ze=ue.type;return Ze===x?Ee(se,J,ue.props.children,Le,ue.key):J!==null&&(J.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===de&&jh(Ze)===J.type)?(Le=d(J,ue.props),Le.ref=ba(se,J,ue),Le.return=se,Le):(Le=ll(ue.type,ue.key,ue.props,null,se.mode,Le),Le.ref=ba(se,J,ue),Le.return=se,Le)}function fe(se,J,ue,Le){return J===null||J.tag!==4||J.stateNode.containerInfo!==ue.containerInfo||J.stateNode.implementation!==ue.implementation?(J=jc(ue,se.mode,Le),J.return=se,J):(J=d(J,ue.children||[]),J.return=se,J)}function Ee(se,J,ue,Le,Ze){return J===null||J.tag!==7?(J=$r(ue,se.mode,Le,Ze),J.return=se,J):(J=d(J,ue),J.return=se,J)}function Ae(se,J,ue){if(typeof J=="string"&&J!==""||typeof J=="number")return J=Xc(""+J,se.mode,ue),J.return=se,J;if(typeof J=="object"&&J!==null){switch(J.$$typeof){case N:return ue=ll(J.type,J.key,J.props,null,se.mode,ue),ue.ref=ba(se,null,J),ue.return=se,ue;case R:return J=jc(J,se.mode,ue),J.return=se,J;case de:var Le=J._init;return Ae(se,Le(J._payload),ue)}if(kt(J)||U(J))return J=$r(J,se.mode,ue,null),J.return=se,J;ko(se,J)}return null}function Me(se,J,ue,Le){var Ze=J!==null?J.key:null;if(typeof ue=="string"&&ue!==""||typeof ue=="number")return Ze!==null?null:z(se,J,""+ue,Le);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case N:return ue.key===Ze?j(se,J,ue,Le):null;case R:return ue.key===Ze?fe(se,J,ue,Le):null;case de:return Ze=ue._init,Me(se,J,Ze(ue._payload),Le)}if(kt(ue)||U(ue))return Ze!==null?null:Ee(se,J,ue,Le,null);ko(se,ue)}return null}function Ge(se,J,ue,Le,Ze){if(typeof Le=="string"&&Le!==""||typeof Le=="number")return se=se.get(ue)||null,z(J,se,""+Le,Ze);if(typeof Le=="object"&&Le!==null){switch(Le.$$typeof){case N:return se=se.get(Le.key===null?ue:Le.key)||null,j(J,se,Le,Ze);case R:return se=se.get(Le.key===null?ue:Le.key)||null,fe(J,se,Le,Ze);case de:var rt=Le._init;return Ge(se,J,ue,rt(Le._payload),Ze)}if(kt(Le)||U(Le))return se=se.get(ue)||null,Ee(J,se,Le,Ze,null);ko(J,Le)}return null}function qe(se,J,ue,Le){for(var Ze=null,rt=null,st=J,lt=J=0,Sn=null;st!==null&&lt<ue.length;lt++){st.index>lt?(Sn=st,st=null):Sn=st.sibling;var Rt=Me(se,st,ue[lt],Le);if(Rt===null){st===null&&(st=Sn);break}n&&st&&Rt.alternate===null&&i(se,st),J=m(Rt,J,lt),rt===null?Ze=Rt:rt.sibling=Rt,rt=Rt,st=Sn}if(lt===ue.length)return a(se,st),Yt&&Hr(se,lt),Ze;if(st===null){for(;lt<ue.length;lt++)st=Ae(se,ue[lt],Le),st!==null&&(J=m(st,J,lt),rt===null?Ze=st:rt.sibling=st,rt=st);return Yt&&Hr(se,lt),Ze}for(st=u(se,st);lt<ue.length;lt++)Sn=Ge(st,se,lt,ue[lt],Le),Sn!==null&&(n&&Sn.alternate!==null&&st.delete(Sn.key===null?lt:Sn.key),J=m(Sn,J,lt),rt===null?Ze=Sn:rt.sibling=Sn,rt=Sn);return n&&st.forEach(function(Tr){return i(se,Tr)}),Yt&&Hr(se,lt),Ze}function $e(se,J,ue,Le){var Ze=U(ue);if(typeof Ze!="function")throw Error(t(150));if(ue=Ze.call(ue),ue==null)throw Error(t(151));for(var rt=Ze=null,st=J,lt=J=0,Sn=null,Rt=ue.next();st!==null&&!Rt.done;lt++,Rt=ue.next()){st.index>lt?(Sn=st,st=null):Sn=st.sibling;var Tr=Me(se,st,Rt.value,Le);if(Tr===null){st===null&&(st=Sn);break}n&&st&&Tr.alternate===null&&i(se,st),J=m(Tr,J,lt),rt===null?Ze=Tr:rt.sibling=Tr,rt=Tr,st=Sn}if(Rt.done)return a(se,st),Yt&&Hr(se,lt),Ze;if(st===null){for(;!Rt.done;lt++,Rt=ue.next())Rt=Ae(se,Rt.value,Le),Rt!==null&&(J=m(Rt,J,lt),rt===null?Ze=Rt:rt.sibling=Rt,rt=Rt);return Yt&&Hr(se,lt),Ze}for(st=u(se,st);!Rt.done;lt++,Rt=ue.next())Rt=Ge(st,se,lt,Rt.value,Le),Rt!==null&&(n&&Rt.alternate!==null&&st.delete(Rt.key===null?lt:Rt.key),J=m(Rt,J,lt),rt===null?Ze=Rt:rt.sibling=Rt,rt=Rt);return n&&st.forEach(function(b_){return i(se,b_)}),Yt&&Hr(se,lt),Ze}function rn(se,J,ue,Le){if(typeof ue=="object"&&ue!==null&&ue.type===x&&ue.key===null&&(ue=ue.props.children),typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case N:e:{for(var Ze=ue.key,rt=J;rt!==null;){if(rt.key===Ze){if(Ze=ue.type,Ze===x){if(rt.tag===7){a(se,rt.sibling),J=d(rt,ue.props.children),J.return=se,se=J;break e}}else if(rt.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===de&&jh(Ze)===rt.type){a(se,rt.sibling),J=d(rt,ue.props),J.ref=ba(se,rt,ue),J.return=se,se=J;break e}a(se,rt);break}else i(se,rt);rt=rt.sibling}ue.type===x?(J=$r(ue.props.children,se.mode,Le,ue.key),J.return=se,se=J):(Le=ll(ue.type,ue.key,ue.props,null,se.mode,Le),Le.ref=ba(se,J,ue),Le.return=se,se=Le)}return w(se);case R:e:{for(rt=ue.key;J!==null;){if(J.key===rt)if(J.tag===4&&J.stateNode.containerInfo===ue.containerInfo&&J.stateNode.implementation===ue.implementation){a(se,J.sibling),J=d(J,ue.children||[]),J.return=se,se=J;break e}else{a(se,J);break}else i(se,J);J=J.sibling}J=jc(ue,se.mode,Le),J.return=se,se=J}return w(se);case de:return rt=ue._init,rn(se,J,rt(ue._payload),Le)}if(kt(ue))return qe(se,J,ue,Le);if(U(ue))return $e(se,J,ue,Le);ko(se,ue)}return typeof ue=="string"&&ue!==""||typeof ue=="number"?(ue=""+ue,J!==null&&J.tag===6?(a(se,J.sibling),J=d(J,ue),J.return=se,se=J):(a(se,J),J=Xc(ue,se.mode,Le),J.return=se,se=J),w(se)):a(se,J)}return rn}var Es=qh(!0),Yh=qh(!1),Bo=hr(null),zo=null,Ts=null,tc=null;function nc(){tc=Ts=zo=null}function ic(n){var i=Bo.current;Wt(Bo),n._currentValue=i}function rc(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function ws(n,i){zo=n,tc=Ts=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function ii(n){var i=n._currentValue;if(tc!==n)if(n={context:n,memoizedValue:i,next:null},Ts===null){if(zo===null)throw Error(t(308));Ts=n,zo.dependencies={lanes:0,firstContext:n}}else Ts=Ts.next=n;return i}var Gr=null;function sc(n){Gr===null?Gr=[n]:Gr.push(n)}function $h(n,i,a,u){var d=i.interleaved;return d===null?(a.next=a,sc(i)):(a.next=d.next,d.next=a),i.interleaved=a,Xi(n,u)}function Xi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var gr=!1;function ac(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function vr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(wt&2)!==0){var d=u.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),u.pending=i,Xi(n,a)}return d=u.interleaved,d===null?(i.next=i,sc(u)):(i.next=d.next,d.next=i),u.interleaved=i,Xi(n,a)}function Ho(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,cn(n,a)}}function Zh(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=w:m=m.next=w,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:u.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Go(n,i,a,u){var d=n.updateQueue;gr=!1;var m=d.firstBaseUpdate,w=d.lastBaseUpdate,z=d.shared.pending;if(z!==null){d.shared.pending=null;var j=z,fe=j.next;j.next=null,w===null?m=fe:w.next=fe,w=j;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,z=Ee.lastBaseUpdate,z!==w&&(z===null?Ee.firstBaseUpdate=fe:z.next=fe,Ee.lastBaseUpdate=j))}if(m!==null){var Ae=d.baseState;w=0,Ee=fe=j=null,z=m;do{var Me=z.lane,Ge=z.eventTime;if((u&Me)===Me){Ee!==null&&(Ee=Ee.next={eventTime:Ge,lane:0,tag:z.tag,payload:z.payload,callback:z.callback,next:null});e:{var qe=n,$e=z;switch(Me=i,Ge=a,$e.tag){case 1:if(qe=$e.payload,typeof qe=="function"){Ae=qe.call(Ge,Ae,Me);break e}Ae=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=$e.payload,Me=typeof qe=="function"?qe.call(Ge,Ae,Me):qe,Me==null)break e;Ae=G({},Ae,Me);break e;case 2:gr=!0}}z.callback!==null&&z.lane!==0&&(n.flags|=64,Me=d.effects,Me===null?d.effects=[z]:Me.push(z))}else Ge={eventTime:Ge,lane:Me,tag:z.tag,payload:z.payload,callback:z.callback,next:null},Ee===null?(fe=Ee=Ge,j=Ae):Ee=Ee.next=Ge,w|=Me;if(z=z.next,z===null){if(z=d.shared.pending,z===null)break;Me=z,z=Me.next,Me.next=null,d.lastBaseUpdate=Me,d.shared.pending=null}}while(!0);if(Ee===null&&(j=Ae),d.baseState=j,d.firstBaseUpdate=fe,d.lastBaseUpdate=Ee,i=d.shared.interleaved,i!==null){d=i;do w|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);Xr|=w,n.lanes=w,n.memoizedState=Ae}}function Jh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],d=u.callback;if(d!==null){if(u.callback=null,u=a,typeof d!="function")throw Error(t(191,d));d.call(u)}}}var Pa={},bi=hr(Pa),Na=hr(Pa),La=hr(Pa);function Vr(n){if(n===Pa)throw Error(t(174));return n}function oc(n,i){switch(Gt(La,i),Gt(Na,n),Gt(bi,Pa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:bt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=bt(i,n)}Wt(bi),Gt(bi,i)}function As(){Wt(bi),Wt(Na),Wt(La)}function Qh(n){Vr(La.current);var i=Vr(bi.current),a=bt(i,n.type);i!==a&&(Gt(Na,n),Gt(bi,a))}function lc(n){Na.current===n&&(Wt(bi),Wt(Na))}var Kt=hr(0);function Vo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var uc=[];function cc(){for(var n=0;n<uc.length;n++)uc[n]._workInProgressVersionPrimary=null;uc.length=0}var Wo=D.ReactCurrentDispatcher,dc=D.ReactCurrentBatchConfig,Wr=0,Zt=null,hn=null,xn=null,Xo=!1,Da=!1,Ia=0,Zv=0;function Cn(){throw Error(t(321))}function fc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ci(n[a],i[a]))return!1;return!0}function hc(n,i,a,u,d,m){if(Wr=m,Zt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Wo.current=n===null||n.memoizedState===null?t_:n_,n=a(u,d),Da){m=0;do{if(Da=!1,Ia=0,25<=m)throw Error(t(301));m+=1,xn=hn=null,i.updateQueue=null,Wo.current=i_,n=a(u,d)}while(Da)}if(Wo.current=Yo,i=hn!==null&&hn.next!==null,Wr=0,xn=hn=Zt=null,Xo=!1,i)throw Error(t(300));return n}function pc(){var n=Ia!==0;return Ia=0,n}function Pi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?Zt.memoizedState=xn=n:xn=xn.next=n,xn}function ri(){if(hn===null){var n=Zt.alternate;n=n!==null?n.memoizedState:null}else n=hn.next;var i=xn===null?Zt.memoizedState:xn.next;if(i!==null)xn=i,hn=n;else{if(n===null)throw Error(t(310));hn=n,n={memoizedState:hn.memoizedState,baseState:hn.baseState,baseQueue:hn.baseQueue,queue:hn.queue,next:null},xn===null?Zt.memoizedState=xn=n:xn=xn.next=n}return xn}function Ua(n,i){return typeof i=="function"?i(n):i}function mc(n){var i=ri(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=hn,d=u.baseQueue,m=a.pending;if(m!==null){if(d!==null){var w=d.next;d.next=m.next,m.next=w}u.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,u=u.baseState;var z=w=null,j=null,fe=m;do{var Ee=fe.lane;if((Wr&Ee)===Ee)j!==null&&(j=j.next={lane:0,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null}),u=fe.hasEagerState?fe.eagerState:n(u,fe.action);else{var Ae={lane:Ee,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null};j===null?(z=j=Ae,w=u):j=j.next=Ae,Zt.lanes|=Ee,Xr|=Ee}fe=fe.next}while(fe!==null&&fe!==m);j===null?w=u:j.next=z,ci(u,i.memoizedState)||(zn=!0),i.memoizedState=u,i.baseState=w,i.baseQueue=j,a.lastRenderedState=u}if(n=a.interleaved,n!==null){d=n;do m=d.lane,Zt.lanes|=m,Xr|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function gc(n){var i=ri(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var w=d=d.next;do m=n(m,w.action),w=w.next;while(w!==d);ci(m,i.memoizedState)||(zn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,u]}function ep(){}function tp(n,i){var a=Zt,u=ri(),d=i(),m=!ci(u.memoizedState,d);if(m&&(u.memoizedState=d,zn=!0),u=u.queue,vc(rp.bind(null,a,u,n),[n]),u.getSnapshot!==i||m||xn!==null&&xn.memoizedState.tag&1){if(a.flags|=2048,Fa(9,ip.bind(null,a,u,d,i),void 0,null),yn===null)throw Error(t(349));(Wr&30)!==0||np(a,i,d)}return d}function np(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Zt.updateQueue,i===null?(i={lastEffect:null,stores:null},Zt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function ip(n,i,a,u){i.value=a,i.getSnapshot=u,sp(i)&&ap(n)}function rp(n,i,a){return a(function(){sp(i)&&ap(n)})}function sp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ci(n,a)}catch{return!0}}function ap(n){var i=Xi(n,1);i!==null&&mi(i,n,1,-1)}function op(n){var i=Pi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:n},i.queue=n,n=n.dispatch=e_.bind(null,Zt,n),[i.memoizedState,n]}function Fa(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=Zt.updateQueue,i===null?(i={lastEffect:null,stores:null},Zt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function lp(){return ri().memoizedState}function jo(n,i,a,u){var d=Pi();Zt.flags|=n,d.memoizedState=Fa(1|i,a,void 0,u===void 0?null:u)}function qo(n,i,a,u){var d=ri();u=u===void 0?null:u;var m=void 0;if(hn!==null){var w=hn.memoizedState;if(m=w.destroy,u!==null&&fc(u,w.deps)){d.memoizedState=Fa(i,a,m,u);return}}Zt.flags|=n,d.memoizedState=Fa(1|i,a,m,u)}function up(n,i){return jo(8390656,8,n,i)}function vc(n,i){return qo(2048,8,n,i)}function cp(n,i){return qo(4,2,n,i)}function dp(n,i){return qo(4,4,n,i)}function fp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function hp(n,i,a){return a=a!=null?a.concat([n]):null,qo(4,4,fp.bind(null,i,n),a)}function _c(){}function pp(n,i){var a=ri();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&fc(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function mp(n,i){var a=ri();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&fc(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function gp(n,i,a){return(Wr&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=a):(ci(a,i)||(a=Dt(),Zt.lanes|=a,Xr|=a,n.baseState=!0),i)}function Jv(n,i){var a=Ke;Ke=a!==0&&4>a?a:4,n(!0);var u=dc.transition;dc.transition={};try{n(!1),i()}finally{Ke=a,dc.transition=u}}function vp(){return ri().memoizedState}function Qv(n,i,a){var u=Sr(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},_p(n))xp(i,a);else if(a=$h(n,i,a,u),a!==null){var d=Un();mi(a,n,u,d),yp(a,i,u)}}function e_(n,i,a){var u=Sr(n),d={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(_p(n))xp(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var w=i.lastRenderedState,z=m(w,a);if(d.hasEagerState=!0,d.eagerState=z,ci(z,w)){var j=i.interleaved;j===null?(d.next=d,sc(i)):(d.next=j.next,j.next=d),i.interleaved=d;return}}catch{}finally{}a=$h(n,i,d,u),a!==null&&(d=Un(),mi(a,n,u,d),yp(a,i,u))}}function _p(n){var i=n.alternate;return n===Zt||i!==null&&i===Zt}function xp(n,i){Da=Xo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function yp(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,cn(n,a)}}var Yo={readContext:ii,useCallback:Cn,useContext:Cn,useEffect:Cn,useImperativeHandle:Cn,useInsertionEffect:Cn,useLayoutEffect:Cn,useMemo:Cn,useReducer:Cn,useRef:Cn,useState:Cn,useDebugValue:Cn,useDeferredValue:Cn,useTransition:Cn,useMutableSource:Cn,useSyncExternalStore:Cn,useId:Cn,unstable_isNewReconciler:!1},t_={readContext:ii,useCallback:function(n,i){return Pi().memoizedState=[n,i===void 0?null:i],n},useContext:ii,useEffect:up,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,jo(4194308,4,fp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return jo(4194308,4,n,i)},useInsertionEffect:function(n,i){return jo(4,2,n,i)},useMemo:function(n,i){var a=Pi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=Pi();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=Qv.bind(null,Zt,n),[u.memoizedState,n]},useRef:function(n){var i=Pi();return n={current:n},i.memoizedState=n},useState:op,useDebugValue:_c,useDeferredValue:function(n){return Pi().memoizedState=n},useTransition:function(){var n=op(!1),i=n[0];return n=Jv.bind(null,n[1]),Pi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=Zt,d=Pi();if(Yt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),yn===null)throw Error(t(349));(Wr&30)!==0||np(u,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,up(rp.bind(null,u,m,n),[n]),u.flags|=2048,Fa(9,ip.bind(null,u,m,a,i),void 0,null),a},useId:function(){var n=Pi(),i=yn.identifierPrefix;if(Yt){var a=Wi,u=Vi;a=(u&~(1<<32-ie(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ia++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Zv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},n_={readContext:ii,useCallback:pp,useContext:ii,useEffect:vc,useImperativeHandle:hp,useInsertionEffect:cp,useLayoutEffect:dp,useMemo:mp,useReducer:mc,useRef:lp,useState:function(){return mc(Ua)},useDebugValue:_c,useDeferredValue:function(n){var i=ri();return gp(i,hn.memoizedState,n)},useTransition:function(){var n=mc(Ua)[0],i=ri().memoizedState;return[n,i]},useMutableSource:ep,useSyncExternalStore:tp,useId:vp,unstable_isNewReconciler:!1},i_={readContext:ii,useCallback:pp,useContext:ii,useEffect:vc,useImperativeHandle:hp,useInsertionEffect:cp,useLayoutEffect:dp,useMemo:mp,useReducer:gc,useRef:lp,useState:function(){return gc(Ua)},useDebugValue:_c,useDeferredValue:function(n){var i=ri();return hn===null?i.memoizedState=n:gp(i,hn.memoizedState,n)},useTransition:function(){var n=gc(Ua)[0],i=ri().memoizedState;return[n,i]},useMutableSource:ep,useSyncExternalStore:tp,useId:vp,unstable_isNewReconciler:!1};function fi(n,i){if(n&&n.defaultProps){i=G({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function xc(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:G({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var $o={isMounted:function(n){return(n=n._reactInternals)?Ti(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=Un(),d=Sr(n),m=ji(u,d);m.payload=i,a!=null&&(m.callback=a),i=vr(n,m,d),i!==null&&(mi(i,n,d,u),Ho(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=Un(),d=Sr(n),m=ji(u,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=vr(n,m,d),i!==null&&(mi(i,n,d,u),Ho(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Un(),u=Sr(n),d=ji(a,u);d.tag=2,i!=null&&(d.callback=i),i=vr(n,d,u),i!==null&&(mi(i,n,u,a),Ho(i,n,u))}};function Sp(n,i,a,u,d,m,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,m,w):i.prototype&&i.prototype.isPureReactComponent?!Ma(a,u)||!Ma(d,m):!0}function Mp(n,i,a){var u=!1,d=pr,m=i.contextType;return typeof m=="object"&&m!==null?m=ii(m):(d=Bn(i)?Br:An.current,u=i.contextTypes,m=(u=u!=null)?xs(n,d):pr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=$o,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function Ep(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&$o.enqueueReplaceState(i,i.state,null)}function yc(n,i,a,u){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},ac(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=ii(m):(m=Bn(i)?Br:An.current,d.context=xs(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(xc(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&$o.enqueueReplaceState(d,d.state,null),Go(n,a,d,u),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Cs(n,i){try{var a="",u=i;do a+=ae(u),u=u.return;while(u);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function Sc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Mc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var r_=typeof WeakMap=="function"?WeakMap:Map;function Tp(n,i,a){a=ji(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){nl||(nl=!0,Oc=u),Mc(n,i)},a}function wp(n,i,a){a=ji(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var d=i.value;a.payload=function(){return u(d)},a.callback=function(){Mc(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Mc(n,i),typeof u!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function Ap(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new r_;var d=new Set;u.set(i,d)}else d=u.get(i),d===void 0&&(d=new Set,u.set(i,d));d.has(a)||(d.add(a),n=__.bind(null,n,i,a),i.then(n,n))}function Cp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Rp(n,i,a,u,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ji(-1,1),i.tag=2,vr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var s_=D.ReactCurrentOwner,zn=!1;function In(n,i,a,u){i.child=n===null?Yh(i,null,a,u):Es(i,n.child,a,u)}function bp(n,i,a,u,d){a=a.render;var m=i.ref;return ws(i,d),u=hc(n,i,a,u,m,d),a=pc(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,qi(n,i,d)):(Yt&&a&&Ku(i),i.flags|=1,In(n,i,u,d),i.child)}function Pp(n,i,a,u,d){if(n===null){var m=a.type;return typeof m=="function"&&!Wc(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,Np(n,i,m,u,d)):(n=ll(a.type,null,u,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var w=m.memoizedProps;if(a=a.compare,a=a!==null?a:Ma,a(w,u)&&n.ref===i.ref)return qi(n,i,d)}return i.flags|=1,n=Er(m,u),n.ref=i.ref,n.return=i,i.child=n}function Np(n,i,a,u,d){if(n!==null){var m=n.memoizedProps;if(Ma(m,u)&&n.ref===i.ref)if(zn=!1,i.pendingProps=u=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,qi(n,i,d)}return Ec(n,i,a,u,d)}function Lp(n,i,a){var u=i.pendingProps,d=u.children,m=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Gt(bs,Kn),Kn|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Gt(bs,Kn),Kn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=m!==null?m.baseLanes:a,Gt(bs,Kn),Kn|=u}else m!==null?(u=m.baseLanes|a,i.memoizedState=null):u=a,Gt(bs,Kn),Kn|=u;return In(n,i,d,a),i.child}function Dp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Ec(n,i,a,u,d){var m=Bn(a)?Br:An.current;return m=xs(i,m),ws(i,d),a=hc(n,i,a,u,m,d),u=pc(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,qi(n,i,d)):(Yt&&u&&Ku(i),i.flags|=1,In(n,i,a,d),i.child)}function Ip(n,i,a,u,d){if(Bn(a)){var m=!0;Do(i)}else m=!1;if(ws(i,d),i.stateNode===null)Zo(n,i),Mp(i,a,u),yc(i,a,u,d),u=!0;else if(n===null){var w=i.stateNode,z=i.memoizedProps;w.props=z;var j=w.context,fe=a.contextType;typeof fe=="object"&&fe!==null?fe=ii(fe):(fe=Bn(a)?Br:An.current,fe=xs(i,fe));var Ee=a.getDerivedStateFromProps,Ae=typeof Ee=="function"||typeof w.getSnapshotBeforeUpdate=="function";Ae||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(z!==u||j!==fe)&&Ep(i,w,u,fe),gr=!1;var Me=i.memoizedState;w.state=Me,Go(i,u,w,d),j=i.memoizedState,z!==u||Me!==j||kn.current||gr?(typeof Ee=="function"&&(xc(i,a,Ee,u),j=i.memoizedState),(z=gr||Sp(i,a,z,u,Me,j,fe))?(Ae||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=j),w.props=u,w.state=j,w.context=fe,u=z):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{w=i.stateNode,Kh(n,i),z=i.memoizedProps,fe=i.type===i.elementType?z:fi(i.type,z),w.props=fe,Ae=i.pendingProps,Me=w.context,j=a.contextType,typeof j=="object"&&j!==null?j=ii(j):(j=Bn(a)?Br:An.current,j=xs(i,j));var Ge=a.getDerivedStateFromProps;(Ee=typeof Ge=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(z!==Ae||Me!==j)&&Ep(i,w,u,j),gr=!1,Me=i.memoizedState,w.state=Me,Go(i,u,w,d);var qe=i.memoizedState;z!==Ae||Me!==qe||kn.current||gr?(typeof Ge=="function"&&(xc(i,a,Ge,u),qe=i.memoizedState),(fe=gr||Sp(i,a,fe,u,Me,qe,j)||!1)?(Ee||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(u,qe,j),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(u,qe,j)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||z===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=qe),w.props=u,w.state=qe,w.context=j,u=fe):(typeof w.componentDidUpdate!="function"||z===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),u=!1)}return Tc(n,i,a,u,m,d)}function Tc(n,i,a,u,d,m){Dp(n,i);var w=(i.flags&128)!==0;if(!u&&!w)return d&&Bh(i,a,!1),qi(n,i,m);u=i.stateNode,s_.current=i;var z=w&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&w?(i.child=Es(i,n.child,null,m),i.child=Es(i,null,z,m)):In(n,i,z,m),i.memoizedState=u.state,d&&Bh(i,a,!0),i.child}function Up(n){var i=n.stateNode;i.pendingContext?Oh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Oh(n,i.context,!1),oc(n,i.containerInfo)}function Fp(n,i,a,u,d){return Ms(),ec(d),i.flags|=256,In(n,i,a,u),i.child}var wc={dehydrated:null,treeContext:null,retryLane:0};function Ac(n){return{baseLanes:n,cachePool:null,transitions:null}}function Op(n,i,a){var u=i.pendingProps,d=Kt.current,m=!1,w=(i.flags&128)!==0,z;if((z=w)||(z=n!==null&&n.memoizedState===null?!1:(d&2)!==0),z?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Gt(Kt,d&1),n===null)return Qu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=u.children,n=u.fallback,m?(u=i.mode,m=i.child,w={mode:"hidden",children:w},(u&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=w):m=ul(w,u,0,null),n=$r(n,u,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=Ac(a),i.memoizedState=wc,n):Cc(i,w));if(d=n.memoizedState,d!==null&&(z=d.dehydrated,z!==null))return a_(n,i,w,u,z,d,a);if(m){m=u.fallback,w=i.mode,d=n.child,z=d.sibling;var j={mode:"hidden",children:u.children};return(w&1)===0&&i.child!==d?(u=i.child,u.childLanes=0,u.pendingProps=j,i.deletions=null):(u=Er(d,j),u.subtreeFlags=d.subtreeFlags&14680064),z!==null?m=Er(z,m):(m=$r(m,w,a,null),m.flags|=2),m.return=i,u.return=i,u.sibling=m,i.child=u,u=m,m=i.child,w=n.child.memoizedState,w=w===null?Ac(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},m.memoizedState=w,m.childLanes=n.childLanes&~a,i.memoizedState=wc,u}return m=n.child,n=m.sibling,u=Er(m,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function Cc(n,i){return i=ul({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Ko(n,i,a,u){return u!==null&&ec(u),Es(i,n.child,null,a),n=Cc(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function a_(n,i,a,u,d,m,w){if(a)return i.flags&256?(i.flags&=-257,u=Sc(Error(t(422))),Ko(n,i,w,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=u.fallback,d=i.mode,u=ul({mode:"visible",children:u.children},d,0,null),m=$r(m,d,w,null),m.flags|=2,u.return=i,m.return=i,u.sibling=m,i.child=u,(i.mode&1)!==0&&Es(i,n.child,null,w),i.child.memoizedState=Ac(w),i.memoizedState=wc,m);if((i.mode&1)===0)return Ko(n,i,w,null);if(d.data==="$!"){if(u=d.nextSibling&&d.nextSibling.dataset,u)var z=u.dgst;return u=z,m=Error(t(419)),u=Sc(m,u,void 0),Ko(n,i,w,u)}if(z=(w&n.childLanes)!==0,zn||z){if(u=yn,u!==null){switch(w&-w){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(u.suspendedLanes|w))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Xi(n,d),mi(u,n,d,-1))}return Vc(),u=Sc(Error(t(421))),Ko(n,i,w,u)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=x_.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,$n=fr(d.nextSibling),Yn=i,Yt=!0,di=null,n!==null&&(ti[ni++]=Vi,ti[ni++]=Wi,ti[ni++]=zr,Vi=n.id,Wi=n.overflow,zr=i),i=Cc(i,u.children),i.flags|=4096,i)}function kp(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),rc(n.return,i,a)}function Rc(n,i,a,u,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=u,m.tail=a,m.tailMode=d)}function Bp(n,i,a){var u=i.pendingProps,d=u.revealOrder,m=u.tail;if(In(n,i,u.children,a),u=Kt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&kp(n,a,i);else if(n.tag===19)kp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Gt(Kt,u),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Vo(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),Rc(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Vo(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}Rc(i,!0,a,null,m);break;case"together":Rc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Zo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function qi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Xr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Er(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Er(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function o_(n,i,a){switch(i.tag){case 3:Up(i),Ms();break;case 5:Qh(i);break;case 1:Bn(i.type)&&Do(i);break;case 4:oc(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,d=i.memoizedProps.value;Gt(Bo,u._currentValue),u._currentValue=d;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Gt(Kt,Kt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Op(n,i,a):(Gt(Kt,Kt.current&1),n=qi(n,i,a),n!==null?n.sibling:null);Gt(Kt,Kt.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Bp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Gt(Kt,Kt.current),u)break;return null;case 22:case 23:return i.lanes=0,Lp(n,i,a)}return qi(n,i,a)}var zp,bc,Hp,Gp;zp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},bc=function(){},Hp=function(n,i,a,u){var d=n.memoizedProps;if(d!==u){n=i.stateNode,Vr(bi.current);var m=null;switch(a){case"input":d=ft(n,d),u=ft(n,u),m=[];break;case"select":d=G({},d,{value:void 0}),u=G({},u,{value:void 0}),m=[];break;case"textarea":d=un(n,d),u=un(n,u),m=[];break;default:typeof d.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Po)}he(a,u);var w;a=null;for(fe in d)if(!u.hasOwnProperty(fe)&&d.hasOwnProperty(fe)&&d[fe]!=null)if(fe==="style"){var z=d[fe];for(w in z)z.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else fe!=="dangerouslySetInnerHTML"&&fe!=="children"&&fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&fe!=="autoFocus"&&(o.hasOwnProperty(fe)?m||(m=[]):(m=m||[]).push(fe,null));for(fe in u){var j=u[fe];if(z=d!=null?d[fe]:void 0,u.hasOwnProperty(fe)&&j!==z&&(j!=null||z!=null))if(fe==="style")if(z){for(w in z)!z.hasOwnProperty(w)||j&&j.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in j)j.hasOwnProperty(w)&&z[w]!==j[w]&&(a||(a={}),a[w]=j[w])}else a||(m||(m=[]),m.push(fe,a)),a=j;else fe==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,z=z?z.__html:void 0,j!=null&&z!==j&&(m=m||[]).push(fe,j)):fe==="children"?typeof j!="string"&&typeof j!="number"||(m=m||[]).push(fe,""+j):fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&(o.hasOwnProperty(fe)?(j!=null&&fe==="onScroll"&&Vt("scroll",n),m||z===j||(m=[])):(m=m||[]).push(fe,j))}a&&(m=m||[]).push("style",a);var fe=m;(i.updateQueue=fe)&&(i.flags|=4)}},Gp=function(n,i,a,u){a!==u&&(i.flags|=4)};function Oa(n,i){if(!Yt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Rn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,u|=d.subtreeFlags&14680064,u|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,u|=d.subtreeFlags,u|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function l_(n,i,a){var u=i.pendingProps;switch(Zu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(i),null;case 1:return Bn(i.type)&&Lo(),Rn(i),null;case 3:return u=i.stateNode,As(),Wt(kn),Wt(An),cc(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Oo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,di!==null&&(zc(di),di=null))),bc(n,i),Rn(i),null;case 5:lc(i);var d=Vr(La.current);if(a=i.type,n!==null&&i.stateNode!=null)Hp(n,i,a,u,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return Rn(i),null}if(n=Vr(bi.current),Oo(i)){u=i.stateNode,a=i.type;var m=i.memoizedProps;switch(u[Ri]=i,u[Ca]=m,n=(i.mode&1)!==0,a){case"dialog":Vt("cancel",u),Vt("close",u);break;case"iframe":case"object":case"embed":Vt("load",u);break;case"video":case"audio":for(d=0;d<Ta.length;d++)Vt(Ta[d],u);break;case"source":Vt("error",u);break;case"img":case"image":case"link":Vt("error",u),Vt("load",u);break;case"details":Vt("toggle",u);break;case"input":$t(u,m),Vt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!m.multiple},Vt("invalid",u);break;case"textarea":_n(u,m),Vt("invalid",u)}he(a,m),d=null;for(var w in m)if(m.hasOwnProperty(w)){var z=m[w];w==="children"?typeof z=="string"?u.textContent!==z&&(m.suppressHydrationWarning!==!0&&bo(u.textContent,z,n),d=["children",z]):typeof z=="number"&&u.textContent!==""+z&&(m.suppressHydrationWarning!==!0&&bo(u.textContent,z,n),d=["children",""+z]):o.hasOwnProperty(w)&&z!=null&&w==="onScroll"&&Vt("scroll",u)}switch(a){case"input":tt(u),Nt(u,m,!0);break;case"textarea":tt(u),sn(u);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(u.onclick=Po)}u=d,i.updateQueue=u,u!==null&&(i.flags|=4)}else{w=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=mt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=w.createElement(a,{is:u.is}):(n=w.createElement(a),a==="select"&&(w=n,u.multiple?w.multiple=!0:u.size&&(w.size=u.size))):n=w.createElementNS(n,a),n[Ri]=i,n[Ca]=u,zp(n,i,!1,!1),i.stateNode=n;e:{switch(w=we(a,u),a){case"dialog":Vt("cancel",n),Vt("close",n),d=u;break;case"iframe":case"object":case"embed":Vt("load",n),d=u;break;case"video":case"audio":for(d=0;d<Ta.length;d++)Vt(Ta[d],n);d=u;break;case"source":Vt("error",n),d=u;break;case"img":case"image":case"link":Vt("error",n),Vt("load",n),d=u;break;case"details":Vt("toggle",n),d=u;break;case"input":$t(n,u),d=ft(n,u),Vt("invalid",n);break;case"option":d=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},d=G({},u,{value:void 0}),Vt("invalid",n);break;case"textarea":_n(n,u),d=un(n,u),Vt("invalid",n);break;default:d=u}he(a,d),z=d;for(m in z)if(z.hasOwnProperty(m)){var j=z[m];m==="style"?ee(n,j):m==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Bt(n,j)):m==="children"?typeof j=="string"?(a!=="textarea"||j!=="")&&Qe(n,j):typeof j=="number"&&Qe(n,""+j):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?j!=null&&m==="onScroll"&&Vt("scroll",n):j!=null&&k(n,m,j,w))}switch(a){case"input":tt(n),Nt(n,u,!1);break;case"textarea":tt(n),sn(n);break;case"option":u.value!=null&&n.setAttribute("value",""+_e(u.value));break;case"select":n.multiple=!!u.multiple,m=u.value,m!=null?zt(n,!!u.multiple,m,!1):u.defaultValue!=null&&zt(n,!!u.multiple,u.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Po)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Rn(i),null;case 6:if(n&&i.stateNode!=null)Gp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=Vr(La.current),Vr(bi.current),Oo(i)){if(u=i.stateNode,a=i.memoizedProps,u[Ri]=i,(m=u.nodeValue!==a)&&(n=Yn,n!==null))switch(n.tag){case 3:bo(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&bo(u.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Ri]=i,i.stateNode=u}return Rn(i),null;case 13:if(Wt(Kt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&$n!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Xh(),Ms(),i.flags|=98560,m=!1;else if(m=Oo(i),u!==null&&u.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ri]=i}else Ms(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Rn(i),m=!1}else di!==null&&(zc(di),di=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Kt.current&1)!==0?pn===0&&(pn=3):Vc())),i.updateQueue!==null&&(i.flags|=4),Rn(i),null);case 4:return As(),bc(n,i),n===null&&wa(i.stateNode.containerInfo),Rn(i),null;case 10:return ic(i.type._context),Rn(i),null;case 17:return Bn(i.type)&&Lo(),Rn(i),null;case 19:if(Wt(Kt),m=i.memoizedState,m===null)return Rn(i),null;if(u=(i.flags&128)!==0,w=m.rendering,w===null)if(u)Oa(m,!1);else{if(pn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=Vo(n),w!==null){for(i.flags|=128,Oa(m,!1),u=w.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)m=a,n=u,m.flags&=14680066,w=m.alternate,w===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=w.childLanes,m.lanes=w.lanes,m.child=w.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=w.memoizedProps,m.memoizedState=w.memoizedState,m.updateQueue=w.updateQueue,m.type=w.type,n=w.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Gt(Kt,Kt.current&1|2),i.child}n=n.sibling}m.tail!==null&&qt()>Ps&&(i.flags|=128,u=!0,Oa(m,!1),i.lanes=4194304)}else{if(!u)if(n=Vo(w),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Oa(m,!0),m.tail===null&&m.tailMode==="hidden"&&!w.alternate&&!Yt)return Rn(i),null}else 2*qt()-m.renderingStartTime>Ps&&a!==1073741824&&(i.flags|=128,u=!0,Oa(m,!1),i.lanes=4194304);m.isBackwards?(w.sibling=i.child,i.child=w):(a=m.last,a!==null?a.sibling=w:i.child=w,m.last=w)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=qt(),i.sibling=null,a=Kt.current,Gt(Kt,u?a&1|2:a&1),i):(Rn(i),null);case 22:case 23:return Gc(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Kn&1073741824)!==0&&(Rn(i),i.subtreeFlags&6&&(i.flags|=8192)):Rn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function u_(n,i){switch(Zu(i),i.tag){case 1:return Bn(i.type)&&Lo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return As(),Wt(kn),Wt(An),cc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return lc(i),null;case 13:if(Wt(Kt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ms()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Wt(Kt),null;case 4:return As(),null;case 10:return ic(i.type._context),null;case 22:case 23:return Gc(),null;case 24:return null;default:return null}}var Jo=!1,bn=!1,c_=typeof WeakSet=="function"?WeakSet:Set,We=null;function Rs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){tn(n,i,u)}else a.current=null}function Pc(n,i,a){try{a()}catch(u){tn(n,i,u)}}var Vp=!1;function d_(n,i){if(Gu=_o,n=Sh(),Iu(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var d=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var w=0,z=-1,j=-1,fe=0,Ee=0,Ae=n,Me=null;t:for(;;){for(var Ge;Ae!==a||d!==0&&Ae.nodeType!==3||(z=w+d),Ae!==m||u!==0&&Ae.nodeType!==3||(j=w+u),Ae.nodeType===3&&(w+=Ae.nodeValue.length),(Ge=Ae.firstChild)!==null;)Me=Ae,Ae=Ge;for(;;){if(Ae===n)break t;if(Me===a&&++fe===d&&(z=w),Me===m&&++Ee===u&&(j=w),(Ge=Ae.nextSibling)!==null)break;Ae=Me,Me=Ae.parentNode}Ae=Ge}a=z===-1||j===-1?null:{start:z,end:j}}else a=null}a=a||{start:0,end:0}}else a=null;for(Vu={focusedElem:n,selectionRange:a},_o=!1,We=i;We!==null;)if(i=We,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,We=n;else for(;We!==null;){i=We;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var $e=qe.memoizedProps,rn=qe.memoizedState,se=i.stateNode,J=se.getSnapshotBeforeUpdate(i.elementType===i.type?$e:fi(i.type,$e),rn);se.__reactInternalSnapshotBeforeUpdate=J}break;case 3:var ue=i.stateNode.containerInfo;ue.nodeType===1?ue.textContent="":ue.nodeType===9&&ue.documentElement&&ue.removeChild(ue.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Le){tn(i,i.return,Le)}if(n=i.sibling,n!==null){n.return=i.return,We=n;break}We=i.return}return qe=Vp,Vp=!1,qe}function ka(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var d=u=u.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&Pc(i,a,m)}d=d.next}while(d!==u)}}function Qo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function Nc(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Wp(n){var i=n.alternate;i!==null&&(n.alternate=null,Wp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ri],delete i[Ca],delete i[qu],delete i[qv],delete i[Yv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Xp(n){return n.tag===5||n.tag===3||n.tag===4}function jp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Xp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Lc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Po));else if(u!==4&&(n=n.child,n!==null))for(Lc(n,i,a),n=n.sibling;n!==null;)Lc(n,i,a),n=n.sibling}function Dc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(Dc(n,i,a),n=n.sibling;n!==null;)Dc(n,i,a),n=n.sibling}var En=null,hi=!1;function _r(n,i,a){for(a=a.child;a!==null;)qp(n,i,a),a=a.sibling}function qp(n,i,a){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(X,a)}catch{}switch(a.tag){case 5:bn||Rs(a,i);case 6:var u=En,d=hi;En=null,_r(n,i,a),En=u,hi=d,En!==null&&(hi?(n=En,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):En.removeChild(a.stateNode));break;case 18:En!==null&&(hi?(n=En,a=a.stateNode,n.nodeType===8?ju(n.parentNode,a):n.nodeType===1&&ju(n,a),ga(n)):ju(En,a.stateNode));break;case 4:u=En,d=hi,En=a.stateNode.containerInfo,hi=!0,_r(n,i,a),En=u,hi=d;break;case 0:case 11:case 14:case 15:if(!bn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){d=u=u.next;do{var m=d,w=m.destroy;m=m.tag,w!==void 0&&((m&2)!==0||(m&4)!==0)&&Pc(a,i,w),d=d.next}while(d!==u)}_r(n,i,a);break;case 1:if(!bn&&(Rs(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(z){tn(a,i,z)}_r(n,i,a);break;case 21:_r(n,i,a);break;case 22:a.mode&1?(bn=(u=bn)||a.memoizedState!==null,_r(n,i,a),bn=u):_r(n,i,a);break;default:_r(n,i,a)}}function Yp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new c_),i.forEach(function(u){var d=y_.bind(null,n,u);a.has(u)||(a.add(u),u.then(d,d))})}}function pi(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var d=a[u];try{var m=n,w=i,z=w;e:for(;z!==null;){switch(z.tag){case 5:En=z.stateNode,hi=!1;break e;case 3:En=z.stateNode.containerInfo,hi=!0;break e;case 4:En=z.stateNode.containerInfo,hi=!0;break e}z=z.return}if(En===null)throw Error(t(160));qp(m,w,d),En=null,hi=!1;var j=d.alternate;j!==null&&(j.return=null),d.return=null}catch(fe){tn(d,i,fe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)$p(i,n),i=i.sibling}function $p(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(pi(i,n),Ni(n),u&4){try{ka(3,n,n.return),Qo(3,n)}catch($e){tn(n,n.return,$e)}try{ka(5,n,n.return)}catch($e){tn(n,n.return,$e)}}break;case 1:pi(i,n),Ni(n),u&512&&a!==null&&Rs(a,a.return);break;case 5:if(pi(i,n),Ni(n),u&512&&a!==null&&Rs(a,a.return),n.flags&32){var d=n.stateNode;try{Qe(d,"")}catch($e){tn(n,n.return,$e)}}if(u&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,w=a!==null?a.memoizedProps:m,z=n.type,j=n.updateQueue;if(n.updateQueue=null,j!==null)try{z==="input"&&m.type==="radio"&&m.name!=null&&Ot(d,m),we(z,w);var fe=we(z,m);for(w=0;w<j.length;w+=2){var Ee=j[w],Ae=j[w+1];Ee==="style"?ee(d,Ae):Ee==="dangerouslySetInnerHTML"?Bt(d,Ae):Ee==="children"?Qe(d,Ae):k(d,Ee,Ae,fe)}switch(z){case"input":ln(d,m);break;case"textarea":Z(d,m);break;case"select":var Me=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var Ge=m.value;Ge!=null?zt(d,!!m.multiple,Ge,!1):Me!==!!m.multiple&&(m.defaultValue!=null?zt(d,!!m.multiple,m.defaultValue,!0):zt(d,!!m.multiple,m.multiple?[]:"",!1))}d[Ca]=m}catch($e){tn(n,n.return,$e)}}break;case 6:if(pi(i,n),Ni(n),u&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch($e){tn(n,n.return,$e)}}break;case 3:if(pi(i,n),Ni(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{ga(i.containerInfo)}catch($e){tn(n,n.return,$e)}break;case 4:pi(i,n),Ni(n);break;case 13:pi(i,n),Ni(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Fc=qt())),u&4&&Yp(n);break;case 22:if(Ee=a!==null&&a.memoizedState!==null,n.mode&1?(bn=(fe=bn)||Ee,pi(i,n),bn=fe):pi(i,n),Ni(n),u&8192){if(fe=n.memoizedState!==null,(n.stateNode.isHidden=fe)&&!Ee&&(n.mode&1)!==0)for(We=n,Ee=n.child;Ee!==null;){for(Ae=We=Ee;We!==null;){switch(Me=We,Ge=Me.child,Me.tag){case 0:case 11:case 14:case 15:ka(4,Me,Me.return);break;case 1:Rs(Me,Me.return);var qe=Me.stateNode;if(typeof qe.componentWillUnmount=="function"){u=Me,a=Me.return;try{i=u,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch($e){tn(u,a,$e)}}break;case 5:Rs(Me,Me.return);break;case 22:if(Me.memoizedState!==null){Jp(Ae);continue}}Ge!==null?(Ge.return=Me,We=Ge):Jp(Ae)}Ee=Ee.sibling}e:for(Ee=null,Ae=n;;){if(Ae.tag===5){if(Ee===null){Ee=Ae;try{d=Ae.stateNode,fe?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(z=Ae.stateNode,j=Ae.memoizedProps.style,w=j!=null&&j.hasOwnProperty("display")?j.display:null,z.style.display=T("display",w))}catch($e){tn(n,n.return,$e)}}}else if(Ae.tag===6){if(Ee===null)try{Ae.stateNode.nodeValue=fe?"":Ae.memoizedProps}catch($e){tn(n,n.return,$e)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;Ee===Ae&&(Ee=null),Ae=Ae.return}Ee===Ae&&(Ee=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:pi(i,n),Ni(n),u&4&&Yp(n);break;case 21:break;default:pi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Xp(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var d=u.stateNode;u.flags&32&&(Qe(d,""),u.flags&=-33);var m=jp(n);Dc(n,m,d);break;case 3:case 4:var w=u.stateNode.containerInfo,z=jp(n);Lc(n,z,w);break;default:throw Error(t(161))}}catch(j){tn(n,n.return,j)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function f_(n,i,a){We=n,Kp(n)}function Kp(n,i,a){for(var u=(n.mode&1)!==0;We!==null;){var d=We,m=d.child;if(d.tag===22&&u){var w=d.memoizedState!==null||Jo;if(!w){var z=d.alternate,j=z!==null&&z.memoizedState!==null||bn;z=Jo;var fe=bn;if(Jo=w,(bn=j)&&!fe)for(We=d;We!==null;)w=We,j=w.child,w.tag===22&&w.memoizedState!==null?Qp(d):j!==null?(j.return=w,We=j):Qp(d);for(;m!==null;)We=m,Kp(m),m=m.sibling;We=d,Jo=z,bn=fe}Zp(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,We=m):Zp(n)}}function Zp(n){for(;We!==null;){var i=We;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:bn||Qo(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!bn)if(a===null)u.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:fi(i.type,a.memoizedProps);u.componentDidUpdate(d,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Jh(i,m,u);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Jh(i,w,a)}break;case 5:var z=i.stateNode;if(a===null&&i.flags&4){a=z;var j=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&a.focus();break;case"img":j.src&&(a.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var fe=i.alternate;if(fe!==null){var Ee=fe.memoizedState;if(Ee!==null){var Ae=Ee.dehydrated;Ae!==null&&ga(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}bn||i.flags&512&&Nc(i)}catch(Me){tn(i,i.return,Me)}}if(i===n){We=null;break}if(a=i.sibling,a!==null){a.return=i.return,We=a;break}We=i.return}}function Jp(n){for(;We!==null;){var i=We;if(i===n){We=null;break}var a=i.sibling;if(a!==null){a.return=i.return,We=a;break}We=i.return}}function Qp(n){for(;We!==null;){var i=We;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Qo(4,i)}catch(j){tn(i,a,j)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var d=i.return;try{u.componentDidMount()}catch(j){tn(i,d,j)}}var m=i.return;try{Nc(i)}catch(j){tn(i,m,j)}break;case 5:var w=i.return;try{Nc(i)}catch(j){tn(i,w,j)}}}catch(j){tn(i,i.return,j)}if(i===n){We=null;break}var z=i.sibling;if(z!==null){z.return=i.return,We=z;break}We=i.return}}var h_=Math.ceil,el=D.ReactCurrentDispatcher,Ic=D.ReactCurrentOwner,si=D.ReactCurrentBatchConfig,wt=0,yn=null,an=null,Tn=0,Kn=0,bs=hr(0),pn=0,Ba=null,Xr=0,tl=0,Uc=0,za=null,Hn=null,Fc=0,Ps=1/0,Yi=null,nl=!1,Oc=null,xr=null,il=!1,yr=null,rl=0,Ha=0,kc=null,sl=-1,al=0;function Un(){return(wt&6)!==0?qt():sl!==-1?sl:sl=qt()}function Sr(n){return(n.mode&1)===0?1:(wt&2)!==0&&Tn!==0?Tn&-Tn:Kv.transition!==null?(al===0&&(al=Dt()),al):(n=Ke,n!==0||(n=window.event,n=n===void 0?16:th(n.type)),n)}function mi(n,i,a,u){if(50<Ha)throw Ha=0,kc=null,Error(t(185));Qt(n,a,u),((wt&2)===0||n!==yn)&&(n===yn&&((wt&2)===0&&(tl|=a),pn===4&&Mr(n,Tn)),Gn(n,u),a===1&&wt===0&&(i.mode&1)===0&&(Ps=qt()+500,Io&&mr()))}function Gn(n,i){var a=n.callbackNode;gt(n,i);var u=ht(n,n===yn?Tn:0);if(u===0)a!==null&&da(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&da(a),i===1)n.tag===0?$v(tm.bind(null,n)):zh(tm.bind(null,n)),Xv(function(){(wt&6)===0&&mr()}),a=null;else{switch(Ai(u)){case 1:a=fa;break;case 4:a=mo;break;case 16:a=us;break;case 536870912:a=C;break;default:a=us}a=um(a,em.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function em(n,i){if(sl=-1,al=0,(wt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ns()&&n.callbackNode!==a)return null;var u=ht(n,n===yn?Tn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=ol(n,u);else{i=u;var d=wt;wt|=2;var m=im();(yn!==n||Tn!==i)&&(Yi=null,Ps=qt()+500,qr(n,i));do try{g_();break}catch(z){nm(n,z)}while(!0);nc(),el.current=m,wt=d,an!==null?i=0:(yn=null,Tn=0,i=pn)}if(i!==0){if(i===2&&(d=Ht(n),d!==0&&(u=d,i=Bc(n,d))),i===1)throw a=Ba,qr(n,0),Mr(n,u),Gn(n,qt()),a;if(i===6)Mr(n,u);else{if(d=n.current.alternate,(u&30)===0&&!p_(d)&&(i=ol(n,u),i===2&&(m=Ht(n),m!==0&&(u=m,i=Bc(n,m))),i===1))throw a=Ba,qr(n,0),Mr(n,u),Gn(n,qt()),a;switch(n.finishedWork=d,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Yr(n,Hn,Yi);break;case 3:if(Mr(n,u),(u&130023424)===u&&(i=Fc+500-qt(),10<i)){if(ht(n,0)!==0)break;if(d=n.suspendedLanes,(d&u)!==u){Un(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Xu(Yr.bind(null,n,Hn,Yi),i);break}Yr(n,Hn,Yi);break;case 4:if(Mr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,d=-1;0<u;){var w=31-ie(u);m=1<<w,w=i[w],w>d&&(d=w),u&=~m}if(u=d,u=qt()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*h_(u/1960))-u,10<u){n.timeoutHandle=Xu(Yr.bind(null,n,Hn,Yi),u);break}Yr(n,Hn,Yi);break;case 5:Yr(n,Hn,Yi);break;default:throw Error(t(329))}}}return Gn(n,qt()),n.callbackNode===a?em.bind(null,n):null}function Bc(n,i){var a=za;return n.current.memoizedState.isDehydrated&&(qr(n,i).flags|=256),n=ol(n,i),n!==2&&(i=Hn,Hn=a,i!==null&&zc(i)),n}function zc(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function p_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var d=a[u],m=d.getSnapshot;d=d.value;try{if(!ci(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Mr(n,i){for(i&=~Uc,i&=~tl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ie(i),u=1<<a;n[a]=-1,i&=~u}}function tm(n){if((wt&6)!==0)throw Error(t(327));Ns();var i=ht(n,0);if((i&1)===0)return Gn(n,qt()),null;var a=ol(n,i);if(n.tag!==0&&a===2){var u=Ht(n);u!==0&&(i=u,a=Bc(n,u))}if(a===1)throw a=Ba,qr(n,0),Mr(n,i),Gn(n,qt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Yr(n,Hn,Yi),Gn(n,qt()),null}function Hc(n,i){var a=wt;wt|=1;try{return n(i)}finally{wt=a,wt===0&&(Ps=qt()+500,Io&&mr())}}function jr(n){yr!==null&&yr.tag===0&&(wt&6)===0&&Ns();var i=wt;wt|=1;var a=si.transition,u=Ke;try{if(si.transition=null,Ke=1,n)return n()}finally{Ke=u,si.transition=a,wt=i,(wt&6)===0&&mr()}}function Gc(){Kn=bs.current,Wt(bs)}function qr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Wv(a)),an!==null)for(a=an.return;a!==null;){var u=a;switch(Zu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Lo();break;case 3:As(),Wt(kn),Wt(An),cc();break;case 5:lc(u);break;case 4:As();break;case 13:Wt(Kt);break;case 19:Wt(Kt);break;case 10:ic(u.type._context);break;case 22:case 23:Gc()}a=a.return}if(yn=n,an=n=Er(n.current,null),Tn=Kn=i,pn=0,Ba=null,Uc=tl=Xr=0,Hn=za=null,Gr!==null){for(i=0;i<Gr.length;i++)if(a=Gr[i],u=a.interleaved,u!==null){a.interleaved=null;var d=u.next,m=a.pending;if(m!==null){var w=m.next;m.next=d,u.next=w}a.pending=u}Gr=null}return n}function nm(n,i){do{var a=an;try{if(nc(),Wo.current=Yo,Xo){for(var u=Zt.memoizedState;u!==null;){var d=u.queue;d!==null&&(d.pending=null),u=u.next}Xo=!1}if(Wr=0,xn=hn=Zt=null,Da=!1,Ia=0,Ic.current=null,a===null||a.return===null){pn=1,Ba=i,an=null;break}e:{var m=n,w=a.return,z=a,j=i;if(i=Tn,z.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var fe=j,Ee=z,Ae=Ee.tag;if((Ee.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var Me=Ee.alternate;Me?(Ee.updateQueue=Me.updateQueue,Ee.memoizedState=Me.memoizedState,Ee.lanes=Me.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var Ge=Cp(w);if(Ge!==null){Ge.flags&=-257,Rp(Ge,w,z,m,i),Ge.mode&1&&Ap(m,fe,i),i=Ge,j=fe;var qe=i.updateQueue;if(qe===null){var $e=new Set;$e.add(j),i.updateQueue=$e}else qe.add(j);break e}else{if((i&1)===0){Ap(m,fe,i),Vc();break e}j=Error(t(426))}}else if(Yt&&z.mode&1){var rn=Cp(w);if(rn!==null){(rn.flags&65536)===0&&(rn.flags|=256),Rp(rn,w,z,m,i),ec(Cs(j,z));break e}}m=j=Cs(j,z),pn!==4&&(pn=2),za===null?za=[m]:za.push(m),m=w;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var se=Tp(m,j,i);Zh(m,se);break e;case 1:z=j;var J=m.type,ue=m.stateNode;if((m.flags&128)===0&&(typeof J.getDerivedStateFromError=="function"||ue!==null&&typeof ue.componentDidCatch=="function"&&(xr===null||!xr.has(ue)))){m.flags|=65536,i&=-i,m.lanes|=i;var Le=wp(m,z,i);Zh(m,Le);break e}}m=m.return}while(m!==null)}sm(a)}catch(Ze){i=Ze,an===a&&a!==null&&(an=a=a.return);continue}break}while(!0)}function im(){var n=el.current;return el.current=Yo,n===null?Yo:n}function Vc(){(pn===0||pn===3||pn===2)&&(pn=4),yn===null||(Xr&268435455)===0&&(tl&268435455)===0||Mr(yn,Tn)}function ol(n,i){var a=wt;wt|=2;var u=im();(yn!==n||Tn!==i)&&(Yi=null,qr(n,i));do try{m_();break}catch(d){nm(n,d)}while(!0);if(nc(),wt=a,el.current=u,an!==null)throw Error(t(261));return yn=null,Tn=0,pn}function m_(){for(;an!==null;)rm(an)}function g_(){for(;an!==null&&!Or();)rm(an)}function rm(n){var i=lm(n.alternate,n,Kn);n.memoizedProps=n.pendingProps,i===null?sm(n):an=i,Ic.current=null}function sm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=l_(a,i,Kn),a!==null){an=a;return}}else{if(a=u_(a,i),a!==null){a.flags&=32767,an=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{pn=6,an=null;return}}if(i=i.sibling,i!==null){an=i;return}an=i=n}while(i!==null);pn===0&&(pn=5)}function Yr(n,i,a){var u=Ke,d=si.transition;try{si.transition=null,Ke=1,v_(n,i,a,u)}finally{si.transition=d,Ke=u}return null}function v_(n,i,a,u){do Ns();while(yr!==null);if((wt&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(je(n,m),n===yn&&(an=yn=null,Tn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||il||(il=!0,um(us,function(){return Ns(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=si.transition,si.transition=null;var w=Ke;Ke=1;var z=wt;wt|=4,Ic.current=null,d_(n,a),$p(a,n),Ov(Vu),_o=!!Gu,Vu=Gu=null,n.current=a,f_(a),Mu(),wt=z,Ke=w,si.transition=m}else n.current=a;if(il&&(il=!1,yr=n,rl=d),m=n.pendingLanes,m===0&&(xr=null),re(a.stateNode),Gn(n,qt()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],u(d.value,{componentStack:d.stack,digest:d.digest});if(nl)throw nl=!1,n=Oc,Oc=null,n;return(rl&1)!==0&&n.tag!==0&&Ns(),m=n.pendingLanes,(m&1)!==0?n===kc?Ha++:(Ha=0,kc=n):Ha=0,mr(),null}function Ns(){if(yr!==null){var n=Ai(rl),i=si.transition,a=Ke;try{if(si.transition=null,Ke=16>n?16:n,yr===null)var u=!1;else{if(n=yr,yr=null,rl=0,(wt&6)!==0)throw Error(t(331));var d=wt;for(wt|=4,We=n.current;We!==null;){var m=We,w=m.child;if((We.flags&16)!==0){var z=m.deletions;if(z!==null){for(var j=0;j<z.length;j++){var fe=z[j];for(We=fe;We!==null;){var Ee=We;switch(Ee.tag){case 0:case 11:case 15:ka(8,Ee,m)}var Ae=Ee.child;if(Ae!==null)Ae.return=Ee,We=Ae;else for(;We!==null;){Ee=We;var Me=Ee.sibling,Ge=Ee.return;if(Wp(Ee),Ee===fe){We=null;break}if(Me!==null){Me.return=Ge,We=Me;break}We=Ge}}}var qe=m.alternate;if(qe!==null){var $e=qe.child;if($e!==null){qe.child=null;do{var rn=$e.sibling;$e.sibling=null,$e=rn}while($e!==null)}}We=m}}if((m.subtreeFlags&2064)!==0&&w!==null)w.return=m,We=w;else e:for(;We!==null;){if(m=We,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:ka(9,m,m.return)}var se=m.sibling;if(se!==null){se.return=m.return,We=se;break e}We=m.return}}var J=n.current;for(We=J;We!==null;){w=We;var ue=w.child;if((w.subtreeFlags&2064)!==0&&ue!==null)ue.return=w,We=ue;else e:for(w=J;We!==null;){if(z=We,(z.flags&2048)!==0)try{switch(z.tag){case 0:case 11:case 15:Qo(9,z)}}catch(Ze){tn(z,z.return,Ze)}if(z===w){We=null;break e}var Le=z.sibling;if(Le!==null){Le.return=z.return,We=Le;break e}We=z.return}}if(wt=d,mr(),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(X,n)}catch{}u=!0}return u}finally{Ke=a,si.transition=i}}return!1}function am(n,i,a){i=Cs(a,i),i=Tp(n,i,1),n=vr(n,i,1),i=Un(),n!==null&&(Qt(n,1,i),Gn(n,i))}function tn(n,i,a){if(n.tag===3)am(n,n,a);else for(;i!==null;){if(i.tag===3){am(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(xr===null||!xr.has(u))){n=Cs(a,n),n=wp(i,n,1),i=vr(i,n,1),n=Un(),i!==null&&(Qt(i,1,n),Gn(i,n));break}}i=i.return}}function __(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=Un(),n.pingedLanes|=n.suspendedLanes&a,yn===n&&(Tn&a)===a&&(pn===4||pn===3&&(Tn&130023424)===Tn&&500>qt()-Fc?qr(n,0):Uc|=a),Gn(n,i)}function om(n,i){i===0&&((n.mode&1)===0?i=1:(i=Je,Je<<=1,(Je&130023424)===0&&(Je=4194304)));var a=Un();n=Xi(n,i),n!==null&&(Qt(n,i,a),Gn(n,a))}function x_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),om(n,a)}function y_(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),om(n,a)}var lm;lm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||kn.current)zn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return zn=!1,o_(n,i,a);zn=(n.flags&131072)!==0}else zn=!1,Yt&&(i.flags&1048576)!==0&&Hh(i,Fo,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;Zo(n,i),n=i.pendingProps;var d=xs(i,An.current);ws(i,a),d=hc(null,i,u,n,d,a);var m=pc();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Bn(u)?(m=!0,Do(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,ac(i),d.updater=$o,i.stateNode=d,d._reactInternals=i,yc(i,u,n,a),i=Tc(null,i,u,!0,m,a)):(i.tag=0,Yt&&m&&Ku(i),In(null,i,d,a),i=i.child),i;case 16:u=i.elementType;e:{switch(Zo(n,i),n=i.pendingProps,d=u._init,u=d(u._payload),i.type=u,d=i.tag=M_(u),n=fi(u,n),d){case 0:i=Ec(null,i,u,n,a);break e;case 1:i=Ip(null,i,u,n,a);break e;case 11:i=bp(null,i,u,n,a);break e;case 14:i=Pp(null,i,u,fi(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:fi(u,d),Ec(n,i,u,d,a);case 1:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:fi(u,d),Ip(n,i,u,d,a);case 3:e:{if(Up(i),n===null)throw Error(t(387));u=i.pendingProps,m=i.memoizedState,d=m.element,Kh(n,i),Go(i,u,null,a);var w=i.memoizedState;if(u=w.element,m.isDehydrated)if(m={element:u,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=Cs(Error(t(423)),i),i=Fp(n,i,u,a,d);break e}else if(u!==d){d=Cs(Error(t(424)),i),i=Fp(n,i,u,a,d);break e}else for($n=fr(i.stateNode.containerInfo.firstChild),Yn=i,Yt=!0,di=null,a=Yh(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ms(),u===d){i=qi(n,i,a);break e}In(n,i,u,a)}i=i.child}return i;case 5:return Qh(i),n===null&&Qu(i),u=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,w=d.children,Wu(u,d)?w=null:m!==null&&Wu(u,m)&&(i.flags|=32),Dp(n,i),In(n,i,w,a),i.child;case 6:return n===null&&Qu(i),null;case 13:return Op(n,i,a);case 4:return oc(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Es(i,null,u,a):In(n,i,u,a),i.child;case 11:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:fi(u,d),bp(n,i,u,d,a);case 7:return In(n,i,i.pendingProps,a),i.child;case 8:return In(n,i,i.pendingProps.children,a),i.child;case 12:return In(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,d=i.pendingProps,m=i.memoizedProps,w=d.value,Gt(Bo,u._currentValue),u._currentValue=w,m!==null)if(ci(m.value,w)){if(m.children===d.children&&!kn.current){i=qi(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var z=m.dependencies;if(z!==null){w=m.child;for(var j=z.firstContext;j!==null;){if(j.context===u){if(m.tag===1){j=ji(-1,a&-a),j.tag=2;var fe=m.updateQueue;if(fe!==null){fe=fe.shared;var Ee=fe.pending;Ee===null?j.next=j:(j.next=Ee.next,Ee.next=j),fe.pending=j}}m.lanes|=a,j=m.alternate,j!==null&&(j.lanes|=a),rc(m.return,a,i),z.lanes|=a;break}j=j.next}}else if(m.tag===10)w=m.type===i.type?null:m.child;else if(m.tag===18){if(w=m.return,w===null)throw Error(t(341));w.lanes|=a,z=w.alternate,z!==null&&(z.lanes|=a),rc(w,a,i),w=m.sibling}else w=m.child;if(w!==null)w.return=m;else for(w=m;w!==null;){if(w===i){w=null;break}if(m=w.sibling,m!==null){m.return=w.return,w=m;break}w=w.return}m=w}In(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,u=i.pendingProps.children,ws(i,a),d=ii(d),u=u(d),i.flags|=1,In(n,i,u,a),i.child;case 14:return u=i.type,d=fi(u,i.pendingProps),d=fi(u.type,d),Pp(n,i,u,d,a);case 15:return Np(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:fi(u,d),Zo(n,i),i.tag=1,Bn(u)?(n=!0,Do(i)):n=!1,ws(i,a),Mp(i,u,d),yc(i,u,d,a),Tc(null,i,u,!0,n,a);case 19:return Bp(n,i,a);case 22:return Lp(n,i,a)}throw Error(t(156,i.tag))};function um(n,i){return ca(n,i)}function S_(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(n,i,a,u){return new S_(n,i,a,u)}function Wc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function M_(n){if(typeof n=="function")return Wc(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Y)return 11;if(n===te)return 14}return 2}function Er(n,i){var a=n.alternate;return a===null?(a=ai(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function ll(n,i,a,u,d,m){var w=2;if(u=n,typeof n=="function")Wc(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case x:return $r(a.children,d,m,i);case A:w=8,d|=8;break;case W:return n=ai(12,a,i,d|2),n.elementType=W,n.lanes=m,n;case V:return n=ai(13,a,i,d),n.elementType=V,n.lanes=m,n;case ne:return n=ai(19,a,i,d),n.elementType=ne,n.lanes=m,n;case $:return ul(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case B:w=10;break e;case q:w=9;break e;case Y:w=11;break e;case te:w=14;break e;case de:w=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ai(w,a,i,d),i.elementType=n,i.type=u,i.lanes=m,i}function $r(n,i,a,u){return n=ai(7,n,u,i),n.lanes=a,n}function ul(n,i,a,u){return n=ai(22,n,u,i),n.elementType=$,n.lanes=a,n.stateNode={isHidden:!1},n}function Xc(n,i,a){return n=ai(6,n,null,i),n.lanes=a,n}function jc(n,i,a){return i=ai(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function E_(n,i,a,u,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Pt(0),this.expirationTimes=Pt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pt(0),this.identifierPrefix=u,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function qc(n,i,a,u,d,m,w,z,j){return n=new E_(n,i,a,z,j),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ai(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ac(m),n}function T_(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:R,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function cm(n){if(!n)return pr;n=n._reactInternals;e:{if(Ti(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Bn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Bn(a))return kh(n,a,i)}return i}function dm(n,i,a,u,d,m,w,z,j){return n=qc(a,u,!0,n,d,m,w,z,j),n.context=cm(null),a=n.current,u=Un(),d=Sr(a),m=ji(u,d),m.callback=i??null,vr(a,m,d),n.current.lanes=d,Qt(n,d,u),Gn(n,u),n}function cl(n,i,a,u){var d=i.current,m=Un(),w=Sr(d);return a=cm(a),i.context===null?i.context=a:i.pendingContext=a,i=ji(m,w),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=vr(d,i,w),n!==null&&(mi(n,d,w,m),Ho(n,d,w)),w}function dl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function fm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Yc(n,i){fm(n,i),(n=n.alternate)&&fm(n,i)}function w_(){return null}var hm=typeof reportError=="function"?reportError:function(n){console.error(n)};function $c(n){this._internalRoot=n}fl.prototype.render=$c.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));cl(n,i,null,null)},fl.prototype.unmount=$c.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;jr(function(){cl(null,n,null,null)}),i[Hi]=null}};function fl(n){this._internalRoot=n}fl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ci();n={blockedOn:null,target:n,priority:i};for(var a=0;a<ur.length&&i!==0&&i<ur[a].priority;a++);ur.splice(a,0,n),a===0&&Qf(n)}};function Kc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function hl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function pm(){}function A_(n,i,a,u,d){if(d){if(typeof u=="function"){var m=u;u=function(){var fe=dl(w);m.call(fe)}}var w=dm(i,u,n,0,null,!1,!1,"",pm);return n._reactRootContainer=w,n[Hi]=w.current,wa(n.nodeType===8?n.parentNode:n),jr(),w}for(;d=n.lastChild;)n.removeChild(d);if(typeof u=="function"){var z=u;u=function(){var fe=dl(j);z.call(fe)}}var j=qc(n,0,!1,null,null,!1,!1,"",pm);return n._reactRootContainer=j,n[Hi]=j.current,wa(n.nodeType===8?n.parentNode:n),jr(function(){cl(i,j,a,u)}),j}function pl(n,i,a,u,d){var m=a._reactRootContainer;if(m){var w=m;if(typeof d=="function"){var z=d;d=function(){var j=dl(w);z.call(j)}}cl(i,w,n,d)}else w=A_(a,i,n,d,u);return dl(w)}dn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=it(i.pendingLanes);a!==0&&(cn(i,a|1),Gn(i,qt()),(wt&6)===0&&(Ps=qt()+500,mr()))}break;case 13:jr(function(){var u=Xi(n,1);if(u!==null){var d=Un();mi(u,n,1,d)}}),Yc(n,1)}},or=function(n){if(n.tag===13){var i=Xi(n,134217728);if(i!==null){var a=Un();mi(i,n,134217728,a)}Yc(n,134217728)}},ui=function(n){if(n.tag===13){var i=Sr(n),a=Xi(n,i);if(a!==null){var u=Un();mi(a,n,i,u)}Yc(n,i)}},Ci=function(){return Ke},St=function(n,i){var a=Ke;try{return Ke=n,i()}finally{Ke=a}},me=function(n,i,a){switch(i){case"input":if(ln(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var d=No(u);if(!d)throw Error(t(90));Mt(u),ln(u,d)}}}break;case"textarea":Z(n,a);break;case"select":i=a.value,i!=null&&zt(n,!!a.multiple,i,!1)}},Re=Hc,be=jr;var C_={usingClientEntryPoint:!1,Events:[Ra,vs,No,pe,Se,Hc]},Ga={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},R_={bundleType:Ga.bundleType,version:Ga.version,rendererPackageName:Ga.rendererPackageName,rendererConfig:Ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ua(n),n===null?null:n.stateNode},findFiberByHostInstance:Ga.findFiberByHostInstance||w_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ml.isDisabled&&ml.supportsFiber)try{X=ml.inject(R_),le=ml}catch{}}return Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=C_,Vn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Kc(i))throw Error(t(200));return T_(n,i,null,a)},Vn.createRoot=function(n,i){if(!Kc(n))throw Error(t(299));var a=!1,u="",d=hm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=qc(n,1,!1,null,null,a,!1,u,d),n[Hi]=i.current,wa(n.nodeType===8?n.parentNode:n),new $c(i)},Vn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ua(i),n=n===null?null:n.stateNode,n},Vn.flushSync=function(n){return jr(n)},Vn.hydrate=function(n,i,a){if(!hl(i))throw Error(t(200));return pl(null,n,i,!0,a)},Vn.hydrateRoot=function(n,i,a){if(!Kc(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,d=!1,m="",w=hm;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=dm(i,null,n,1,a??null,d,!1,m,w),n[Hi]=i.current,wa(n),u)for(n=0;n<u.length;n++)a=u[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new fl(i)},Vn.render=function(n,i,a){if(!hl(i))throw Error(t(200));return pl(null,n,i,!1,a)},Vn.unmountComponentAtNode=function(n){if(!hl(n))throw Error(t(40));return n._reactRootContainer?(jr(function(){pl(null,null,n,!1,function(){n._reactRootContainer=null,n[Hi]=null})}),!0):!1},Vn.unstable_batchedUpdates=Hc,Vn.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!hl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return pl(n,i,a,!1,u)},Vn.version="18.3.1-next-f1338f8080-20240426",Vn}var Mm;function F_(){if(Mm)return Qc.exports;Mm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Qc.exports=U_(),Qc.exports}var Em;function O_(){if(Em)return gl;Em=1;var s=F_();return gl.createRoot=s.createRoot,gl.hydrateRoot=s.hydrateRoot,gl}var k_=O_();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Gg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var z_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=Oe.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:c,...h},f)=>Oe.createElement("svg",{ref:f,...z_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Gg("lucide",o),...h},[...c.map(([p,v])=>Oe.createElement(p,v)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lt=(s,e)=>{const t=Oe.forwardRef(({className:r,...o},l)=>Oe.createElement(H_,{ref:l,iconNode:e,className:Gg(`lucide-${B_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=Lt("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=Lt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=Lt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zs=Lt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=Lt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=Lt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=Lt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=Lt("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Lt("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Lt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tm=Lt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nd=Lt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Lt("Droplets",[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=Lt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=Lt("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Lt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=Lt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=Lt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Lt("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=Lt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=Lt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Lt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ex=Lt("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=Lt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=Lt("Sprout",[["path",{d:"M7 20h10",key:"e6iznv"}],["path",{d:"M10 20c5.5-2.5.8-6.4 3-10",key:"161w41"}],["path",{d:"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z",key:"9gtqwd"}],["path",{d:"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",key:"bkxnd2"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nx=Lt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=Lt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=Lt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=Lt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=Lt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),nu=[{id:"evergreen",name:"Evergreen",hex:"#2D5A3C",shadeHex:"#1F402A",highlightHex:"#437A55",textOnColor:"light"},{id:"stone",name:"Stone",hex:"#D6D1C7",shadeHex:"#B6B0A4",highlightHex:"#EAE6DF",textOnColor:"dark"},{id:"terracotta",name:"Terracotta",hex:"#C25E3E",shadeHex:"#9A4429",highlightHex:"#D97C5E",textOnColor:"light"},{id:"slate-blue",name:"Slate Blue",hex:"#4F6D7A",shadeHex:"#39515C",highlightHex:"#6C8B99",textOnColor:"light"},{id:"teal",name:"Teal",hex:"#2F7A78",shadeHex:"#205A58",highlightHex:"#4A9996",textOnColor:"light"},{id:"lavender",name:"Lavender",hex:"#9B8AA6",shadeHex:"#7A6A85",highlightHex:"#B5A6BF",textOnColor:"light"},{id:"olive",name:"Olive",hex:"#6B7B47",shadeHex:"#4F5C33",highlightHex:"#86975E",textOnColor:"light"},{id:"sage",name:"Sage",hex:"#8DA38E",shadeHex:"#6E836F",highlightHex:"#A9BDA9",textOnColor:"dark"},{id:"sunflower",name:"Sunflower",hex:"#D9A438",shadeHex:"#B38221",highlightHex:"#E8BC5C",textOnColor:"dark"},{id:"coral",name:"Coral",hex:"#D96B5A",shadeHex:"#B34D3E",highlightHex:"#EA8B7C",textOnColor:"light"},{id:"chocolate",name:"Chocolate",hex:"#5C4033",shadeHex:"#412C22",highlightHex:"#7A5949",textOnColor:"light"},{id:"charcoal",name:"Charcoal",hex:"#3E4246",shadeHex:"#292C2F",highlightHex:"#595E63",textOnColor:"light"}];function Rm(s,e){const t=s.replace("#","");if(t.length!==6)return s;const r=parseInt(t,16),o=Math.min(255,Math.max(0,(r>>16&255)+e)),l=Math.min(255,Math.max(0,(r>>8&255)+e)),c=Math.min(255,Math.max(0,(r&255)+e));return`#${(1<<24|o<<16|l<<8|c).toString(16).slice(1)}`}function rx(s){const e=s.replace("#","");if(e.length!==6)return!1;const t=parseInt(e,16),r=t>>16&255,o=t>>8&255,l=t&255;return(.299*r+.587*o+.114*l)/255>.62}function Ud(s,e){return s==="custom"&&e?{id:"custom",name:"Custom",hex:e,shadeHex:Rm(e,-34),highlightHex:Rm(e,28),textOnColor:rx(e)?"dark":"light"}:nu.find(t=>t.id===s)??nu[0]}const Zg="greenstalk-planner-v1",Jg="greenstalk-seasons-v1",Qg="greenstalk-seed-checks-v1",Ks={"original-5":{label:"Original 5-Tier",defaultTiers:5,description:"30 deep pockets — great for veggies, herbs & strawberries"},"leaf-7":{label:"Leaf 7-Tier",defaultTiers:7,description:"42 compact pockets — ideal for greens, herbs & flowers"},"original-4":{label:"Original 4-Tier",defaultTiers:4,description:"24 deep pockets — balcony-friendly height"},"leaf-5":{label:"Leaf 5-Tier",defaultTiers:5,description:"30 compact pockets — lightweight & versatile"},custom:{label:"Custom Stack",defaultTiers:5,description:"Choose 2 to 7 tiers (6 pockets per tier)"}};function Cf(s){return Array.from({length:s},(e,t)=>({tierNumber:t+1,pockets:Array.from({length:6},(r,o)=>({pocketIndex:o,plantId:null}))}))}function e0(s){const e=s.tierCount??Ks[s.model].defaultTiers;return{id:`tower-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name:s.name.trim()||"My GreenStalk",model:s.model,colorId:s.colorId,customColor:s.customColor,tiers:Cf(e),createdAt:new Date().toISOString()}}function bm(){const s=e0({name:"Patio Kitchen Tower",model:"original-5",colorId:"evergreen"});return s.tiers[0].pockets[0].plantId="strawberry",s.tiers[0].pockets[1].plantId="basil",s.tiers[0].pockets[2].plantId="cherry-tomato",s.tiers[1].pockets[0].plantId="thyme",s.tiers[1].pockets[3].plantId="bush-beans",s.tiers[2].pockets[1].plantId="romaine",s.tiers[3].pockets[2].plantId="kale",s.tiers[4].pockets[0].plantId="lettuce",s.tiers[4].pockets[4].plantId="spinach",[s]}function sx(){try{const s=localStorage.getItem(Zg);if(!s)return bm();const e=JSON.parse(s);if(Array.isArray(e)&&e.length>0)return e}catch{}return bm()}function ax(s){try{localStorage.setItem(Zg,JSON.stringify(s))}catch{}}function ox(){try{const s=localStorage.getItem(Jg);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e:[]}catch{return[]}}function lx(s){try{localStorage.setItem(Jg,JSON.stringify(s))}catch{}}function ux(){try{const s=localStorage.getItem(Qg);return s?JSON.parse(s)??{}:{}}catch{return{}}}function cx(s){try{localStorage.setItem(Qg,JSON.stringify(s))}catch{}}function dx(s){const e=s.map(l=>({...l,tiers:l.tiers.map(c=>({...c,pockets:c.pockets.map(({photoDataUrl:h,...f})=>f)}))})),t=JSON.stringify(e),r=new TextEncoder().encode(t);let o="";for(const l of r)o+=String.fromCharCode(l);return`#plan=${btoa(o)}`}function fx(s){try{if(!s.startsWith("#plan="))return null;const e=s.slice(6),t=atob(e),r=Uint8Array.from(t,c=>c.charCodeAt(0)),o=new TextDecoder().decode(r),l=JSON.parse(o);return Array.isArray(l)&&l.length>0?l:null}catch{return null}}const Pm={greens:"Leafy Greens",herbs:"Herbs",fruiting:"Fruiting & Veggies",roots:"Roots & Bulbs",flowers:"Flowers",custom:"Custom"},Fd=[{id:"lettuce",name:"Butterhead Lettuce",emoji:"🥬",category:"greens",sun:"partial",recommendedTiers:"bottom",daysToHarvest:"45–55d",tip:"Thrives in cooler lower tiers.",varieties:[{id:"buttercrunch",name:"Buttercrunch",daysToHarvest:"55d",notes:"Heat-tolerant classic"},{id:"bibb",name:"Limestone Bibb",daysToHarvest:"55d",notes:"Tender rosette heads"},{id:"tom-thumb",name:"Tom Thumb",daysToHarvest:"45d",notes:"Miniature tennis-ball heads"},{id:"adriana",name:"Adriana",daysToHarvest:"50d",notes:"Slow to bolt"},{id:"speckled-trout",name:"Speckled Trout",daysToHarvest:"50d",notes:"Burgundy-flecked heirloom"}]},{id:"romaine",name:"Romaine Lettuce",emoji:"🥗",category:"greens",sun:"partial",recommendedTiers:"middle",daysToHarvest:"55–65d",tip:"Harvest outer leaves for continuous growth.",varieties:[{id:"little-gem",name:"Little Gem",daysToHarvest:"50d",notes:"Compact mini romaine"},{id:"parris-island",name:"Parris Island Cos",daysToHarvest:"65d",notes:"Crisp tall hearts"},{id:"outredgeous",name:"Outredgeous Red",daysToHarvest:"55d",notes:"Deep red leaves"},{id:"cimmaron",name:"Cimarron",daysToHarvest:"60d",notes:"Bronze-red heirloom"}]},{id:"spinach",name:"Spinach",emoji:"🌿",category:"greens",sun:"partial",recommendedTiers:"bottom",daysToHarvest:"40–50d",tip:"Prefers shade from upper tiers in warm weather.",varieties:[{id:"bloomsdale",name:"Bloomsdale Long Standing",daysToHarvest:"45d",notes:"Savoyed heirloom leaves"},{id:"space",name:"Space",daysToHarvest:"40d",notes:"Smooth-leaf & bolt-resistant"},{id:"giant-noble",name:"Giant Noble",daysToHarvest:"45d",notes:"Large tender leaves"},{id:"olympia",name:"Olympia",daysToHarvest:"42d",notes:"Great for spring & fall"}]},{id:"kale",name:"Kale",emoji:"🥬",category:"greens",sun:"any",recommendedTiers:"middle",daysToHarvest:"50–60d",tip:"1–2 plants per pocket.",varieties:[{id:"dwarf-blue-curled",name:"Dwarf Blue Curled",daysToHarvest:"55d",notes:"Compact for towers"},{id:"lacinato",name:"Lacinato (Dinosaur)",daysToHarvest:"60d",notes:"Dark crinkled leaves"},{id:"red-russian",name:"Red Russian",daysToHarvest:"50d",notes:"Tender purple-veined stems"},{id:"siberian",name:"Dwarf Siberian",daysToHarvest:"55d",notes:"Cold-hardy & sweet"}]},{id:"arugula",name:"Arugula",emoji:"🌱",category:"greens",sun:"partial",recommendedTiers:"bottom",daysToHarvest:"30–40d",tip:"Fast grower; great for cut-and-come-again.",varieties:[{id:"astro",name:"Astro",daysToHarvest:"35d",notes:"Mild peppery flavor"},{id:"roquette",name:"Roquette",daysToHarvest:"30d",notes:"Classic Italian salad rocket"},{id:"wild-rocket",name:"Wild Rocket (Sylvetta)",daysToHarvest:"45d",notes:"Intense spicy leaves"}]},{id:"chard",name:"Swiss Chard",emoji:"🥬",category:"greens",sun:"any",recommendedTiers:"middle",daysToHarvest:"50–60d",tip:"Colorful stems look great in mid tiers.",varieties:[{id:"bright-lights",name:"Bright Lights",daysToHarvest:"55d",notes:"Rainbow stems"},{id:"fordhook-giant",name:"Fordhook Giant",daysToHarvest:"55d",notes:"White-stemmed classic"},{id:"ruby-red",name:"Ruby Red",daysToHarvest:"55d",notes:"Vibrant crimson stalks"},{id:"peppermint",name:"Peppermint",daysToHarvest:"55d",notes:"Pink & white striped stems"}]},{id:"bok-choy",name:"Bok Choy",emoji:"🥬",category:"greens",sun:"partial",recommendedTiers:"bottom",daysToHarvest:"35–45d",tip:"Keep evenly moist in lower tiers.",varieties:[{id:"toy-choy",name:"Toy Choy",daysToHarvest:"35d",notes:"Extra-compact dwarf"},{id:"mei-qing-choi",name:"Mei Qing Choi",daysToHarvest:"45d",notes:"Jade green baby stems"},{id:"joi-choi",name:"Joi Choi",daysToHarvest:"50d",notes:"Crisp white stalks"},{id:"purple-lady",name:"Purple Lady",daysToHarvest:"45d",notes:"Deep purple tops"}]},{id:"basil",name:"Basil",emoji:"🌿",category:"herbs",sun:"full",recommendedTiers:"top",daysToHarvest:"50–60d",tip:"Loves warmth and full sun on top tiers.",varieties:[{id:"genovese",name:"Genovese",daysToHarvest:"60d",notes:"Classic pesto basil"},{id:"spicy-globe",name:"Spicy Globe (Dwarf)",daysToHarvest:"50d",notes:"Compact mounding habit"},{id:"sweet-thai",name:"Sweet Thai",daysToHarvest:"60d",notes:"Anise-clove aroma"},{id:"purple-opal",name:"Dark Opal Purple",daysToHarvest:"60d",notes:"Deep purple foliage"},{id:"lemon-basil",name:"Lemon Basil",daysToHarvest:"55d",notes:"Bright citrus scent"}]},{id:"parsley",name:"Parsley",emoji:"🌿",category:"herbs",sun:"partial",recommendedTiers:"middle",daysToHarvest:"60–75d",tip:"Tolerates partial shade well.",varieties:[{id:"italian-flat",name:"Italian Flat-Leaf",daysToHarvest:"70d",notes:"Rich flavor for cooking"},{id:"giant-of-italy",name:"Giant of Italy",daysToHarvest:"75d",notes:"Vigorous upright stems"},{id:"forest-green",name:"Forest Green Curled",daysToHarvest:"65d",notes:"Ruffled garnish leaves"}]},{id:"cilantro",name:"Cilantro",emoji:"🌿",category:"herbs",sun:"partial",recommendedTiers:"bottom",daysToHarvest:"45–55d",tip:"Lower tiers help prevent early bolting.",varieties:[{id:"slow-bolt",name:"Slow Bolt",daysToHarvest:"50d",notes:"Resists warm-weather bolting"},{id:"santo",name:"Santo",daysToHarvest:"50d",notes:"High-yield leafy type"},{id:"calypso",name:"Calypso",daysToHarvest:"45d",notes:"Compact & very slow to bolt"}]},{id:"mint",name:"Mint",emoji:"🍃",category:"herbs",sun:"partial",recommendedTiers:"bottom",daysToHarvest:"60d",tip:"Great in its own pocket so it stays contained.",varieties:[{id:"spearmint",name:"Spearmint",daysToHarvest:"60d",notes:"Sweet classic garden mint"},{id:"peppermint",name:"Peppermint",daysToHarvest:"60d",notes:"Strong cooling menthol"},{id:"chocolate-mint",name:"Chocolate Mint",daysToHarvest:"60d",notes:"Cocoa-mint aroma"},{id:"mojito-mint",name:"Mojito (Yerba Buena)",daysToHarvest:"60d",notes:"Mild citrus-mint"}]},{id:"thyme",name:"Thyme",emoji:"🌱",category:"herbs",sun:"full",recommendedTiers:"top",daysToHarvest:"60–75d",tip:"Trails nicely over top tier edges.",varieties:[{id:"english-thyme",name:"English Thyme",daysToHarvest:"70d",notes:"Everyday culinary staple"},{id:"lemon-thyme",name:"Lemon Thyme",daysToHarvest:"65d",notes:"Zesty citrus notes"},{id:"creeping-thyme",name:"Creeping Thyme",daysToHarvest:"75d",notes:"Cascading groundcover"},{id:"french-thyme",name:"French Summer Thyme",daysToHarvest:"70d",notes:"Narrow aromatic leaves"}]},{id:"rosemary",name:"Rosemary",emoji:"🌲",category:"herbs",sun:"full",recommendedTiers:"top",daysToHarvest:"80d",tip:"Prefers drier, sunnier top pockets.",varieties:[{id:"tuscan-blue",name:"Tuscan Blue",daysToHarvest:"80d",notes:"Upright with blue blooms"},{id:"arp",name:"Arp (Cold-Hardy)",daysToHarvest:"80d",notes:"Hardy to Zone 6"},{id:"prostratus",name:"Trailing Prostratus",daysToHarvest:"80d",notes:"Spills gracefully over pockets"}]},{id:"chives",name:"Chives",emoji:"🌾",category:"herbs",sun:"any",recommendedTiers:"middle",daysToHarvest:"60d",tip:"Edible purple blossoms attract pollinators.",varieties:[{id:"common-chives",name:"Common Onion Chives",daysToHarvest:"60d",notes:"Mild onion flavor"},{id:"garlic-chives",name:"Garlic Chives",daysToHarvest:"65d",notes:"Flat blades, garlicky bite"},{id:"staro",name:"Staro",daysToHarvest:"60d",notes:"Thick sturdy stems"}]},{id:"oregano",name:"Oregano",emoji:"🌿",category:"herbs",sun:"full",recommendedTiers:"top",daysToHarvest:"60–75d",tip:"Cascades beautifully from upper tiers.",varieties:[{id:"greek-oregano",name:"Greek Oregano",daysToHarvest:"65d",notes:"Bold pungent flavor"},{id:"italian-oregano",name:"Italian Oregano",daysToHarvest:"65d",notes:"Sweet-savory marjoram cross"},{id:"hot-spicy",name:"Hot & Spicy Oregano",daysToHarvest:"70d",notes:"Peppery kick"}]},{id:"strawberry",name:"Strawberries",emoji:"🍓",category:"fruiting",sun:"full",recommendedTiers:"top",daysToHarvest:"60–90d",tip:"1–2 crowns per pocket; top/upper tiers sweeten fruit.",varieties:[{id:"albion",name:"Albion (Everbearing)",daysToHarvest:"60d",notes:"Large sweet day-neutral berries"},{id:"seascape",name:"Seascape",daysToHarvest:"60d",notes:"High-yield everbearing"},{id:"ozark-beauty",name:"Ozark Beauty",daysToHarvest:"65d",notes:"Classic sweet everbearing"},{id:"quinault",name:"Quinault",daysToHarvest:"60d",notes:"Few runners, great for towers"},{id:"mara-des-bois",name:"Mara des Bois",daysToHarvest:"65d",notes:"Alpine-like aromatic flavor"},{id:"chandler",name:"Chandler (June-bearing)",daysToHarvest:"75d",notes:"Heavy spring flush"}]},{id:"cherry-tomato",name:"Tomato",emoji:"🍅",category:"fruiting",sun:"full",recommendedTiers:"top",daysToHarvest:"55–75d",tip:"Best in Original deep pockets on top tier.",varieties:[{id:"rutgers",name:"Rutgers Tomato",daysToHarvest:"75d",notes:"Classic determinate heirloom"},{id:"tiny-tim",name:"Tiny Tim (Dwarf)",daysToHarvest:"50d",notes:'12–18" compact cherry tomato'},{id:"micro-tom",name:"Micro Tom",daysToHarvest:"50d",notes:'Ultra-dwarf 6–8" plant'},{id:"sun-gold",name:"Sun Gold Cherry",daysToHarvest:"57d",notes:"Sweet golden-orange cherries"},{id:"roma-vf",name:"Roma VF",daysToHarvest:"75d",notes:"Compact paste tomato"},{id:"patio-princess",name:"Patio Princess",daysToHarvest:"65d",notes:"Container-bred slicing tomato"},{id:"sweet-100",name:"Super Sweet 100",daysToHarvest:"65d",notes:"Prolific cherry clusters"}]},{id:"bush-beans",name:"Bush Beans",emoji:"🫛",category:"fruiting",sun:"full",recommendedTiers:"middle",daysToHarvest:"50–60d",tip:"2–3 seeds per pocket; fixes nitrogen.",varieties:[{id:"provider",name:"Provider",daysToHarvest:"50d",notes:"Early & cold-soil tolerant"},{id:"blue-lake-274",name:"Blue Lake 274 Bush",daysToHarvest:"55d",notes:"Tender stringless pods"},{id:"contender",name:"Contender",daysToHarvest:"50d",notes:"Heat-tolerant & prolific"},{id:"dragon-tongue",name:"Dragon Tongue",daysToHarvest:"58d",notes:"Creamy purple-streaked pods"},{id:"royal-burgundy",name:"Royal Burgundy",daysToHarvest:"52d",notes:"Purple pods turn green cooked"}]},{id:"sugar-peas",name:"Peas",emoji:"🫛",category:"fruiting",sun:"any",recommendedTiers:"top",daysToHarvest:"55–65d",tip:"Use GreenStalk plant supports on top tier.",varieties:[{id:"sugar-ann",name:"Sugar Ann (Dwarf)",daysToHarvest:"55d",notes:'Compact 24" snap pea'},{id:"sugar-daddy",name:"Sugar Daddy",daysToHarvest:"65d",notes:"Stringless snap pea"},{id:"little-marvel",name:"Little Marvel",daysToHarvest:"62d",notes:"Compact shelling pea"},{id:"cascadia",name:"Cascadia",daysToHarvest:"60d",notes:"Plump sweet pods"}]},{id:"jalapeno",name:"Hot Pepper",emoji:"🌶️",category:"fruiting",sun:"full",recommendedTiers:"top",daysToHarvest:"65–80d",tip:"Needs full sun and Original tier depth.",varieties:[{id:"early-jalapeno",name:"Early Jalapeño",daysToHarvest:"65d",notes:"Fast-maturing classic"},{id:"jalapeno-m",name:"Jalapeño M",daysToHarvest:"72d",notes:"Thick-walled & productive"},{id:"serrano",name:"Serrano Tampiqueno",daysToHarvest:"75d",notes:"Crisp & hotter than jalapeño"},{id:"cayenne",name:"Long Slim Cayenne",daysToHarvest:"72d",notes:"Great for drying"},{id:"nadapeno",name:"Nadapeno (Heatless)",daysToHarvest:"70d",notes:"Jalapeño flavor, zero heat"}]},{id:"bell-pepper",name:"Sweet Pepper",emoji:"🫑",category:"fruiting",sun:"full",recommendedTiers:"top",daysToHarvest:"70–85d",tip:"Plant 1 per pocket in sunny upper tiers.",varieties:[{id:"california-wonder",name:"California Wonder",daysToHarvest:"75d",notes:"Classic blocky bell"},{id:"mini-red-bell",name:"Mini Red Bell",daysToHarvest:"65d",notes:"Snacking-size sweet bells"},{id:"lunchbox-orange",name:"Lunchbox Orange",daysToHarvest:"70d",notes:"Sweet mini snacking pepper"},{id:"jimmy-nardello",name:"Jimmy Nardello",daysToHarvest:"75d",notes:"Sweet Italian frying pepper"}]},{id:"cucumber",name:"Cucumber",emoji:"🥒",category:"fruiting",sun:"full",recommendedTiers:"bottom",daysToHarvest:"50–60d",tip:"Bottom tier lets vines spill onto the ground.",varieties:[{id:"spacemaster-80",name:"Spacemaster 80",daysToHarvest:"56d",notes:"Compact 2–3 ft bush vine"},{id:"bush-pickle",name:"Bush Pickle",daysToHarvest:"48d",notes:"Compact pickling cuke"},{id:"patio-snacker",name:"Patio Snacker",daysToHarvest:"50d",notes:"Bred for containers"},{id:"parisian-pickling",name:"Parisian Pickling",daysToHarvest:"52d",notes:"Crisp cornichon type"}]},{id:"radish",name:"Radish",emoji:"🌺",category:"roots",sun:"any",recommendedTiers:"middle",daysToHarvest:"22–30d",tip:"3–4 per pocket; super quick harvest.",varieties:[{id:"cherry-belle",name:"Cherry Belle",daysToHarvest:"22d",notes:"Crisp round red classic"},{id:"french-breakfast",name:"French Breakfast",daysToHarvest:"25d",notes:"Oblong red with white tip"},{id:"easter-egg",name:"Easter Egg Blend",daysToHarvest:"25d",notes:"Pink, purple & white mix"},{id:"watermelon",name:"Watermelon Radish",daysToHarvest:"55d",notes:"Pink center, mild & sweet"}]},{id:"green-onion",name:"Green Onions",emoji:"🧅",category:"roots",sun:"any",recommendedTiers:"middle",daysToHarvest:"45–60d",tip:"4–6 per pocket; regrows after cutting.",varieties:[{id:"evergreen-bunching",name:"Evergreen White Bunching",daysToHarvest:"60d",notes:"Non-bulbing perennial"},{id:"tokyo-long",name:"Tokyo Long White",daysToHarvest:"60d",notes:"Slender tender stalks"},{id:"red-baron",name:"Red Baron Scallion",daysToHarvest:"60d",notes:"Purple-red stems"}]},{id:"carrot",name:"Carrots",emoji:"🥕",category:"roots",sun:"full",recommendedTiers:"middle",daysToHarvest:"60–70d",tip:"Choose short/round varieties for pockets.",varieties:[{id:"thumbelina",name:"Thumbelina",daysToHarvest:"60d",notes:"Golf-ball round carrot"},{id:"parisian-market",name:"Parisian Market",daysToHarvest:"60d",notes:"Sweet round French heirloom"},{id:"little-finger",name:"Little Finger",daysToHarvest:"65d",notes:'3–4" baby Nantes'}]},{id:"beet",name:"Beets",emoji:"🟣",category:"roots",sun:"any",recommendedTiers:"middle",daysToHarvest:"50–60d",tip:"Harvest greens and roots together.",varieties:[{id:"detroit-dark-red",name:"Detroit Dark Red",daysToHarvest:"55d",notes:"Smooth deep-red globes"},{id:"chioggia",name:"Chioggia (Candy Cane)",daysToHarvest:"55d",notes:"Pink & white rings inside"},{id:"golden-detroit",name:"Golden Detroit",daysToHarvest:"55d",notes:"Sweet & non-staining"}]},{id:"marigold",name:"Marigold",emoji:"🌼",category:"flowers",sun:"full",recommendedTiers:"any",daysToHarvest:"45–55d",tip:"Great companion plant for pest deterrence.",varieties:[{id:"french-bonanza",name:"French Bonanza",daysToHarvest:"45d",notes:"Compact double blooms"},{id:"sparky-mix",name:"French Sparky Mix",daysToHarvest:"50d",notes:"Gold, orange & mahogany"},{id:"lemon-gem",name:"Signet Lemon Gem",daysToHarvest:"50d",notes:"Edible citrus-scented petals"}]},{id:"nasturtium",name:"Nasturtium",emoji:"🌺",category:"flowers",sun:"any",recommendedTiers:"any",daysToHarvest:"50d",tip:"Edible peppery blooms that trail gracefully.",varieties:[{id:"jewel-mix",name:"Jewel Mix (Bush)",daysToHarvest:"50d",notes:"Compact mounding blooms"},{id:"empress-of-india",name:"Empress of India",daysToHarvest:"55d",notes:"Scarlet blooms, dark leaves"},{id:"alaska-mix",name:"Alaska Variegated",daysToHarvest:"50d",notes:"Cream-splashed foliage"}]},{id:"petunia",name:"Petunia",emoji:"🌸",category:"flowers",sun:"full",recommendedTiers:"top",daysToHarvest:"60d",tip:"Adds cascading color around the tower.",varieties:[{id:"wave-purple",name:"Wave Purple",daysToHarvest:"60d",notes:"Trailing cascade of blooms"},{id:"shock-wave",name:"Shock Wave Mix",daysToHarvest:"55d",notes:"Abundant petite flowers"},{id:"midnight-gold",name:"Midnight Gold",daysToHarvest:"60d",notes:"Velvet plum & cream"}]},{id:"viola",name:"Viola / Pansy",emoji:"🪻",category:"flowers",sun:"partial",recommendedTiers:"bottom",daysToHarvest:"55d",tip:"Cool-season edible flowers for lower tiers.",varieties:[{id:"johnny-jump-up",name:"Johnny Jump Up",daysToHarvest:"55d",notes:"Prolific purple/gold violas"},{id:"swiss-giant",name:"Swiss Giant Pansy",daysToHarvest:"60d",notes:"Large blotched faces"},{id:"sorbet-mix",name:"Sorbet Viola Mix",daysToHarvest:"55d",notes:"Compact & heat-tolerant"}]}];function li(s){if(s)return Fd.find(e=>e.id===s)}function mu(s,e){if(!s||!e)return;const t=li(s);return t==null?void 0:t.varieties.find(r=>r.id===e)}function io(s){var t;if(s.customName)return s.customName;if(s.varietyName)return s.varietyName;const e=mu(s.plantId,s.varietyId);return e?e.name:(t=li(s.plantId))==null?void 0:t.name}function hx(s){var t;if(!s)return null;const e=(t=s.match(/\d+/g))==null?void 0:t.map(Number).filter(r=>!Number.isNaN(r));return!e||e.length===0?null:e.length===1?e[0]:Math.round((e[0]+e[1])/2)}function Rf(s){if(!s.plantedDate)return null;const e=li(s.plantId),t=mu(s.plantId,s.varietyId),r=s.customDays||(t==null?void 0:t.daysToHarvest)||(e==null?void 0:e.daysToHarvest),o=hx(r);if(!o)return null;const l=new Date(`${s.plantedDate}T00:00:00`);if(Number.isNaN(l.getTime()))return null;const c=new Date,h=new Date(c.getFullYear(),c.getMonth(),c.getDate()),f=Math.max(0,Math.floor((h.getTime()-l.getTime())/864e5)),p=Math.max(0,o-f),v=Math.min(100,Math.round(f/o*100)),S=p===0;return{targetDays:o,elapsedDays:f,remainingDays:p,progressPct:v,label:S?"Ready!":`${p}d left`,isReady:S}}function id(s){if(!s)return!1;const e=new Date(s);if(Number.isNaN(e.getTime()))return!1;const t=new Date;return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()}function rd(s){if(!s)return"Tap to log";const e=new Date(s);if(Number.isNaN(e.getTime()))return"Tap to log";const t=new Date,r=new Date(t.getFullYear(),t.getMonth(),t.getDate()),o=new Date(e.getFullYear(),e.getMonth(),e.getDate()),l=Math.floor((r.getTime()-o.getTime())/864e5);return l<=0?`Today · ${e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}`:l===1?"Yesterday":`${l}d ago`}function t0(s,e,t){return s?e===t-1&&s.sun==="full"&&s.recommendedTiers==="top"?`${s.name} loves full sun — consider moving it to an upper tier if your bottom tier is shaded.`:e===0&&s.recommendedTiers==="bottom"?`${s.name} prefers cooler, moister lower tiers and may bolt faster on the top tier.`:null:null}const px={"cherry-tomato":{good:["basil","marigold","parsley","chives","nasturtium"],caution:"Keep away from dill or fennel; bush tomatoes need deep Original pockets."},strawberry:{good:["thyme","chives","marigold","bush-beans","spinach"]},"bell-pepper":{good:["basil","marigold","oregano","chives"]},jalapeno:{good:["basil","marigold","oregano","cilantro"]},lettuce:{good:["radish","chives","strawberry","marigold"]},mint:{good:[],caution:"Mint is vigorous — keep it in its own pocket and trim runners regularly."}};function mx(s){const e=new Set(s.pockets.map(r=>r.plantId).filter(Boolean)),t=[];for(const r of e){const o=px[r];if(!o)continue;const l=li(r);o.caution&&t.push(o.caution);const c=o.good.filter(h=>e.has(h));if(c.length>0&&l){const h=c.map(f=>{var p;return(p=li(f))==null?void 0:p.name}).filter(Boolean).join(", ");t.push(`Great pairing: ${l.name} + ${h} on this tier!`)}}return t}function gx(s){const e=new Map;for(const t of s)for(const r of t.tiers)for(const o of r.pockets){const l=io(o);if(!l)continue;const c=li(o.plantId),h=o.customEmoji||(c==null?void 0:c.emoji)||"🌱",f=o.customName?"Custom":(c==null?void 0:c.name)||"Plant",p=`${l}|${f}`,v=e.get(p);v?v.count+=1:e.set(p,{key:p,name:l,plantType:f,emoji:h,count:1})}return Array.from(e.values()).sort((t,r)=>r.count-t.count||t.name.localeCompare(r.name))}async function vx(s,e=480){return new Promise((t,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("Failed to read image")),o.onload=()=>{const l=new Image;l.onerror=()=>r(new Error("Invalid image")),l.onload=()=>{const c=Math.min(1,e/Math.max(l.width,l.height)),h=Math.max(1,Math.round(l.width*c)),f=Math.max(1,Math.round(l.height*c)),p=document.createElement("canvas");p.width=h,p.height=f;const v=p.getContext("2d");if(!v){r(new Error("Canvas unavailable"));return}v.drawImage(l,0,0,h,f),t(p.toDataURL("image/jpeg",.72))},l.src=o.result},o.readAsDataURL(s)})}const _x=["Tower","Model","Color","Tier","Pocket","Plant Type","Seed Variety","Days to Harvest","Planted Date","Harvest Status","Notes","Last Watered","Last Fertilized"];function xx(s){return s.includes(",")||s.includes('"')||s.includes(`
`)?`"${s.replace(/"/g,'""')}"`:s}function gu(s){const e=[_x];for(const t of s)for(const r of t.tiers)for(const o of r.pockets){const l=li(o.plantId),c=mu(o.plantId,o.varietyId),h=io(o)||"",f=o.customName?"Custom":(l==null?void 0:l.name)||"",p=o.customDays||(c==null?void 0:c.daysToHarvest)||(l==null?void 0:l.daysToHarvest)||"",v=Rf(o);e.push([t.name,t.model,t.colorId,String(r.tierNumber),String(o.pocketIndex+1),f,h,p,o.plantedDate||"",(v==null?void 0:v.label)||"",o.notes||"",t.lastWatered?t.lastWatered.slice(0,10):"",t.lastFertilized?t.lastFertilized.slice(0,10):""])}return e}function yx(s){return gu(s).map(e=>e.map(xx).join(",")).join(`\r
`)}function Sx(s){return gu(s).map(e=>e.map(t=>t.replace(/\t|\r|\n/g," ")).join("	")).join(`
`)}function Nm(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Mx(s){const e=gu(s),[t,...r]=e,o=t.map(c=>`<th style="background-color:#2D5A3C;color:#FFFFFF;font-weight:bold;padding:8px 10px;border:1px solid #1F402A;text-align:left;">${Nm(c)}</th>`).join(""),l=r.map((c,h)=>{const f=h%2===0?"#FFFFFF":"#F5F4EE";return`<tr>${c.map((v,S)=>`<td style="${S===9&&v==="Ready!"?"background-color:#E7EFE9;color:#1F402A;font-weight:bold;padding:6px 10px;border:1px solid #DCD8CA;":`background-color:${f};color:#1E2920;padding:6px 10px;border:1px solid #DCD8CA;`}">${Nm(v)}</td>`).join("")}</tr>`}).join("");return`<table><thead><tr>${o}</tr></thead><tbody>${l}</tbody></table>`}function Lm(s){const e=[];let t="",r=!1;for(let o=0;o<s.length;o++){const l=s[o];r?l==='"'&&s[o+1]==='"'?(t+='"',o++):l==='"'?r=!1:t+=l:l==='"'?r=!0:l===","?(e.push(t.trim()),t=""):t+=l}return e.push(t.trim()),e}function Dm(s){const e=s.split(/\r?\n/).map(_=>_.trim()).filter(Boolean);if(e.length<2)return[];const t=Lm(e[0]).map(_=>_.toLowerCase()),r=_=>t.findIndex(y=>y.includes(_)),o=r("tower"),l=r("model"),c=r("color"),h=r("tier"),f=r("pocket"),p=r("plant type"),v=r("variety"),S=r("days"),g=r("planted date"),M=r("notes");if(o===-1||h===-1||f===-1)throw new Error("CSV must include Tower, Tier, and Pocket columns.");const E=new Map;for(let _=1;_<e.length;_++){const y=Lm(e[_]),L=y[o]||"My GreenStalk",k=Math.max(1,Math.min(7,parseInt(y[h]||"1",10)||1)),D=Math.max(1,Math.min(6,parseInt(y[f]||"1",10)||1));let N=E.get(L);if(!N){const R=l>=0?y[l]:"",x=["original-5","leaf-7","original-4","leaf-5","custom"].includes(R)?R:"original-5";N={name:L,model:x,colorId:c>=0&&y[c]||"evergreen",maxTier:k,slots:[]},E.set(L,N)}N.maxTier=Math.max(N.maxTier,k),N.slots.push({tierNum:k,pocketNum:D,plantType:p>=0&&y[p]||"",variety:v>=0&&y[v]||"",days:S>=0&&y[S]||"",date:g>=0&&y[g]||"",notes:M>=0&&y[M]||""})}const P=[];for(const _ of E.values()){const y=Math.max(_.maxTier,_.model==="leaf-7"?7:5),L=Cf(y);for(const k of _.slots){const D=L[k.tierNum-1],N=D==null?void 0:D.pockets[k.pocketNum-1];N&&((k.variety||k.plantType)&&(N.plantId=null,N.customName=k.variety||k.plantType,N.customEmoji="🌱",N.customDays=k.days||void 0),N.plantedDate=k.date||void 0,N.notes=k.notes||void 0)}P.push({id:`tower-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:_.name,model:_.model,colorId:_.colorId,tiers:L,createdAt:new Date().toISOString()})}return P}const sd={},Ex="https://accounts.google.com/gsi/client",Tx="https://www.googleapis.com/auth/drive.file",ad=(sd==null?void 0:sd.VITE_GOOGLE_CLIENT_ID)||"";let vl=null;function wx(){var s,e;return(e=(s=window.google)==null?void 0:s.accounts)!=null&&e.oauth2?Promise.resolve():vl||(vl=new Promise((t,r)=>{const o=document.createElement("script");o.src=Ex,o.async=!0,o.defer=!0,o.onload=()=>t(),o.onerror=()=>r(new Error("Failed to load Google Sign-In script.")),document.head.appendChild(o)}),vl)}async function Im(s){var t,r;await wx();const e=(r=(t=window.google)==null?void 0:t.accounts)==null?void 0:r.oauth2;if(!e)throw new Error("Google Identity Services unavailable.");return new Promise((o,l)=>{e.initTokenClient({client_id:s,scope:Tx,callback:h=>{h.error||!h.access_token?l(new Error(h.error||"Google sign-in was cancelled.")):o(h.access_token)}}).requestAccessToken({prompt:""})})}async function jl(s,e,t={}){const r=await fetch(s,{...t,headers:{Authorization:`Bearer ${e}`,"Content-Type":"application/json",...t.headers||{}}});if(!r.ok){const o=await r.text();throw new Error(`Google Sheets API error (${r.status}): ${o}`)}return r.json()}async function Ax(s,e="GreenStalk Tower Plan"){var o,l,c;const t=await jl("https://sheets.googleapis.com/v4/spreadsheets",s,{method:"POST",body:JSON.stringify({properties:{title:e},sheets:[{properties:{title:"GreenStalk Plan",gridProperties:{frozenRowCount:1}}}]})}),r=((c=(l=(o=t.sheets)==null?void 0:o[0])==null?void 0:l.properties)==null?void 0:c.sheetId)??0;return{spreadsheetId:t.spreadsheetId,sheetId:r,spreadsheetUrl:t.spreadsheetUrl}}async function ql(s,e,t,r){var c;const o=gu(r),l=((c=o[0])==null?void 0:c.length)??13;await jl(`https://sheets.googleapis.com/v4/spreadsheets/${e}/values/${encodeURIComponent("'GreenStalk Plan'!A:Z")}:clear`,s,{method:"POST",body:"{}"}),await jl(`https://sheets.googleapis.com/v4/spreadsheets/${e}/values/${encodeURIComponent("'GreenStalk Plan'!A1")}?valueInputOption=USER_ENTERED`,s,{method:"PUT",body:JSON.stringify({values:o})}),await jl(`https://sheets.googleapis.com/v4/spreadsheets/${e}:batchUpdate`,s,{method:"POST",body:JSON.stringify({requests:[{updateSheetProperties:{properties:{sheetId:t,gridProperties:{frozenRowCount:1}},fields:"gridProperties.frozenRowCount"}},{repeatCell:{range:{sheetId:t,startRowIndex:0,endRowIndex:1,startColumnIndex:0,endColumnIndex:l},cell:{userEnteredFormat:{backgroundColor:{red:.176,green:.353,blue:.235},textFormat:{foregroundColor:{red:1,green:1,blue:1},bold:!0}}},fields:"userEnteredFormat(backgroundColor,textFormat)"}},{repeatCell:{range:{sheetId:t,startRowIndex:1,endRowIndex:Math.max(2,o.length),startColumnIndex:0,endColumnIndex:l},cell:{userEnteredFormat:{backgroundColor:{red:1,green:1,blue:1},textFormat:{foregroundColor:{red:.118,green:.161,blue:.125},bold:!1}}},fields:"userEnteredFormat(backgroundColor,textFormat)"}},{autoResizeDimensions:{dimensions:{sheetId:t,dimension:"COLUMNS",startIndex:0,endIndex:l}}}]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bf="188",Cx=0,Um=1,Rx=2,Yl=1,bx=2,Ja=3,ns=0,jn=1,Fi=2,Js=0,eo=1,Fm=2,Om=3,km=4,Px=5,$s=100,Nx=101,Lx=102,Dx=103,Ix=104,Ux=200,Fx=201,Ox=202,kx=203,n0=204,i0=205,Bx=206,zx=207,Hx=208,Gx=209,Vx=210,Wx=211,Xx=212,jx=213,qx=214,Od=0,kd=1,Bd=2,ro=3,zd=4,Hd=5,Gd=6,Vd=7,r0=0,Yx=1,$x=2,rr=0,s0=1,a0=2,o0=3,l0=4,u0=5,c0=6,d0=7,f0=300,Dr=301,is=302,$l=303,Kl=304,Wd=1e3,nr=1001,Xd=1002,nn=1003,od=1004,Bm=1005,Xn=1006,Kx=1007,ea=1008,Qn=1009,h0=1010,p0=1011,so=1012,Pf=1013,Bi=1014,Si=1015,zi=1016,Nf=1017,Lf=1018,ta=1020,m0=35902,g0=35899,v0=1021,_0=1022,Oi=1023,ar=1026,er=1027,x0=1028,Df=1029,rs=1030,If=1031,Uf=1033,Zl=33776,Jl=33777,Ql=33778,eu=33779,jd=35840,qd=35841,Yd=35842,$d=35843,Kd=36196,Zd=37492,Jd=37496,Qd=37488,ef=37489,iu=37490,tf=37491,nf=37808,rf=37809,sf=37810,af=37811,of=37812,lf=37813,uf=37814,cf=37815,df=37816,ff=37817,hf=37818,pf=37819,mf=37820,gf=37821,vf=36492,_f=36494,xf=36495,yf=36283,Sf=36284,ru=36285,Mf=36286,Zx=3200,Ef=0,Jx=1,Pr="",Wn="srgb",su="srgb-linear",au="linear",It="srgb",ld=7680,Qx=519,ey=512,ty=513,ny=514,y0=515,iy=516,ry=517,S0=518,M0=519,E0=35044,zm="300 es",Mi=2e3,ao=2001;function sy(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ou(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ay(){const s=ou("canvas");return s.style.display="block",s}const Hm={};function lu(...s){const e="THREE."+s.shift();console.log(e,...s)}function T0(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ct(...s){s=T0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function At(...s){s=T0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ir(...s){const e=s.join(" ");e in Hm||(Hm[e]=!0,ct(...s))}function oy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const ly={[Od]:Od,[Bd]:Gd,[zd]:zd,[ro]:Hd,[kd]:kd,[Gd]:Bd,[Vd]:Vd,[Hd]:ro};class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gm=1234567;const to=Math.PI/180,oo=180/Math.PI;function Ur(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]).toLowerCase()}function yt(s,e,t){return Math.max(e,Math.min(t,s))}function Ff(s,e){return(s%e+e)%e}function uy(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function cy(s,e,t){return s!==e?(t-s)/(e-s):0}function no(s,e,t){return(1-t)*s+t*e}function dy(s,e,t,r){return no(s,e,1-Math.exp(-t*r))}function fy(s,e=1){return e-Math.abs(Ff(s,e*2)-e)}function hy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function py(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function my(s,e){return s+Math.floor(Math.random()*(e-s+1))}function gy(s,e){return s+Math.random()*(e-s)}function vy(s){return s*(.5-Math.random())}function _y(s){s!==void 0&&(Gm=s);let e=Gm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xy(s){return s*to}function yy(s){return s*oo}function Sy(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function My(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function uu(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ey(s,e,t,r,o){const l=Math.cos,c=Math.sin,h=l(t/2),f=c(t/2),p=l((e+r)/2),v=c((e+r)/2),S=l((e-r)/2),g=c((e-r)/2),M=l((r-e)/2),E=c((r-e)/2);switch(o){case"XYX":s.set(h*v,f*S,f*g,h*p);break;case"YZY":s.set(f*g,h*v,f*S,h*p);break;case"ZXZ":s.set(f*S,f*g,h*v,h*p);break;case"XZX":s.set(h*v,f*E,f*M,h*p);break;case"YXY":s.set(f*M,h*v,f*E,h*p);break;case"ZYZ":s.set(f*E,f*M,h*v,h*p);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function vu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Of(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=vu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function kf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=vu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Ty={DEG2RAD:to,RAD2DEG:oo,generateUUID:Ur,clamp:yt,euclideanModulo:Ff,mapLinear:uy,inverseLerp:cy,lerp:no,damp:dy,pingpong:fy,smoothstep:hy,smootherstep:py,randInt:my,randFloat:gy,randFloatSpread:vy,seededRandom:_y,degToRad:xy,radToDeg:yy,isPowerOfTwo:Sy,ceilPowerOfTwo:My,floorPowerOfTwo:uu,setQuaternionFromProperEuler:Ey,normalize:kf,denormalize:Of},Yf=class Yf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(yt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yf.prototype.isVector2=!0;let ut=Yf;class ra{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,h){let f=r[o+0],p=r[o+1],v=r[o+2],S=r[o+3],g=l[c+0],M=l[c+1],E=l[c+2],P=l[c+3];if(S!==P||f!==g||p!==M||v!==E){let _=f*g+p*M+v*E+S*P;_<0&&(g=-g,M=-M,E=-E,P=-P,_=-_);let y=1-h;if(_<.9995){const L=Math.acos(_),k=Math.sin(L);y=Math.sin(y*L)/k,h=Math.sin(h*L)/k,f=f*y+g*h,p=p*y+M*h,v=v*y+E*h,S=S*y+P*h}else{f=f*y+g*h,p=p*y+M*h,v=v*y+E*h,S=S*y+P*h;const L=1/Math.sqrt(f*f+p*p+v*v+S*S);f*=L,p*=L,v*=L,S*=L}}e[t]=f,e[t+1]=p,e[t+2]=v,e[t+3]=S}static multiplyQuaternionsFlat(e,t,r,o,l,c){const h=r[o],f=r[o+1],p=r[o+2],v=r[o+3],S=l[c],g=l[c+1],M=l[c+2],E=l[c+3];return e[t]=h*E+v*S+f*M-p*g,e[t+1]=f*E+v*g+p*S-h*M,e[t+2]=p*E+v*M+h*g-f*S,e[t+3]=v*E-h*S-f*g-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,h=Math.cos,f=Math.sin,p=h(r/2),v=h(o/2),S=h(l/2),g=f(r/2),M=f(o/2),E=f(l/2);switch(c){case"XYZ":this._x=g*v*S+p*M*E,this._y=p*M*S-g*v*E,this._z=p*v*E+g*M*S,this._w=p*v*S-g*M*E;break;case"YXZ":this._x=g*v*S+p*M*E,this._y=p*M*S-g*v*E,this._z=p*v*E-g*M*S,this._w=p*v*S+g*M*E;break;case"ZXY":this._x=g*v*S-p*M*E,this._y=p*M*S+g*v*E,this._z=p*v*E+g*M*S,this._w=p*v*S-g*M*E;break;case"ZYX":this._x=g*v*S-p*M*E,this._y=p*M*S+g*v*E,this._z=p*v*E-g*M*S,this._w=p*v*S+g*M*E;break;case"YZX":this._x=g*v*S+p*M*E,this._y=p*M*S+g*v*E,this._z=p*v*E-g*M*S,this._w=p*v*S-g*M*E;break;case"XZY":this._x=g*v*S-p*M*E,this._y=p*M*S-g*v*E,this._z=p*v*E+g*M*S,this._w=p*v*S+g*M*E;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],h=t[5],f=t[9],p=t[2],v=t[6],S=t[10],g=r+h+S;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(v-f)*M,this._y=(l-p)*M,this._z=(c-o)*M}else if(r>h&&r>S){const M=2*Math.sqrt(1+r-h-S);this._w=(v-f)/M,this._x=.25*M,this._y=(o+c)/M,this._z=(l+p)/M}else if(h>S){const M=2*Math.sqrt(1+h-r-S);this._w=(l-p)/M,this._x=(o+c)/M,this._y=.25*M,this._z=(f+v)/M}else{const M=2*Math.sqrt(1+S-r-h);this._w=(c-o)/M,this._x=(l+p)/M,this._y=(f+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,h=t._x,f=t._y,p=t._z,v=t._w;return this._x=r*v+c*h+o*p-l*f,this._y=o*v+c*f+l*h-r*p,this._z=l*v+c*p+r*f-o*h,this._w=c*v-r*h-o*f-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,c=e._w,h=this.dot(e);h<0&&(r=-r,o=-o,l=-l,c=-c,h=-h);let f=1-t;if(h<.9995){const p=Math.acos(h),v=Math.sin(p);f=Math.sin(f*p)/v,t=Math.sin(t*p)/v,this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+c*t,this._onChangeCallback()}else this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $f=class $f{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,h=e.z,f=e.w,p=2*(c*o-h*r),v=2*(h*t-l*o),S=2*(l*r-c*t);return this.x=t+f*p+c*S-h*v,this.y=r+f*v+h*p-l*S,this.z=o+f*S+l*v-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,h=t.y,f=t.z;return this.x=o*f-l*h,this.y=l*c-r*f,this.z=r*h-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ud.copy(this).projectOnVector(e),this.sub(ud)}reflect(e){return this.sub(ud.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(yt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$f.prototype.isVector3=!0;let oe=$f;const ud=new oe,Vm=new ra,Kf=class Kf{constructor(e,t,r,o,l,c,h,f,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,h,f,p)}set(e,t,r,o,l,c,h,f,p){const v=this.elements;return v[0]=e,v[1]=o,v[2]=h,v[3]=t,v[4]=l,v[5]=f,v[6]=r,v[7]=c,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],h=r[3],f=r[6],p=r[1],v=r[4],S=r[7],g=r[2],M=r[5],E=r[8],P=o[0],_=o[3],y=o[6],L=o[1],k=o[4],D=o[7],N=o[2],R=o[5],x=o[8];return l[0]=c*P+h*L+f*N,l[3]=c*_+h*k+f*R,l[6]=c*y+h*D+f*x,l[1]=p*P+v*L+S*N,l[4]=p*_+v*k+S*R,l[7]=p*y+v*D+S*x,l[2]=g*P+M*L+E*N,l[5]=g*_+M*k+E*R,l[8]=g*y+M*D+E*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],p=e[7],v=e[8];return t*c*v-t*h*p-r*l*v+r*h*f+o*l*p-o*c*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],p=e[7],v=e[8],S=v*c-h*p,g=h*f-v*l,M=p*l-c*f,E=t*S+r*g+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const P=1/E;return e[0]=S*P,e[1]=(o*p-v*r)*P,e[2]=(h*r-o*c)*P,e[3]=g*P,e[4]=(v*t-o*f)*P,e[5]=(o*l-h*t)*P,e[6]=M*P,e[7]=(r*f-p*t)*P,e[8]=(c*t-r*l)*P,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,h){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*c+p*h)+c+e,-o*p,o*f,-o*(-p*c+f*h)+h+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cd.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cd.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kf.prototype.isMatrix3=!0;let dt=Kf;const cd=new dt,Wm=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xm=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wy(){const s={enabled:!0,workingColorSpace:su,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===It&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===It&&(o.r=Qs(o.r),o.g=Qs(o.g),o.b=Qs(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Pr?au:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[su]:{primaries:e,whitePoint:r,transfer:au,toXYZ:Wm,fromXYZ:Xm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:e,whitePoint:r,transfer:It,toXYZ:Wm,fromXYZ:Xm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),s}const Et=wy();function sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ls;class Ay{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ls===void 0&&(Ls=ou("canvas")),Ls.width=e.width,Ls.height=e.height;const o=Ls.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Ls}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ou("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=sr(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(sr(t[r]/255)*255):t[r]=sr(t[r]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cy=0;class Bf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,h=o.length;c<h;c++)o[c].isDataTexture?l.push(dd(o[c].image)):l.push(dd(o[c]))}else l=dd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function dd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ay.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let Ry=0;const fd=new oe;class Dn extends as{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,r=nr,o=nr,l=Xn,c=ea,h=Oi,f=Qn,p=Dn.DEFAULT_ANISOTROPY,v=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Ur(),this.name="",this.source=new Bf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=f,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fd).x}get height(){return this.source.getSize(fd).y}get depth(){return this.source.getSize(fd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==f0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wd:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case Xd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wd:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case Xd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=f0;Dn.DEFAULT_ANISOTROPY=1;const Zf=class Zf{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=yt(e.w,-1,1);this.w=2*Math.acos(t);const r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,p=f[0],v=f[4],S=f[8],g=f[1],M=f[5],E=f[9],P=f[2],_=f[6],y=f[10];if(Math.abs(v-g)<.01&&Math.abs(S-P)<.01&&Math.abs(E-_)<.01){if(Math.abs(v+g)<.1&&Math.abs(S+P)<.1&&Math.abs(E+_)<.1&&Math.abs(p+M+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const k=(p+1)/2,D=(M+1)/2,N=(y+1)/2,R=(v+g)/4,x=(S+P)/4,A=(E+_)/4;return k>D&&k>N?k<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(k),o=R/r,l=x/r):D>N?D<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(D),r=R/o,l=A/o):N<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(N),r=x/l,o=A/l),this.set(r,o,l,t),this}let L=Math.sqrt((_-E)*(_-E)+(S-P)*(S-P)+(g-v)*(g-v));return Math.abs(L)<.001&&(L=1),this.x=(_-E)/L,this.y=(S-P)/L,this.z=(g-v)/L,this.w=Math.acos((p+M+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zf.prototype.isVector4=!0;let Xt=Zf;class by extends as{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Dn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++){const h=this.textures[l],f=h.images?h.images[0]:h.image;f.width=e,f.height=t,f.depth=r,h.isData3DTexture!==!0&&(h.isArrayTexture=f.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Bf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends by{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class w0 extends Dn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=nn,this.minFilter=nn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Py extends Dn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=nn,this.minFilter=nn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pu=class pu{constructor(e,t,r,o,l,c,h,f,p,v,S,g,M,E,P,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,h,f,p,v,S,g,M,E,P,_)}set(e,t,r,o,l,c,h,f,p,v,S,g,M,E,P,_){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=c,y[9]=h,y[13]=f,y[2]=p,y[6]=v,y[10]=S,y[14]=g,y[3]=M,y[7]=E,y[11]=P,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pu().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ds.setFromMatrixColumn(e,0).length(),l=1/Ds.setFromMatrixColumn(e,1).length(),c=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),h=Math.sin(r),f=Math.cos(o),p=Math.sin(o),v=Math.cos(l),S=Math.sin(l);if(e.order==="XYZ"){const g=c*v,M=c*S,E=h*v,P=h*S;t[0]=f*v,t[4]=-f*S,t[8]=p,t[1]=M+E*p,t[5]=g-P*p,t[9]=-h*f,t[2]=P-g*p,t[6]=E+M*p,t[10]=c*f}else if(e.order==="YXZ"){const g=f*v,M=f*S,E=p*v,P=p*S;t[0]=g+P*h,t[4]=E*h-M,t[8]=c*p,t[1]=c*S,t[5]=c*v,t[9]=-h,t[2]=M*h-E,t[6]=P+g*h,t[10]=c*f}else if(e.order==="ZXY"){const g=f*v,M=f*S,E=p*v,P=p*S;t[0]=g-P*h,t[4]=-c*S,t[8]=E+M*h,t[1]=M+E*h,t[5]=c*v,t[9]=P-g*h,t[2]=-c*p,t[6]=h,t[10]=c*f}else if(e.order==="ZYX"){const g=c*v,M=c*S,E=h*v,P=h*S;t[0]=f*v,t[4]=E*p-M,t[8]=g*p+P,t[1]=f*S,t[5]=P*p+g,t[9]=M*p-E,t[2]=-p,t[6]=h*f,t[10]=c*f}else if(e.order==="YZX"){const g=c*f,M=c*p,E=h*f,P=h*p;t[0]=f*v,t[4]=P-g*S,t[8]=E*S+M,t[1]=S,t[5]=c*v,t[9]=-h*v,t[2]=-p*v,t[6]=M*S+E,t[10]=g-P*S}else if(e.order==="XZY"){const g=c*f,M=c*p,E=h*f,P=h*p;t[0]=f*v,t[4]=-S,t[8]=p*v,t[1]=g*S+P,t[5]=c*v,t[9]=M*S-E,t[2]=E*S-M,t[6]=h*v,t[10]=P*S+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ny,e,Ly)}lookAt(e,t,r){const o=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),wr.crossVectors(r,Zn),wr.lengthSq()===0&&(Math.abs(r.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),wr.crossVectors(r,Zn)),wr.normalize(),_l.crossVectors(Zn,wr),o[0]=wr.x,o[4]=_l.x,o[8]=Zn.x,o[1]=wr.y,o[5]=_l.y,o[9]=Zn.y,o[2]=wr.z,o[6]=_l.z,o[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],h=r[4],f=r[8],p=r[12],v=r[1],S=r[5],g=r[9],M=r[13],E=r[2],P=r[6],_=r[10],y=r[14],L=r[3],k=r[7],D=r[11],N=r[15],R=o[0],x=o[4],A=o[8],W=o[12],B=o[1],q=o[5],Y=o[9],V=o[13],ne=o[2],te=o[6],de=o[10],$=o[14],K=o[3],U=o[7],G=o[11],F=o[15];return l[0]=c*R+h*B+f*ne+p*K,l[4]=c*x+h*q+f*te+p*U,l[8]=c*A+h*Y+f*de+p*G,l[12]=c*W+h*V+f*$+p*F,l[1]=v*R+S*B+g*ne+M*K,l[5]=v*x+S*q+g*te+M*U,l[9]=v*A+S*Y+g*de+M*G,l[13]=v*W+S*V+g*$+M*F,l[2]=E*R+P*B+_*ne+y*K,l[6]=E*x+P*q+_*te+y*U,l[10]=E*A+P*Y+_*de+y*G,l[14]=E*W+P*V+_*$+y*F,l[3]=L*R+k*B+D*ne+N*K,l[7]=L*x+k*q+D*te+N*U,l[11]=L*A+k*Y+D*de+N*G,l[15]=L*W+k*V+D*$+N*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],h=e[5],f=e[9],p=e[13],v=e[2],S=e[6],g=e[10],M=e[14],E=e[3],P=e[7],_=e[11],y=e[15],L=f*M-p*g,k=h*M-p*S,D=h*g-f*S,N=c*M-p*v,R=c*g-f*v,x=c*S-h*v;return t*(P*L-_*k+y*D)-r*(E*L-_*N+y*R)+o*(E*k-P*N+y*x)-l*(E*D-P*R+_*x)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],c=e[5],h=e[9],f=e[2],p=e[6],v=e[10];return t*(c*v-h*p)-r*(l*v-h*f)+o*(l*p-c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],p=e[7],v=e[8],S=e[9],g=e[10],M=e[11],E=e[12],P=e[13],_=e[14],y=e[15],L=t*h-r*c,k=t*f-o*c,D=t*p-l*c,N=r*f-o*h,R=r*p-l*h,x=o*p-l*f,A=v*P-S*E,W=v*_-g*E,B=v*y-M*E,q=S*_-g*P,Y=S*y-M*P,V=g*y-M*_,ne=L*V-k*Y+D*q+N*B-R*W+x*A;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/ne;return e[0]=(h*V-f*Y+p*q)*te,e[1]=(o*Y-r*V-l*q)*te,e[2]=(P*x-_*R+y*N)*te,e[3]=(g*R-S*x-M*N)*te,e[4]=(f*B-c*V-p*W)*te,e[5]=(t*V-o*B+l*W)*te,e[6]=(_*D-E*x-y*k)*te,e[7]=(v*x-g*D+M*k)*te,e[8]=(c*Y-h*B+p*A)*te,e[9]=(r*B-t*Y-l*A)*te,e[10]=(E*R-P*D+y*L)*te,e[11]=(S*D-v*R-M*L)*te,e[12]=(h*W-c*q-f*A)*te,e[13]=(t*q-r*W+o*A)*te,e[14]=(P*k-E*N-_*L)*te,e[15]=(v*N-S*k+g*L)*te,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,h=e.y,f=e.z,p=l*c,v=l*h;return this.set(p*c+r,p*h-o*f,p*f+o*h,0,p*h+o*f,v*h+r,v*f-o*c,0,p*f-o*h,v*f+o*c,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,h=t._z,f=t._w,p=l+l,v=c+c,S=h+h,g=l*p,M=l*v,E=l*S,P=c*v,_=c*S,y=h*S,L=f*p,k=f*v,D=f*S,N=r.x,R=r.y,x=r.z;return o[0]=(1-(P+y))*N,o[1]=(M+D)*N,o[2]=(E-k)*N,o[3]=0,o[4]=(M-D)*R,o[5]=(1-(g+y))*R,o[6]=(_+L)*R,o[7]=0,o[8]=(E+k)*x,o[9]=(_-L)*x,o[10]=(1-(g+P))*x,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let c=Ds.set(o[0],o[1],o[2]).length();const h=Ds.set(o[4],o[5],o[6]).length(),f=Ds.set(o[8],o[9],o[10]).length();l<0&&(c=-c),gi.copy(this);const p=1/c,v=1/h,S=1/f;return gi.elements[0]*=p,gi.elements[1]*=p,gi.elements[2]*=p,gi.elements[4]*=v,gi.elements[5]*=v,gi.elements[6]*=v,gi.elements[8]*=S,gi.elements[9]*=S,gi.elements[10]*=S,t.setFromRotationMatrix(gi),r.x=c,r.y=h,r.z=f,this}makePerspective(e,t,r,o,l,c,h=Mi,f=!1){const p=this.elements,v=2*l/(t-e),S=2*l/(r-o),g=(t+e)/(t-e),M=(r+o)/(r-o);let E,P;if(f)E=l/(c-l),P=c*l/(c-l);else if(h===Mi)E=-(c+l)/(c-l),P=-2*c*l/(c-l);else if(h===ao)E=-c/(c-l),P=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=S,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=P,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,c,h=Mi,f=!1){const p=this.elements,v=2/(t-e),S=2/(r-o),g=-(t+e)/(t-e),M=-(r+o)/(r-o);let E,P;if(f)E=1/(c-l),P=c/(c-l);else if(h===Mi)E=-2/(c-l),P=-(c+l)/(c-l);else if(h===ao)E=-1/(c-l),P=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=S,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=E,p[14]=P,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};pu.prototype.isMatrix4=!0;let jt=pu;const Ds=new oe,gi=new jt,Ny=new oe(0,0,0),Ly=new oe(1,1,1),wr=new oe,_l=new oe,Zn=new oe,jm=new jt,qm=new ra;class Ir{constructor(e=0,t=0,r=0,o=Ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],h=o[8],f=o[1],p=o[5],v=o[9],S=o[2],g=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-S,l),this._z=0);break;case"ZXY":this._x=Math.asin(yt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-yt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-S,l)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-v,M),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return jm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qm.setFromEuler(this),this.setFromQuaternion(qm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ir.DEFAULT_ORDER="XYZ";class zf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dy=0;const Ym=new oe,Is=new ra,$i=new jt,xl=new oe,Wa=new oe,Iy=new oe,Uy=new ra,$m=new oe(1,0,0),Km=new oe(0,1,0),Zm=new oe(0,0,1),Jm={type:"added"},Fy={type:"removed"},Us={type:"childadded",child:null},hd={type:"childremoved",child:null};let pd=!0,md=!0;class ei extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ei.DEFAULT_UP.clone();const e=new oe,t=new Ir,r=new ra,o=new oe(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new jt},normalMatrix:{value:new dt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=pd,this.matrixWorldAutoUpdate=md,this.matrixWorldNeedsUpdate=!1,this.layers=new zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis($m,e)}rotateY(e){return this.rotateOnAxis(Km,e)}rotateZ(e){return this.rotateOnAxis(Zm,e)}translateOnAxis(e,t){return Ym.copy(e).applyQuaternion(this.quaternion),this.position.add(Ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($m,e)}translateY(e){return this.translateOnAxis(Km,e)}translateZ(e){return this.translateOnAxis(Zm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?xl.copy(e):xl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Wa,xl,this.up):$i.lookAt(xl,Wa,this.up),this.quaternion.setFromRotationMatrix($i),o&&($i.extractRotation(o.matrixWorld),Is.setFromRotationMatrix($i),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jm),Us.child=e,this.dispatchEvent(Us),Us.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fy),hd.child=e,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jm),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,Iy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,Uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let p=0,v=f.length;p<v;p++){const S=f[p];l(e.shapes,S)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,p=this.material.length;f<p;f++)h.push(l(e.materials,this.material[f]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];o.animations.push(l(e.animations,f))}}if(t){const h=c(e.geometries),f=c(e.materials),p=c(e.textures),v=c(e.images),S=c(e.shapes),g=c(e.skeletons),M=c(e.animations),E=c(e.nodes);h.length>0&&(r.geometries=h),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),S.length>0&&(r.shapes=S),g.length>0&&(r.skeletons=g),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=o,r;function c(h){const f=[];for(const p in h){const v=h[p];delete v.metadata,f.push(v)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ir('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ir('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ir('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ir('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md=e}}ei.DEFAULT_UP=new oe(0,1,0);class ts extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Oy={type:"move"};class gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const h=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const P of e.hand.values()){const _=t.getJointPose(P,r),y=this._getHandJoint(p,P);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}const v=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],g=v.position.distanceTo(S.position),M=.02,E=.005;p.inputState.pinching&&g>M+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=M-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ts;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function vd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class pt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Et.workingColorSpace){return this.r=e,this.g=t,this.b=r,Et.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Et.workingColorSpace){if(e=Ff(e,1),t=yt(t,0,1),r=yt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=vd(c,l,e+1/3),this.g=vd(c,l,e),this.b=vd(c,l,e-1/3)}return Et.colorSpaceToWorking(this,o),this}setStyle(e,t=Wn){function r(l){l!==void 0&&parseFloat(l)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],h=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wn){const r=A0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return Et.workingToColorSpace(Nn.copy(this),e),Math.round(yt(Nn.r*255,0,255))*65536+Math.round(yt(Nn.g*255,0,255))*256+Math.round(yt(Nn.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Nn.copy(this),t);const r=Nn.r,o=Nn.g,l=Nn.b,c=Math.max(r,o,l),h=Math.min(r,o,l);let f,p;const v=(h+c)/2;if(h===c)f=0,p=0;else{const S=c-h;switch(p=v<=.5?S/(c+h):S/(2-c-h),c){case r:f=(o-l)/S+(o<l?6:0);break;case o:f=(l-r)/S+2;break;case l:f=(r-o)/S+4;break}f/=6}return e.h=f,e.s=p,e.l=v,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Wn){Et.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,r=Nn.g,o=Nn.b;return e!==Wn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Kr),vi.s===0&&(vi.h=Kr.h),Kr.s===0&&(Kr.h=vi.h);const r=no(vi.h,Kr.h,t),o=no(vi.s,Kr.s,t),l=no(vi.l,Kr.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new pt;pt.NAMES=A0;class ky extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new oe,Ki=new oe,_d=new oe,Zi=new oe,Fs=new oe,Os=new oe,Qm=new oe,xd=new oe,yd=new oe,Sd=new oe,Md=new Xt,Ed=new Xt,Td=new Xt;class tr{constructor(e=new oe,t=new oe,r=new oe){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),_i.subVectors(e,t),o.cross(_i);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){_i.subVectors(o,t),Ki.subVectors(r,t),_d.subVectors(e,t);const c=_i.dot(_i),h=_i.dot(Ki),f=_i.dot(_d),p=Ki.dot(Ki),v=Ki.dot(_d),S=c*p-h*h;if(S===0)return l.set(0,0,0),null;const g=1/S,M=(p*f-h*v)*g,E=(c*v-h*f)*g;return l.set(1-M-E,E,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,r,o,l,c,h,f){return this.getBarycoord(e,t,r,o,Zi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Zi.x),f.addScaledVector(c,Zi.y),f.addScaledVector(h,Zi.z),f)}static getInterpolatedAttribute(e,t,r,o,l,c){return Md.setScalar(0),Ed.setScalar(0),Td.setScalar(0),Md.fromBufferAttribute(e,t),Ed.fromBufferAttribute(e,r),Td.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(Md,l.x),c.addScaledVector(Ed,l.y),c.addScaledVector(Td,l.z),c}static isFrontFacing(e,t,r,o){return _i.subVectors(r,t),Ki.subVectors(e,t),_i.cross(Ki).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return tr.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return tr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,h;Fs.subVectors(o,r),Os.subVectors(l,r),xd.subVectors(e,r);const f=Fs.dot(xd),p=Os.dot(xd);if(f<=0&&p<=0)return t.copy(r);yd.subVectors(e,o);const v=Fs.dot(yd),S=Os.dot(yd);if(v>=0&&S<=v)return t.copy(o);const g=f*S-v*p;if(g<=0&&f>=0&&v<=0&&f-v>0)return c=f/(f-v),t.copy(r).addScaledVector(Fs,c);Sd.subVectors(e,l);const M=Fs.dot(Sd),E=Os.dot(Sd);if(E>=0&&M<=E)return t.copy(l);const P=M*p-f*E;if(P<=0&&p>=0&&E<=0)return h=p/(p-E),t.copy(r).addScaledVector(Os,h);const _=v*E-M*S;if(_<=0&&S-v>=0&&M-E>=0)return Qm.subVectors(l,o),h=(S-v)/(S-v+(M-E)),t.copy(o).addScaledVector(Qm,h);const y=1/(_+P+g);return c=P*y,h=g*y,t.copy(r).addScaledVector(Fs,c).addScaledVector(Os,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class uo{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,h=l.count;c<h;c++)e.isMesh===!0?e.getVertexPosition(c,xi):xi.fromBufferAttribute(l,c),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),yl.copy(r.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xa),Sl.subVectors(this.max,Xa),ks.subVectors(e.a,Xa),Bs.subVectors(e.b,Xa),zs.subVectors(e.c,Xa),!wd(By,ks,Bs,zs,Sl)))return!1;Ar.subVectors(Bs,ks),Cr.subVectors(zs,Bs),Zr.subVectors(ks,zs);let t=[0,-Ar.z,Ar.y,0,-Cr.z,Cr.y,0,-Zr.z,Zr.y,Ar.z,0,-Ar.x,Cr.z,0,-Cr.x,Zr.z,0,-Zr.x,-Ar.y,Ar.x,0,-Cr.y,Cr.x,0,-Zr.y,Zr.x,0];return wd(t,ks,Bs,zs,Sl)?(Ml.crossVectors(Ar,Cr),t=[Ml.x,Ml.y,Ml.z],wd(t,ks,Bs,zs,Sl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],xi=new oe,yl=new uo,ks=new oe,Bs=new oe,zs=new oe,Ar=new oe,Cr=new oe,Zr=new oe,Xa=new oe,Sl=new oe,Ml=new oe,Jr=new oe,By=[1,0,0,0,1,0,0,0,1];function wd(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){Jr.fromArray(s,l);const h=o.x*Math.abs(Jr.x)+o.y*Math.abs(Jr.y)+o.z*Math.abs(Jr.z),f=e.dot(Jr),p=t.dot(Jr),v=r.dot(Jr);if(Math.max(-Math.max(f,p,v),Math.min(f,p,v))>h)return!1}return!0}const on=new oe,El=new ut;let zy=0;class Lr extends as{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=E0,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?vu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Of(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):kf(e,this.array)}}class C0 extends Lr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class R0 extends Lr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Mn extends Lr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Hy=new uo,ja=new oe,Ad=new oe;class Hf{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Hy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);const t=ja.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ja,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Ad)),this.expandByPoint(ja.copy(e.center).sub(Ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gy=0;const oi=new jt,Cd=new ei,Hs=new oe,Jn=new uo,qa=new uo,Li=new oe,Tl=new oe,wl=new oe;class Ei extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sy(e)?R0:C0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new dt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,r){return oi.makeTranslation(e,t,r),this.applyMatrix4(oi),this}scale(e,t,r){return oi.makeScale(e,t,r),this.applyMatrix4(oi),this}lookAt(e){return Cd.lookAt(e),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Mn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new uo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Jn.setFromBufferAttribute(l),this.morphTargetsRelative?(Tl.addVectors(this.boundingBox.min,Jn.min),wl.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Tl),this.boundingBox.expandByPoint(wl)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const r=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const h=t[l];qa.setFromBufferAttribute(h),this.morphTargetsRelative?(Tl.addVectors(Jn.min,qa.min),wl.addVectors(Jn.max,qa.max),Jn.expandByPoint(Tl),Jn.expandByPoint(wl)):(Jn.expandByPoint(qa.min),Jn.expandByPoint(qa.max))}Jn.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)Li.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Li));if(t)for(let l=0,c=t.length;l<c;l++){const h=t[l],f=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)Li.fromBufferAttribute(h,p),f&&(Hs.fromBufferAttribute(e,p),Li.add(Hs)),o=Math.max(o,r.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new Lr(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const h=[],f=[],p=new Uint8Array(r.count);for(let W=0;W<r.count;W++)h[W]=new oe,f[W]=new oe;const v=new oe,S=new oe,g=new oe,M=new ut,E=new ut,P=new ut,_=new oe,y=new oe;function L(W,B,q){p[W]=p[B]=p[q]=1,v.fromBufferAttribute(r,W),S.fromBufferAttribute(r,B),g.fromBufferAttribute(r,q),M.fromBufferAttribute(l,W),E.fromBufferAttribute(l,B),P.fromBufferAttribute(l,q),S.sub(v),g.sub(v),E.sub(M),P.sub(M);const Y=1/(E.x*P.y-P.x*E.y);isFinite(Y)&&(_.copy(S).multiplyScalar(P.y).addScaledVector(g,-E.y).multiplyScalar(Y),y.copy(g).multiplyScalar(E.x).addScaledVector(S,-P.x).multiplyScalar(Y),h[W].add(_),h[B].add(_),h[q].add(_),f[W].add(y),f[B].add(y),f[q].add(y))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let W=0,B=k.length;W<B;++W){const q=k[W],Y=q.start,V=q.count;for(let ne=Y,te=Math.min(e.count,Y+V);ne<te;ne+=3)L(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const D=new oe,N=new oe,R=new oe,x=new oe;function A(W){R.fromBufferAttribute(o,W),x.copy(R);const B=h[W];D.copy(B),D.sub(R.multiplyScalar(R.dot(B))).normalize(),D.lengthSq()===0&&(Math.abs(x.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(x,D).normalize()),N.crossVectors(x,B);const Y=N.dot(f[W])<0?-1:1;c.setXYZW(W,D.x,D.y,D.z,Y)}for(let W=0,B=r.count;W<B;++W)p[W]&&A(W);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Lr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,M=r.count;g<M;g++)r.setXYZ(g,0,0,0);const o=new oe,l=new oe,c=new oe,h=new oe,f=new oe,p=new oe,v=new oe,S=new oe;if(e)for(let g=0,M=e.count;g<M;g+=3){const E=e.getX(g+0),P=e.getX(g+1),_=e.getX(g+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,P),c.fromBufferAttribute(t,_),v.subVectors(c,l),S.subVectors(o,l),v.cross(S),h.fromBufferAttribute(r,E),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,_),h.add(v),f.add(v),p.add(v),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(P,f.x,f.y,f.z),r.setXYZ(_,p.x,p.y,p.z)}else for(let g=0,M=t.count;g<M;g+=3)o.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),v.subVectors(c,l),S.subVectors(o,l),v.cross(S),r.setXYZ(g+0,v.x,v.y,v.z),r.setXYZ(g+1,v.x,v.y,v.z),r.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(h,f){const p=h.array,v=h.itemSize,S=h.normalized,g=new p.constructor(f.length*v);let M=0,E=0;for(let P=0,_=f.length;P<_;P++){h.isInterleavedBufferAttribute?M=f[P]*h.data.stride+h.offset:M=f[P]*v;for(let y=0;y<v;y++)g[E++]=p[M++]}return new Lr(g,v,S)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ei,r=this.index.array,o=this.attributes;for(const h in o){const f=o[h],p=e(f,r);t.setAttribute(h,p)}const l=this.morphAttributes;for(const h in l){const f=[],p=l[h];for(let v=0,S=p.length;v<S;v++){const g=p[v],M=e(g,r);f.push(M)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let h=0,f=c.length;h<f;h++){const p=c[h];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],v=[];for(let S=0,g=p.length;S<g;S++){const M=p[S];v.push(M.toJSON(e.data))}v.length>0&&(o[f]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const v=o[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],S=l[p];for(let g=0,M=S.length;g<M;g++)v.push(S[g].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,v=c.length;p<v;p++){const S=c[p];this.addGroup(S.start,S.count,S.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vy{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=E0,this.updateRanges=[],this.version=0,this.uuid=Ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=eg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const r=new this.array.constructor(e.arrayBuffers[t]),o=new this.constructor(r,this.stride);return o.setUsage(this.usage),o}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=eg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}}function eg(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ur()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Fn=new oe;class cu{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o,this._normalizationScale=e!==void 0?vu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){lu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new Lr(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new cu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Of(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):kf(e,this.data.array)}}const Rd=new oe,Wy=new oe,Xy=new dt;class br{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Rd.subVectors(r,t).cross(Wy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(Rd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Xy.getNormalMatrix(e),o=this.coplanarPoint(Rd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jy=0;class sa extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=eo,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=n0,this.blendDst=i0,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ld,this.stencilZFail=ld,this.stencilZPass=ld,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const h in l){const f=l[h];delete f.metadata,c.push(f)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new br().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new ut().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class b0 extends sa{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gs;const Ya=new oe,Vs=new oe,Ws=new oe,Xs=new ut,$a=new ut,P0=new jt,Al=new oe,Ka=new oe,Cl=new oe,tg=new ut,bd=new ut,ng=new ut;class qy extends ei{constructor(e=new b0){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new Ei;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Vy(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new cu(r,3,0,!1)),Gs.setAttribute("uv",new cu(r,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&At('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),P0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const c=this.center;Rl(Al.set(-.5,-.5,0),Ws,c,Vs,o,l),Rl(Ka.set(.5,-.5,0),Ws,c,Vs,o,l),Rl(Cl.set(.5,.5,0),Ws,c,Vs,o,l),tg.set(0,0),bd.set(1,0),ng.set(1,1);let h=e.ray.intersectTriangle(Al,Ka,Cl,!1,Ya);if(h===null&&(Rl(Ka.set(-.5,.5,0),Ws,c,Vs,o,l),bd.set(0,1),h=e.ray.intersectTriangle(Al,Cl,Ka,!1,Ya),h===null))return;const f=e.ray.origin.distanceTo(Ya);f<e.near||f>e.far||t.push({distance:f,point:Ya.clone(),uv:tr.getInterpolation(Ya,Al,Ka,Cl,tg,bd,ng,new ut),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Rl(s,e,t,r,o,l){Xs.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?($a.x=l*Xs.x-o*Xs.y,$a.y=o*Xs.x+l*Xs.y):$a.copy(Xs),s.copy(e),s.x+=$a.x,s.y+=$a.y,s.applyMatrix4(P0)}const Qi=new oe,Pd=new oe,bl=new oe,Pl=new oe;class N0{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Pd.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),Pl.copy(this.origin).sub(Pd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(bl),h=Pl.dot(this.direction),f=-Pl.dot(bl),p=Pl.lengthSq(),v=Math.abs(1-c*c);let S,g,M,E;if(v>0)if(S=c*f-h,g=c*h-f,E=l*v,S>=0)if(g>=-E)if(g<=E){const P=1/v;S*=P,g*=P,M=S*(S+c*g+2*h)+g*(c*S+g+2*f)+p}else g=l,S=Math.max(0,-(c*g+h)),M=-S*S+g*(g+2*f)+p;else g=-l,S=Math.max(0,-(c*g+h)),M=-S*S+g*(g+2*f)+p;else g<=-E?(S=Math.max(0,-(-c*l+h)),g=S>0?-l:Math.min(Math.max(-l,-f),l),M=-S*S+g*(g+2*f)+p):g<=E?(S=0,g=Math.min(Math.max(-l,-f),l),M=g*(g+2*f)+p):(S=Math.max(0,-(c*l+h)),g=S>0?l:Math.min(Math.max(-l,-f),l),M=-S*S+g*(g+2*f)+p);else g=c>0?-l:l,S=Math.max(0,-(c*g+h)),M=-S*S+g*(g+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(Pd).addScaledVector(bl,g),M}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const r=Qi.dot(this.direction),o=Qi.dot(Qi)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),h=r-c,f=r+c;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,h,f;const p=1/this.direction.x,v=1/this.direction.y,S=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,o=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,o=(e.min.x-g.x)*p),v>=0?(l=(e.min.y-g.y)*v,c=(e.max.y-g.y)*v):(l=(e.max.y-g.y)*v,c=(e.min.y-g.y)*v),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),S>=0?(h=(e.min.z-g.z)*S,f=(e.max.z-g.z)*S):(h=(e.max.z-g.z)*S,f=(e.min.z-g.z)*S),r>f||h>o)||((h>r||r!==r)&&(r=h),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,r,o,l){const c=this.origin,h=this.direction,f=h.x,p=h.y,v=h.z,S=e.x-c.x,g=e.y-c.y,M=e.z-c.z,E=t.x-c.x,P=t.y-c.y,_=t.z-c.z,y=r.x-c.x,L=r.y-c.y,k=r.z-c.z,D=Math.abs(f),N=Math.abs(p),R=Math.abs(v);let x,A,W,B,q,Y,V,ne,te,de,$,K;if(D>=N&&D>=R?(W=f,Y=S,te=E,K=y,f>=0?(x=p,A=v,B=g,q=M,V=P,ne=_,de=L,$=k):(x=v,A=p,B=M,q=g,V=_,ne=P,de=k,$=L)):N>=R?(W=p,Y=g,te=P,K=L,p>=0?(x=v,A=f,B=M,q=S,V=_,ne=E,de=k,$=y):(x=f,A=v,B=S,q=M,V=E,ne=_,de=y,$=k)):(W=v,Y=M,te=_,K=k,v>=0?(x=f,A=p,B=S,q=g,V=E,ne=P,de=y,$=L):(x=p,A=f,B=g,q=S,V=P,ne=E,de=L,$=y)),W===0)return null;const U=x/W,G=A/W,F=1/W,Q=B-U*Y,ce=q-G*Y,O=V-U*te,ae=ne-G*te,ve=de-U*K,Te=$-G*K,_e=ve*ae-Te*O,He=Q*Te-ce*ve,xt=O*ce-ae*Q;if(o){if(_e<0||He<0||xt<0)return null}else if((_e<0||He<0||xt<0)&&(_e>0||He>0||xt>0))return null;const tt=_e+He+xt;if(tt===0)return null;const Mt=F*(_e*Y+He*te+xt*K);return(tt>0?Mt<0:Mt>0)?null:this.at(Mt/tt,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class L0 extends sa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=r0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ig=new jt,Qr=new N0,Nl=new Hf,rg=new oe,Ll=new oe,Dl=new oe,Il=new oe,sg=new oe,ag=new oe,og=new oe,Ul=new ut,Fl=new ut,Ol=new ut,Nd=new Xt,kl=new Xt,lg=new oe,Bl=new oe;class Ln extends ei{constructor(e=new Ei,t=new L0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){const o=this.geometry,l=o.attributes[e],c=o.morphAttributes[e],h=o.morphTargetsRelative;r.fromBufferAttribute(l,t);const f=this.morphTargetInfluences;if(c&&f){kl.setScalar(0);for(let p=0,v=c.length;p<v;p++){const S=f[p];S!==0&&(Nd.fromBufferAttribute(c[p],t),h?kl.addScaledVector(Nd,S):kl.addScaledVector(Nd.sub(r),S))}r.add(kl)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Nl.copy(r.boundingSphere),Nl.applyMatrix4(l),Qr.copy(e.ray).recast(e.near),!(Nl.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(Nl,rg)===null||Qr.origin.distanceToSquared(rg)>(e.far-e.near)**2))&&(ig.copy(l).invert(),Qr.copy(e.ray).applyMatrix4(ig),!(r.boundingBox!==null&&Qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,h=l.index,f=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,S=l.attributes.normal,g=l.groups,M=l.drawRange;if(h!==null)if(Array.isArray(c))for(let E=0,P=g.length;E<P;E++){const _=g[E],y=c[_.materialIndex],L=Math.max(_.start,M.start),k=Math.min(h.count,Math.min(_.start+_.count,M.start+M.count));for(let D=L,N=k;D<N;D+=3){const R=h.getX(D),x=h.getX(D+1),A=h.getX(D+2);o=zl(this,y,e,r,p,v,S,R,x,A),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),P=Math.min(h.count,M.start+M.count);for(let _=E,y=P;_<y;_+=3){const L=h.getX(_),k=h.getX(_+1),D=h.getX(_+2);o=zl(this,c,e,r,p,v,S,L,k,D),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(c))for(let E=0,P=g.length;E<P;E++){const _=g[E],y=c[_.materialIndex],L=Math.max(_.start,M.start),k=Math.min(f.count,Math.min(_.start+_.count,M.start+M.count));for(let D=L,N=k;D<N;D+=3){const R=D,x=D+1,A=D+2;o=zl(this,y,e,r,p,v,S,R,x,A),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),P=Math.min(f.count,M.start+M.count);for(let _=E,y=P;_<y;_+=3){const L=_,k=_+1,D=_+2;o=zl(this,c,e,r,p,v,S,L,k,D),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function Yy(s,e,t,r,o,l,c,h){let f;if(e.side===jn?f=r.intersectTriangle(c,l,o,!0,h):f=r.intersectTriangle(o,l,c,e.side===ns,h),f===null)return null;Bl.copy(h),Bl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Bl);return p<t.near||p>t.far?null:{distance:p,point:Bl.clone(),object:s}}function zl(s,e,t,r,o,l,c,h,f,p){s.getVertexAttribute("position",h,Ll),s.getVertexAttribute("position",f,Dl),s.getVertexAttribute("position",p,Il);const v=Yy(s,e,t,r,Ll,Dl,Il,lg);if(v){const S=new oe;tr.getBarycoord(lg,Ll,Dl,Il,S),o&&(s.getVertexAttribute("uv",h,Ul),s.getVertexAttribute("uv",f,Fl),s.getVertexAttribute("uv",p,Ol),v.uv=new ut().addScaledVector(Ul,S.x).addScaledVector(Fl,S.y).addScaledVector(Ol,S.z)),l&&(s.getVertexAttribute("uv1",h,Ul),s.getVertexAttribute("uv1",f,Fl),s.getVertexAttribute("uv1",p,Ol),v.uv1=new ut().addScaledVector(Ul,S.x).addScaledVector(Fl,S.y).addScaledVector(Ol,S.z)),c&&(s.getVertexAttribute("normal",h,sg),s.getVertexAttribute("normal",f,ag),s.getVertexAttribute("normal",p,og),v.normal=new oe().addScaledVector(sg,S.x).addScaledVector(ag,S.y).addScaledVector(og,S.z),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const g={a:h,b:f,c:p,normal:new oe,materialIndex:0};tr.getNormal(Ll,Dl,Il,g.normal),v.face=g,v.barycoord=S}return v}class $y extends Dn{constructor(e=null,t=1,r=1,o,l,c,h,f,p=nn,v=nn,S,g){super(null,c,h,f,p,v,o,l,S,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new Hf,Ky=new ut(.5,.5),Hl=new oe;class lo{constructor(e=new br,t=new br,r=new br,o=new br,l=new br,c=new br){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(l),h[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Mi,r=!1){const o=this.planes,l=e.elements,c=l[0],h=l[1],f=l[2],p=l[3],v=l[4],S=l[5],g=l[6],M=l[7],E=l[8],P=l[9],_=l[10],y=l[11],L=l[12],k=l[13],D=l[14],N=l[15];if(o[0].setComponents(p-c,M-v,y-E,N-L).normalize(),o[1].setComponents(p+c,M+v,y+E,N+L).normalize(),o[2].setComponents(p+h,M+S,y+P,N+k).normalize(),o[3].setComponents(p-h,M-S,y-P,N-k).normalize(),r)o[4].setComponents(f,g,_,D).normalize(),o[5].setComponents(p-f,M-g,y-_,N-D).normalize();else if(o[4].setComponents(p-f,M-g,y-_,N-D).normalize(),t===Mi)o[5].setComponents(p+f,M+g,y+_,N+D).normalize();else if(t===ao)o[5].setComponents(f,g,_,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=Ky.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Hl.x=o.normal.x>0?e.max.x:e.min.x,Hl.y=o.normal.y>0?e.max.y:e.min.y,Hl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ug=new jt;class Gf{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];ug.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new lo),r[o].setFromProjectionMatrix(ug,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new lo),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Gf().copy(this)}}class D0 extends Dn{constructor(e=[],t=Dr,r,o,l,c,h,f,p,v){super(e,t,r,o,l,c,h,f,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zy extends Dn{constructor(e,t,r,o,l,c,h,f,p){super(e,t,r,o,l,c,h,f,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class na extends Dn{constructor(e,t,r=Bi,o,l,c,h=nn,f=nn,p,v=ar,S=1){if(v!==ar&&v!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:S};super(g,o,l,c,h,f,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class I0 extends na{constructor(e,t=Bi,r=Dr,o,l,c=nn,h=nn,f,p=ar){const v={width:e,height:e,depth:1},S=[v,v,v,v,v,v];super(e,e,t,r,o,l,c,h,f,p),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class U0 extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class co extends Ei{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const h=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const f=[],p=[],v=[],S=[];let g=0,M=0;E("z","y","x",-1,-1,r,t,e,c,l,0),E("z","y","x",1,-1,r,t,-e,c,l,1),E("x","z","y",1,1,e,r,t,o,c,2),E("x","z","y",1,-1,e,r,-t,o,c,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new Mn(p,3)),this.setAttribute("normal",new Mn(v,3)),this.setAttribute("uv",new Mn(S,2));function E(P,_,y,L,k,D,N,R,x,A,W){const B=D/x,q=N/A,Y=D/2,V=N/2,ne=R/2,te=x+1,de=A+1;let $=0,K=0;const U=new oe;for(let G=0;G<de;G++){const F=G*q-V;for(let Q=0;Q<te;Q++){const ce=Q*B-Y;U[P]=ce*L,U[_]=F*k,U[y]=ne,p.push(U.x,U.y,U.z),U[P]=0,U[_]=0,U[y]=R>0?1:-1,v.push(U.x,U.y,U.z),S.push(Q/x),S.push(1-G/A),$+=1}}for(let G=0;G<A;G++)for(let F=0;F<x;F++){const Q=g+F+te*G,ce=g+F+te*(G+1),O=g+(F+1)+te*(G+1),ae=g+(F+1)+te*G;f.push(Q,ce,ae),f.push(ce,O,ae),K+=6}h.addGroup(M,K,W),M+=K,g+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Vf extends Ei{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],c=[],h=[],f=[],p=new oe,v=new ut;c.push(0,0,0),h.push(0,0,1),f.push(.5,.5);for(let S=0,g=3;S<=t;S++,g+=3){const M=r+S/t*o;p.x=e*Math.cos(M),p.y=e*Math.sin(M),c.push(p.x,p.y,p.z),h.push(0,0,1),v.x=(c[g]/e+1)/2,v.y=(c[g+1]/e+1)/2,f.push(v.x,v.y)}for(let S=1;S<=t;S++)l.push(S,S+1,0);this.setIndex(l),this.setAttribute("position",new Mn(c,3)),this.setAttribute("normal",new Mn(h,3)),this.setAttribute("uv",new Mn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Nr extends Ei{constructor(e=1,t=1,r=1,o=32,l=1,c=!1,h=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:f};const p=this;o=Math.floor(o),l=Math.floor(l);const v=[],S=[],g=[],M=[];let E=0;const P=[],_=r/2;let y=0;L(),c===!1&&(e>0&&k(!0),t>0&&k(!1)),this.setIndex(v),this.setAttribute("position",new Mn(S,3)),this.setAttribute("normal",new Mn(g,3)),this.setAttribute("uv",new Mn(M,2));function L(){const D=new oe,N=new oe;let R=0;const x=(t-e)/r;for(let A=0;A<=l;A++){const W=[],B=A/l,q=B*(t-e)+e;for(let Y=0;Y<=o;Y++){const V=Y/o,ne=V*f+h,te=Math.sin(ne),de=Math.cos(ne);N.x=q*te,N.y=-B*r+_,N.z=q*de,S.push(N.x,N.y,N.z),D.set(te,x,de).normalize(),g.push(D.x,D.y,D.z),M.push(V,1-B),W.push(E++)}P.push(W)}for(let A=0;A<o;A++)for(let W=0;W<l;W++){const B=P[W][A],q=P[W+1][A],Y=P[W+1][A+1],V=P[W][A+1];(e>0||W!==0)&&(v.push(B,q,V),R+=3),(t>0||W!==l-1)&&(v.push(q,Y,V),R+=3)}p.addGroup(y,R,0),y+=R}function k(D){const N=E,R=new ut,x=new oe;let A=0;const W=D===!0?e:t,B=D===!0?1:-1;for(let Y=1;Y<=o;Y++)S.push(0,_*B,0),g.push(0,B,0),M.push(.5,.5),E++;const q=E;for(let Y=0;Y<=o;Y++){const ne=Y/o*f+h,te=Math.cos(ne),de=Math.sin(ne);x.x=W*de,x.y=_*B,x.z=W*te,S.push(x.x,x.y,x.z),g.push(0,B,0),R.x=te*.5+.5,R.y=de*.5*B+.5,M.push(R.x,R.y),E++}for(let Y=0;Y<o;Y++){const V=N+Y,ne=q+Y;D===!0?v.push(ne,ne+1,V):v.push(ne+1,ne,V),A+=3}p.addGroup(y,A,D===!0?1:2),y+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wf extends Nr{constructor(e=1,t=1,r=32,o=1,l=!1,c=0,h=Math.PI*2){super(0,e,t,r,o,l,c,h),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:h}}static fromJSON(e){return new Wf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _u extends Ei{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,h=Math.floor(r),f=Math.floor(o),p=h+1,v=f+1,S=e/h,g=t/f,M=[],E=[],P=[],_=[];for(let y=0;y<v;y++){const L=y*g-c;for(let k=0;k<p;k++){const D=k*S-l;E.push(D,-L,0),P.push(0,0,1),_.push(k/h),_.push(1-y/f)}}for(let y=0;y<f;y++)for(let L=0;L<h;L++){const k=L+p*y,D=L+p*(y+1),N=L+1+p*(y+1),R=L+1+p*y;M.push(k,D,R),M.push(D,N,R)}this.setIndex(M),this.setAttribute("position",new Mn(E,3)),this.setAttribute("normal",new Mn(P,3)),this.setAttribute("uv",new Mn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _u(e.width,e.height,e.widthSegments,e.heightSegments)}}class du extends Ei{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2,c=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l,thetaStart:c,thetaLength:h},r=Math.floor(r),o=Math.floor(o);const f=[],p=[],v=[],S=[],g=new oe,M=new oe,E=new oe;for(let P=0;P<=r;P++){const _=c+P/r*h;for(let y=0;y<=o;y++){const L=y/o*l;M.x=(e+t*Math.cos(_))*Math.cos(L),M.y=(e+t*Math.cos(_))*Math.sin(L),M.z=t*Math.sin(_),p.push(M.x,M.y,M.z),g.x=e*Math.cos(L),g.y=e*Math.sin(L),E.subVectors(M,g).normalize(),v.push(E.x,E.y,E.z),S.push(y/o),S.push(P/r)}}for(let P=1;P<=r;P++)for(let _=1;_<=o;_++){const y=(o+1)*P+_-1,L=(o+1)*(P-1)+_-1,k=(o+1)*(P-1)+_,D=(o+1)*P+_;f.push(y,L,D),f.push(L,k,D)}this.setIndex(f),this.setAttribute("position",new Mn(p,3)),this.setAttribute("normal",new Mn(v,3)),this.setAttribute("uv",new Mn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new du(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ia(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(cg(o))o.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(cg(o[0])){const l=[];for(let c=0,h=o.length;c<h;c++)l[c]=o[c].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function On(s){const e={};for(let t=0;t<s.length;t++){const r=ia(s[t]);for(const o in r)e[o]=r[o]}return e}function cg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function F0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const Qy={clone:ia,merge:On};var eS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends sa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eS,this.fragmentShader=tS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=Jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new pt().setHex(o.value);break;case"v2":this.uniforms[r].value=new ut().fromArray(o.value);break;case"v3":this.uniforms[r].value=new oe().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Xt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new dt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new jt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class nS extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class js extends sa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ef,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class iS extends sa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rS extends sa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class O0 extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ld=new jt,dg=new oe,fg=new oe;class sS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;dg.setFromMatrixPosition(e.matrixWorld),t.position.copy(dg),fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){Ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Ld,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,c=o?o.z/l.x:1,h=o?o.w/l.y:1,f=o?o.x/l.x:0,p=o?o.y/l.y:0;e.coordinateSystem===ao||e.reversedDepth?t.set(.5*c,0,0,.5*c+f,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+f,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),t.multiply(Ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gl=new oe,Vl=new ra,Di=new oe;class k0 extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gl,Vl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){const o=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Gl,Vl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Di.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Rr=new oe,hg=new ut,pg=new ut;class yi extends k0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,hg,pg),t.subVectors(pg,hg)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(to*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const f=c.fullWidth,p=c.fullHeight;l+=c.offsetX*o/f,t-=c.offsetY*r/p,o*=c.width/f,r*=c.height/p}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class B0 extends k0{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,h=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,h-=v*this.view.offsetY,f=h-v*this.view.height}this.projectionMatrix.makeOrthographic(l,c,h,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class aS extends sS{constructor(){super(new B0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mg extends O0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new aS}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class oS extends O0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const qs=-90,Ys=1;class Xf extends ei{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new yi(qs,Ys,e,t);o.layers=this.layers,this.add(o);const l=new yi(qs,Ys,e,t);l.layers=this.layers,this.add(l);const c=new yi(qs,Ys,e,t);c.layers=this.layers,this.add(c);const h=new yi(qs,Ys,e,t);h.layers=this.layers,this.add(h);const f=new yi(qs,Ys,e,t);f.layers=this.layers,this.add(f);const p=new yi(qs,Ys,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,h,f]=t;for(const p of t)this.remove(p);if(e===Mi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===ao)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,h,f,p,v]=this.children,S=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const P=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,3,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,4,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=P,e.setRenderTarget(r,5,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(S,g,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class lS extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const gg=new jt;class uS{constructor(e,t,r=0,o=1/0){this.ray=new N0(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new zf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gg),this}intersectObject(e,t=!0,r=[]){return Tf(e,this,r,t),r.sort(vg),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)Tf(e[o],this,r,t);return r.sort(vg),r}}function vg(s,e){return s.distance-e.distance}function Tf(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let c=0,h=l.length;c<h;c++)Tf(l[c],e,t,!0)}}function _g(s,e,t,r){const o=cS(r);switch(t){case v0:return s*e;case x0:return s*e/o.components*o.byteLength;case Df:return s*e/o.components*o.byteLength;case rs:return s*e*2/o.components*o.byteLength;case If:return s*e*2/o.components*o.byteLength;case _0:return s*e*3/o.components*o.byteLength;case Oi:return s*e*4/o.components*o.byteLength;case Uf:return s*e*4/o.components*o.byteLength;case Zl:case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ql:case eu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qd:case $d:return Math.max(s,16)*Math.max(e,8)/4;case jd:case Yd:return Math.max(s,8)*Math.max(e,8)/2;case Kd:case Zd:case Qd:case ef:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jd:case iu:case tf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case sf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case af:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case of:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case lf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case uf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case cf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case df:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ff:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case hf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case pf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case mf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case gf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vf:case _f:case xf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yf:case Sf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ru:case Mf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cS(s){switch(s){case Qn:case h0:return{byteLength:1,components:1};case so:case p0:case zi:return{byteLength:2,components:1};case Nf:case Lf:return{byteLength:2,components:4};case Bi:case Pf:case Si:return{byteLength:4,components:1};case m0:case g0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bf}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function z0(){let s=null,e=!1,t=null,r=null;function o(l,c){r=s.requestAnimationFrame(o),t(l,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function dS(s){const e=new WeakMap;function t(f,p){const v=f.array,S=f.usage,g=v.byteLength,M=s.createBuffer();s.bindBuffer(p,M),s.bufferData(p,v,S),f.onUploadCallback();let E;if(v instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)E=s.HALF_FLOAT;else if(v instanceof Uint16Array)E=s.UNSIGNED_SHORT;else if(v instanceof Int16Array)E=s.SHORT;else if(v instanceof Uint32Array)E=s.UNSIGNED_INT;else if(v instanceof Int32Array)E=s.INT;else if(v instanceof Int8Array)E=s.BYTE;else if(v instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:M,type:E,bytesPerElement:v.BYTES_PER_ELEMENT,version:f.version,size:g}}function r(f,p,v){const S=p.array,g=p.updateRanges;if(s.bindBuffer(v,f),g.length===0)s.bufferSubData(v,0,S);else{g.sort(o);let M=0;for(let E=1;E<g.length;E++){const P=g[M],_=g[E];_.start<=P.start+P.count+1?P.count=Math.max(P.count,_.start+_.count-P.start):(++M,g[M]=_)}g.length=M+1;for(let E=0,P=g.length;E<P;E++){const _=g[E];s.bufferSubData(v,_.start*S.BYTES_PER_ELEMENT,S,_.start,_.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(f,p){return f.start-p.start}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function h(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const S=e.get(f);(!S||S.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const v=e.get(f);if(v===void 0)e.set(f,t(f,p));else if(v.version<f.version){if(v.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(v.buffer,f,p),v.version=f.version}}return{get:l,remove:c,update:h}}var fS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hS=`#ifdef USE_ALPHAHASH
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
#endif`,pS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_S=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yS=`#ifdef USE_BATCHING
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
#endif`,SS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,MS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ES=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,TS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wS=`#ifdef USE_IRIDESCENCE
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
#endif`,AS=`#ifdef USE_BUMPMAP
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
#endif`,CS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,PS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,DS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,IS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,US=`#define PI 3.141592653589793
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
} // validated`,FS=`vec3 transformedNormal = objectNormal;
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
#endif`,OS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HS="gl_FragColor = linearToOutputTexel( gl_FragColor );",GS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VS=`#ifdef USE_ENVMAP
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
#endif`,WS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,XS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qS=`#ifdef USE_ENVMAP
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
#endif`,YS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$S=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,QS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,iM=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lM=`PhysicalMaterial material;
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
#endif`,uM=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,cM=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,fM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,pM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_M=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,SM=`#if defined( USE_POINTS_UV )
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
#endif`,MM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,EM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wM=`#if defined( USE_MORPHCOLORS )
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
#endif`,AM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CM=`#ifdef USE_MORPHTARGETS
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
#endif`,RM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IM=`#ifdef USE_NORMALMAP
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
#endif`,UM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,YM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$M=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,KM=`float getShadowMask() {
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
}`,ZM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JM=`#ifdef USE_SKINNING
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
#endif`,QM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eE=`#ifdef USE_SKINNING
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
#endif`,tE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sE=`#ifdef USE_TRANSMISSION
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
#endif`,aE=`#ifdef USE_TRANSMISSION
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
#endif`,oE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fE=`uniform sampler2D t2D;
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
}`,hE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vE=`#include <common>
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
}`,_E=`#if DEPTH_PACKING == 3200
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
}`,xE=`#define DISTANCE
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
}`,yE=`#define DISTANCE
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
}`,SE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ME=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EE=`uniform float scale;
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
}`,TE=`uniform vec3 diffuse;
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
}`,wE=`#include <common>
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
}`,AE=`uniform vec3 diffuse;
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
}`,CE=`#define LAMBERT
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
}`,RE=`#define LAMBERT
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
}`,bE=`#define MATCAP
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
}`,PE=`#define MATCAP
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
}`,NE=`#define NORMAL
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
}`,LE=`#define NORMAL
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
}`,DE=`#define PHONG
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
}`,IE=`#define PHONG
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
}`,UE=`#define STANDARD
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
}`,FE=`#define STANDARD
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
}`,OE=`#define TOON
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
}`,kE=`#define TOON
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
}`,BE=`uniform float size;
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
}`,zE=`uniform vec3 diffuse;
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
}`,HE=`#include <common>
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
}`,GE=`uniform vec3 color;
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
}`,VE=`uniform float rotation;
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
}`,WE=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:fS,alphahash_pars_fragment:hS,alphamap_fragment:pS,alphamap_pars_fragment:mS,alphatest_fragment:gS,alphatest_pars_fragment:vS,aomap_fragment:_S,aomap_pars_fragment:xS,batching_pars_vertex:yS,batching_vertex:SS,begin_vertex:MS,beginnormal_vertex:ES,bsdfs:TS,iridescence_fragment:wS,bumpmap_pars_fragment:AS,clipping_planes_fragment:CS,clipping_planes_pars_fragment:RS,clipping_planes_pars_vertex:bS,clipping_planes_vertex:PS,color_fragment:NS,color_pars_fragment:LS,color_pars_vertex:DS,color_vertex:IS,common:US,defaultnormal_vertex:FS,displacementmap_pars_vertex:OS,displacementmap_vertex:kS,emissivemap_fragment:BS,emissivemap_pars_fragment:zS,colorspace_fragment:HS,colorspace_pars_fragment:GS,envmap_fragment:VS,envmap_common_pars_fragment:WS,envmap_pars_fragment:XS,envmap_pars_vertex:jS,envmap_physical_pars_fragment:iM,envmap_vertex:qS,fog_vertex:YS,fog_pars_vertex:$S,fog_fragment:KS,fog_pars_fragment:ZS,gradientmap_pars_fragment:JS,lightmap_pars_fragment:QS,lights_lambert_fragment:eM,lights_lambert_pars_fragment:tM,lights_pars_begin:nM,lights_toon_fragment:rM,lights_toon_pars_fragment:sM,lights_phong_fragment:aM,lights_phong_pars_fragment:oM,lights_physical_fragment:lM,lights_physical_pars_fragment:uM,lights_fragment_begin:cM,lights_fragment_maps:dM,lights_fragment_end:fM,lightprobes_pars_fragment:hM,logdepthbuf_fragment:pM,logdepthbuf_pars_fragment:mM,logdepthbuf_pars_vertex:gM,logdepthbuf_vertex:vM,map_fragment:_M,map_pars_fragment:xM,map_particle_fragment:yM,map_particle_pars_fragment:SM,metalnessmap_fragment:MM,metalnessmap_pars_fragment:EM,morphinstance_vertex:TM,morphcolor_vertex:wM,morphnormal_vertex:AM,morphtarget_pars_vertex:CM,morphtarget_vertex:RM,normal_fragment_begin:bM,normal_fragment_maps:PM,normal_pars_fragment:NM,normal_pars_vertex:LM,normal_vertex:DM,normalmap_pars_fragment:IM,clearcoat_normal_fragment_begin:UM,clearcoat_normal_fragment_maps:FM,clearcoat_pars_fragment:OM,iridescence_pars_fragment:kM,opaque_fragment:BM,packing:zM,premultiplied_alpha_fragment:HM,project_vertex:GM,dithering_fragment:VM,dithering_pars_fragment:WM,roughnessmap_fragment:XM,roughnessmap_pars_fragment:jM,shadowmap_pars_fragment:qM,shadowmap_pars_vertex:YM,shadowmap_vertex:$M,shadowmask_pars_fragment:KM,skinbase_vertex:ZM,skinning_pars_vertex:JM,skinning_vertex:QM,skinnormal_vertex:eE,specularmap_fragment:tE,specularmap_pars_fragment:nE,tonemapping_fragment:iE,tonemapping_pars_fragment:rE,transmission_fragment:sE,transmission_pars_fragment:aE,uv_pars_fragment:oE,uv_pars_vertex:lE,uv_vertex:uE,worldpos_vertex:cE,background_vert:dE,background_frag:fE,backgroundCube_vert:hE,backgroundCube_frag:pE,cube_vert:mE,cube_frag:gE,depth_vert:vE,depth_frag:_E,distance_vert:xE,distance_frag:yE,equirect_vert:SE,equirect_frag:ME,linedashed_vert:EE,linedashed_frag:TE,meshbasic_vert:wE,meshbasic_frag:AE,meshlambert_vert:CE,meshlambert_frag:RE,meshmatcap_vert:bE,meshmatcap_frag:PE,meshnormal_vert:NE,meshnormal_frag:LE,meshphong_vert:DE,meshphong_frag:IE,meshphysical_vert:UE,meshphysical_frag:FE,meshtoon_vert:OE,meshtoon_frag:kE,points_vert:BE,points_frag:zE,shadow_vert:HE,shadow_frag:GE,sprite_vert:VE,sprite_frag:WE};class jf extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new D0(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new co(5,5,5),l=new ss({name:"CubemapFromEquirect",uniforms:ia(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:jn,blending:Js});l.uniforms.tEquirect.value=t;const c=new Ln(o,l),h=t.minFilter;return t.minFilter===ea&&(t.minFilter=Xn),new Xf(1,10,this).update(e,c),t.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}class H0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xf(1,10,null),this._boxMesh=new Ln(new co(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Dr||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=yg(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xg(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function fu(s,e,t){return new jf(s,{minFilter:ea,generateMipmaps:e,type:zi,colorSpace:su,depthBuffer:t})}function aa(s,e,t){return new ss({name:s,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:jn,blending:Js,depthTest:!1,depthWrite:!1})}function xg(s){return aa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yg(s){return aa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const XE=256,Sg=256,jE=512;class qE{constructor(e){this._cubeMapGenerator=new H0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,c=Math.min(Math.max(uu(6/l),16),XE),h=Math.min(2*c,Sg),f=2/h,p=2/c,v=Math.max(Math.sqrt(Math.max(l*l-p*p/3-f*f/6,0)),.25*p);r!==null&&r.width!==c&&(r.dispose(),r=null),r===null&&(r=fu(c,!1,!1),r.texture.minFilter=Xn);const S=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=YE());const g=this._blurMaterial.uniforms;return g.envMap.value=S.texture,g.falloff.value=-.5/(v*v),g.level.value=Math.log2(S.width/h),g.sourceSize.value=h,g.radius.value=c>16?Math.ceil(4*v/f):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Dr||e.mapping===is?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(uu(o),Sg),jE);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fu(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function YE(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ze={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ui={basic:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:On([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:On([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new pt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:On([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:On([ze.points,ze.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:On([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:On([ze.common,ze.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:On([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:On([ze.sprite,ze.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:On([ze.common,ze.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:On([ze.lights,ze.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ui.physical={uniforms:On([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const Wl={r:0,b:0,g:0},$E=new jt,G0=new dt;G0.set(-1,0,0,0,1,0,0,0,1);function KE(s,e,t,r,o,l){const c=new pt(0);let h=o===!0?0:1,f,p,v=null,S=0,g=null,M=new WeakMap,E=null;function P(N){let R=N.isScene===!0?N.background:null;if(R&&R.isTexture){const x=R.mapping;(x===Dr||x===is||x===$l||x===Kl)&&N.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=_(N):R=e.get(R)}return R}function _(N){const R=N.background;let x=M.get(N);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},M.set(N,x));const A=N.backgroundBlurriness;if(x.texture!==R||x.version!==R.pmremVersion||x.blurriness!==A){const W=R.image;if(!(W&&(R.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;E===null&&(E=new qE(s)),x.renderTarget=E.fromTexture(R,A,x.renderTarget),x.texture!==R&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),R.addEventListener("dispose",x.onTextureDispose),x.texture=R),x.version=R.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function y(N){let R=!1;const x=P(N);x===null?k(c,h):x&&x.isColor&&(k(x,1),R=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,l):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function L(N,R){const x=P(R);x&&x.isCubeTexture?(p===void 0&&(p=new Ln(new co(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:ia(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(A,W,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=x,p.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4($E.makeRotationFromEuler(R.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(G0),p.material.toneMapped=Et.getTransfer(x.colorSpace)!==It,(v!==x||S!==x.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,v=x,S=x.version,g=s.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null)):x&&x.isTexture&&(f===void 0&&(f=new Ln(new _u(2,2),new ss({name:"BackgroundMaterial",uniforms:ia(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=x,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.toneMapped=Et.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0&&x.updateMatrix(),f.material.uniforms.uvTransform.value.copy(x.matrix),(v!==x||S!==x.version||g!==s.toneMapping)&&(f.material.needsUpdate=!0,v=x,S=x.version,g=s.toneMapping),f.layers.enableAll(),N.unshift(f,f.geometry,f.material,0,0,null))}function k(N,R){N.getRGB(Wl,F0(s)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,R,l)}function D(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),M=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return c},setClearColor:function(N,R=1){c.set(N),h=R,k(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,k(c,h)},render:y,addToRenderList:L,dispose:D}}function ZE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=g(null);let l=o,c=!1;function h(q,Y,V,ne,te){let de=!1;const $=S(q,ne,V,Y);l!==$&&(l=$,p(l.object)),de=M(q,ne,V,te),de&&E(q,ne,V,te),te!==null&&e.update(te,s.ELEMENT_ARRAY_BUFFER),(de||c)&&(c=!1,D(q,Y,V,ne),te!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function f(){return s.createVertexArray()}function p(q){return s.bindVertexArray(q)}function v(q){return s.deleteVertexArray(q)}function S(q,Y,V,ne){const te=ne.wireframe===!0;let de=r[Y.id];de===void 0&&(de={},r[Y.id]=de);const $=q.isInstancedMesh===!0?q.id:0;let K=de[$];K===void 0&&(K={},de[$]=K);let U=K[V.id];U===void 0&&(U={},K[V.id]=U);let G=U[te];return G===void 0&&(G=g(f()),U[te]=G),G}function g(q){const Y=[],V=[],ne=[];for(let te=0;te<t;te++)Y[te]=0,V[te]=0,ne[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:V,attributeDivisors:ne,object:q,attributes:{},index:null}}function M(q,Y,V,ne){const te=l.attributes,de=Y.attributes;let $=0;const K=V.getAttributes();for(const U in K)if(K[U].location>=0){const F=te[U];let Q=de[U];if(Q===void 0&&(U==="instanceMatrix"&&q.instanceMatrix&&(Q=q.instanceMatrix),U==="instanceColor"&&q.instanceColor&&(Q=q.instanceColor)),F===void 0||F.attribute!==Q||Q&&F.data!==Q.data)return!0;$++}return l.attributesNum!==$||l.index!==ne}function E(q,Y,V,ne){const te={},de=Y.attributes;let $=0;const K=V.getAttributes();for(const U in K)if(K[U].location>=0){let F=de[U];F===void 0&&(U==="instanceMatrix"&&q.instanceMatrix&&(F=q.instanceMatrix),U==="instanceColor"&&q.instanceColor&&(F=q.instanceColor));const Q={};Q.attribute=F,F&&F.data&&(Q.data=F.data),te[U]=Q,$++}l.attributes=te,l.attributesNum=$,l.index=ne}function P(){const q=l.newAttributes;for(let Y=0,V=q.length;Y<V;Y++)q[Y]=0}function _(q){y(q,0)}function y(q,Y){const V=l.newAttributes,ne=l.enabledAttributes,te=l.attributeDivisors;V[q]=1,ne[q]===0&&(s.enableVertexAttribArray(q),ne[q]=1),te[q]!==Y&&(s.vertexAttribDivisor(q,Y),te[q]=Y)}function L(){const q=l.newAttributes,Y=l.enabledAttributes;for(let V=0,ne=Y.length;V<ne;V++)Y[V]!==q[V]&&(s.disableVertexAttribArray(V),Y[V]=0)}function k(q,Y,V,ne,te,de,$){$===!0?s.vertexAttribIPointer(q,Y,V,te,de):s.vertexAttribPointer(q,Y,V,ne,te,de)}function D(q,Y,V,ne){P();const te=ne.attributes,de=V.getAttributes(),$=Y.defaultAttributeValues;for(const K in de){const U=de[K];if(U.location>=0){let G=te[K];if(G===void 0&&(K==="instanceMatrix"&&q.instanceMatrix&&(G=q.instanceMatrix),K==="instanceColor"&&q.instanceColor&&(G=q.instanceColor)),G!==void 0){const F=G.normalized,Q=G.itemSize,ce=e.get(G);if(ce===void 0)continue;const O=ce.buffer,ae=ce.type,ve=ce.bytesPerElement,Te=ae===s.INT||ae===s.UNSIGNED_INT||G.gpuType===Pf;if(G.isInterleavedBufferAttribute){const _e=G.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,xt=G.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let tt=0;tt<U.locationSize;tt++)y(U.location+tt,_e.meshPerAttribute);q.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let tt=0;tt<U.locationSize;tt++)_(U.location+tt);s.bindBuffer(s.ARRAY_BUFFER,O);for(let tt=0;tt<U.locationSize;tt++)k(U.location+tt,Q/U.locationSize,ae,F,He*ve,(xt+Q/U.locationSize*tt)*ve,Te)}else{if(G.isInstancedBufferAttribute){for(let _e=0;_e<U.locationSize;_e++)y(U.location+_e,G.meshPerAttribute);q.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let _e=0;_e<U.locationSize;_e++)_(U.location+_e);s.bindBuffer(s.ARRAY_BUFFER,O);for(let _e=0;_e<U.locationSize;_e++)k(U.location+_e,Q/U.locationSize,ae,F,Q*ve,Q/U.locationSize*_e*ve,Te)}}else if($!==void 0){const F=$[K];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(U.location,F);break;case 3:s.vertexAttrib3fv(U.location,F);break;case 4:s.vertexAttrib4fv(U.location,F);break;default:s.vertexAttrib1fv(U.location,F)}}}}L()}function N(){W();for(const q in r){const Y=r[q];for(const V in Y){const ne=Y[V];for(const te in ne){const de=ne[te];for(const $ in de)v(de[$].object),delete de[$];delete ne[te]}}delete r[q]}}function R(q){if(r[q.id]===void 0)return;const Y=r[q.id];for(const V in Y){const ne=Y[V];for(const te in ne){const de=ne[te];for(const $ in de)v(de[$].object),delete de[$];delete ne[te]}}delete r[q.id]}function x(q){for(const Y in r){const V=r[Y];for(const ne in V){const te=V[ne];if(te[q.id]===void 0)continue;const de=te[q.id];for(const $ in de)v(de[$].object),delete de[$];delete te[q.id]}}}function A(q){for(const Y in r){const V=r[Y],ne=q.isInstancedMesh===!0?q.id:0,te=V[ne];if(te!==void 0){for(const de in te){const $=te[de];for(const K in $)v($[K].object),delete $[K];delete te[de]}delete V[ne],Object.keys(V).length===0&&delete r[Y]}}}function W(){B(),c=!0,l!==o&&(l=o,p(l.object))}function B(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:W,resetDefaultState:B,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:P,enableAttribute:_,disableUnusedAttributes:L}}function JE(s,e,t){let r;function o(f){r=f}function l(f,p){s.drawArrays(r,f,p),t.update(p,r,1)}function c(f,p,v){v!==0&&(s.drawArraysInstanced(r,f,p,v),t.update(p,r,v))}function h(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,p,0,v);let g=0;for(let M=0;M<v;M++)g+=p[M];t.update(g,r,1)}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function QE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(x){return!(x!==Oi&&r.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(x){const A=x===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Qn&&x!==Si&&!A&&r.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function f(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=f(p);v!==p&&(ct("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),k=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=s.getParameter(s.MAX_SAMPLES),R=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:E,maxTextureSize:P,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:L,maxVaryings:k,maxFragmentUniforms:D,maxSamples:N,samples:R}}function eT(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new br,h=new dt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(S,g){const M=S.length!==0||g||r!==0||o;return o=g,r=S.length,M},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(S,g){t=v(S,g,0)},this.setState=function(S,g,M){const E=S.clippingPlanes,P=S.clipIntersection,_=S.clipShadows,y=s.get(S);if(!o||E===null||E.length===0||l&&!_)l?v(null):p();else{const L=l?0:r,k=L*4;let D=y.clippingState||null;f.value=D,D=v(E,g,k,M);for(let N=0;N!==k;++N)D[N]=t[N];y.clippingState=D,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=L}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(S,g,M,E){const P=S!==null?S.length:0;let _=null;if(P!==0){if(_=f.value,E!==!0||_===null){const y=M+P*4,L=g.matrixWorldInverse;h.getNormalMatrix(L),(_===null||_.length<y)&&(_=new Float32Array(y));for(let k=0,D=M;k!==P;++k,D+=4)c.copy(S[k]).applyMatrix4(L,h),c.normal.toArray(_,D),_[D+3]=c.constant}f.value=_,f.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,_}}const Mg=256,tT=3,nT=20,V0=256,W0=16,iT=3,rT=new oe,sT=new pt;class hu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new H0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:c=256,position:h=rT}=l,f=this._renderer;this._setSize(c);const p=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);const S=f.autoClear,g=f.autoClearColor,M=f.autoClearDepth,E=f.autoClearStencil,P=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,P===null&&(e.background=f.getClearColor(sT));const _=new Xf(r,o,v);return _.position.copy(h),_.update(f,e),f.autoClear=S,f.autoClearColor=g,f.autoClearDepth=M,f.autoClearStencil=E,e.background=P,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mg,uu(e))}_fromTexture(e,t){e.mapping===Dr||e.mapping===is?this._setSize(e.image.length===0?Mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=fu(e,!1,!1),r=Math.log2(e)-tT;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=fu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aT(),this._integrationMaterial=oT());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/W0);for(let c=0;c<=r;c++){const h=hu.lodToRoughness(c,r);if(c>r-iT)l.roughness.value=h,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{const f=h>0?Math.log2(t)+.5*Math.log2(6/(V0*Math.pow(h,4)))+.5:0;o.roughness.value=h,o.lodBias.value=f,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lT());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,r),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,r)}}function aT(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${V0}u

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
	`)}function oT(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function lT(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nT}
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
	`)}function uT(s){let e=new WeakMap,t=new WeakMap,r=null;function o(g,M=!1){return g==null?null:M?c(g):l(g)}function l(g){if(g&&g.isTexture){const M=g.mapping;if(M===$l||M===Kl)if(e.has(g)){const E=e.get(g).texture;return h(E,g.mapping)}else{const E=g.image;if(E&&E.height>0){const P=new jf(E.height);return P.fromEquirectangularTexture(s,g),e.set(g,P),g.addEventListener("dispose",p),h(P.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const M=g.mapping,E=M===$l||M===Kl,P=M===Dr||M===is;if(E||P){let _=t.get(g);const y=_!==void 0?_.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return r===null&&(r=new hu(s)),_=E?r.fromEquirectangular(g,_):r.fromCubemap(g,_),_.texture.pmremVersion=g.pmremVersion,t.set(g,_),_.texture;if(_!==void 0)return _.texture;{const L=g.image;return E&&L&&L.height>0||P&&L&&f(L)?(r===null&&(r=new hu(s)),_=E?r.fromEquirectangular(g):r.fromCubemap(g),_.texture.pmremVersion=g.pmremVersion,t.set(g,_),g.addEventListener("dispose",v),_.texture):null}}}return g}function h(g,M){return M===$l?g.mapping=Dr:M===Kl&&(g.mapping=is),g}function f(g){let M=0;const E=6;for(let P=0;P<E;P++)g[P]!==void 0&&M++;return M===E}function p(g){const M=g.target;M.removeEventListener("dispose",p);const E=e.get(M);E!==void 0&&(e.delete(M),E.dispose())}function v(g){const M=g.target;M.removeEventListener("dispose",v);const E=t.get(M);E!==void 0&&(t.delete(M),E.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:S}}function cT(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&ir("WebGLRenderer: "+r+" extension not supported."),o}}}function dT(s,e,t,r){const o={},l=new WeakMap,c=new FinalizationRegistry(E=>delete o[E]);function h(E){f(E.target)}function f(E){E.index!==null&&e.remove(E.index);for(const _ in E.attributes)e.remove(E.attributes[_]);E.removeEventListener("dispose",h),delete o[E.id],c.unregister(E);const P=l.get(E);P&&(e.remove(P),l.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function p(E,P){return o[P.id]!==void 0||(P.addEventListener("dispose",h),o[P.id]=new WeakRef(P),c.register(P,P.id,P),t.memory.geometries++),P}function v(E){const P=E.attributes;for(const _ in P)e.update(P[_],s.ARRAY_BUFFER)}function S(E){const P=E.index,_=E.attributes.position;let y=0;if(_===void 0)return;const L=P!==null?P.count:_.count-1,k=_.count>=65535?R0:C0,D=new k(Math.ceil(L/3)*6,1),N=D.array;if(P!==null){const x=P.array;y=P.version;for(let A=0,W=0;A<L;A+=3){const B=x[A+0],q=x[A+1],Y=x[A+2];N[W++]=B,N[W++]=q,N[W++]=q,N[W++]=Y,N[W++]=Y,N[W++]=B}}else{y=_.version;for(let x=0,A=0;x<L;x+=3){const W=x+0,B=x+1,q=x+2;N[A++]=W,N[A++]=B,N[A++]=B,N[A++]=q,N[A++]=q,N[A++]=W}}D.version=y;const R=l.get(E);R&&e.remove(R),l.set(E,D)}function g(E){const P=l.get(E);if(P){const _=E.index;_!==null&&P.version<_.version&&S(E)}else S(E);return l.get(E)}function M(){for(const E in o){const P=o[E].deref();P!==void 0&&f(P)}}return{get:p,update:v,getWireframeAttribute:g,dispose:M}}function fT(s,e,t){let r;function o(S){r=S}let l,c;function h(S){l=S.type,c=S.bytesPerElement}function f(S,g){s.drawElements(r,g,l,S*c),t.update(g,r,1)}function p(S,g,M){M!==0&&(s.drawElementsInstanced(r,g,l,S*c,M),t.update(g,r,M))}function v(S,g,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,S,0,M);let P=0;for(let _=0;_<M;_++)P+=g[_];t.update(P,r,1)}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=p,this.renderMultiDraw=v}function hT(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,h){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:At("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function pT(s,e,t){const r=new WeakMap,o=new Xt;function l(c,h,f){const p=c.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,S=v!==void 0?v.length:0;let g=r.get(h);if(g===void 0||g.count!==S){let B=function(){A.dispose(),r.delete(h),h.removeEventListener("dispose",B)};var M=B;g!==void 0&&g.texture.dispose();const E=h.morphAttributes.position!==void 0,P=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],k=h.morphAttributes.color||[];let D=0;E===!0&&(D=1),P===!0&&(D=2),_===!0&&(D=3);let N=h.attributes.position.count*D,R=1;N>e.maxTextureSize&&(R=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const x=new Float32Array(N*R*4*S),A=new w0(x,N,R,S);A.type=Si,A.needsUpdate=!0;const W=D*4;for(let q=0;q<S;q++){const Y=y[q],V=L[q],ne=k[q],te=N*R*4*q;for(let de=0;de<Y.count;de++){const $=de*W;E===!0&&(o.fromBufferAttribute(Y,de),x[te+$+0]=o.x,x[te+$+1]=o.y,x[te+$+2]=o.z,x[te+$+3]=0),P===!0&&(o.fromBufferAttribute(V,de),x[te+$+4]=o.x,x[te+$+5]=o.y,x[te+$+6]=o.z,x[te+$+7]=0),_===!0&&(o.fromBufferAttribute(ne,de),x[te+$+8]=o.x,x[te+$+9]=o.y,x[te+$+10]=o.z,x[te+$+11]=ne.itemSize===4?o.w:1)}}g={count:S,texture:A,size:new ut(N,R)},r.set(h,g),h.addEventListener("dispose",B)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let _=0;_<p.length;_++)E+=p[_];const P=h.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",P),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:l}}function mT(s,e,t,r,o){let l=new WeakMap;function c(p){const v=o.render.frame,S=p.geometry,g=e.get(p,S);if(l.get(g)!==v&&(e.update(g),l.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),l.get(p)!==v&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const M=p.skeleton;l.get(M)!==v&&(M.update(),l.set(M,v))}return g}function h(){l=new WeakMap}function f(p){const v=p.target;v.removeEventListener("dispose",f),r.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:c,dispose:h}}const gT={[s0]:"LINEAR_TONE_MAPPING",[a0]:"REINHARD_TONE_MAPPING",[o0]:"CINEON_TONE_MAPPING",[l0]:"ACES_FILMIC_TONE_MAPPING",[c0]:"AGX_TONE_MAPPING",[d0]:"NEUTRAL_TONE_MAPPING",[u0]:"CUSTOM_TONE_MAPPING"};function vT(s,e,t,r,o,l){const c=new ki(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,f=null,p=null;const v=new Ei;v.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Mn([0,2,0,0,2,0],2));const S=new nS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ln(v,S),M=new B0(-1,1,1,-1,0,1);let E=null,P=null,_=!1,y,L=null,k=[],D=!1,N=performance.now();this.setSize=function(R,x){c.setSize(R,x),h!==null&&h.setSize(R,x),f!==null&&f.setSize(R,x);for(let A=0;A<k.length;A++){const W=k[A];W.setSize&&W.setSize(R,x)}},this.setEffects=function(R){k=R,D=k.length>0&&k[0].isRenderPass===!0;const x=c.width,A=c.height;k.length>0&&h===null&&(h=new ki(x,A,{type:zi,depthBuffer:!1,stencilBuffer:!1}),f=new ki(x,A,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const W=o===!0&&k.some(B=>B.needsDepthTexture===!0);W!==(c.depthTexture!==null)&&(W===!0&&p===null&&(p=new na(x,A),l===!0&&(p.format=er,p.type=ta)),c.dispose(),c.depthTexture=W?p:null,c.resolveDepthBuffer=W,c.storeMultisampledDepthBuffer=W);for(let B=0;B<k.length;B++){const q=k[B];q.setSize&&q.setSize(x,A),W&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(p)}},this.begin=function(R,x){if(_||R.toneMapping===rr&&k.length===0)return!1;if(L=x,x!==null){const A=x.width,W=x.height;(c.width!==A||c.height!==W)&&this.setSize(A,W)}return D===!1&&R.setRenderTarget(c),y=R.toneMapping,R.toneMapping=rr,!0},this.hasRenderPass=function(){return D},this.end=function(R){R.toneMapping=y,_=!0;const x=performance.now(),A=(x-N)/1e3;N=x;let W=c,B=h;for(let q=0;q<k.length;q++){const Y=k[q];Y.enabled!==!1&&(Y.render(R,B,W,A),Y.needsSwap!==!1&&(W=B,B=B===h?f:h))}if(E!==R.outputColorSpace||P!==R.toneMapping){E=R.outputColorSpace,P=R.toneMapping,S.defines={},Et.getTransfer(E)===It&&(S.defines.SRGB_TRANSFER="");const q=gT[P];q&&(S.defines[q]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=W.texture,R.setRenderTarget(L),R.render(g,M),L=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){c.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),v.dispose(),S.dispose()}}const X0=new Dn,j0=new na(1,1),q0=new I0(1),Y0=new w0,$0=new Py,K0=new D0,Eg=[],Tg=[],wg=new Float32Array(16),Ag=new Float32Array(9),Cg=new Float32Array(4);function oa(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Eg[o];if(l===void 0&&(l=new Float32Array(o),Eg[o]=l),e!==0){r.toArray(l,0);for(let c=1,h=0;c!==e;++c)h+=t,s[c].toArray(l,h)}return l}function mn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function gn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function xu(s,e){let t=Tg[e];t===void 0&&(t=new Int32Array(e),Tg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function _T(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function xT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2fv(this.addr,e),gn(t,e)}}function yT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;s.uniform3fv(this.addr,e),gn(t,e)}}function ST(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4fv(this.addr,e),gn(t,e)}}function MT(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,r))return;Cg.set(r),s.uniformMatrix2fv(this.addr,!1,Cg),gn(t,r)}}function ET(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,r))return;Ag.set(r),s.uniformMatrix3fv(this.addr,!1,Ag),gn(t,r)}}function TT(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,r))return;wg.set(r),s.uniformMatrix4fv(this.addr,!1,wg),gn(t,r)}}function wT(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function AT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2iv(this.addr,e),gn(t,e)}}function CT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3iv(this.addr,e),gn(t,e)}}function RT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4iv(this.addr,e),gn(t,e)}}function bT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function PT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2uiv(this.addr,e),gn(t,e)}}function NT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3uiv(this.addr,e),gn(t,e)}}function LT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4uiv(this.addr,e),gn(t,e)}}function yu(s){return s.version===0&&(s.compareFunction=M0,s.needsUpdate=!0),s}function DT(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=yu(j0):l=X0,t.setTexture2D(e||l,o)}function IT(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||$0,o)}function UT(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=yu(q0):l=K0,t.setTextureCube(e||l,o)}function FT(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Y0,o)}function OT(s){switch(s){case 5126:return _T;case 35664:return xT;case 35665:return yT;case 35666:return ST;case 35674:return MT;case 35675:return ET;case 35676:return TT;case 5124:case 35670:return wT;case 35667:case 35671:return AT;case 35668:case 35672:return CT;case 35669:case 35673:return RT;case 5125:return bT;case 36294:return PT;case 36295:return NT;case 36296:return LT;case 35678:case 36198:case 36298:case 36306:case 35682:return DT;case 35679:case 36299:case 36307:return IT;case 35680:case 36300:case 36308:case 36293:return UT;case 36289:case 36303:case 36311:case 36292:return FT}}function kT(s,e){s.uniform1fv(this.addr,e)}function BT(s,e){const t=oa(e,this.size,2);s.uniform2fv(this.addr,t)}function zT(s,e){const t=oa(e,this.size,3);s.uniform3fv(this.addr,t)}function HT(s,e){const t=oa(e,this.size,4);s.uniform4fv(this.addr,t)}function GT(s,e){const t=oa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function VT(s,e){const t=oa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function WT(s,e){const t=oa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function XT(s,e){s.uniform1iv(this.addr,e)}function jT(s,e){s.uniform2iv(this.addr,e)}function qT(s,e){s.uniform3iv(this.addr,e)}function YT(s,e){s.uniform4iv(this.addr,e)}function $T(s,e){s.uniform1uiv(this.addr,e)}function KT(s,e){s.uniform2uiv(this.addr,e)}function ZT(s,e){s.uniform3uiv(this.addr,e)}function JT(s,e){s.uniform4uiv(this.addr,e)}function QT(s,e,t){const r=this.cache,o=e.length,l=xu(t,o);mn(r,l)||(s.uniform1iv(this.addr,l),gn(r,l));let c;this.type===s.SAMPLER_2D_SHADOW?c=yu(j0):c=X0;for(let h=0;h!==o;++h)t.setTexture2D(e[h]||c,l[h])}function e1(s,e,t){const r=this.cache,o=e.length,l=xu(t,o);mn(r,l)||(s.uniform1iv(this.addr,l),gn(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||$0,l[c])}function t1(s,e,t){const r=this.cache,o=e.length,l=xu(t,o);mn(r,l)||(s.uniform1iv(this.addr,l),gn(r,l));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=yu(q0):c=K0;for(let h=0;h!==o;++h)t.setTextureCube(e[h]||c,l[h])}function n1(s,e,t){const r=this.cache,o=e.length,l=xu(t,o);mn(r,l)||(s.uniform1iv(this.addr,l),gn(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||Y0,l[c])}function i1(s){switch(s){case 5126:return kT;case 35664:return BT;case 35665:return zT;case 35666:return HT;case 35674:return GT;case 35675:return VT;case 35676:return WT;case 5124:case 35670:return XT;case 35667:case 35671:return jT;case 35668:case 35672:return qT;case 35669:case 35673:return YT;case 5125:return $T;case 36294:return KT;case 36295:return ZT;case 36296:return JT;case 35678:case 36198:case 36298:case 36306:case 35682:return QT;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}class r1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=OT(t.type)}}class s1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i1(t.type)}}class a1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const h=o[l];h.setValue(e,t[h.id],r)}}}const Dd=/(\w+)(\])?(\[|\.)?/g;function Rg(s,e){s.seq.push(e),s.map[e.id]=e}function o1(s,e,t){const r=s.name,o=r.length;for(Dd.lastIndex=0;;){const l=Dd.exec(r),c=Dd.lastIndex;let h=l[1];const f=l[2]==="]",p=l[3];if(f&&(h=h|0),p===void 0||p==="["&&c+2===o){Rg(t,p===void 0?new r1(h,s,e):new s1(h,s,e));break}else{let S=t.map[h];S===void 0&&(S=new a1(h),Rg(t,S)),t=S}}}class tu{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const h=e.getActiveUniform(t,c),f=e.getUniformLocation(t,h.name);o1(h,f,this)}const o=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):l.push(c);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const h=t[l],f=r[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function bg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const l1=37297;let u1=0;function c1(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const h=c+1;r.push(`${h===e?">":" "} ${h}: ${t[c]}`)}return r.join(`
`)}const Pg=new dt;function d1(s){Et._getMatrix(Pg,Et.workingColorSpace,s);const e=`mat3( ${Pg.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(s)){case au:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ng(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+c1(s.getShaderSource(e),h)}else return l}function f1(s,e){const t=d1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const h1={[s0]:"Linear",[a0]:"Reinhard",[o0]:"Cineon",[l0]:"ACESFilmic",[c0]:"AgX",[d0]:"Neutral",[u0]:"Custom"};function p1(s,e){const t=h1[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xl=new oe;function m1(){Et.getLuminanceCoefficients(Xl);const s=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function v1(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function _1(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:h}}return t}function Qa(s){return s!==""}function Lg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x1=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(s){return s.replace(x1,y1)}function y1(s,e){const t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wf(t)}const S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(s){return s.replace(S1,M1)}function M1(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Ug(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const E1={[Yl]:"SHADOWMAP_TYPE_PCF",[Ja]:"SHADOWMAP_TYPE_VSM"};function T1(s){return E1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const w1={[is]:"ENVMAP_MODE_REFRACTION"};function A1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":w1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const C1={[r0]:"ENVMAP_BLENDING_MULTIPLY",[Yx]:"ENVMAP_BLENDING_MIX",[$x]:"ENVMAP_BLENDING_ADD"};function R1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":C1[s.combine]||"ENVMAP_BLENDING_NONE"}function b1(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,h=t.fragmentShader;const f=T1(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=A1(t),S=R1(t),g=g1(t),M=v1(l),E=o.createProgram();let P,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Qa).join(`
`),P.length>0&&(P+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Qa).join(`
`),_.length>0&&(_+=`
`)):(P=[Ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),_=[Ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?vt.tonemapping_pars_fragment:"",t.toneMapping!==rr?p1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,f1("linearToOutputTexel",t.outputColorSpace),m1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),c=wf(c),c=Lg(c,t),c=Dg(c,t),h=wf(h),h=Lg(h,t),h=Dg(h,t),c=Ig(c),h=Ig(h),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,P=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,_=["#define varying in",t.glslVersion===zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const L=y+P+c,k=y+_+h,D=bg(o,o.VERTEX_SHADER,L),N=bg(o,o.FRAGMENT_SHADER,k);o.attachShader(E,D),o.attachShader(E,N),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function R(B){if(s.debug.checkShaderErrors){const q=o.getProgramInfoLog(E)||"",Y=o.getShaderInfoLog(D)||"",V=o.getShaderInfoLog(N)||"",ne=q.trim(),te=Y.trim(),de=V.trim();let $=!0,K=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,D,N);else{const U=Ng(o,D,"vertex"),G=Ng(o,N,"fragment");At("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ne+`
`+U+`
`+G)}else ne!==""?ct("WebGLProgram: Program Info Log:",ne):(te===""||de==="")&&(K=!1);K&&(B.diagnostics={runnable:$,programLog:ne,vertexShader:{log:te,prefix:P},fragmentShader:{log:de,prefix:_}})}o.deleteShader(D),o.deleteShader(N),x=new tu(o,E),A=_1(o,E)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=o.getProgramParameter(E,l1)),W},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u1++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=N,this}let P1=0;class N1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new L1(e),t.set(e,r)),r}}class L1{constructor(e){this.id=P1++,this.code=e,this.usedTimes=0}}function D1(s){return s===rs||s===iu||s===ru}function I1(s,e,t,r,o,l){const c=new zf,h=new N1,f=new Set,p=[],v=new Map,S=r.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(x){return f.add(x),x===0?"uv":`uv${x}`}function E(x,A,W,B,q,Y){const V=B.fog,ne=q.geometry,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,de=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||te,de),K=g[x.type];let U=r.precision;x.precision!==null&&(U=r.getMaxPrecision(x.precision),U!==x.precision&&ct("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));const G=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,F=G!==void 0?G.length:0;let Q=0;ne.morphAttributes.position!==void 0&&(Q=1),ne.morphAttributes.normal!==void 0&&(Q=2),ne.morphAttributes.color!==void 0&&(Q=3);let ce,O,ae,ve;if(K){const Fe=Ui[K];ce=Fe.vertexShader,O=Fe.fragmentShader}else{ce=x.vertexShader,O=x.fragmentShader;const Fe=h.getVertexShaderStage(x),ot=h.getFragmentShaderStage(x);h.update(x,Fe,ot),ae=Fe.id,ve=ot.id}const Te=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),He=q.isInstancedMesh===!0,xt=q.isBatchedMesh===!0,tt=!!x.map,Mt=!!x.matcap,Ct=!!$,ft=Ct&&$.isPMREMTexture===!0,$t=!!x.aoMap,Ot=!!x.lightMap,ln=!!x.bumpMap&&x.wireframe===!1,Nt=!!x.normalMap,vn=!!x.displacementMap,kt=!!x.emissiveMap,zt=!!x.metalnessMap,un=!!x.roughnessMap,_n=x.anisotropy>0,Z=x.clearcoat>0,sn=x.diffuseRoughness>0,mt=x.dispersion>0,bt=x.retroreflectivity>0,Pe=x.iridescence>0,Bt=x.sheen>0,Qe=x.transmission>0,nt=_n&&!!x.anisotropyMap,I=Z&&!!x.clearcoatMap,T=Z&&!!x.clearcoatNormalMap,ee=Z&&!!x.clearcoatRoughnessMap,xe=sn&&!!x.diffuseRoughnessMap,he=Pe&&!!x.iridescenceMap,we=Pe&&!!x.iridescenceThicknessMap,Ne=Bt&&!!x.sheenColorMap,ge=Bt&&!!x.sheenRoughnessMap,me=!!x.specularMap,Ce=!!x.specularColorMap,Be=!!x.specularIntensityMap,H=Qe&&!!x.transmissionMap,pe=Qe&&!!x.thicknessMap,Se=!!x.gradientMap,Re=!!x.alphaMap,be=x.alphaTest>0,De=!!x.alphaHash,et=!!x.extensions;let ye=rr;x.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ye=s.toneMapping);const at=ft?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ve={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:O,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:xt,batchingColor:xt&&q._colorsTexture!==null,instancing:He,instancingColor:He&&q.instanceColor!==null,instancingMorph:He&&q.morphTexture!==null,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:tt,matcap:Mt,envMap:Ct,envMapMode:Ct&&$.mapping,envMapPMREM:ft,envMapMaxLod:ft?at.length-1:null,envMapSize:ft?at[0].width:null,aoMap:$t,lightMap:Ot,bumpMap:ln,normalMap:Nt,displacementMap:vn,emissiveMap:kt,normalMapObjectSpace:Nt&&x.normalMapType===Jx,normalMapTangentSpace:Nt&&x.normalMapType===Ef,packedNormalMap:Nt&&x.normalMapType===Ef&&D1(x.normalMap.format),metalnessMap:zt,roughnessMap:un,anisotropy:_n,anisotropyMap:nt,clearcoat:Z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:ee,diffuseRoughness:sn,diffuseRoughnessMap:xe,dispersion:mt,retroreflection:bt,iridescence:Pe,iridescenceMap:he,iridescenceThicknessMap:we,sheen:Bt,sheenColorMap:Ne,sheenRoughnessMap:ge,specularMap:me,specularColorMap:Ce,specularIntensityMap:Be,transmission:Qe,transmissionMap:H,thicknessMap:pe,gradientMap:Se,opaque:x.transparent===!1&&x.blending===eo&&x.alphaToCoverage===!1,alphaMap:Re,alphaTest:be,alphaHash:De,combine:x.combine,mapUv:tt&&M(x.map.channel),aoMapUv:$t&&M(x.aoMap.channel),lightMapUv:Ot&&M(x.lightMap.channel),bumpMapUv:ln&&M(x.bumpMap.channel),normalMapUv:Nt&&M(x.normalMap.channel),displacementMapUv:vn&&M(x.displacementMap.channel),emissiveMapUv:kt&&M(x.emissiveMap.channel),metalnessMapUv:zt&&M(x.metalnessMap.channel),roughnessMapUv:un&&M(x.roughnessMap.channel),anisotropyMapUv:nt&&M(x.anisotropyMap.channel),clearcoatMapUv:I&&M(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&M(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&M(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&M(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&M(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&M(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&M(x.sheenColorMap.channel),sheenRoughnessMapUv:ge&&M(x.sheenRoughnessMap.channel),specularMapUv:me&&M(x.specularMap.channel),specularColorMapUv:Ce&&M(x.specularColorMap.channel),specularIntensityMapUv:Be&&M(x.specularIntensityMap.channel),transmissionMapUv:H&&M(x.transmissionMap.channel),thicknessMapUv:pe&&M(x.thicknessMap.channel),alphaMapUv:Re&&M(x.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Nt||_n),vertexNormals:!!ne.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ne.attributes.uv&&(tt||Re),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||ne.attributes.normal===void 0&&Nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:_e,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:ne.attributes.position!==void 0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Q,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&W.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:tt&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fi,flipSided:x.side===jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=f.has(1),Ve.vertexUv2s=f.has(2),Ve.vertexUv3s=f.has(3),f.clear(),Ve}function P(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const W in x.defines)A.push(W),A.push(x.defines[W]);return x.isRawShaderMaterial===!1&&(_(A,x),y(A,x)),A.push(x.customProgramCacheKey),A.join()}function _(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function y(x,A){c.disableAll(),A.instancing&&c.enable(0),A.instancingColor&&c.enable(1),A.instancingMorph&&c.enable(2),A.matcap&&c.enable(3),A.envMap&&c.enable(4),A.normalMapObjectSpace&&c.enable(5),A.normalMapTangentSpace&&c.enable(6),A.clearcoat&&c.enable(7),A.iridescence&&c.enable(8),A.alphaTest&&c.enable(9),A.vertexColors&&c.enable(10),A.vertexAlphas&&c.enable(11),A.vertexUv1s&&c.enable(12),A.vertexUv2s&&c.enable(13),A.vertexUv3s&&c.enable(14),A.vertexTangents&&c.enable(15),A.anisotropy&&c.enable(16),A.alphaHash&&c.enable(17),A.batching&&c.enable(18),A.dispersion&&c.enable(19),A.retroreflection&&c.enable(24),A.diffuseRoughness&&c.enable(25),A.batchingColor&&c.enable(20),A.gradientMap&&c.enable(21),A.packedNormalMap&&c.enable(22),A.vertexNormals&&c.enable(23),x.push(c.mask),c.disableAll(),A.fog&&c.enable(0),A.useFog&&c.enable(1),A.flatShading&&c.enable(2),A.logarithmicDepthBuffer&&c.enable(3),A.reversedDepthBuffer&&c.enable(4),A.skinning&&c.enable(5),A.morphTargets&&c.enable(6),A.morphNormals&&c.enable(7),A.morphColors&&c.enable(8),A.premultipliedAlpha&&c.enable(9),A.shadowMapEnabled&&c.enable(10),A.doubleSided&&c.enable(11),A.flipSided&&c.enable(12),A.useDepthPacking&&c.enable(13),A.dithering&&c.enable(14),A.transmission&&c.enable(15),A.sheen&&c.enable(16),A.opaque&&c.enable(17),A.pointsUvs&&c.enable(18),A.decodeVideoTexture&&c.enable(19),A.decodeVideoTextureEmissive&&c.enable(20),A.alphaToCoverage&&c.enable(21),A.numLightProbeGrids>0&&c.enable(22),A.hasPositionAttribute&&c.enable(23),x.push(c.mask)}function L(x){const A=g[x.type];let W;if(A){const B=Ui[A];W=Qy.clone(B.uniforms)}else W=x.uniforms;return W}function k(x,A){let W=v.get(A);return W!==void 0?++W.usedTimes:(W=new b1(s,A,x,o),p.push(W),v.set(A,W)),W}function D(x){if(--x.usedTimes===0){const A=p.indexOf(x);p[A]=p[p.length-1],p.pop(),v.delete(x.cacheKey),x.destroy()}}function N(x){h.remove(x)}function R(){h.dispose()}return{getParameters:E,getProgramCacheKey:P,getUniforms:L,acquireProgram:k,releaseProgram:D,releaseShaderCache:N,programs:p,dispose:R}}function U1(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let h=s.get(c);return h===void 0&&(h={},s.set(c,h)),h}function r(c){s.delete(c)}function o(c,h,f){s.get(c)[h]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function F1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Fg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Og(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function h(g,M,E,P,_,y){let L=s[e];return L===void 0?(L={id:g.id,object:g,geometry:M,material:E,materialVariant:c(g),groupOrder:P,renderOrder:g.renderOrder,z:_,group:y},s[e]=L):(L.id=g.id,L.object=g,L.geometry=M,L.material=E,L.materialVariant=c(g),L.groupOrder=P,L.renderOrder=g.renderOrder,L.z=_,L.group=y),e++,L}function f(g,M,E,P,_,y,L){L.reversedDepth===!0&&(_=-_);const k=h(g,M,E,P,_,y);E.transmission>0?r.push(k):E.transparent===!0?o.push(k):t.push(k)}function p(g,M,E,P,_,y){const L=h(g,M,E,P,_,y);E.transmission>0?r.unshift(L):E.transparent===!0?o.unshift(L):t.unshift(L)}function v(g,M){t.length>1&&t.sort(g||F1),r.length>1&&r.sort(M||Fg),o.length>1&&o.sort(M||Fg)}function S(){for(let g=e,M=s.length;g<M;g++){const E=s[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:f,unshift:p,finish:S,sort:v}}function O1(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new Og,s.set(r,[c])):o>=l.length?(c=new Og,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function k1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new pt};break;case"SpotLight":t={position:new oe,direction:new oe,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return s[e.id]=t,t}}}function B1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let z1=0;function H1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function G1(s){const e=new k1,t=B1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new oe,l=new jt,c=new jt;function h(p){let v=0,S=0,g=0,M=0,E=0,P=0,_=0,y=0,L=0,k=0,D=0,N=0,R=0,x=0,A=0,W=0;p.sort(H1);for(let q=0,Y=p.length;q<Y;q++){const V=p[q],ne=V.color,te=V.intensity,de=V.distance;let $=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===rs?$=V.shadow.map.texture:$=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)v+=ne.r*te,S+=ne.g*te,g+=ne.b*te;else if(V.isSunLight){const K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const U=V.shadow,G=t.get(V);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),r.sunShadow[E]=G,r.sunShadowMap[E]=$;const F=U.getViewportCount();for(let Q=0;Q<F;Q++)r.sunShadowMatrix[P+Q]=U.getMatrix(Q),r.sunShadowCascade[P+Q]=U._cascadeData[Q];P+=F,E++}r.sun[M]=K,M++}else if(V.isDirectionalLight){const K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const U=V.shadow,G=t.get(V);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,r.directionalShadow[_]=G,r.directionalShadowMap[_]=$,r.directionalShadowMatrix[_]=V.shadow.matrix,N++}r.directional[_]=K,_++}else if(V.isSpotLight){const K=e.get(V);K.position.setFromMatrixPosition(V.matrixWorld),K.color.copy(ne).multiplyScalar(te),K.distance=de,K.coneCos=Math.cos(V.angle),K.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),K.decay=V.decay,r.spot[L]=K;const U=V.shadow;if(V.map&&(r.spotLightMap[A]=V.map,A++,U.updateMatrices(V),V.castShadow&&W++),r.spotLightMatrix[L]=U.matrix,V.castShadow){const G=t.get(V);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,r.spotShadow[L]=G,r.spotShadowMap[L]=$,x++}L++}else if(V.isRectAreaLight){const K=e.get(V);K.color.copy(ne).multiplyScalar(te),K.halfWidth.set(V.width*.5,0,0),K.halfHeight.set(0,V.height*.5,0),r.rectArea[k]=K,k++}else if(V.isPointLight){const K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),K.distance=V.distance,K.decay=V.decay,V.castShadow){const U=V.shadow,G=t.get(V);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,G.shadowCameraNear=U.camera.near,G.shadowCameraFar=U.camera.far,r.pointShadow[y]=G,r.pointShadowMap[y]=$,r.pointShadowMatrix[y]=V.shadow.matrix,R++}r.point[y]=K,y++}else if(V.isHemisphereLight){const K=e.get(V);K.skyColor.copy(V.color).multiplyScalar(te),K.groundColor.copy(V.groundColor).multiplyScalar(te),r.hemi[D]=K,D++}}k>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=S,r.ambient[2]=g;const B=r.hash;(B.sunLength!==M||B.directionalLength!==_||B.pointLength!==y||B.spotLength!==L||B.rectAreaLength!==k||B.hemiLength!==D||B.numSunShadows!==E||B.numDirectionalShadows!==N||B.numPointShadows!==R||B.numSpotShadows!==x||B.numSpotMaps!==A)&&(r.sun.length=M,r.directional.length=_,r.spot.length=L,r.rectArea.length=k,r.point.length=y,r.hemi.length=D,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=P,r.sunShadowCascade.length=P,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.directionalShadowMatrix.length=N,r.pointShadow.length=R,r.pointShadowMap.length=R,r.pointShadowMatrix.length=R,r.spotShadow.length=x,r.spotShadowMap.length=x,r.spotLightMatrix.length=x+A-W,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=W,B.sunLength=M,B.directionalLength=_,B.pointLength=y,B.spotLength=L,B.rectAreaLength=k,B.hemiLength=D,B.numSunShadows=E,B.numDirectionalShadows=N,B.numPointShadows=R,B.numSpotShadows=x,B.numSpotMaps=A,r.version=z1++)}function f(p,v){let S=0,g=0,M=0,E=0,P=0,_=0;const y=v.matrixWorldInverse;for(let L=0,k=p.length;L<k;L++){const D=p[L];if(D.isSunLight){const N=r.sun[S];N.direction.setFromMatrixPosition(D.matrixWorld),N.direction.transformDirection(y),S++}else if(D.isDirectionalLight){const N=r.directional[g];N.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(y),g++}else if(D.isSpotLight){const N=r.spot[E];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(y),E++}else if(D.isRectAreaLight){const N=r.rectArea[P];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(y),c.identity(),l.copy(D.matrixWorld),l.premultiply(y),c.extractRotation(l),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),N.halfWidth.applyMatrix4(c),N.halfHeight.applyMatrix4(c),P++}else if(D.isPointLight){const N=r.point[M];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(y),M++}else if(D.isHemisphereLight){const N=r.hemi[_];N.direction.setFromMatrixPosition(D.matrixWorld),N.direction.transformDirection(y),_++}}}return{setup:h,setupView:f,state:r}}function kg(s){const e=new G1(s),t=[],r=[],o=[];function l(S){v.camera=S,t.length=0,r.length=0,o.length=0}function c(S){S.isLightProbeGrid?o.push(S):t.push(S)}function h(S){r.push(S)}function f(){e.setup(t),o.sort((S,g)=>S.priority-g.priority||S.id-g.id)}function p(S){e.setupView(t,S)}const v={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:f,setupLightsView:p,pushLight:c,pushShadow:h}}function V1(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let h;return c===void 0?(h=new kg(s),e.set(o,[h])):l>=c.length?(h=new kg(s),c.push(h)):h=c[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}const W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,j1=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],q1=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],Bg=new jt,Za=new oe,Id=new oe;function Y1(s,e,t){let r=new lo;const o=new ut,l=new ut,c=new Xt,h=new iS,f=new rS,p={},v=t.maxTextureSize,S={[ns]:jn,[jn]:ns,[Fi]:Fi},g=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:W1,fragmentShader:X1}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const E=new Ei;E.setAttribute("position",new Lr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const P=new Ln(E,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let y=this.type;this.render=function(R,x,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;this.type===bx&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yl);const W=s.getRenderTarget(),B=s.getActiveCubeFace(),q=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Js),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const V=y!==this.type;V&&x.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(te=>te.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,te=R.length;ne<te;ne++){const de=R[ne],$=de.shadow;if($===void 0){ct("WebGLShadowMap:",de,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;o.copy($.mapSize);const K=$.getFrameExtents();o.multiply(K),l.copy($.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/K.x),o.x=l.x*K.x,$.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/K.y),o.y=l.y*K.y,$.mapSize.y=l.y));const U=s.state.buffers.depth.getReversed();if($.camera._reversedDepth=U,$.map===null||V===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ja){if(de.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ki(o.x,o.y,{format:rs,type:zi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),$.map.texture.name=de.name+".shadowMap",$.map.depthTexture=new na(o.x,o.y,Si),$.map.depthTexture.name=de.name+".shadowMapDepth",$.map.depthTexture.format=ar,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn}else de.isPointLight?($.map=new jf(o.x),$.map.depthTexture=new I0(o.x,Bi)):($.map=new ki(o.x,o.y),$.map.depthTexture=new na(o.x,o.y,Bi)),$.map.depthTexture.name=de.name+".shadowMap",$.map.depthTexture.format=ar,this.type===Yl?($.map.depthTexture.compareFunction=U?S0:y0,$.map.depthTexture.minFilter=Xn,$.map.depthTexture.magFilter=Xn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==o.x||$.map.height!==o.y)&&$.map.setSize(o.x,o.y);const G=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();de.isPointLight!==!0&&$.updateMatrices(de,A);const F=($.camera.layers.mask&4294967294)!==0?$.camera.layers:A.layers;for(let Q=0;Q<G;Q++){const ce=$.getCamera(Q);if(de.isPointLight){const O=$.camera,ae=$.matrix,ve=de.distance||O.far;ve!==O.far&&(O.far=ve,O.updateProjectionMatrix()),Za.setFromMatrixPosition(de.matrixWorld),O.position.copy(Za),Id.copy(O.position),Id.add(j1[Q]),O.up.copy(q1[Q]),O.lookAt(Id),O.updateMatrixWorld(),ae.makeTranslation(-Za.x,-Za.y,-Za.z),Bg.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Bg,O.coordinateSystem,O.reversedDepth)}if($.map.isWebGLCubeRenderTarget)s.setRenderTarget($.map,Q),s.clear();else{Q===0&&(s.setRenderTarget($.map),s.clear());const O=$.getViewport(Q);c.set(l.x*O.x,l.y*O.y,l.x*O.z,l.y*O.w),Y.viewport(c)}r=$.getFrustum(Q),D(x,A,ce,de,F,this.type)}$.isPointLightShadow!==!0&&this.type===Ja&&L($,A),$.needsUpdate=!1}y=this.type,_.needsUpdate=!1,s.setRenderTarget(W,B,q)};function L(R,x){const A=e.update(P);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,M.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),R.mapPass===null?R.mapPass=new ki(o.x,o.y,{format:rs,type:zi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),g.uniforms.shadow_pass.value=R.map.depthTexture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(x,null,A,g,P,null),M.uniforms.shadow_pass.value=R.mapPass.texture,M.uniforms.resolution.value.set(R.map.width,R.map.height),M.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(x,null,A,M,P,null)}function k(R,x,A,W){let B=null;const q=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(q!==void 0)B=q;else if(B=A.isPointLight===!0?f:h,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const Y=B.uuid,V=x.uuid;let ne=p[Y];ne===void 0&&(ne={},p[Y]=ne);let te=ne[V];te===void 0&&(te=B.clone(),ne[V]=te,x.addEventListener("dispose",N)),B=te}if(B.visible=x.visible,B.wireframe=x.wireframe,W===Ja?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:S[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,A.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const Y=s.properties.get(B);Y.light=A}return B}function D(R,x,A,W,B,q){if(R.visible===!1)return;if(R.layers.test(B)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&q===Ja)&&(!R.frustumCulled||R.intersectsFrustum(r))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);const ne=e.update(R),te=R.material;if(Array.isArray(te)){const de=ne.groups;for(let $=0,K=de.length;$<K;$++){const U=de[$],G=te[U.materialIndex];if(G&&G.visible){const F=k(R,G,W,q);R.onBeforeShadow(s,R,x,A,ne,F,U),s.renderBufferDirect(A,null,ne,F,R,U),R.onAfterShadow(s,R,x,A,ne,F,U)}}}else if(te.visible){const de=k(R,te,W,q);R.onBeforeShadow(s,R,x,A,ne,de,null),s.renderBufferDirect(A,null,ne,de,R,null),R.onAfterShadow(s,R,x,A,ne,de,null)}}const V=R.children;for(let ne=0,te=V.length;ne<te;ne++)D(V[ne],x,A,W,B,q)}function N(R){R.target.removeEventListener("dispose",N);for(const A in p){const W=p[A],B=R.target.uuid;B in W&&(W[B].dispose(),delete W[B])}}}function $1(s,e){function t(){let H=!1;const pe=new Xt;let Se=null;const Re=new Xt(0,0,0,0);return{setMask:function(be){Se!==be&&!H&&(s.colorMask(be,be,be,be),Se=be)},setLocked:function(be){H=be},setClear:function(be,De,et,ye,at){at===!0&&(be*=ye,De*=ye,et*=ye),pe.set(be,De,et,ye),Re.equals(pe)===!1&&(s.clearColor(be,De,et,ye),Re.copy(pe))},reset:function(){H=!1,Se=null,Re.set(-1,0,0,0)}}}function r(){let H=!1,pe=!1,Se=null,Re=null,be=null;return{setReversed:function(De){if(pe!==De){const et=e.get("EXT_clip_control");De?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),pe=De;const ye=be;be=null,this.setClear(ye)}},getReversed:function(){return pe},setTest:function(De){De?_e(s.DEPTH_TEST):He(s.DEPTH_TEST)},setMask:function(De){Se!==De&&!H&&(s.depthMask(De),Se=De)},setFunc:function(De){if(pe&&(De=ly[De]),Re!==De){switch(De){case Od:s.depthFunc(s.NEVER);break;case kd:s.depthFunc(s.ALWAYS);break;case Bd:s.depthFunc(s.LESS);break;case ro:s.depthFunc(s.LEQUAL);break;case zd:s.depthFunc(s.EQUAL);break;case Hd:s.depthFunc(s.GEQUAL);break;case Gd:s.depthFunc(s.GREATER);break;case Vd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=De}},setLocked:function(De){H=De},setClear:function(De){be!==De&&(be=De,pe&&(De=1-De),s.clearDepth(De))},reset:function(){H=!1,Se=null,Re=null,be=null,pe=!1}}}function o(){let H=!1,pe=null,Se=null,Re=null,be=null,De=null,et=null,ye=null,at=null;return{setTest:function(Ve){H||(Ve?_e(s.STENCIL_TEST):He(s.STENCIL_TEST))},setMask:function(Ve){pe!==Ve&&!H&&(s.stencilMask(Ve),pe=Ve)},setFunc:function(Ve,Fe,ot){(Se!==Ve||Re!==Fe||be!==ot)&&(s.stencilFunc(Ve,Fe,ot),Se=Ve,Re=Fe,be=ot)},setOp:function(Ve,Fe,ot){(De!==Ve||et!==Fe||ye!==ot)&&(s.stencilOp(Ve,Fe,ot),De=Ve,et=Fe,ye=ot)},setLocked:function(Ve){H=Ve},setClear:function(Ve){at!==Ve&&(s.clearStencil(Ve),at=Ve)},reset:function(){H=!1,pe=null,Se=null,Re=null,be=null,De=null,et=null,ye=null,at=null}}}const l=new t,c=new r,h=new o;let f={};const p=new WeakMap;let v={},S={},g={},M=new WeakMap,E=[],P=null,_=!1,y=null,L=null,k=null,D=null,N=null,R=null,x=null,A=new pt(0,0,0),W=0,B=!1,q=null,Y=null,V=null,ne=null,te=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,K=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(U)[1]),$=K>=1):U.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),$=K>=2);let G=null,F={};const Q=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),O=new Xt().fromArray(Q),ae=new Xt().fromArray(ce);function ve(H,pe,Se,Re){const be=new Uint8Array(4),De=s.createTexture();s.bindTexture(H,De),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<Se;et++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(pe+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return De}const Te={};Te[s.TEXTURE_2D]=ve(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),_e(s.DEPTH_TEST),c.setFunc(ro),Nt(!1),vn(Um),_e(s.CULL_FACE),Ot(Js);function _e(H){v[H]!==!0&&(s.enable(H),v[H]=!0)}function He(H){v[H]!==!1&&(s.disable(H),v[H]=!1)}function xt(H,pe){return H===s.FRAMEBUFFER?g[s.DRAW_FRAMEBUFFER]===pe&&g[s.READ_FRAMEBUFFER]===pe?!1:(s.bindFramebuffer(s.FRAMEBUFFER,pe),g[s.DRAW_FRAMEBUFFER]=pe,g[s.READ_FRAMEBUFFER]=pe,!0):g[H]===pe?!1:(s.bindFramebuffer(H,pe),g[H]=pe,!0)}function tt(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),g[H]||null}function Mt(H,pe){let Se=E,Re=!1;if(H){Se=M.get(pe),Se===void 0&&(Se=[],M.set(pe,Se));const be=H.textures;if(Se.length!==be.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let De=0,et=be.length;De<et;De++)Se[De]=s.COLOR_ATTACHMENT0+De;Se.length=be.length,Re=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,Re=!0);Re&&s.drawBuffers(Se)}function Ct(H){return P!==H?(s.useProgram(H),P=H,!0):!1}const ft={[$s]:s.FUNC_ADD,[Nx]:s.FUNC_SUBTRACT,[Lx]:s.FUNC_REVERSE_SUBTRACT};ft[Dx]=s.MIN,ft[Ix]=s.MAX;const $t={[Ux]:s.ZERO,[Fx]:s.ONE,[Ox]:s.SRC_COLOR,[n0]:s.SRC_ALPHA,[Vx]:s.SRC_ALPHA_SATURATE,[Hx]:s.DST_COLOR,[Bx]:s.DST_ALPHA,[kx]:s.ONE_MINUS_SRC_COLOR,[i0]:s.ONE_MINUS_SRC_ALPHA,[Gx]:s.ONE_MINUS_DST_COLOR,[zx]:s.ONE_MINUS_DST_ALPHA,[Wx]:s.CONSTANT_COLOR,[Xx]:s.ONE_MINUS_CONSTANT_COLOR,[jx]:s.CONSTANT_ALPHA,[qx]:s.ONE_MINUS_CONSTANT_ALPHA};function Ot(H,pe,Se,Re,be,De,et,ye,at,Ve){if(H===Js){_===!0&&(He(s.BLEND),_=!1);return}if(_===!1&&(_e(s.BLEND),_=!0),H!==Px){if(H!==y||Ve!==B){if((L!==$s||N!==$s)&&(s.blendEquation(s.FUNC_ADD),L=$s,N=$s),Ve)switch(H){case eo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fm:s.blendFunc(s.ONE,s.ONE);break;case Om:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case km:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:At("WebGLState: Invalid blending: ",H);break}else switch(H){case eo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Om:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case km:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",H);break}k=null,D=null,R=null,x=null,A.set(0,0,0),W=0,y=H,B=Ve}return}be=be||pe,De=De||Se,et=et||Re,(pe!==L||be!==N)&&(s.blendEquationSeparate(ft[pe],ft[be]),L=pe,N=be),(Se!==k||Re!==D||De!==R||et!==x)&&(s.blendFuncSeparate($t[Se],$t[Re],$t[De],$t[et]),k=Se,D=Re,R=De,x=et),(ye.equals(A)===!1||at!==W)&&(s.blendColor(ye.r,ye.g,ye.b,at),A.copy(ye),W=at),y=H,B=!1}function ln(H,pe){H.side===Fi?He(s.CULL_FACE):_e(s.CULL_FACE);let Se=H.side===jn;pe&&(Se=!Se),Nt(Se),H.blending===eo&&H.transparent===!1?Ot(Js):Ot(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),l.setMask(H.colorWrite);const Re=H.stencilWrite;h.setTest(Re),Re&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),zt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):He(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(H){q!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),q=H)}function vn(H){H!==Cx?(_e(s.CULL_FACE),H!==Y&&(H===Um?s.cullFace(s.BACK):H===Rx?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):He(s.CULL_FACE),Y=H}function kt(H){H!==V&&($&&s.lineWidth(H),V=H)}function zt(H,pe,Se){H?(_e(s.POLYGON_OFFSET_FILL),(ne!==pe||te!==Se)&&(ne=pe,te=Se,c.getReversed()&&(pe=-pe,Se=-Se),s.polygonOffset(pe,Se))):He(s.POLYGON_OFFSET_FILL)}function un(H){H?_e(s.SCISSOR_TEST):He(s.SCISSOR_TEST)}function _n(H){H===void 0&&(H=s.TEXTURE0+de-1),G!==H&&(s.activeTexture(H),G=H)}function Z(H,pe,Se){Se===void 0&&(G===null?Se=s.TEXTURE0+de-1:Se=G);let Re=F[Se];Re===void 0&&(Re={type:void 0,texture:void 0},F[Se]=Re),(Re.type!==H||Re.texture!==pe)&&(G!==Se&&(s.activeTexture(Se),G=Se),s.bindTexture(H,pe||Te[H]),Re.type=H,Re.texture=pe)}function sn(){const H=F[G];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function mt(){try{s.compressedTexImage2D(...arguments)}catch(H){At("WebGLState:",H)}}function bt(){try{s.compressedTexImage3D(...arguments)}catch(H){At("WebGLState:",H)}}function Pe(){try{s.texSubImage2D(...arguments)}catch(H){At("WebGLState:",H)}}function Bt(){try{s.texSubImage3D(...arguments)}catch(H){At("WebGLState:",H)}}function Qe(){try{s.compressedTexSubImage2D(...arguments)}catch(H){At("WebGLState:",H)}}function nt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){At("WebGLState:",H)}}function I(){try{s.texStorage2D(...arguments)}catch(H){At("WebGLState:",H)}}function T(){try{s.texStorage3D(...arguments)}catch(H){At("WebGLState:",H)}}function ee(){try{s.texImage2D(...arguments)}catch(H){At("WebGLState:",H)}}function xe(){try{s.texImage3D(...arguments)}catch(H){At("WebGLState:",H)}}function he(H){return S[H]!==void 0?S[H]:s.getParameter(H)}function we(H,pe){S[H]!==pe&&(s.pixelStorei(H,pe),S[H]=pe)}function Ne(H){O.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),O.copy(H))}function ge(H){ae.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),ae.copy(H))}function me(H,pe){let Se=p.get(pe);Se===void 0&&(Se=new WeakMap,p.set(pe,Se));let Re=Se.get(H);Re===void 0&&(Re=s.getUniformBlockIndex(pe,H.name),s.uniformBlockBinding(pe,Re,Re),Se.set(H,Re))}function Ce(H,pe,Se){const be=p.get(pe).get(H);f[be]!==Se&&(s.bindBufferBase(s.UNIFORM_BUFFER,be,Se),f[be]=Se)}function Be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),v={},S={},G=null,F={},g={},f={},M=new WeakMap,E=[],P=null,_=!1,y=null,L=null,k=null,D=null,N=null,R=null,x=null,A=new pt(0,0,0),W=0,B=!1,q=null,Y=null,V=null,ne=null,te=null,O.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:_e,disable:He,bindFramebuffer:xt,getBoundFramebuffer:tt,drawBuffers:Mt,useProgram:Ct,setBlending:Ot,setMaterial:ln,setFlipSided:Nt,setCullFace:vn,setLineWidth:kt,setPolygonOffset:zt,setScissorTest:un,activeTexture:_n,bindTexture:Z,unbindTexture:sn,compressedTexImage2D:mt,compressedTexImage3D:bt,texImage2D:ee,texImage3D:xe,pixelStorei:we,getParameter:he,updateUBOMapping:me,uniformBlockBinding:Ce,texStorage2D:I,texStorage3D:T,texSubImage2D:Pe,texSubImage3D:Bt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:nt,scissor:Ne,viewport:ge,reset:Be}}function K1(s,e,t,r,o,l,c){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ut,v=new WeakMap,S=new Set;let g;const M=new WeakMap,E=new Set,P=new FinalizationRegistry(I=>E.delete(I));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,T){return _?new OffscreenCanvas(I,T):ou("canvas")}function L(I,T,ee){let xe=1;const he=nt(I);if((he.width>ee||he.height>ee)&&(xe=ee/Math.max(he.width,he.height)),xe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const we=Math.floor(xe*he.width),Ne=Math.floor(xe*he.height);g===void 0&&(g=y(we,Ne));const ge=T?y(we,Ne):g;return ge.width=we,ge.height=Ne,ge.getContext("2d").drawImage(I,0,0,we,Ne),ct("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+Ne+")."),ge}else return"data"in I&&ct("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function k(I){return I.type===Si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function D(I){s.generateMipmap(I)}function N(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(I,T,ee,xe,he,we=!1){if(I!==null){if(s[I]!==void 0)return s[I];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ne;xe&&(Ne=e.get("EXT_texture_norm16"),Ne||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=T;if(T===s.RED&&(ee===s.FLOAT&&(ge=s.R32F),ee===s.HALF_FLOAT&&(ge=s.R16F),ee===s.UNSIGNED_BYTE&&(ge=s.R8),ee===s.UNSIGNED_SHORT&&Ne&&(ge=Ne.R16_EXT),ee===s.SHORT&&Ne&&(ge=Ne.R16_SNORM_EXT)),T===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ge=s.R8UI),ee===s.UNSIGNED_SHORT&&(ge=s.R16UI),ee===s.UNSIGNED_INT&&(ge=s.R32UI),ee===s.BYTE&&(ge=s.R8I),ee===s.SHORT&&(ge=s.R16I),ee===s.INT&&(ge=s.R32I)),T===s.RG&&(ee===s.FLOAT&&(ge=s.RG32F),ee===s.HALF_FLOAT&&(ge=s.RG16F),ee===s.UNSIGNED_BYTE&&(ge=s.RG8),ee===s.UNSIGNED_SHORT&&Ne&&(ge=Ne.RG16_EXT),ee===s.SHORT&&Ne&&(ge=Ne.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ge=s.RG8UI),ee===s.UNSIGNED_SHORT&&(ge=s.RG16UI),ee===s.UNSIGNED_INT&&(ge=s.RG32UI),ee===s.BYTE&&(ge=s.RG8I),ee===s.SHORT&&(ge=s.RG16I),ee===s.INT&&(ge=s.RG32I)),T===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),ee===s.UNSIGNED_INT&&(ge=s.RGB32UI),ee===s.BYTE&&(ge=s.RGB8I),ee===s.SHORT&&(ge=s.RGB16I),ee===s.INT&&(ge=s.RGB32I)),T===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),ee===s.UNSIGNED_INT&&(ge=s.RGBA32UI),ee===s.BYTE&&(ge=s.RGBA8I),ee===s.SHORT&&(ge=s.RGBA16I),ee===s.INT&&(ge=s.RGBA32I)),T===s.RGB&&(ee===s.UNSIGNED_SHORT&&Ne&&(ge=Ne.RGB16_EXT),ee===s.SHORT&&Ne&&(ge=Ne.RGB16_SNORM_EXT),ee===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),ee===s.UNSIGNED_INT_10F_11F_11F_REV&&(ge=s.R11F_G11F_B10F)),T===s.RGBA){const me=we?au:Et.getTransfer(he);ee===s.FLOAT&&(ge=s.RGBA32F),ee===s.HALF_FLOAT&&(ge=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(ge=me===It?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT&&Ne&&(ge=Ne.RGBA16_EXT),ee===s.SHORT&&Ne&&(ge=Ne.RGBA16_SNORM_EXT),ee===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function x(I,T){let ee;return I?T===null||T===Bi||T===ta?ee=s.DEPTH24_STENCIL8:T===Si?ee=s.DEPTH32F_STENCIL8:T===so&&(ee=s.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bi||T===ta?ee=s.DEPTH_COMPONENT24:T===Si?ee=s.DEPTH_COMPONENT32F:T===so&&(ee=s.DEPTH_COMPONENT16),ee}function A(I,T){return k(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function W(I){const T=new WeakRef(I);r.get(I).__ref=T,E.add(T),P.register(I,T,T)}function B(I){const T=r.get(I).__ref;T!==void 0&&(E.delete(T),P.unregister(T))}function q(I){V(I.target)}function Y(I){ne(I.target)}function V(I){I.removeEventListener("dispose",q),B(I),de(I),I.isVideoTexture&&v.delete(I),I.isHTMLTexture&&S.delete(I)}function ne(I){I.removeEventListener("dispose",Y),B(I),K(I)}function te(){for(const I of E){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?ne(T):V(T))}E.clear(),S.clear()}function de(I){const T=r.get(I);if(T.__webglInit===void 0)return;const ee=I.source,xe=M.get(ee);if(xe){const he=xe[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&$(I),Object.keys(xe).length===0&&M.delete(ee)}r.remove(I)}function $(I){const T=r.get(I);s.deleteTexture(T.__webglTexture);const ee=I.source,xe=M.get(ee);delete xe[T.__cacheKey],c.memory.textures--}function K(I){const T=r.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ee=I.depthTexture;if(ee&&ee.renderTarget===I&&V(ee),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let we=0;we<T.__webglFramebuffer[he].length;we++)s.deleteFramebuffer(T.__webglFramebuffer[he][we]);else s.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)s.deleteFramebuffer(T.__webglFramebuffer[he]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const xe=I.textures;for(let he=0,we=xe.length;he<we;he++){const Ne=r.get(xe[he]);Ne.__webglTexture&&(s.deleteTexture(Ne.__webglTexture),c.memory.textures--),r.remove(xe[he])}r.remove(I)}let U=0;function G(){U=0}function F(){return U}function Q(I){U=I}function ce(){const I=U;return I>=o.maxTextures&&ct("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),U+=1,I}function O(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ae(I,T){const ee=r.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){const xe=I.image;if(xe===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(ee,I,T);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+T)}function ve(I,T){const ee=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){Ot(ee,I,T);return}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+T)}function Te(I,T){const ee=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){Ot(ee,I,T);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+T)}function _e(I,T){const ee=r.get(I);if(I.version>0&&ee.__version!==I.version){ln(ee,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+T)}const He={[Wd]:s.REPEAT,[nr]:s.CLAMP_TO_EDGE,[Xd]:s.MIRRORED_REPEAT},xt={[nn]:s.NEAREST,[od]:s.NEAREST_MIPMAP_NEAREST,[Bm]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[Kx]:s.LINEAR_MIPMAP_NEAREST,[ea]:s.LINEAR_MIPMAP_LINEAR},tt={[ey]:s.NEVER,[M0]:s.ALWAYS,[ty]:s.LESS,[y0]:s.LEQUAL,[ny]:s.EQUAL,[S0]:s.GEQUAL,[iy]:s.GREATER,[ry]:s.NOTEQUAL};function Mt(I,T){let ee=T.magFilter,xe=T.minFilter;if(T.type===Si&&T.format!==ar&&T.format!==er&&e.has("OES_texture_float_linear")===!1&&((ee!==nn||xe!==nn&&xe!==od)&&ir("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=nn,xe=xe!==nn&&xe!==Xn&&T.mipmaps.length>0?od:nn),s.texParameteri(I,s.TEXTURE_WRAP_S,He[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,He[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,He[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,xt[ee]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,xt[xe]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,tt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==Bm&&T.minFilter!==ea||T.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const he=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ct(I,T){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",q),W(T));const xe=T.source;let he=M.get(xe);he===void 0&&(he={},M.set(xe,he));const we=O(T);if(we!==I.__cacheKey){he[we]===void 0&&(he[we]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),he[we].usedTimes++;const Ne=he[I.__cacheKey];Ne!==void 0&&(he[I.__cacheKey].usedTimes--,Ne.usedTimes===0&&$(T)),I.__cacheKey=we,I.__webglTexture=he[we].texture}return ee}function ft(I,T,ee){return Math.floor(Math.floor(I/ee)/T)}function $t(I,T,ee,xe){const we=I.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,ee,xe,T.data);else{we.sort((Be,H)=>Be.start-H.start);let Ne=0;for(let Be=1;Be<we.length;Be++){const H=we[Ne],pe=we[Be],Se=H.start+H.count,Re=ft(pe.start,T.width,4),be=ft(H.start,T.width,4);pe.start<=Se+1&&Re===be&&ft(pe.start+pe.count-1,T.width,4)===Re?H.count=Math.max(H.count,pe.start+pe.count-H.start):(++Ne,we[Ne]=pe)}we.length=Ne+1;const ge=t.getParameter(s.UNPACK_ROW_LENGTH),me=t.getParameter(s.UNPACK_SKIP_PIXELS),Ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Be=0,H=we.length;Be<H;Be++){const pe=we[Be],Se=Math.floor(pe.start/4),Re=Math.ceil(pe.count/4),be=Se%T.width,De=Math.floor(Se/T.width),et=Re,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,be),t.pixelStorei(s.UNPACK_SKIP_ROWS,De),t.texSubImage2D(s.TEXTURE_2D,0,be,De,et,ye,ee,xe,T.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ge),t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function Ot(I,T,ee){let xe=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=s.TEXTURE_3D);const he=Ct(I,T),we=T.source;t.bindTexture(xe,I.__webglTexture,s.TEXTURE0+ee);const Ne=r.get(we);if(we.version!==Ne.__version||he===!0){if(t.activeTexture(s.TEXTURE0+ee),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ye=Et.getPrimaries(Et.workingColorSpace),at=T.colorSpace===Pr?null:Et.getPrimaries(T.colorSpace),Ve=T.colorSpace===Pr||ye===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let me=L(T.image,!1,o.maxTextureSize);me=Qe(T,me);const Ce=l.convert(T.format,T.colorSpace),Be=l.convert(T.type);let H=R(T.internalFormat,Ce,Be,T.normalized,T.colorSpace,T.isVideoTexture);Mt(xe,T);let pe;const Se=T.mipmaps,Re=T.isVideoTexture!==!0,be=Ne.__version===void 0||he===!0,De=we.dataReady,et=A(T,me);if(T.isDepthTexture)H=x(T.format===er,T.type),be&&(Re?t.texStorage2D(s.TEXTURE_2D,1,H,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,H,me.width,me.height,0,Ce,Be,null));else if(T.isDataTexture)if(Se.length>0){Re&&be&&t.texStorage2D(s.TEXTURE_2D,et,H,Se[0].width,Se[0].height);for(let ye=0,at=Se.length;ye<at;ye++)pe=Se[ye],Re?De&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,pe.width,pe.height,Ce,Be,pe.data):t.texImage2D(s.TEXTURE_2D,ye,H,pe.width,pe.height,0,Ce,Be,pe.data);T.generateMipmaps=!1}else Re?(be&&t.texStorage2D(s.TEXTURE_2D,et,H,me.width,me.height),De&&$t(T,me,Ce,Be)):t.texImage2D(s.TEXTURE_2D,0,H,me.width,me.height,0,Ce,Be,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,H,Se[0].width,Se[0].height,me.depth);for(let ye=0,at=Se.length;ye<at;ye++)if(pe=Se[ye],T.format!==Oi)if(Ce!==null)if(Re){if(De)if(T.layerUpdates.size>0){const Ve=_g(pe.width,pe.height,T.format,T.type);for(const Fe of T.layerUpdates){const ot=pe.data.subarray(Fe*Ve/pe.data.BYTES_PER_ELEMENT,(Fe+1)*Ve/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,Fe,pe.width,pe.height,1,Ce,ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,pe.width,pe.height,me.depth,Ce,pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,H,pe.width,pe.height,me.depth,0,pe.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?De&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,pe.width,pe.height,me.depth,Ce,Be,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,H,pe.width,pe.height,me.depth,0,Ce,Be,pe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Re&&be&&t.texStorage2D(s.TEXTURE_2D,et,H,Se[0].width,Se[0].height);for(let ye=0,at=Se.length;ye<at;ye++)pe=Se[ye],T.format!==Oi?Ce!==null?Re?De&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,pe.width,pe.height,Ce,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,H,pe.width,pe.height,0,pe.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?De&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,pe.width,pe.height,Ce,Be,pe.data):t.texImage2D(s.TEXTURE_2D,ye,H,pe.width,pe.height,0,Ce,Be,pe.data)}else if(T.isDataArrayTexture)if(Re){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,H,me.width,me.height,me.depth),De)if(T.layerUpdates.size>0){const ye=_g(me.width,me.height,T.format,T.type);for(const at of T.layerUpdates){const Ve=me.data.subarray(at*ye/me.data.BYTES_PER_ELEMENT,(at+1)*ye/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,me.width,me.height,1,Ce,Be,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ce,Be,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,H,me.width,me.height,me.depth,0,Ce,Be,me.data);else if(T.isData3DTexture)Re?(be&&t.texStorage3D(s.TEXTURE_3D,et,H,me.width,me.height,me.depth),De&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ce,Be,me.data)):t.texImage3D(s.TEXTURE_3D,0,H,me.width,me.height,me.depth,0,Ce,Be,me.data);else if(T.isFramebufferTexture){if(be)if(Re)t.texStorage2D(s.TEXTURE_2D,et,H,me.width,me.height);else{let ye=me.width,at=me.height;for(let Ve=0;Ve<et;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,H,ye,at,0,Ce,Be,null),ye>>=1,at>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const ye=s.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==ye){ye.appendChild(me),S.add(T),ye.onpaint=ot=>{const Ut=ot.changedElements;for(const Jt of S)Ut.includes(Jt.image)&&(Jt.needsUpdate=!0)},ye.requestPaint();return}let at;try{at=ye.getElementImageDefaultSize(me)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ye.requestPaint();return}const Ve=Math.ceil(at.width),Fe=Math.ceil(at.height);if(Ve===0||Fe===0)return;(be||I.__width!==Ve||I.__height!==Fe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ve,Fe,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Ve,I.__height=Fe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,me,{width:Ve,height:Fe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Re&&be){const ye=nt(Se[0]);t.texStorage2D(s.TEXTURE_2D,et,H,ye.width,ye.height)}for(let ye=0,at=Se.length;ye<at;ye++)pe=Se[ye],Re?De&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Ce,Be,pe):t.texImage2D(s.TEXTURE_2D,ye,H,Ce,Be,pe);T.generateMipmaps=!1}else if(Re){if(be){const ye=nt(me);t.texStorage2D(s.TEXTURE_2D,et,H,ye.width,ye.height)}De&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,Be,me)}else t.texImage2D(s.TEXTURE_2D,0,H,Ce,Be,me);k(T)&&T.mipmapsAutoUpdate===!0&&D(xe),Ne.__version=we.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ln(I,T,ee){if(T.image.length!==6)return;const xe=Ct(I,T),he=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+ee);const we=r.get(he);if(he.version!==we.__version||xe===!0){t.activeTexture(s.TEXTURE0+ee);const Ne=Et.getPrimaries(Et.workingColorSpace),ge=T.colorSpace===Pr?null:Et.getPrimaries(T.colorSpace),me=T.colorSpace===Pr||Ne===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ce=T.isCompressedTexture||T.image[0].isCompressedTexture,Be=T.image[0]&&T.image[0].isDataTexture,H=[];for(let Fe=0;Fe<6;Fe++)!Ce&&!Be?H[Fe]=L(T.image[Fe],!0,o.maxCubemapSize):H[Fe]=Be?T.image[Fe].image:T.image[Fe],H[Fe]=Qe(T,H[Fe]);const pe=H[0],Se=l.convert(T.format,T.colorSpace),Re=l.convert(T.type);let be=R(T.internalFormat,Se,Re,T.normalized,T.colorSpace);const De=T.isVideoTexture!==!0,et=we.__version===void 0||xe===!0,ye=he.dataReady;let at=A(T,pe);Mt(s.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(be=x(T.format===er,T.type),et)if(De)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,be,pe.width,pe.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,be,pe.width,pe.height,0,Se,Re,null)}else if(Ce){De&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,at,be,pe.width,pe.height);for(let Fe=0;Fe<6;Fe++){Ve=H[Fe].mipmaps;for(let ot=0;ot<Ve.length;ot++){const Ut=Ve[ot];T.format!==Oi?Se!==null?De?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot,0,0,Ut.width,Ut.height,Se,Ut.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot,be,Ut.width,Ut.height,0,Ut.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot,0,0,Ut.width,Ut.height,Se,Re,Ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot,be,Ut.width,Ut.height,0,Se,Re,Ut.data)}}}else{if(Ve=T.mipmaps,De&&et){Ve.length>0&&at++;const Fe=nt(H[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,at,be,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Be){De?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,H[Fe].width,H[Fe].height,Se,Re,H[Fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,be,H[Fe].width,H[Fe].height,0,Se,Re,H[Fe].data);for(let ot=0;ot<Ve.length;ot++){const Jt=Ve[ot].image[Fe].image;De?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot+1,0,0,Jt.width,Jt.height,Se,Re,Jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot+1,be,Jt.width,Jt.height,0,Se,Re,Jt.data)}}else{De?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Se,Re,H[Fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,be,Se,Re,H[Fe]);for(let ot=0;ot<Ve.length;ot++){const Ut=Ve[ot];De?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot+1,0,0,Se,Re,Ut.image[Fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot+1,be,Se,Re,Ut.image[Fe])}}}k(T)&&T.mipmapsAutoUpdate===!0&&D(s.TEXTURE_CUBE_MAP),we.__version=he.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Nt(I,T,ee,xe,he,we){const Ne=l.convert(ee.format,ee.colorSpace),ge=l.convert(ee.type),me=R(ee.internalFormat,Ne,ge,ee.normalized,ee.colorSpace),Ce=r.get(T),Be=r.get(ee);if(Be.__renderTarget=T,!Ce.__hasExternalTextures){const H=Math.max(1,T.width>>we),pe=Math.max(1,T.height>>we);he===s.TEXTURE_3D||he===s.TEXTURE_2D_ARRAY?t.texImage3D(he,we,me,H,pe,T.depth,0,Ne,ge,null):t.texImage2D(he,we,me,H,pe,0,Ne,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Pe(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,he,Be.__webglTexture,0,bt(T)):(he===s.TEXTURE_2D||he>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,he,Be.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function vn(I,T,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const xe=T.depthTexture,he=xe&&xe.isDepthTexture?xe.type:null,we=x(T.stencilBuffer,he),Ne=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Pe(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt(T),we,T.width,T.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt(T),we,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,we,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,I)}else{const xe=T.textures;for(let he=0;he<xe.length;he++){const we=xe[he],Ne=l.convert(we.format,we.colorSpace),ge=l.convert(we.type),me=R(we.internalFormat,Ne,ge,we.normalized,we.colorSpace);Pe(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt(T),me,T.width,T.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt(T),me,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,me,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(I,T,ee){const xe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=r.get(T.depthTexture);he.__renderTarget=T;const we=xe?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),xe?_e(T.depthTexture,0):ae(T.depthTexture,0);const Ne=he.__webglTexture,ge=bt(T),me=xe?s.TEXTURE_CUBE_MAP_POSITIVE_X+ee:s.TEXTURE_2D,Ce=T.depthTexture.format===er?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===ar)Pe(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,me,Ne,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,me,Ne,0);else if(T.depthTexture.format===er)Pe(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ce,me,Ne,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,Ce,me,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(I){const T=r.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const xe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",he)};xe.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=xe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(ee)for(let xe=0;xe<6;xe++)kt(T.__webglFramebuffer[xe],I,xe);else I.texture.mipmaps.length>0?kt(T.__webglFramebuffer[0],I,0):kt(T.__webglFramebuffer,I,0);else if(ee){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=s.createRenderbuffer(),vn(T.__webglDepthbuffer[xe],I,!1);else{const he=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),vn(T.__webglDepthbuffer,I,!1);else{const he=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function un(I,T,ee){const xe=r.get(I);T!==void 0&&Nt(xe.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&zt(I)}function _n(I){const T=I.texture,ee=r.get(I),xe=r.get(T);I.addEventListener("dispose",Y),W(I);const he=I.textures,we=I.isWebGLCubeRenderTarget===!0,Ne=he.length>1;if(Ne||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=T.version,c.memory.textures++),we){ee.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(T.mipmaps.length>0){ee.__webglFramebuffer[ge]=[];for(let me=0;me<T.mipmaps.length;me++)ee.__webglFramebuffer[ge][me]=s.createFramebuffer()}else ee.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ge=0;ge<T.mipmaps.length;ge++)ee.__webglFramebuffer[ge]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let ge=0,me=he.length;ge<me;ge++){const Ce=r.get(he[ge]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),c.memory.textures++)}if(I.samples>0&&Pe(I)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ge=0;ge<he.length;ge++){const me=he[ge];ee.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[ge]);const Ce=l.convert(me.format,me.colorSpace),Be=l.convert(me.type),H=R(me.internalFormat,Ce,Be,me.normalized,me.colorSpace,I.isXRRenderTarget===!0),pe=bt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,H,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,ee.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),vn(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,T);for(let ge=0;ge<6;ge++)if(T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)Nt(ee.__webglFramebuffer[ge][me],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,me);else Nt(ee.__webglFramebuffer[ge],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);k(T)?D(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let ge=0,me=he.length;ge<me;ge++){const Ce=he[ge],Be=r.get(Ce);let H=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(H,Be.__webglTexture),Mt(H,Ce),Nt(ee.__webglFramebuffer,I,Ce,s.COLOR_ATTACHMENT0+ge,H,0),k(Ce)&&D(H)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,xe.__webglTexture),Mt(ge,T),T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)Nt(ee.__webglFramebuffer[me],I,T,s.COLOR_ATTACHMENT0,ge,me);else Nt(ee.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,ge,0);k(T)?D(ge):T.mipmaps.length>0&&s.texParameteri(ge,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&zt(I)}function Z(I){const T=I.textures;for(let ee=0,xe=T.length;ee<xe;ee++){const he=T[ee];if(k(he)&&he.mipmapsAutoUpdate===!0){const we=N(I),Ne=r.get(he).__webglTexture;t.bindTexture(we,Ne),D(we),t.unbindTexture()}}}const sn=[];function mt(I){if(I.samples>0){if(Pe(I)===!1){const T=I.textures,ee=I.width,xe=I.height;let he=s.COLOR_BUFFER_BIT;const we=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=r.get(I),ge=T.length>1;if(ge)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);const Be=r.get(T[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Be,0)}s.blitFramebuffer(0,0,ee,xe,0,0,ee,xe,he,s.NEAREST),f===!0&&(sn.length=0,sn.push(s.COLOR_ATTACHMENT0+Ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&sn.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);const Be=r.get(T[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,Be,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&f){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function bt(I){return Math.min(o.maxSamples,I.samples)}function Pe(I){const T=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(I){const T=c.render.frame;v.get(I)!==T&&(v.set(I,T),I.update())}function Qe(I,T){const ee=I.colorSpace,xe=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==su&&ee!==Pr&&(Et.getTransfer(ee)===It?(xe!==Oi||he!==Qn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",ee)),T}function nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=ce,this.resetTextureUnits=G,this.getTextureUnits=F,this.setTextureUnits=Q,this.setTexture2D=ae,this.setTexture2DArray=ve,this.setTexture3D=Te,this.setTextureCube=_e,this.rebindTextures=un,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Pe,this.dispose=te}function Z1(s,e){function t(r,o=Pr){let l;const c=Et.getTransfer(o);if(r===Qn)return s.UNSIGNED_BYTE;if(r===Nf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Lf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===m0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===g0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===h0)return s.BYTE;if(r===p0)return s.SHORT;if(r===so)return s.UNSIGNED_SHORT;if(r===Pf)return s.INT;if(r===Bi)return s.UNSIGNED_INT;if(r===Si)return s.FLOAT;if(r===zi)return s.HALF_FLOAT;if(r===v0)return s.ALPHA;if(r===_0)return s.RGB;if(r===Oi)return s.RGBA;if(r===ar)return s.DEPTH_COMPONENT;if(r===er)return s.DEPTH_STENCIL;if(r===x0)return s.RED;if(r===Df)return s.RED_INTEGER;if(r===rs)return s.RG;if(r===If)return s.RG_INTEGER;if(r===Uf)return s.RGBA_INTEGER;if(r===Zl||r===Jl||r===Ql||r===eu)if(c===It)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Zl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===eu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Zl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Jl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===eu)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jd||r===qd||r===Yd||r===$d)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===jd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===qd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$d)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Kd||r===Zd||r===Jd||r===Qd||r===ef||r===iu||r===tf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Kd||r===Zd)return c===It?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Jd)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Qd)return l.COMPRESSED_R11_EAC;if(r===ef)return l.COMPRESSED_SIGNED_R11_EAC;if(r===iu)return l.COMPRESSED_RG11_EAC;if(r===tf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===nf||r===rf||r===sf||r===af||r===of||r===lf||r===uf||r===cf||r===df||r===ff||r===hf||r===pf||r===mf||r===gf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===nf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===sf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===af)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===of)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===lf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===uf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===cf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===df)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ff)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===pf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===gf)return c===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vf||r===_f||r===xf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===vf)return c===It?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_f)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yf||r===Sf||r===ru||r===Mf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===yf)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Sf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ru)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ta?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const J1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`;class ew{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new U0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ss({vertexShader:J1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new _u(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tw extends as{constructor(e,t){super();const r=this;let o=null,l=1,c=null,h="local-floor",f=1,p=null,v=null,S=null,g=null,M=null,E=null;const P=typeof XRWebGLBinding<"u",_=new ew,y={},L=t.getContextAttributes();let k=null,D=null;const N=[],R=[],x=new ut;let A=null,W=null;const B=new yi;B.viewport=new Xt;const q=new yi;q.viewport=new Xt;const Y=[B,q],V=new lS;let ne=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ae=N[O];return ae===void 0&&(ae=new gd,N[O]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(O){let ae=N[O];return ae===void 0&&(ae=new gd,N[O]=ae),ae.getGripSpace()},this.getHand=function(O){let ae=N[O];return ae===void 0&&(ae=new gd,N[O]=ae),ae.getHandSpace()};function de(O){const ae=R.indexOf(O.inputSource);if(ae===-1)return;const ve=N[ae];ve!==void 0&&(ve.update(O.inputSource,O.frame,p||c),ve.dispatchEvent({type:O.type,data:O.inputSource}))}function $(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",$),o.removeEventListener("inputsourceschange",K);for(let O=0;O<N.length;O++){const ae=R[O];ae!==null&&(R[O]=null,N[O].disconnect(ae))}ne=null,te=null,_.reset();for(const O in y)delete y[O];if(e.setRenderTarget(k),M=null,g=null,S=null,o=null,D=null,ce.stop(),r.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),W!==null){const O=W.camera;O.fov=W.fov,O.zoom=W.zoom,O.updateProjectionMatrix(),W=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){l=O,r.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){h=O,r.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(O){p=O},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return S===null&&P&&(S=new XRWebGLBinding(o,t)),S},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(O){if(o=O,o!==null){if(k=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",$),o.addEventListener("inputsourceschange",K),L.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Te=null,_e=null;L.depth&&(_e=L.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=L.stencil?er:ar,Te=L.stencil?ta:Bi);const He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};S=this.getBinding(),g=S.createProjectionLayer(He),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),D=new ki(g.textureWidth,g.textureHeight,{format:Oi,type:Qn,depthTexture:new na(g.textureWidth,g.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const ve={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,ve),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new ki(M.framebufferWidth,M.framebufferHeight,{format:Oi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(f),p=null,c=await o.requestReferenceSpace(h),ce.setContext(o),ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(O){for(let ae=0;ae<O.removed.length;ae++){const ve=O.removed[ae],Te=R.indexOf(ve);Te>=0&&(R[Te]=null,N[Te].disconnect(ve))}for(let ae=0;ae<O.added.length;ae++){const ve=O.added[ae];let Te=R.indexOf(ve);if(Te===-1){for(let He=0;He<N.length;He++)if(He>=R.length){R.push(ve),Te=He;break}else if(R[He]===null){R[He]=ve,Te=He;break}if(Te===-1)break}const _e=N[Te];_e&&_e.connect(ve)}}function U(O,ae){ae===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ae.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(o===null)return;let ae=O.near,ve=O.far;_.texture!==null&&(_.depthNear>0&&(ae=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),V.near=q.near=B.near=ae,V.far=q.far=B.far=ve,(ne!==V.near||te!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),ne=V.near,te=V.far),V.layers.mask=O.layers.mask|6,B.layers.mask=V.layers.mask&-5,q.layers.mask=V.layers.mask&-3;const Te=O.parent,_e=V.cameras;U(V,Te);for(let He=0;He<_e.length;He++)U(_e[He],Te);V.projectionMatrix.copy(B.projectionMatrix),V.projectionMatrixInverse.copy(B.projectionMatrixInverse),W===null&&O.isPerspectiveCamera&&(W={camera:O,fov:O.fov,zoom:O.zoom}),G(O,V,Te)};function G(O,ae,ve){ve===null?O.matrix.copy(ae.matrixWorld):(O.matrix.copy(ve.matrixWorld),O.matrix.invert(),O.matrix.multiply(ae.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ae.projectionMatrix),O.projectionMatrixInverse.copy(ae.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=oo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(g===null&&M===null))return f},this.setFoveation=function(O){f=O,g!==null&&(g.fixedFoveation=O),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(V)},this.getCameraTexture=function(O){return y[O]};let F=null;function Q(O,ae){if(v=ae.getViewerPose(p||c),E=ae,v!==null){const ve=v.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let Te=!1;ve.length!==V.cameras.length&&(V.cameras.length=0,Te=!0);for(let tt=0;tt<ve.length;tt++){const Mt=ve[tt];let Ct=null;if(M!==null)Ct=M.getViewport(Mt);else{const $t=S.getViewSubImage(g,Mt);Ct=$t.viewport,tt===0&&(e.setRenderTargetTextures(D,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(D))}let ft=Y[tt];ft===void 0&&(ft=new yi,ft.layers.enable(tt),ft.viewport=new Xt,Y[tt]=ft),ft.matrix.fromArray(Mt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Mt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),tt===0&&(V.matrix.copy(ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Te===!0&&V.cameras.push(ft)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&P){S=r.getBinding();const tt=S.getDepthInformation(ve[0]);tt&&tt.isValid&&tt.texture&&_.init(tt,o.renderState)}if(_e&&_e.includes("camera-access")&&P){e.state.unbindTexture(),S=r.getBinding();for(let tt=0;tt<ve.length;tt++){const Mt=ve[tt].camera;if(Mt){let Ct=y[Mt];Ct||(Ct=new U0,y[Mt]=Ct);const ft=S.getCameraImage(Mt);Ct.sourceTexture=ft}}}}for(let ve=0;ve<N.length;ve++){const Te=R[ve],_e=N[ve];Te!==null&&_e!==void 0&&_e.update(Te,ae,p||c)}F&&F(O,ae),ae.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ae}),E=null}const ce=new z0;ce.setAnimationLoop(Q),this.setAnimationLoop=function(O){F=O},this.dispose=function(){}}}const nw=new jt,Z0=new dt;Z0.set(-1,0,0,0,1,0,0,0,1);function iw(s,e){function t(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function r(_,y){y.color.getRGB(_.fogColor.value,F0(s)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function o(_,y,L,k,D){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(_,y):y.isMeshLambertMaterial?(l(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(_,y),S(_,y)):y.isMeshPhongMaterial?(l(_,y),v(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(_,y),g(_,y),y.isMeshPhysicalMaterial&&M(_,y,D)):y.isMeshMatcapMaterial?(l(_,y),E(_,y)):y.isMeshDepthMaterial?l(_,y):y.isMeshDistanceMaterial?(l(_,y),P(_,y)):y.isMeshNormalMaterial?l(_,y):y.isLineBasicMaterial?(c(_,y),y.isLineDashedMaterial&&h(_,y)):y.isPointsMaterial?f(_,y,L,k):y.isSpriteMaterial?p(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,t(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===jn&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,t(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===jn&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,t(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,t(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);const L=e.get(y),k=L.envMap,D=L.envMapRotation;k&&(_.envMap.value=k,_.envMapRotation.value.setFromMatrix4(nw.makeRotationFromEuler(D)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Z0),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,_.aoMapTransform))}function c(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform))}function h(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function f(_,y,L,k){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*L,_.scale.value=k*.5,y.map&&(_.map.value=y.map,t(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function p(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function v(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function S(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function g(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function M(_,y,L){_.ior.value=y.ior,y.diffuseRoughness>0&&(_.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===jn&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.retroreflectivity>0&&(_.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=L.texture,_.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,_.specularIntensityMapTransform))}function E(_,y){y.matcap&&(_.matcap.value=y.matcap)}function P(_,y){const L=e.get(y).light;_.referencePosition.value.setFromMatrixPosition(L.matrixWorld),_.nearDistance.value=L.shadow.camera.near,_.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function rw(s,e,t,r){let o={},l={};function c(L,k){const D=k.program;r.uniformBlockBinding(L,D,o[L.id])}function h(L,k){let D=o[L.id];D===void 0&&(E(L),D=f(L),o[L.id]=D,L.addEventListener("dispose",_));const N=k.program;r.updateUBOMapping(L,N);const R=e.render.frame;l[L.id]!==R&&(p(L),l[L.id]=R)}function f(L){const k=s.createBuffer(),D=L.__size,N=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,k),s.bufferData(s.UNIFORM_BUFFER,D,N),s.bindBuffer(s.UNIFORM_BUFFER,null),k}function p(L){const k=o[L.id],D=L.uniforms,N=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,k);for(let R=0,x=D.length;R<x;R++){const A=D[R];if(Array.isArray(A))for(let W=0,B=A.length;W<B;W++)v(A[W],R,W,N);else v(A,R,0,N)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function v(L,k,D,N){if(g(L,k,D,N)===!0){const R=L.__offset,x=L.value;if(Array.isArray(x)){let A=0;for(let W=0;W<x.length;W++){const B=x[W],q=P(B,!0);S(B,L.__data,A),A+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else S(x,L.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,R,L.__data)}}function S(L,k,D){typeof L=="number"||typeof L=="boolean"?k[D]=L:L.isMatrix3?(k[D]=L.elements[0],k[D+1]=L.elements[1],k[D+2]=L.elements[2],k[D+3]=0,k[D+4]=L.elements[3],k[D+5]=L.elements[4],k[D+6]=L.elements[5],k[D+7]=0,k[D+8]=L.elements[6],k[D+9]=L.elements[7],k[D+10]=L.elements[8],k[D+11]=0):ArrayBuffer.isView(L)?k.set(L.subarray(0,k.length-D),D):L.toArray(k,D)}function g(L,k,D,N){const R=L.value,x=k+"_"+D;if(Array.isArray(R)){N[x]===void 0&&(N[x]=[]);const A=N[x];let W=!1;for(let B=0;B<R.length;B++)M(R[B],A,B)===!0&&(W=!0);return W}return M(R,N,x)}function M(L,k,D){if(k[D]===void 0)return typeof L=="number"||typeof L=="boolean"?k[D]=L:ArrayBuffer.isView(L)?k[D]=L.slice():k[D]=L.clone(),!0;{const N=k[D];if(typeof L=="number"||typeof L=="boolean"){if(N!==L)return k[D]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(N.equals(L)===!1)return N.copy(L),!0}}return!1}function E(L){const k=L.uniforms;let D=0;const N=16;for(let x=0,A=k.length;x<A;x++){const W=Array.isArray(k[x])?k[x]:[k[x]];for(let B=0,q=W.length;B<q;B++){const Y=W[B],V=Array.isArray(Y.value)?Y.value:[Y.value],ne=Array.isArray(k[x])||Array.isArray(Y.value);let te=D;for(let $=0,K=V.length;$<K;$++){const U=V[$],G=P(U,ne),F=D%N,Q=F%G.boundary,ce=F+Q;D+=Q,ce!==0&&N-ce<G.storage&&(D+=N-ce),$===0&&(te=D),D+=G.storage}const de=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new de((D-te)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=te}}const R=D%N;return R>0&&(D+=N-R),L.__size=D,L.__cache={},this}function P(L,k){const D={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(D.boundary=4,D.storage=4):L.isVector2?(D.boundary=8,D.storage=8):L.isVector3||L.isColor?(D.boundary=16,D.storage=12):L.isVector4?(D.boundary=16,D.storage=16):L.isMatrix3?(D.boundary=16,D.storage=48):L.isMatrix4?(D.boundary=16,D.storage=64):L.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(D.boundary=16,D.storage=L.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",L),k===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function _(L){const k=L.target;k.removeEventListener("dispose",_),s.deleteBuffer(o[k.id]),delete o[k.id],delete l[k.id]}function y(){for(const L in o)s.deleteBuffer(o[L]);o={},l={}}return{bind:c,update:h,dispose:y}}const sw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ii=null;function aw(){return Ii===null&&(Ii=new $y(sw,16,16,rs,zi),Ii.name="DFG_LUT",Ii.minFilter=Xn,Ii.magFilter=Xn,Ii.wrapS=nr,Ii.wrapT=nr,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}class ow{constructor(e={}){const{canvas:t=ay(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:g=!1,outputBufferType:M=Qn}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=c;const P=M,_=new Set([Uf,If,Df]),y=new Set([Qn,Bi,so,ta,Nf,Lf]),L=new Uint32Array(4),k=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]};let N=null,R=null;const x=[],A=[];let W=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let q=!1,Y=null,V=null,ne=null,te=null;this._outputColorSpace=Wn;let de=0,$=0,K=null,U=-1,G=null;const F=new Xt,Q=new Xt;let ce=null;const O=new pt(0);let ae=0,ve=t.width,Te=t.height,_e=1,He=null,xt=null;const tt=new Xt(0,0,ve,Te),Mt=new Xt(0,0,ve,Te);let Ct=!1;const ft=new lo,$t=new Gf;let Ot=!1,ln=!1;const Nt=new jt,vn=new oe,kt=new Xt,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let un=!1;function _n(){return K===null?_e:1}let Z=r;function sn(C,X){return t.getContext(C,X)}let mt,bt,Pe,Bt,Qe,nt,I,T,ee,xe,he,we,Ne,ge,me,Ce,Be,H,pe,Se,Re,be,De;try{const C={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bf}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),Z===null){const X="webgl2";if(Z=sn(X,C),Z===null)throw sn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(C){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),At("WebGLRenderer: "+C.message),C}function et(){mt=new cT(Z),mt.init(),Re=new Z1(Z,mt),bt=new QE(Z,mt,e,Re),Pe=new $1(Z,mt),bt.reversedDepthBuffer&&g&&Pe.buffers.depth.setReversed(!0),V=Z.createFramebuffer(),ne=Z.createFramebuffer(),te=Z.createFramebuffer(),Bt=new hT(Z),Qe=new U1,nt=new K1(Z,mt,Pe,Qe,bt,Re,Bt),I=new uT(B),T=new dS(Z),be=new ZE(Z,T),ee=new dT(Z,T,Bt,be),xe=new mT(Z,ee,T,be,Bt),H=new pT(Z,bt,nt),me=new eT(Qe),he=new I1(B,I,mt,bt,be,me),we=new iw(B,Qe),Ne=new O1,ge=new V1(mt),Be=new KE(B,I,Pe,xe,E,f),Ce=new Y1(B,xe,bt),De=new rw(Z,Bt,bt,Pe),pe=new JE(Z,mt,Bt),Se=new fT(Z,mt,Bt),Bt.programs=he.programs,B.capabilities=bt,B.extensions=mt,B.properties=Qe,B.renderLists=Ne,B.shadowMap=Ce,B.state=Pe,B.info=Bt}P!==Qn&&(W=new vT(P,t.width,t.height,h,o,l));const ye=new tw(B,Z);this.xr=ye,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const C=mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(C){C===void 0||C===_e||(_e=C,this.setSize(ve,Te,!1))},this.getSize=function(C){return C.set(ve,Te)},this.setSize=function(C,X,le=!0){if(ye.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=C,Te=X,t.width=Math.floor(C*_e),t.height=Math.floor(X*_e),le===!0&&(t.style.width=C+"px",t.style.height=X+"px"),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(ve*_e,Te*_e).floor()},this.setDrawingBufferSize=function(C,X,le){ve=C,Te=X,_e=le,t.width=Math.floor(C*le),t.height=Math.floor(X*le),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(P===Qn){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(tt)},this.setViewport=function(C,X,le,re){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,X,le,re),Pe.viewport(F.copy(tt).multiplyScalar(_n()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,X,le,re){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,X,le,re),Pe.scissor(Q.copy(Mt).multiplyScalar(_n()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(C){Pe.setScissorTest(Ct=C)},this.setOpaqueSort=function(C){He=C},this.setTransparentSort=function(C){xt=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,le=!0){let re=0;if(C){let ie=!1;if(K!==null){const Ie=K.texture.format;ie=_.has(Ie)}if(ie){const Ie=K.texture.type,Xe=y.has(Ie),Ue=Be.getClearColor(),ke=Be.getClearAlpha(),Je=Ue.r,it=Ue.g,ht=Ue.b;Xe?(L[0]=Je,L[1]=it,L[2]=ht,L[3]=ke,Z.clearBufferuiv(Z.COLOR,0,L)):(k[0]=Je,k[1]=it,k[2]=ht,k[3]=ke,Z.clearBufferiv(Z.COLOR,0,k))}else re|=Z.COLOR_BUFFER_BIT}X&&(re|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(re|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&Z.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),Y=C},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),W!==null&&W.dispose(),Be.dispose(),Ne.dispose(),ge.dispose(),nt.dispose(),Qe.dispose(),I.dispose(),xe.dispose(),ee.dispose(),be.dispose(),De.dispose(),he.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",fo),ye.removeEventListener("sessionend",Ti),wi.stop()};function at(C){C.preventDefault(),lu("WebGLRenderer: Context Lost."),q=!0}function Ve(){lu("WebGLRenderer: Context Restored."),q=!1;const C=Bt.autoReset,X=Ce.enabled,le=Ce.autoUpdate,re=Ce.needsUpdate,ie=Ce.type;et(),Bt.autoReset=C,Ce.enabled=X,Ce.autoUpdate=le,Ce.needsUpdate=re,Ce.type=ie}function Fe(C){At("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){const X=C.target;X.removeEventListener("dispose",ot),Ut(X)}function Ut(C){Jt(C),Qe.remove(C)}function Jt(C){const X=Qe.get(C).programs;X!==void 0&&(X.forEach(function(le){he.releaseProgram(le)}),(C.isShaderMaterial||C.isNodeMaterial)&&he.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,le,re,ie,Ie){X===null&&(X=zt);const Xe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ue=fa(C,X,le,re,ie);Pe.setMaterial(re,Xe);let ke=le.index,Je=1;if(re.wireframe===!0){if(ke=ee.getWireframeAttribute(le),ke===void 0)return;Je=2}const it=le.drawRange,ht=le.attributes.position;let Ye=it.start*Je,gt=(it.start+it.count)*Je;Ie!==null&&(Ye=Math.max(Ye,Ie.start*Je),gt=Math.min(gt,(Ie.start+Ie.count)*Je)),ke!==null?(Ye=Math.max(Ye,0),gt=Math.min(gt,ke.count)):ht!=null&&(Ye=Math.max(Ye,0),gt=Math.min(gt,ht.count));const Ht=gt-Ye;if(Ht<0||Ht===1/0)return;be.setup(ie,re,Ue,le,ke);let Dt,Pt=pe;if(ke!==null&&(Dt=T.get(ke),Pt=Se,Pt.setIndex(Dt)),ie.isMesh)re.wireframe===!0?(Pe.setLineWidth(re.wireframeLinewidth*_n()),Pt.setMode(Z.LINES)):Pt.setMode(Z.TRIANGLES);else if(ie.isLine){let Qt=re.linewidth;Qt===void 0&&(Qt=1),Pe.setLineWidth(Qt*_n()),ie.isLineSegments?Pt.setMode(Z.LINES):ie.isLineLoop?Pt.setMode(Z.LINE_LOOP):Pt.setMode(Z.LINE_STRIP)}else ie.isPoints?Pt.setMode(Z.POINTS):ie.isSprite&&Pt.setMode(Z.TRIANGLES);if(ie.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const Qt=ie._multiDrawStarts,je=ie._multiDrawCounts,cn=ie._multiDrawCount,Ke=ke?T.get(ke).bytesPerElement:1,Ai=Qe.get(re).currentProgram.getUniforms();for(let dn=0;dn<cn;dn++)Ai.setValue(Z,"_gl_DrawID",dn),Pt.render(Qt[dn]/Ke,je[dn])}else if(ie.isInstancedMesh)Pt.renderInstances(Ye,Ht,ie.count);else if(le.isInstancedBufferGeometry){const Qt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,je=Math.min(le.instanceCount,Qt);Pt.renderInstances(Ye,Ht,je)}else Pt.render(Ye,Ht)};function os(C,X,le,re){Y!==null&&C.isNodeMaterial&&Y.setObject(re,C),Ot===!0&&me.setState(C,le,!1),C.transparent===!0&&C.side===Fi&&C.forceSinglePass===!1?(C.side=jn,C.needsUpdate=!0,Or(C,X,re),C.side=ns,C.needsUpdate=!0,Or(C,X,re),C.side=Fi):Or(C,X,re)}this.compile=function(C,X,le=null){le===null&&(le=C),Y!==null&&Y.renderStart(C,X,le),R=ge.get(le),R.init(X),A.push(R),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(R.pushLight(ie),ie.castShadow&&R.pushShadow(ie))}),C!==le&&C.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(R.pushLight(ie),ie.castShadow&&R.pushShadow(ie))}),R.setupLights(),Y!==null&&Y.updateLights(R.state.lightsArray),ln=this.localClippingEnabled,Ot=me.init(this.clippingPlanes,ln),Ot===!0&&me.setGlobalState(this.clippingPlanes,X),Y!==null&&Ce.render(R.state.shadowsArray,le,X);const re=new Set;return C.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Ie=ie.material;if(Ie)if(Array.isArray(Ie))for(let Xe=0;Xe<Ie.length;Xe++){const Ue=Ie[Xe];os(Ue,le,X,ie),re.add(Ue)}else os(Ie,le,X,ie),re.add(Ie)}),R=A.pop(),Y!==null&&Y.renderEnd(),re},this.compileAsync=function(C,X,le=null){const re=this.compile(C,X,le);return new Promise(ie=>{function Ie(){if(re.forEach(function(Xe){const ke=Qe.get(Xe).currentProgram;(ke===void 0||ke.isReady())&&re.delete(Xe)}),re.size===0){ie(C);return}setTimeout(Ie,10)}mt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let la=null;function Su(C){la&&la(C)}function fo(){wi.stop()}function Ti(){wi.start()}const wi=new z0;wi.setAnimationLoop(Su),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(C){la=C,ye.setAnimationLoop(C),C===null?wi.stop():wi.start()},ye.addEventListener("sessionstart",fo),ye.addEventListener("sessionend",Ti),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Y!==null&&Y.renderStart(C,X);const le=ye.enabled===!0&&ye.isPresenting===!0,re=W!==null&&(K===null||le)&&W.begin(B,K);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(X),X=ye.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,X,K),R=ge.get(C,A.length),R.init(X),R.state.textureUnits=nt.getTextureUnits(),A.push(R),Nt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?$t.setFromArrayCamera(X):ft.setFromProjectionMatrix(Nt,Mi,X.reversedDepth),ln=this.localClippingEnabled,Ot=me.init(this.clippingPlanes,ln),N=Ne.get(C,x.length),N.init(),x.push(N),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const Xe=B.xr.getDepthSensingMesh();Xe!==null&&ls(Xe,X,-1/0,B.sortObjects)}ls(C,X,0,B.sortObjects),N.finish(),Y!==null&&Y.updateLights(R.state.lightsArray),B.sortObjects===!0&&N.sort(He,xt),un=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,un&&Be.addToRenderList(N,C),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&me.beginShadows();const ie=R.state.shadowsArray;if(Ce.render(ie,C,X),Ot===!0&&me.endShadows(),(re&&W.hasRenderPass())===!1){const Xe=N.opaque,Ue=N.transmissive;if(R.setupLights(),X.isArrayCamera){const ke=X.cameras;if(Ue.length>0)for(let Je=0,it=ke.length;Je<it;Je++){const ht=ke[Je];ua(Xe,Ue,C,ht)}un&&Be.render(C);for(let Je=0,it=ke.length;Je<it;Je++){const ht=ke[Je];ho(N,C,ht,ht.viewport)}}else Ue.length>0&&ua(Xe,Ue,C,X),un&&Be.render(C),ho(N,C,X)}K!==null&&$===0&&(nt.updateMultisampleRenderTarget(K),nt.updateRenderTargetMipmap(K)),re&&W.end(B),C.isScene===!0&&C.onAfterRender(B,C,X),be.resetDefaultState(),U=-1,G=null,A.pop(),A.length>0?(R=A[A.length-1],nt.setTextureUnits(R.state.textureUnits),Ot===!0&&me.setGlobalState(B.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?N=x[x.length-1]:N=null,Y!==null&&Y.renderEnd()};function ls(C,X,le,re){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)R.pushLight(C),C.castShadow&&R.pushShadow(C);else if(C.isSprite){const Xe=X.isArrayCamera?$t:ft;if(!C.frustumCulled||C.intersectsFrustum(Xe)){re&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Nt);const Ue=xe.update(C),ke=C.material;ke.visible&&N.push(C,Ue,ke,le,kt.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){const Xe=X.isArrayCamera?$t:ft;if(!C.frustumCulled||C.intersectsFrustum(Xe)){const Ue=xe.update(C),ke=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),kt.copy(Ue.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4(Nt)),Array.isArray(ke)){const Je=Ue.groups;for(let it=0,ht=Je.length;it<ht;it++){const Ye=Je[it],gt=ke[Ye.materialIndex];gt&&gt.visible&&N.push(C,Ue,gt,le,kt.z,Ye,X)}}else ke.visible&&N.push(C,Ue,ke,le,kt.z,null,X)}}}const Ie=C.children;for(let Xe=0,Ue=Ie.length;Xe<Ue;Xe++)ls(Ie[Xe],X,le,re)}function ho(C,X,le,re){const{opaque:ie,transmissive:Ie,transparent:Xe}=C;R.setupLightsView(le),Ot===!0&&me.setGlobalState(B.clippingPlanes,le),re&&Pe.viewport(F.copy(re)),ie.length>0&&Fr(ie,X,le),Ie.length>0&&Fr(Ie,X,le),Xe.length>0&&Fr(Xe,X,le),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function ua(C,X,le,re){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[re.id]===void 0){const Ye=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[re.id]=new ki(1,1,{generateMipmaps:!0,type:Ye?zi:Qn,minFilter:ea,samples:Math.max(4,bt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Ie=R.state.transmissionRenderTarget[re.id],Xe=re.viewport||F;Ie.setSize(Xe.z*B.transmissionResolutionScale,Xe.w*B.transmissionResolutionScale);const Ue=B.getRenderTarget(),ke=B.getActiveCubeFace(),Je=B.getActiveMipmapLevel();B.setRenderTarget(Ie),B.getClearColor(O),ae=B.getClearAlpha(),ae<1&&B.setClearColor(16777215,.5),B.clear(),un&&Be.render(le);const it=B.toneMapping;B.toneMapping=rr;const ht=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),R.setupLightsView(re),Ot===!0&&me.setGlobalState(B.clippingPlanes,re),Fr(C,le,re),nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let gt=0,Ht=X.length;gt<Ht;gt++){const Dt=X[gt],{object:Pt,geometry:Qt,material:je,group:cn}=Dt;if(je.side===Fi&&Pt.layers.test(re.layers)){const Ke=je.side;je.side=jn,je.needsUpdate=!0,ca(Pt,le,re,Qt,je,cn),je.side=Ke,je.needsUpdate=!0,Ye=!0}}Ye===!0&&(nt.updateMultisampleRenderTarget(Ie),nt.updateRenderTargetMipmap(Ie))}B.setRenderTarget(Ue,ke,Je),B.setClearColor(O,ae),ht!==void 0&&(re.viewport=ht),B.toneMapping=it}function Fr(C,X,le){const re=X.isScene===!0?X.overrideMaterial:null;for(let ie=0,Ie=C.length;ie<Ie;ie++){const Xe=C[ie],{object:Ue,geometry:ke,group:Je}=Xe;let it=Xe.material;it.allowOverride===!0&&re!==null&&(it=re),Ue.layers.test(le.layers)&&ca(Ue,X,le,ke,it,Je)}}function ca(C,X,le,re,ie,Ie){Y!==null&&ie.isNodeMaterial&&Y.setObject(C,ie),C.onBeforeRender(B,X,le,re,ie,Ie),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(B,X,le,re,C,Ie),ie.transparent===!0&&ie.side===Fi&&ie.forceSinglePass===!1?(ie.side=jn,ie.needsUpdate=!0,B.renderBufferDirect(le,X,re,ie,C,Ie),ie.side=ns,ie.needsUpdate=!0,B.renderBufferDirect(le,X,re,ie,C,Ie),ie.side=Fi):B.renderBufferDirect(le,X,re,ie,C,Ie),C.onAfterRender(B,X,le,re,ie,Ie)}function da(C){let X=0;for(const le of C)le.texture!==null&&X++;return X}function Or(C,X,le){X.isScene!==!0&&(X=zt);const re=Qe.get(C),ie=R.state.lights,Ie=R.state.shadowsArray,Xe=ie.state.version,Ue=he.getParameters(C,ie.state,Ie,X,le,R.state.lightProbeGridArray),ke=he.getProgramCacheKey(Ue);let Je=re.programs;re.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,re.fog=X.fog;const it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;re.envMap=I.get(C.envMap||re.environment,it),re.envMapRotation=re.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",ot),Je=new Map,re.programs=Je,re.programVariants=new Map);let ht=Je.get(ke);if(ht!==void 0){if(re.currentProgram===ht&&re.lightsStateVersion===Xe)return po(C,Ue),ht}else Ue.uniforms=he.getUniforms(C),Y!==null&&C.isNodeMaterial&&Y.build(C,le,Ue),C.onBeforeCompile(Ue,B),ht=he.acquireProgram(Ue,ke),Je.set(ke,ht),re.uniforms=Ue.uniforms;const Ye=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=me.uniform),po(C,Ue),re.needsLights=us(C),re.lightsStateVersion=Xe,re.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.sunLights.value=ie.state.sun,Ye.sunLightShadows.value=ie.state.sunShadow,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ye.sunShadowCascade.value=ie.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),re.numLightProbeGrids=da(R.state.lightProbeGridArray),re.currentProgram=ht,re.uniformsList=null,ht}function Mu(C,X,le,re,ie){const Ie=Qe.get(C),Xe=Ie.currentProgram.id+","+re+","+ie;let Ue=Ie.programVariants.get(Xe);return Ue===void 0?(Ue=Or(C,X,le),Ie.programVariants.set(Xe,Ue)):(Ie.currentProgram=Ue,Ie.uniformsList=null,Ie.outputColorSpace=re,Ie.toneMapping=ie),Ue}function qt(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=tu.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function po(C,X){const le=Qe.get(C);le.outputColorSpace=X.outputColorSpace,le.batching=X.batching,le.batchingColor=X.batchingColor,le.instancing=X.instancing,le.instancingColor=X.instancingColor,le.instancingMorph=X.instancingMorph,le.skinning=X.skinning,le.morphTargets=X.morphTargets,le.morphNormals=X.morphNormals,le.morphColors=X.morphColors,le.morphTargetsCount=X.morphTargetsCount,le.numClippingPlanes=X.numClippingPlanes,le.numIntersection=X.numClipIntersection,le.vertexAlphas=X.vertexAlphas,le.vertexTangents=X.vertexTangents,le.toneMapping=X.toneMapping}function fa(C,X,le,re,ie){X.isScene!==!0&&(X=zt),nt.resetTextureUnits();const Ie=X.fog,Xe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?X.environment:null,Ue=K===null?B.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Et.workingColorSpace,ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Je=I.get(re.envMap||Xe,ke),it=re.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ht=!!le.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ye=!!le.morphAttributes.position,gt=!!le.morphAttributes.normal,Ht=!!le.morphAttributes.color;let Dt=rr;re.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Dt=B.toneMapping);const Pt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Qt=Pt!==void 0?Pt.length:0,je=Qe.get(re),cn=R.state.lights;if(Ot===!0&&(ln===!0||C!==G)){const Tt=C===G&&re.id===U;me.setState(re,C,Tt)}let Ke=!1,Ai=!1;re.version===je.__version?je.needsLights&&je.lightsStateVersion!==cn.state.version||ie.isBatchedMesh&&je.batching===!1||!ie.isBatchedMesh&&je.batching===!0||ie.isBatchedMesh&&je.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&je.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&je.instancing===!1||!ie.isInstancedMesh&&je.instancing===!0||ie.isSkinnedMesh&&je.skinning===!1||!ie.isSkinnedMesh&&je.skinning===!0||ie.isInstancedMesh&&je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&je.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&je.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&je.instancingMorph===!1&&ie.morphTexture!==null||je.envMap!==Je||re.fog===!0&&je.fog!==Ie||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==me.numPlanes||je.numIntersection!==me.numIntersection)||je.vertexAlphas!==it||je.vertexTangents!==ht||je.morphTargets!==Ye||je.morphNormals!==gt||je.morphColors!==Ht||je.morphTargetsCount!==Qt||je.numLightProbeGrids!==da(R.state.lightProbeGridArray)?Ke=!0:(je.outputColorSpace!==Ue||je.toneMapping!==Dt)&&(Ai=!0):(Ke=!0,je.__version=re.version);let dn=je.currentProgram;(Ke===!0||Ai===!0)&&(dn=Ai===!0?Mu(re,X,ie,Ue,Dt):Or(re,X,ie),Y&&re.isNodeMaterial&&Y.onUpdateProgram(re,dn,je));let or=!1,ui=!1,Ci=!1;const St=dn.getUniforms(),en=je.uniforms;if(Pe.useProgram(dn.program)&&(or=!0,ui=!0,Ci=!0),re.id!==U&&(U=re.id,ui=!0),or||G!==C){Pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(Z,"projectionMatrix",C.projectionMatrix),St.setValue(Z,"viewMatrix",C.matrixWorldInverse);const Ft=St.map.cameraPosition;Ft!==void 0&&Ft.setValue(Z,vn.setFromMatrixPosition(C.matrixWorld)),bt.logarithmicDepthBuffer&&St.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&St.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,ui=!0,Ci=!0)}if(je.needsLights&&(cn.state.sunShadowMap.length>0&&St.setValue(Z,"sunShadowMap",cn.state.sunShadowMap,nt),cn.state.directionalShadowMap.length>0&&St.setValue(Z,"directionalShadowMap",cn.state.directionalShadowMap,nt),cn.state.spotShadowMap.length>0&&St.setValue(Z,"spotShadowMap",cn.state.spotShadowMap,nt),cn.state.pointShadowMap.length>0&&St.setValue(Z,"pointShadowMap",cn.state.pointShadowMap,nt)),ie.isSkinnedMesh){St.setOptional(Z,ie,"bindMatrix"),St.setOptional(Z,ie,"bindMatrixInverse");const Tt=ie.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),St.setValue(Z,"boneTexture",Tt.boneTexture,nt))}ie.isBatchedMesh&&(St.setOptional(Z,ie,"batchingTexture"),St.setValue(Z,"batchingTexture",ie._matricesTexture,nt),St.setOptional(Z,ie,"batchingIdTexture"),St.setValue(Z,"batchingIdTexture",ie._indirectTexture,nt),St.setOptional(Z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&St.setValue(Z,"batchingColorTexture",ie._colorsTexture,nt));const wn=le.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&H.update(ie,le,dn),(ui||je.receiveShadow!==ie.receiveShadow)&&(je.receiveShadow=ie.receiveShadow,St.setValue(Z,"receiveShadow",ie.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&X.environment!==null&&(en.envMapIntensity.value=X.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=aw()),ui){if(St.setValue(Z,"toneMappingExposure",B.toneMappingExposure),je.needsLights&&mo(en,Ci),Ie&&re.fog===!0&&we.refreshFogUniforms(en,Ie),we.refreshMaterialUniforms(en,re,_e,Te,R.state.transmissionRenderTarget[C.id]),je.needsLights&&je.numLightProbeGrids>0){const Tt=D;let Ft=0;for(const fn of R.state.lightProbeGridArray)fn.texture!==null&&(Tt.textures[Ft]=fn.texture,Tt.min[Ft]=fn.boundingBox.min,Tt.max[Ft]=fn.boundingBox.max,Tt.resolution[Ft]=fn.resolution,Tt.intensity[Ft]=fn.intensity,Ft++);for(const fn in Tt)Tt[fn].length=Ft;en.probesSH.value=Tt.textures,en.probesMin.value=Tt.min,en.probesMax.value=Tt.max,en.probesResolution.value=Tt.resolution,en.probesIntensity.value=Tt.intensity}tu.upload(Z,qt(je),en,nt)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(tu.upload(Z,qt(je),en,nt),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&St.setValue(Z,"center",ie.center),St.setValue(Z,"modelViewMatrix",ie.modelViewMatrix),St.setValue(Z,"normalMatrix",ie.normalMatrix),St.setValue(Z,"modelMatrix",ie.matrixWorld),re.uniformsGroups!==void 0){const Tt=re.uniformsGroups;for(let Ft=0,fn=Tt.length;Ft<fn;Ft++){const lr=Tt[Ft];De.update(lr,dn),De.bind(lr,dn)}}return dn}function mo(C,X){C.ambientLightColor.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function us(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(C,X,le){const re=Qe.get(C);re.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Qe.get(C.texture).__webglTexture=X,Qe.get(C.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:le,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const le=Qe.get(C);le.__webglFramebuffer=X,le.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,le=0){K=C,de=X,$=le;let re=null,ie=!1,Ie=!1;if(C){const Ue=Qe.get(C);if(Ue.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(Z.FRAMEBUFFER,Ue.__webglFramebuffer),F.copy(C.viewport),Q.copy(C.scissor),ce=C.scissorTest,Pe.viewport(F),Pe.scissor(Q),Pe.setScissorTest(ce),U=-1;return}else if(Ue.__webglFramebuffer===void 0)nt.setupRenderTarget(C);else if(Ue.__hasExternalTextures)nt.rebindTextures(C,Qe.get(C.texture).__webglTexture,Qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const it=C.depthTexture;if(Ue.__boundDepthTexture!==it){if(it!==null&&Qe.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(C)}}const ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ie=!0);const Je=Qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Je[X])?re=Je[X][le]:re=Je[X],ie=!0):C.samples>0&&nt.useMultisampledRTT(C)===!1?re=Qe.get(C).__webglMultisampledFramebuffer:Array.isArray(Je)?re=Je[le]:re=Je,F.copy(C.viewport),Q.copy(C.scissor),ce=C.scissorTest}else F.copy(tt).multiplyScalar(_e).round(),Q.copy(Mt).multiplyScalar(_e).round(),ce=Ct;if(le!==0&&(re=V),Pe.bindFramebuffer(Z.FRAMEBUFFER,re)&&Pe.drawBuffers(C,re),Pe.viewport(F),Pe.scissor(Q),Pe.setScissorTest(ce),ie){const Ue=Qe.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,le)}else if(Ie){const Ue=X;for(let ke=0;ke<C.textures.length;ke++){const Je=Qe.get(C.textures[ke]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ke,Je.__webglTexture,le,Ue)}}else if(C!==null&&le!==0){const Ue=Qe.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ue.__webglTexture,le)}U=-1};function go(C){const X=Qe.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=bt.textureFormatReadable(C.format),X.__typeReadable=bt.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,le,re,ie,Ie,Xe,Ue=0){if(!(C&&C.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(ke=ke[Xe]),Array.isArray(ke)&&(ke=ke[0]),ke){const Je=Pe.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,ke);try{const it=C.textures[Ue],ht=it.format,Ye=it.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ue);const gt=go(it);if(gt.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-re&&le>=0&&le<=C.height-ie&&Z.readPixels(X,le,re,ie,Re.convert(ht),Re.convert(Ye),Ie)}finally{Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,X,le,re,ie,Ie,Xe,Ue=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(ke=ke[Xe]),Array.isArray(ke)&&(ke=ke[0]),ke)if(X>=0&&X<=C.width-re&&le>=0&&le<=C.height-ie){const Je=Pe.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,ke);const it=C.textures[Ue],ht=it.format,Ye=it.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ue);const gt=go(it);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ht),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ie.byteLength,Z.STREAM_READ),Z.readPixels(X,le,re,ie,Re.convert(ht),Re.convert(Ye),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,Je);const Dt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await oy(Z,Dt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ht),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ie),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ht),Z.deleteSync(Dt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,le=0){const re=Math.pow(2,-le),ie=Math.floor(C.image.width*re),Ie=Math.floor(C.image.height*re),Xe=X!==null?X.x:0,Ue=X!==null?X.y:0;nt.setTexture2D(C,0),Pe.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,le,0,0,Xe,Ue,ie,Ie),Pe.unbindTexture()},this.copyTextureToTexture=function(C,X,le=null,re=null,ie=0,Ie=0){let Xe,Ue,ke,Je,it,ht,Ye,gt,Ht;const Dt=C.isCompressedTexture?C.mipmaps[Ie]:C.image;if(le!==null)Xe=le.max.x-le.min.x,Ue=le.max.y-le.min.y,ke=le.isBox3?le.max.z-le.min.z:1,Je=le.min.x,it=le.min.y,ht=le.isBox3?le.min.z:0;else{const St=Math.pow(2,-ie);Xe=Math.floor(C.width*St),Ue=Math.floor(C.height*St),C.isDataArrayTexture?ke=Dt.depth:C.isData3DTexture?ke=Math.floor(Dt.depth*St):ke=1,Je=0,it=0,ht=0}re!==null?(Ye=re.x,gt=re.y,Ht=re.z):(Ye=0,gt=0,Ht=0);const Pt=Re.convert(X.format),Qt=Re.convert(X.type);let je;X.isData3DTexture?(nt.setTexture3D(X,0),je=Z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(nt.setTexture2DArray(X,0),je=Z.TEXTURE_2D_ARRAY):(nt.setTexture2D(X,0),je=Z.TEXTURE_2D),Pe.activeTexture(Z.TEXTURE0),Pe.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,X.flipY),Pe.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Pe.pixelStorei(Z.UNPACK_ALIGNMENT,X.unpackAlignment);const cn=Pe.getParameter(Z.UNPACK_ROW_LENGTH),Ke=Pe.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ai=Pe.getParameter(Z.UNPACK_SKIP_PIXELS),dn=Pe.getParameter(Z.UNPACK_SKIP_ROWS),or=Pe.getParameter(Z.UNPACK_SKIP_IMAGES);Pe.pixelStorei(Z.UNPACK_ROW_LENGTH,Dt.width),Pe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Dt.height),Pe.pixelStorei(Z.UNPACK_SKIP_PIXELS,Je),Pe.pixelStorei(Z.UNPACK_SKIP_ROWS,it),Pe.pixelStorei(Z.UNPACK_SKIP_IMAGES,ht);const ui=C.isDataArrayTexture||C.isData3DTexture,Ci=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const St=Qe.get(C),en=Qe.get(X),wn=Qe.get(St.__renderTarget),Tt=Qe.get(en.__renderTarget);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,wn.__webglFramebuffer),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ft=0;Ft<ke;Ft++)ui&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qe.get(C).__webglTexture,ie,ht+Ft),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qe.get(X).__webglTexture,Ie,Ht+Ft)),Z.blitFramebuffer(Je,it,Je+Xe,it+Ue,Ye,gt,Ye+Xe,gt+Ue,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||C.isRenderTargetTexture||Qe.has(C)){const St=Qe.get(C),en=Qe.get(X);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,ne),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,te);for(let wn=0;wn<ke;wn++)ui?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,St.__webglTexture,ie,ht+wn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,St.__webglTexture,ie),Ci?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,en.__webglTexture,Ie,Ht+wn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,en.__webglTexture,Ie),ie!==0?Z.blitFramebuffer(Je,it,Je+Xe,it+Ue,Ye,gt,Ye+Xe,gt+Ue,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ci?Z.copyTexSubImage3D(je,Ie,Ye,gt,Ht+wn,Je,it,Xe,Ue):Z.copyTexSubImage2D(je,Ie,Ye,gt,Je,it,Xe,Ue);Pe.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ci?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(je,Ie,Ye,gt,Ht,Xe,Ue,ke,Pt,Qt,Dt.data):X.isCompressedArrayTexture?Z.compressedTexSubImage3D(je,Ie,Ye,gt,Ht,Dt.width,Dt.height,ke,Pt,Dt.data):Z.texSubImage3D(je,Ie,Ye,gt,Ht,Xe,Ue,ke,Pt,Qt,Dt):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ie,Ye,gt,Xe,Ue,Pt,Qt,Dt.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ie,Ye,gt,Dt.width,Dt.height,Pt,Dt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ie,Ye,gt,Xe,Ue,Pt,Qt,Dt);Pe.pixelStorei(Z.UNPACK_ROW_LENGTH,cn),Pe.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ke),Pe.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ai),Pe.pixelStorei(Z.UNPACK_SKIP_ROWS,dn),Pe.pixelStorei(Z.UNPACK_SKIP_IMAGES,or),Ie===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Z.generateMipmap(je),Pe.unbindTexture()},this.initRenderTarget=function(C){Qe.get(C).__webglFramebuffer===void 0&&nt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?nt.setTextureCube(C,0):C.isData3DTexture?nt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?nt.setTexture2DArray(C,0):nt.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){de=0,$=0,K=null,Pe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}const zg=new Map,Hg={greens:{leafA:"#4E9A51",leafB:"#73BC6E",accent:"#A8DC8E"},herbs:{leafA:"#3D8B5E",leafB:"#5DAE7A",accent:"#9AD4A8"},fruiting:{leafA:"#3E8E41",leafB:"#66BB6A",accent:"#E5534B"},roots:{leafA:"#558B2F",leafB:"#7CB342",accent:"#E68A3E"},flowers:{leafA:"#438945",leafB:"#6BB06D",accent:"#F4B942"},custom:{leafA:"#4A8C56",leafB:"#72B57D",accent:"#B8DFB5"}};function lw(s,e,t,r="custom"){const o=`${s}|${e}|${t}|${r}`,l=zg.get(o);if(l)return l;const c=256,h=document.createElement("canvas");h.width=c,h.height=c;const f=h.getContext("2d"),p=Hg[r]??Hg.custom,v=f.createRadialGradient(128,118,16,128,118,102);v.addColorStop(0,"rgba(255, 255, 255, 0.92)"),v.addColorStop(.65,"rgba(245, 244, 238, 0.72)"),v.addColorStop(1,"rgba(245, 244, 238, 0)"),f.fillStyle=v,f.beginPath(),f.arc(128,118,102,0,Math.PI*2),f.fill();const S=[{x:92,y:128,rx:32,ry:16,rot:-.6,color:p.leafA},{x:164,y:128,rx:32,ry:16,rot:.6,color:p.leafA},{x:108,y:92,rx:28,ry:15,rot:-.9,color:p.leafB},{x:148,y:92,rx:28,ry:15,rot:.9,color:p.leafB},{x:128,y:142,rx:34,ry:16,rot:0,color:p.leafA}];for(const k of S)f.save(),f.translate(k.x,k.y),f.rotate(k.rot),f.fillStyle=k.color,f.beginPath(),f.ellipse(0,0,k.rx,k.ry,0,0,Math.PI*2),f.fill(),f.restore();f.font='88px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillText(t,128,114);const g=e.length>15?`${e.slice(0,14)}…`:e;f.font='700 24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';const M=f.measureText(g).width,E=Math.min(236,Math.max(96,M+28)),P=38,_=(c-E)/2,y=196;f.fillStyle="rgba(26, 38, 28, 0.88)",f.beginPath(),f.roundRect(_,y,E,P,19),f.fill(),f.strokeStyle="rgba(255, 255, 255, 0.65)",f.lineWidth=2,f.stroke(),f.fillStyle="#FFFFFF",f.textBaseline="middle",f.fillText(g,128,y+P/2+1);const L=new Zy(h);return L.colorSpace=Wn,L.needsUpdate=!0,zg.set(o,L),L}const uw=({tower:s,color:e,activeTierIndex:t,onSelectTier:r,onSelectPocket:o})=>{const l=Oe.useRef(null),[c,h]=Oe.useState(!1),f=Oe.useRef(c);f.current=c;const p=Oe.useRef(r);p.current=r;const v=Oe.useRef(o);v.current=o;const S=Oe.useRef(.45),g=Oe.useRef(0),M=Oe.useRef(t);M.current=t;const E=Oe.useRef([]);return Oe.useEffect(()=>{E.current.forEach((P,_)=>{P.visible=_===t})},[t]),Oe.useEffect(()=>{const P=l.current;if(!P)return;const _=P.clientWidth||280,y=P.clientHeight||360,L=new ky,k=s.tiers.length,D=.84,N=k*D+1.55,R=new yi(38,_/y,.1,100),x=Ty.degToRad(R.fov),A=N/2/Math.tan(x/2),W=Math.max(7.2,A*1.18);R.position.set(0,N*.1+.9,W),R.lookAt(0,-.05,0);const B=new ow({antialias:!0,alpha:!0});B.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),B.setSize(_,y),B.outputColorSpace=Wn,P.innerHTML="",P.appendChild(B.domElement);const q=new oS(16777215,.85);L.add(q);const Y=new mg(16775920,1.15);Y.position.set(4,7,5),L.add(Y);const V=new mg(14477532,.55);V.position.set(-5,2,-3),L.add(V);const ne=new ts;L.add(ne);const te=new js({color:new pt(e.hex),roughness:.52,metalness:.05}),de=new js({color:new pt(e.shadeHex),roughness:.65,metalness:.05}),$=new js({color:new pt(e.highlightHex),roughness:.45,metalness:.05}),K=new js({color:new pt("#3b281c"),roughness:.95}),U=new js({color:new pt("#3a3e42"),roughness:.6,metalness:.2}),G=new L0({color:new pt("#1e2920"),side:Fi}),F=[],Q=[te,de,$,K,U,G],ce=[];E.current=[];const O=k*D/2,ae=new Nr(.86,.72,.34,18);F.push(ae);const ve=new Ln(ae,te);ve.position.y=O+.24,ne.add(ve);const Te=new Nr(.32,.36,.08,16);F.push(Te);const _e=new Ln(Te,de);_e.position.y=O+.42,ne.add(_e);const He=new Nr(.34,.26,.56,8),xt=new Vf(.28,12),tt=new Wf(.11,.24,5),Mt=new Nr(1.06,.94,D-.06,6),Ct=new du(1.04,.045,8,24),ft=new du(1.36,.035,8,36);F.push(He,xt,tt,Mt,Ct,ft);const $t=new js({color:new pt("#4d9452"),roughness:.75});Q.push($t),s.tiers.forEach((T,ee)=>{const xe=O-ee*D-D/2,he=ee%2*(Math.PI/6),we=new ts;we.position.y=xe,we.rotation.y=he,ne.add(we);const Ne=new Ln(Mt,te);Ne.userData={tierIndex:ee},we.add(Ne),ce.push(Ne);const ge=new Ln(Ct,$);ge.rotation.x=Math.PI/2,ge.position.y=(D-.06)/2,we.add(ge);const me=new Ln(ft,G);me.rotation.x=Math.PI/2,me.position.y=-.04,me.visible=ee===M.current,we.add(me),E.current.push(me),T.pockets.forEach((Ce,Be)=>{const H=Be*Math.PI*2/6,pe=.96,Se=Math.sin(H)*pe,Re=Math.cos(H)*pe,be=new ts;be.position.set(Se,-.04,Re),be.rotation.y=H,we.add(be);const De=new Ln(He,$);De.rotation.x=.22,De.userData={tierIndex:ee,pocketIndex:Be},be.add(De),ce.push(De);const et=new Ln(xt,K);et.position.set(0,.24,.06),et.rotation.x=-Math.PI/2+.22,et.userData={tierIndex:ee,pocketIndex:Be},be.add(et),ce.push(et);const ye=li(Ce.plantId),at=io(Ce),Ve=Ce.customEmoji||(ye==null?void 0:ye.emoji);if(at){const Fe=new Ln(tt,$t);Fe.position.set(0,.34,.08),Fe.rotation.x=.25,be.add(Fe);const ot=lw(Ce.plantId||at,at,Ve||"🌱",(ye==null?void 0:ye.category)||"custom"),Ut=new b0({map:ot,transparent:!0,depthTest:!0});Q.push(Ut);const Jt=new qy(Ut);Jt.position.set(0,.56,.24),Jt.scale.set(.68,.68,1),Jt.userData={tierIndex:ee,pocketIndex:Be},be.add(Jt),ce.push(Jt)}})});const Ot=-O-.16,ln=new Nr(1.12,1.15,.16,18);F.push(ln);const Nt=new Ln(ln,U);Nt.position.y=Ot,ne.add(Nt);const vn=new uS,kt=new ut;let zt=!1,un=0,_n=0,Z=0,sn=0;const mt=B.domElement,bt=T=>{zt=!0,un=T.clientX,_n=T.clientY,Z=T.clientX,sn=0,g.current=0,mt.setPointerCapture(T.pointerId)},Pe=T=>{if(!zt)return;const ee=T.clientX-Z,xe=T.clientY-_n;sn=Math.max(sn,Math.hypot(T.clientX-un,xe)),Z=T.clientX;const he=ee*.011;S.current+=he,g.current=he},Bt=T=>{if(zt&&(zt=!1,mt.hasPointerCapture(T.pointerId)&&mt.releasePointerCapture(T.pointerId),sn<7)){const ee=mt.getBoundingClientRect();kt.x=(T.clientX-ee.left)/ee.width*2-1,kt.y=-((T.clientY-ee.top)/ee.height)*2+1,vn.setFromCamera(kt,R);const xe=vn.intersectObjects(ce,!1);if(xe.length>0){const he=xe[0].object.userData;typeof he.tierIndex=="number"&&(p.current(he.tierIndex),typeof he.pocketIndex=="number"&&v.current(he.tierIndex,he.pocketIndex))}}};mt.addEventListener("pointerdown",bt),mt.addEventListener("pointermove",Pe),mt.addEventListener("pointerup",Bt),mt.addEventListener("pointercancel",Bt);const Qe=new ResizeObserver(T=>{const ee=T[0];if(!ee)return;const xe=ee.contentRect.width,he=ee.contentRect.height;xe>0&&he>0&&(R.aspect=xe/he,R.updateProjectionMatrix(),B.setSize(xe,he))});Qe.observe(P);let nt=0;const I=()=>{nt=requestAnimationFrame(I),zt||(Math.abs(g.current)>5e-4?(S.current+=g.current,g.current*=.93):f.current&&(S.current+=.006)),ne.rotation.y=S.current,B.render(L,R)};return I(),()=>{cancelAnimationFrame(nt),Qe.disconnect(),mt.removeEventListener("pointerdown",bt),mt.removeEventListener("pointermove",Pe),mt.removeEventListener("pointerup",Bt),mt.removeEventListener("pointercancel",Bt),F.forEach(T=>T.dispose()),Q.forEach(T=>T.dispose()),B.dispose()}},[s,e.hex,e.shadeHex,e.highlightHex]),b.jsxs("div",{className:"tower-3d-wrap",children:[b.jsx("div",{ref:l,className:"tower-3d-canvas",role:"img","aria-label":`Interactive 3D ${s.name} in ${e.name}. Drag to spin, tap a pocket to plant.`}),b.jsxs("div",{className:"tower-3d-controls",children:[b.jsx("button",{type:"button",className:"tower-3d-btn","aria-label":"Spin tower left",onClick:()=>{g.current=-.07},children:b.jsx(jg,{size:16})}),b.jsxs("button",{type:"button",className:"tower-3d-btn","aria-pressed":c,"aria-label":c?"Pause auto-spin":"Auto-spin tower",onClick:()=>h(P=>!P),children:[c?b.jsx(K_,{size:15}):b.jsx(Z_,{size:15}),b.jsx("span",{children:c?"Spinning":"Spin"})]}),b.jsx("button",{type:"button",className:"tower-3d-btn","aria-label":"Spin tower right",onClick:()=>{g.current=.07},children:b.jsx(qg,{size:16})})]}),b.jsx("span",{className:"stack-hint",children:"Drag to spin 360° · Tap any pocket to plant"})]})};function cw(s,e){return s===0?"Top Tier · Most Sun":s===e-1?"Bottom Tier · Cooler & Shadier":"Middle Tier · Balanced"}function dw(s,e){return s===0?"Top tier gets maximum sun and drains fastest — ideal for strawberries, basil, rosemary, and dwarf tomatoes.":s===e-1?"Bottom tier stays cooler and holds moisture longer — great for lettuce, spinach, cilantro, and trailing vines.":"Middle tiers get balanced light and airflow — great for kale, bush beans, chives, parsley, and radishes."}const fw=({tower:s,color:e,activeTierIndex:t,onTierChange:r,onSelectPocket:o})=>{const l=Oe.useRef(null),c=Oe.useRef(null),h=Oe.useRef(null),f=Oe.useRef(null),p=Oe.useRef(null),v=Oe.useRef(t),S=Oe.useRef(null),g=Oe.useRef(null),M=s.tiers.length;Oe.useEffect(()=>{const N=l.current;if(!N)return;const R=N.children[t];if(!R)return;if(E(N)!==t){p.current=t;const A=R.offsetLeft-(N.clientWidth-R.offsetWidth)/2;N.scrollTo({left:A})}v.current=t},[t,s.id]);function E(N){const R=Array.from(N.children);if(R.length===0)return 0;const x=N.scrollLeft+N.clientWidth/2;let A=0,W=1/0;for(let B=0;B<R.length;B++){const q=R[B],Y=q.offsetLeft+q.offsetWidth/2,V=Math.abs(Y-x);V<W&&(W=V,A=B)}return A}function P(N){const R=l.current;if(!R)return;const x=Math.max(0,Math.min(M-1,N)),A=R.children[x];if(!A)return;p.current=x,r(x);const W=A.offsetLeft-(R.clientWidth-A.offsetWidth)/2;R.scrollTo({left:W})}function _(){const N=l.current;if(!N)return;const R=E(N);p.current!==null&&R!==p.current||(p.current=null,R!==v.current&&(v.current=R,r(R),f.current&&(f.current.textContent=`Tier ${R+1} of ${M}`)))}Oe.useEffect(()=>{const N=l.current;if(!N||!("onscrollend"in window))return;const R=()=>_();return N.addEventListener("scrollend",R),()=>N.removeEventListener("scrollend",R)});function y(){p.current===null&&S.current===null&&(S.current=requestAnimationFrame(()=>{S.current=null;const N=l.current;if(!N)return;const R=E(N);R!==t&&r(R)}),"onscrollend"in window||(g.current!==null&&globalThis.clearTimeout(g.current),g.current=globalThis.setTimeout(_,140)))}function L(){var R;if(t<=0)return;const N=t-1;N===0&&document.activeElement===c.current&&((R=h.current)==null||R.focus()),P(N)}function k(){var R;if(t>=M-1)return;const N=t+1;N===M-1&&document.activeElement===h.current&&((R=c.current)==null||R.focus()),P(N)}function D(N){const R=li(N.plantId),x=mu(N.plantId,N.varietyId),A=io(N),W=N.customEmoji||(R==null?void 0:R.emoji),B=N.customDays||(x==null?void 0:x.daysToHarvest)||(R==null?void 0:R.daysToHarvest),q=Rf(N);return A?b.jsxs(b.Fragment,{children:[N.photoDataUrl&&b.jsx("span",{className:"pocket-photo-badge",title:"Has growth photo","aria-hidden":"true",children:b.jsx(Vg,{size:10})}),b.jsx("span",{className:"pocket-emoji","aria-hidden":"true",children:W||"🌱"}),b.jsx("span",{className:"pocket-plant-name",children:A}),q?b.jsx("span",{className:`pocket-harvest-pill ${q.isReady?"ready":""}`,children:q.label}):B&&b.jsx("span",{className:"pocket-note-dot",children:B})]}):b.jsxs(b.Fragment,{children:[b.jsx(Xg,{size:20,style:{color:"var(--text-muted)",marginTop:"0.4rem"}}),b.jsx("span",{className:"pocket-empty-label",children:"Tap to plant"})]})}return b.jsx("section",{className:"card carousel-card","aria-roledescription":"carousel","aria-label":`${s.name} levels`,children:b.jsxs("div",{className:"carousel",children:[b.jsxs("div",{className:"carousel-top-bar",children:[b.jsxs("div",{className:"carousel-controls",children:[b.jsx("button",{ref:c,type:"button",className:"nav-circle-btn",onClick:L,disabled:t===0,"aria-label":"Previous tier",children:b.jsx(X_,{size:20})}),b.jsx("button",{ref:h,type:"button",className:"nav-circle-btn",onClick:k,disabled:t===M-1,"aria-label":"Next tier",children:b.jsx(Wg,{size:20})})]}),b.jsx("nav",{className:"carousel-markers","aria-label":"Choose a tier",children:s.tiers.map((N,R)=>b.jsxs("button",{type:"button",className:"tier-pill-btn","aria-current":R===t?"true":void 0,"aria-label":`Go to Tier ${N.tierNumber}`,onClick:()=>P(R),children:["T",N.tierNumber]},N.tierNumber))})]}),b.jsx("div",{ref:l,className:"carousel-track",tabIndex:0,role:"group","aria-label":"Tower tiers — swipe left or right",onScroll:y,children:s.tiers.map((N,R)=>{const x=N.pockets.filter(A=>A.plantId!==null||A.customName).length;return b.jsxs("div",{className:"carousel-slide",role:"group","aria-roledescription":"slide","aria-label":`Tier ${N.tierNumber} of ${M}`,children:[b.jsxs("div",{className:"tier-slide-header",children:[b.jsxs("h2",{className:"tier-title",children:["Tier ",N.tierNumber,b.jsx("span",{className:"tier-tag",children:cw(R,M)})]}),b.jsxs("span",{className:"tier-count",children:[x," / 6 pockets planted"]})]}),b.jsxs("div",{className:"planter-ring-stage",style:{"--tower-color":e.hex,"--tower-shade":e.shadeHex,"--tower-highlight":e.highlightHex,"--tower-text":e.textOnColor==="dark"?"#1E2920":"#FFFFFF"},children:[b.jsxs("div",{className:"topdown-ring","aria-label":`Top-down view of Tier ${N.tierNumber}`,children:[b.jsx("div",{className:"topdown-shell","aria-hidden":"true"}),b.jsxs("div",{className:"topdown-center-hub","aria-hidden":"true",children:[b.jsxs("span",{className:"topdown-hub-tier",children:["Tier ",N.tierNumber]}),b.jsx("span",{className:"topdown-hub-sub",children:R%2===1?"30° offset":"Top-down"})]}),N.pockets.map((A,W)=>{const B=!A.plantId&&!A.customName,Y=(-90+W*60+R%2*30)*Math.PI/180,V=34.5,ne=50+V*Math.cos(Y),te=50+V*Math.sin(Y);return b.jsxs("button",{type:"button",className:`topdown-pocket ${B?"empty":""}`,style:{left:`${ne}%`,top:`${te}%`},onClick:()=>o(R,A.pocketIndex),"aria-label":`Tier ${N.tierNumber}, Pocket ${A.pocketIndex+1}: ${io(A)||"Empty"}`,children:[b.jsxs("span",{className:"pocket-num",children:["#",A.pocketIndex+1]}),D(A)]},A.pocketIndex)})]}),b.jsxs("div",{className:"tier-tip-banner",children:[b.jsx(nx,{size:16,style:{flexShrink:0,color:"#C98A1C"}}),b.jsx("span",{children:dw(R,M)})]}),(()=>{const A=mx(N),W=N.pockets.map(q=>t0(li(q.plantId),R,M)).filter(Boolean),B=Array.from(new Set(W));return b.jsxs(b.Fragment,{children:[A.slice(0,2).map((q,Y)=>b.jsxs("div",{className:"tier-tip-banner",style:{background:"#edf5ef",borderColor:"#c3dec9"},children:[b.jsx(Yg,{size:15,style:{flexShrink:0,color:"#2D5A3C"}}),b.jsx("span",{children:q})]},Y)),B.slice(0,1).map((q,Y)=>b.jsxs("div",{className:"tier-tip-banner",style:{background:"#fff8e8",borderColor:"#edd498"},children:[b.jsx(Kg,{size:15,style:{flexShrink:0,color:"#B8760A"}}),b.jsx("span",{children:q})]},Y))]})})()]})]},N.tierNumber)})}),b.jsx("p",{ref:f,className:"visually-hidden",role:"status","aria-live":"polite"})]})})},qf=({open:s,titleId:e,title:t,onClose:r,children:o,footer:l})=>{const c=Oe.useRef(null);return Oe.useEffect(()=>{const h=c.current;h&&(s&&!h.open?h.showModal():!s&&h.open&&h.close())},[s]),Oe.useEffect(()=>{const h=c.current;if(!h)return;const f=()=>{h.returnValue="",r()};h.addEventListener("close",f);let p;if(!("closedBy"in HTMLDialogElement.prototype)){let v=!1;const S=E=>{const P=h.getBoundingClientRect();return E.clientX<P.left||E.clientX>P.right||E.clientY<P.top||E.clientY>P.bottom},g=E=>{v=S(E)},M=E=>{v&&S(E)&&h.open&&h.close(),v=!1};h.addEventListener("pointerdown",g),h.addEventListener("pointerup",M),p=()=>{h.removeEventListener("pointerdown",g),h.removeEventListener("pointerup",M)}}return()=>{h.removeEventListener("close",f),p==null||p()}},[r]),b.jsxs("dialog",{ref:c,className:"app-dialog","aria-labelledby":e,closedby:"any",children:[b.jsxs("div",{className:"dialog-header",children:[b.jsx("h1",{id:e,className:"dialog-title",children:t}),b.jsx("button",{type:"button",className:"icon-btn",onClick:()=>{var h;return(h=c.current)==null?void 0:h.close()},"aria-label":"Close dialog",style:{minWidth:36,minHeight:36,padding:0},children:b.jsx(ix,{size:18})})]}),b.jsx("div",{className:"dialog-body",children:o}),l&&b.jsx("div",{className:"dialog-footer",children:l})]})},hw=["🌱","🌿","🍓","🍅","🥬","🌶️","🫑","🥕","🌸","🌼","🫛","🧅"],pw=({open:s,tierNumber:e,totalTiers:t,pocket:r,onClose:o,onSavePocket:l})=>{const[c,h]=Oe.useState(""),[f,p]=Oe.useState("all"),[v,S]=Oe.useState(null),[g,M]=Oe.useState(null),[E,P]=Oe.useState(void 0),[_,y]=Oe.useState(void 0),[L,k]=Oe.useState(""),[D,N]=Oe.useState(""),[R,x]=Oe.useState(""),[A,W]=Oe.useState("🌱"),[B,q]=Oe.useState(""),[Y,V]=Oe.useState(""),[ne,te]=Oe.useState(void 0);Oe.useEffect(()=>{s&&r&&(h(""),p(r.customName?"custom":"all"),S(r.plantId??null),M(r.plantId),P(r.varietyId),y(r.varietyName),k(r.plantId&&!r.varietyId&&r.varietyName?r.varietyName:""),N(r.customDays||""),x(r.customName||""),W(r.customEmoji||"🌱"),q(r.notes||""),V(r.plantedDate||""),te(r.photoDataUrl))},[s,r]);const de=Oe.useMemo(()=>li(v),[v]),$=Oe.useMemo(()=>{const O=c.trim().toLowerCase();if(!O)return{plants:[],varieties:[]};const ae=[],ve=[];for(const Te of Fd)if(!(f!=="all"&&f!=="custom"&&Te.category!==f)){Te.name.toLowerCase().includes(O)&&ae.push(Te);for(const _e of Te.varieties)(_e.name.toLowerCase().includes(O)||_e.notes&&_e.notes.toLowerCase().includes(O))&&ve.push({plant:Te,variety:_e})}return{plants:ae,varieties:ve}},[c,f]),K=Oe.useMemo(()=>Fd.filter(O=>!(f!=="all"&&f!=="custom"&&O.category!==f)),[f]);if(!r)return null;const U=f==="custom",G=c.trim().length>0;function F(O=!1){if(!r)return;if(U){const ve=R.trim();l({pocketIndex:r.pocketIndex,plantId:null,varietyId:void 0,varietyName:void 0,customDays:D.trim()||void 0,customName:ve||void 0,customEmoji:ve?A:void 0,notes:B.trim()||void 0,plantedDate:Y||void 0,photoDataUrl:ne},O);return}const ae=L.trim();l({pocketIndex:r.pocketIndex,plantId:g,varietyId:ae?void 0:E,varietyName:ae||_,customDays:ae&&D.trim()||void 0,customName:void 0,customEmoji:void 0,notes:B.trim()||void 0,plantedDate:Y||void 0,photoDataUrl:ne},O)}function Q(){r&&l({pocketIndex:r.pocketIndex,plantId:null})}function ce(O,ae){M(O.id),P(ae==null?void 0:ae.id),y(ae==null?void 0:ae.name),k("")}return b.jsxs(qf,{open:s,titleId:"plant-picker-title",title:`Tier ${e} · Pocket #${r.pocketIndex+1}`,onClose:o,footer:b.jsxs(b.Fragment,{children:[(r.plantId||r.customName)&&b.jsx("button",{type:"button",className:"btn danger",onClick:Q,children:"Clear Spot"}),b.jsx("button",{type:"button",className:"btn",onClick:()=>F(!0),title:"Fill all 6 pockets in this tier with this plant",children:"Fill Whole Tier"}),b.jsx("button",{type:"button",className:"btn primary",onClick:()=>F(!1),children:"Save Spot"})]}),children:[b.jsxs("div",{className:"field-group",children:[b.jsx("label",{htmlFor:"plant-search",className:"visually-hidden",children:"Search plants or seed varieties"}),b.jsx("input",{id:"plant-search",type:"search",className:"text-input",placeholder:"Search any plant or variety (e.g. Rutgers, Albion, Genovese)...",value:c,onChange:O=>{h(O.target.value),f==="custom"&&p("all")},autoFocus:!0})]}),b.jsxs("div",{className:"category-pills",role:"group","aria-label":"Plant categories",children:[b.jsx("button",{type:"button",className:"cat-pill","aria-pressed":f==="all",onClick:()=>{p("all"),S(null)},children:"All"}),Object.keys(Pm).map(O=>b.jsx("button",{type:"button",className:"cat-pill","aria-pressed":f===O,onClick:()=>{p(O),S(null)},children:Pm[O]},O))]}),U?b.jsxs("div",{className:"field-group",children:[b.jsx("label",{htmlFor:"custom-plant-name",className:"field-label",children:"Custom Plant or Seed Variety"}),b.jsxs("div",{style:{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"0.5rem"},children:[b.jsx("input",{id:"custom-plant-name",type:"text",className:"text-input",placeholder:"e.g. Cherokee Purple Tomato",value:R,onChange:O=>x(O.target.value)}),b.jsx("input",{id:"custom-plant-days",type:"text",className:"text-input","aria-label":"Days to harvest",placeholder:"Days (e.g. 75d)",value:D,onChange:O=>N(O.target.value)})]}),b.jsx("span",{className:"field-label",style:{marginTop:"0.35rem"},children:"Pick an Icon"}),b.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.4rem"},children:hw.map(O=>b.jsx("button",{type:"button",className:"icon-btn",style:{minWidth:40,minHeight:40,padding:0,borderWidth:A===O?2:1,borderColor:A===O?"var(--accent)":"var(--border)",background:A===O?"#edf5ef":"var(--surface)"},onClick:()=>W(O),children:O},O))})]}):G?b.jsxs("div",{className:"field-group",style:{gap:"0.65rem"},children:[$.varieties.length>0&&b.jsxs(b.Fragment,{children:[b.jsxs("span",{className:"field-label",children:["Seed Varieties (",$.varieties.length,")"]}),b.jsx("div",{className:"plant-grid",role:"group","aria-label":"Matching seed varieties",children:$.varieties.map(({plant:O,variety:ae})=>{const ve=g===O.id&&E===ae.id;return b.jsxs("button",{type:"button",className:"plant-option-btn","aria-pressed":ve,onClick:()=>ce(O,ae),children:[b.jsx("span",{style:{fontSize:"1.45rem",lineHeight:1},"aria-hidden":"true",children:O.emoji}),b.jsx("span",{style:{fontWeight:700,fontSize:"0.84rem"},children:ae.name}),b.jsxs("span",{style:{fontSize:"0.7rem",color:"var(--text-muted)"},children:[O.name," ",ae.daysToHarvest?`· ${ae.daysToHarvest}`:""]})]},`${O.id}-${ae.id}`)})})]}),$.plants.length>0&&b.jsxs(b.Fragment,{children:[b.jsx("span",{className:"field-label",children:"Plant Types"}),b.jsx("div",{className:"plant-grid",role:"group","aria-label":"Matching plant types",children:$.plants.map(O=>b.jsxs("button",{type:"button",className:"plant-option-btn","aria-pressed":g===O.id&&!E,onClick:()=>{h(""),S(O.id),ce(O,void 0)},children:[b.jsx("span",{style:{fontSize:"1.45rem",lineHeight:1},"aria-hidden":"true",children:O.emoji}),b.jsx("span",{style:{fontWeight:700,fontSize:"0.84rem"},children:O.name}),b.jsxs("span",{style:{fontSize:"0.7rem",color:"var(--accent)",fontWeight:600},children:[O.varieties.length," varieties →"]})]},O.id))})]}),$.varieties.length===0&&$.plants.length===0&&b.jsxs("p",{style:{fontSize:"0.86rem",color:"var(--text-muted)",margin:"0.25rem 0"},children:["No matching varieties found. Try switching to the ",b.jsx("strong",{children:"Custom"}),' tab to add "',c,'".']})]}):de?b.jsxs("div",{className:"field-group",style:{gap:"0.6rem"},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"0.5rem"},children:[b.jsxs("button",{type:"button",className:"icon-btn",style:{minHeight:34,padding:"0.25rem 0.7rem",fontSize:"0.8rem"},onClick:()=>S(null),children:[b.jsx(V_,{size:15}),b.jsx("span",{children:"All Plants"})]}),b.jsxs("span",{style:{fontWeight:700,fontSize:"0.92rem"},children:[de.emoji," ",de.name," Varieties"]})]}),b.jsxs("div",{className:"variety-list",role:"group","aria-label":`${de.name} varieties`,children:[b.jsx("button",{type:"button",className:"variety-row-btn","aria-pressed":g===de.id&&!E&&!L.trim(),onClick:()=>ce(de,void 0),children:b.jsxs("div",{children:[b.jsxs("div",{style:{fontWeight:700,fontSize:"0.88rem"},children:["General ",de.name]}),b.jsxs("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:["Any variety · ",de.daysToHarvest]})]})}),de.varieties.map(O=>{const ae=g===de.id&&E===O.id&&!L.trim();return b.jsxs("button",{type:"button",className:"variety-row-btn","aria-pressed":ae,onClick:()=>ce(de,O),children:[b.jsxs("div",{children:[b.jsx("div",{style:{fontWeight:700,fontSize:"0.88rem"},children:O.name}),O.notes&&b.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:O.notes})]}),O.daysToHarvest&&b.jsx("span",{className:"tier-tag",children:O.daysToHarvest})]},O.id)})]}),b.jsxs("div",{className:"field-group",children:[b.jsxs("label",{htmlFor:"custom-variety-input",className:"field-label",children:["Or enter another ",de.name," variety:"]}),b.jsxs("div",{style:{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"0.5rem"},children:[b.jsx("input",{id:"custom-variety-input",type:"text",className:"text-input",placeholder:`e.g. Custom ${de.name}`,value:L,onChange:O=>{k(O.target.value),M(de.id),P(void 0),y(void 0)}}),b.jsx("input",{id:"custom-variety-days",type:"text",className:"text-input","aria-label":"Days to harvest",placeholder:"Days (e.g. 75d)",value:D,onChange:O=>N(O.target.value)})]})]})]}):b.jsx("div",{className:"plant-grid",role:"group","aria-label":"Select a plant type to see varieties",children:K.map(O=>{const ae=g===O.id;return b.jsxs("button",{type:"button",className:"plant-option-btn","aria-pressed":ae,onClick:()=>{S(O.id),g!==O.id&&ce(O,O.varieties[0])},children:[b.jsx("span",{style:{fontSize:"1.55rem",lineHeight:1},"aria-hidden":"true",children:O.emoji}),b.jsx("span",{style:{fontWeight:700,fontSize:"0.85rem"},children:O.name}),b.jsxs("span",{style:{fontSize:"0.72rem",color:"var(--text-muted)",display:"inline-flex",alignItems:"center",gap:"0.15rem"},children:[O.varieties.length," varieties ",b.jsx(Wg,{size:12})]})]},O.id)})}),b.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.65rem"},children:[b.jsxs("div",{className:"field-group",children:[b.jsx("label",{htmlFor:"pocket-date",className:"field-label",children:"Planted Date"}),b.jsx("input",{id:"pocket-date",type:"date",className:"text-input",value:Y,onChange:O=>V(O.target.value)})]}),b.jsxs("div",{className:"field-group",children:[b.jsx("label",{htmlFor:"pocket-notes",className:"field-label",children:"Notes (optional)"}),b.jsx("input",{id:"pocket-notes",type:"text",className:"text-input",placeholder:"e.g. From seed",value:B,onChange:O=>q(O.target.value)})]})]}),(()=>{const O=Rf({pocketIndex:r.pocketIndex,plantId:U?null:g,varietyId:E,varietyName:L.trim()||_,customDays:D.trim()||void 0,plantedDate:Y||void 0}),ae=U?null:t0(li(g),e-1,t);return b.jsxs(b.Fragment,{children:[O&&b.jsxs("div",{className:"tier-tip-banner",style:{background:"#edf5ef",borderColor:"#c3dec9"},children:[b.jsx(Y_,{size:15,style:{flexShrink:0,color:"#2D5A3C"}}),b.jsxs("span",{children:["Harvest progress: ",b.jsx("strong",{children:O.label})," (",O.elapsedDays," of ~",O.targetDays," days · ",O.progressPct,"%)"]})]}),ae&&b.jsxs("div",{className:"tier-tip-banner",style:{background:"#fff8e8",borderColor:"#edd498"},children:[b.jsx(Kg,{size:15,style:{flexShrink:0,color:"#B8760A"}}),b.jsx("span",{children:ae})]})]})})(),b.jsxs("div",{className:"field-group",children:[b.jsx("span",{className:"field-label",children:"Growth Photo (optional)"}),b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.65rem",flexWrap:"wrap"},children:[b.jsxs("label",{className:"btn",style:{display:"inline-flex",alignItems:"center",gap:"0.35rem",cursor:"pointer"},children:[b.jsx(Vg,{size:16}),b.jsx("span",{children:ne?"Replace Photo":"Add Photo"}),b.jsx("input",{type:"file",accept:"image/*",capture:"environment",style:{display:"none"},onChange:async O=>{var ve;const ae=(ve=O.target.files)==null?void 0:ve[0];if(ae)try{const Te=await vx(ae);te(Te)}catch{}}})]}),ne&&b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[b.jsx("img",{src:ne,alt:"Pocket growth",style:{width:52,height:52,objectFit:"cover",borderRadius:8,border:"1px solid var(--border)"}}),b.jsx("button",{type:"button",className:"btn danger",style:{minHeight:36,padding:"0.25rem 0.6rem"},onClick:()=>te(void 0),"aria-label":"Remove photo",children:b.jsx($g,{size:14})})]})]})]})]})},mw=({open:s,mode:e,initialTower:t,canDelete:r,onClose:o,onSubmit:l,onDelete:c})=>{const[h,f]=Oe.useState(""),[p,v]=Oe.useState("original-5"),[S,g]=Oe.useState(5),[M,E]=Oe.useState("evergreen"),[P,_]=Oe.useState("#3B8282");Oe.useEffect(()=>{s&&(e==="edit"&&t?(f(t.name),v(t.model),g(t.tiers.length),E(t.colorId),_(t.customColor||"#3B8282")):(f(""),v("original-5"),g(5),E("terracotta"),_("#3B8282")))},[s,e,t]);function y(k){v(k),k!=="custom"&&g(Ks[k].defaultTiers)}const L=Ud(M,P);return b.jsxs(qf,{open:s,titleId:"tower-modal-title",title:e==="create"?"Add GreenStalk Tower":"Tower Settings",onClose:o,footer:b.jsxs(b.Fragment,{children:[e==="edit"&&r&&c&&b.jsx("button",{type:"button",className:"btn danger",onClick:c,children:"Delete Tower"}),b.jsx("button",{type:"button",className:"btn",onClick:o,children:"Cancel"}),b.jsx("button",{type:"button",className:"btn primary",onClick:()=>l({name:h.trim()||"My GreenStalk",model:p,colorId:M,customColor:M==="custom"?P:void 0,tierCount:S}),children:e==="create"?"Create Tower":"Save Changes"})]}),children:[b.jsxs("div",{className:"field-group",children:[b.jsx("label",{htmlFor:"tower-name-input",className:"field-label",children:"Tower Name"}),b.jsx("input",{id:"tower-name-input",type:"text",className:"text-input",placeholder:"e.g. Deck Strawberry Tower",value:h,onChange:k=>f(k.target.value),autoFocus:!0})]}),b.jsxs("div",{className:"field-group",children:[b.jsx("label",{htmlFor:"tower-model-select",className:"field-label",children:"Tower Model"}),b.jsx("select",{id:"tower-model-select",className:"select-input",value:p,onChange:k=>y(k.target.value),children:Object.keys(Ks).map(k=>b.jsx("option",{value:k,children:Ks[k].label},k))}),b.jsx("span",{style:{fontSize:"0.8rem",color:"var(--text-muted)"},children:Ks[p].description})]}),b.jsxs("div",{className:"field-group",children:[b.jsxs("label",{htmlFor:"tower-tier-count",className:"field-label",children:["Number of Tiers (",S," tiers · ",S*6," pockets)"]}),b.jsx("input",{id:"tower-tier-count",type:"range",min:2,max:7,value:S,onChange:k=>{g(Number(k.target.value)),v("custom")}})]}),b.jsxs("div",{className:"field-group",children:[b.jsxs("span",{className:"field-label",children:["Tower Color — ",L.name]}),b.jsxs("div",{className:"color-strip",role:"group","aria-label":"Select tower color",children:[nu.map(k=>b.jsx("button",{type:"button",className:"color-swatch",style:{backgroundColor:k.hex},"aria-label":k.name,"aria-pressed":M===k.id,onClick:()=>E(k.id),title:k.name},k.id)),b.jsxs("label",{className:"custom-color-wrap",title:"Pick custom color",children:["+",b.jsx("input",{type:"color",className:"custom-color-input","aria-label":"Custom tower color",value:P,onChange:k=>{_(k.target.value),E("custom")}})]})]})]})]})},gw=({open:s,towers:e,seasons:t,seedChecks:r,onClose:o,onToggleSeedCheck:l,onClearSeedChecks:c,onSaveSeason:h,onRestoreSeason:f,onDeleteSeason:p,onImportTowers:v,googleClientId:S,googleAccessToken:g,linkedSheet:M,autoSyncSheet:E,onSaveGoogleConfig:P})=>{const[_,y]=Oe.useState("seeds"),[L,k]=Oe.useState(""),[D,N]=Oe.useState(!1),[R,x]=Oe.useState(!1),[A,W]=Oe.useState(!1),[B,q]=Oe.useState(!1),[Y,V]=Oe.useState(""),[ne,te]=Oe.useState(null),[de,$]=Oe.useState(null),K=ad||S.trim(),U=Oe.useMemo(()=>gx(e),[e]);function G(){const ce={version:1,exportedAt:new Date().toISOString(),towers:e,seasons:t},O=new Blob([JSON.stringify(ce,null,2)],{type:"application/json"}),ae=URL.createObjectURL(O),ve=document.createElement("a");ve.href=ae,ve.download=`greenstalk-plan-${new Date().toISOString().slice(0,10)}.json`,ve.click(),URL.revokeObjectURL(ae)}async function F(){const ce=dx(e),O=`${window.location.origin}${window.location.pathname}${ce}`;try{await navigator.clipboard.writeText(O),N(!0),setTimeout(()=>N(!1),2500)}catch{window.location.hash=ce,N(!0),setTimeout(()=>N(!1),2500)}}async function Q(ce){var ae;$(null);const O=(ae=ce.target.files)==null?void 0:ae[0];if(O)try{const ve=await O.text(),Te=JSON.parse(ve),_e=Array.isArray(Te)?Te:Te==null?void 0:Te.towers;if(!Array.isArray(_e)||_e.length===0){$("Invalid backup file: no towers found.");return}v(_e),o()}catch{$("Could not parse JSON backup file.")}}return b.jsxs(qf,{open:s,titleId:"garden-tools-title",title:"Garden Hub & Tools",onClose:o,footer:b.jsx("button",{type:"button",className:"btn primary",onClick:o,children:"Done"}),children:[b.jsxs("div",{className:"category-pills",role:"tablist","aria-label":"Garden tools",children:[b.jsxs("button",{type:"button",role:"tab","aria-selected":_==="seeds",className:"cat-pill","aria-pressed":_==="seeds",onClick:()=>y("seeds"),children:[b.jsx(ex,{size:13,style:{marginRight:4,verticalAlign:"-2px"}}),"Seed List (",U.length,")"]}),b.jsxs("button",{type:"button",role:"tab","aria-selected":_==="sheets",className:"cat-pill","aria-pressed":_==="sheets",onClick:()=>y("sheets"),children:[b.jsx(Am,{size:13,style:{marginRight:4,verticalAlign:"-2px"}}),"Google Sheets"]}),b.jsxs("button",{type:"button",role:"tab","aria-selected":_==="seasons",className:"cat-pill","aria-pressed":_==="seasons",onClick:()=>y("seasons"),children:[b.jsx(G_,{size:13,style:{marginRight:4,verticalAlign:"-2px"}}),"Seasons (",t.length,")"]}),b.jsxs("button",{type:"button",role:"tab","aria-selected":_==="backup",className:"cat-pill","aria-pressed":_==="backup",onClick:()=>y("backup"),children:[b.jsx(nd,{size:13,style:{marginRight:4,verticalAlign:"-2px"}}),"Backup & Share"]})]}),_==="seeds"&&b.jsxs("div",{className:"field-group",style:{gap:"0.6rem"},children:[b.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[b.jsxs("span",{className:"field-label",children:["Needed across ",e.length," ",e.length===1?"tower":"towers"]}),Object.values(r).some(Boolean)&&b.jsx("button",{type:"button",className:"btn",style:{minHeight:30,padding:"0.2rem 0.6rem",fontSize:"0.78rem"},onClick:c,children:"Uncheck All"})]}),U.length===0?b.jsx("p",{style:{fontSize:"0.86rem",color:"var(--text-muted)",margin:0},children:"No plants added yet. Tap pockets on your tower to build your seed list!"}):b.jsx("div",{className:"variety-list",children:U.map(ce=>{const O=!!r[ce.key];return b.jsxs("button",{type:"button",className:"variety-row-btn","aria-pressed":O,onClick:()=>l(ce.key),style:{opacity:O?.6:1},children:[b.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.55rem"},children:[b.jsx("span",{style:{width:22,height:22,borderRadius:6,border:"1.5px solid var(--accent)",background:O?"var(--accent)":"#fff",color:"#fff",display:"grid",placeItems:"center",flexShrink:0},children:O&&b.jsx(Zs,{size:14})}),b.jsx("span",{style:{fontSize:"1.2rem"},children:ce.emoji}),b.jsxs("div",{children:[b.jsx("div",{style:{fontWeight:700,fontSize:"0.88rem",textDecoration:O?"line-through":"none"},children:ce.name}),b.jsx("div",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:ce.plantType})]})]}),b.jsxs("span",{className:"tier-tag",children:[ce.count,"× pockets"]})]},ce.key)})})]}),_==="sheets"&&b.jsxs("div",{className:"field-group",style:{gap:"0.75rem"},children:[b.jsxs("div",{style:{padding:"0.8rem",borderRadius:"var(--radius-sm)",border:"1px solid #c3dec9",background:"#edf5ef",display:"flex",flexDirection:"column",gap:"0.6rem"},children:[b.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"0.5rem"},children:[b.jsx("span",{className:"field-label",style:{color:"#1f402a"},children:"Direct Google Sheets Sync"}),!ad&&b.jsxs("button",{type:"button",className:"btn",style:{minHeight:30,padding:"0.15rem 0.55rem",fontSize:"0.74rem",display:"inline-flex",alignItems:"center",gap:4},onClick:()=>W(ce=>!ce),children:[b.jsx("span",{children:"OAuth Setup"}),A?b.jsx(j_,{size:13}):b.jsx(W_,{size:13})]})]}),!ad&&(A||!K)&&b.jsxs("div",{style:{fontSize:"0.77rem",color:"#1f402a",display:"flex",flexDirection:"column",gap:"0.45rem"},children:[b.jsxs("div",{children:["To enable 1-click ",b.jsx("strong",{children:"Connect Google Account"})," for everyone:",b.jsx("br",{}),"1. In Google Cloud Console, enable ",b.jsx("strong",{children:"Google Sheets API"}),".",b.jsx("br",{}),"2. Create an ",b.jsx("strong",{children:"OAuth Client ID (Web application)"})," with authorized JS origin"," ",b.jsx("code",{children:window.location.origin}),".",b.jsx("br",{}),"3. Paste the Client ID below (or set ",b.jsx("code",{children:"VITE_GOOGLE_CLIENT_ID"})," in the build)."]}),b.jsx("input",{type:"text",className:"text-input","aria-label":"Google OAuth Client ID",placeholder:"1234567890-abc...apps.googleusercontent.com",value:S,onChange:ce=>P({clientId:ce.target.value})})]}),!g||!M?b.jsxs("button",{type:"button",className:"btn primary",disabled:!K||B,style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.45rem"},onClick:async()=>{if(K){q(!0),te(null);try{const ce=await Im(K),O=M??await Ax(ce);await ql(ce,O.spreadsheetId,O.sheetId,e),P({accessToken:ce,linkedSheet:O}),te("Connected & synced to your Google Sheet!")}catch(ce){te(ce instanceof Error?ce.message:"Google sign-in failed.")}finally{q(!1)}}},children:[b.jsx(Am,{size:16}),b.jsx("span",{children:B?"Connecting...":"Connect Google Account & Create Sheet"})]}):b.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[b.jsxs("div",{style:{display:"flex",gap:"0.45rem",flexWrap:"wrap"},children:[b.jsxs("button",{type:"button",className:"btn primary",disabled:B,style:{display:"inline-flex",alignItems:"center",gap:5},onClick:async()=>{q(!0),te(null);try{let ce=g;try{await ql(ce,M.spreadsheetId,M.sheetId,e)}catch{ce=await Im(K),await ql(ce,M.spreadsheetId,M.sheetId,e),P({accessToken:ce})}te("Google Sheet updated!")}catch(ce){te(ce instanceof Error?ce.message:"Sync failed.")}finally{q(!1)}},children:[b.jsx(J_,{size:14}),b.jsx("span",{children:B?"Syncing...":"Sync Now"})]}),b.jsxs("a",{href:M.spreadsheetUrl,target:"_blank",rel:"noopener noreferrer",className:"btn",style:{display:"inline-flex",alignItems:"center",gap:5,textDecoration:"none"},children:[b.jsx(wm,{size:14}),b.jsx("span",{children:"Open My Sheet"})]}),b.jsx("button",{type:"button",className:"btn",onClick:()=>P({accessToken:null,linkedSheet:null,autoSync:!1}),children:"Disconnect"})]}),b.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"0.45rem",fontSize:"0.8rem",cursor:"pointer"},children:[b.jsx("input",{type:"checkbox",checked:E,onChange:ce=>P({autoSync:ce.target.checked})}),b.jsx("span",{children:"Automatically update Google Sheet when I make changes"})]})]})]}),b.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.5rem"},children:[b.jsxs("button",{type:"button",className:"btn primary",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.4rem"},onClick:async()=>{var ce;try{const O=Mx(e),ae=Sx(e);typeof ClipboardItem<"u"&&((ce=navigator.clipboard)!=null&&ce.write)?await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([O],{type:"text/html"}),"text/plain":new Blob([ae],{type:"text/plain"})})]):await navigator.clipboard.writeText(ae),x(!0),setTimeout(()=>x(!1),2500)}catch{te("Clipboard blocked — use Download CSV instead.")}},children:[R?b.jsx(Zs,{size:16}):b.jsx(Tm,{size:16}),b.jsx("span",{children:R?"Copied Styled Table!":"Copy Styled for Sheets"})]}),b.jsxs("a",{href:"https://sheets.new",target:"_blank",rel:"noopener noreferrer",className:"btn",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.4rem",textDecoration:"none"},children:[b.jsx(wm,{size:15}),b.jsx("span",{children:"New Google Sheet"})]})]}),b.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.5rem"},children:[b.jsxs("button",{type:"button",className:"btn",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.4rem"},onClick:()=>{const ce=yx(e),O=new Blob([ce],{type:"text/csv;charset=utf-8;"}),ae=URL.createObjectURL(O),ve=document.createElement("a");ve.href=ae,ve.download=`greenstalk-sheets-${new Date().toISOString().slice(0,10)}.csv`,ve.click(),URL.revokeObjectURL(ae)},children:[b.jsx(nd,{size:15}),b.jsx("span",{children:"Download CSV"})]}),b.jsxs("label",{className:"btn",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.4rem",cursor:"pointer"},children:[b.jsx(Cm,{size:15}),b.jsx("span",{children:"Import CSV"}),b.jsx("input",{type:"file",accept:".csv,text/csv",style:{display:"none"},onChange:async ce=>{var ae;te(null);const O=(ae=ce.target.files)==null?void 0:ae[0];if(O)try{const ve=await O.text(),Te=Dm(ve);if(Te.length===0){te("No tower rows found in CSV.");return}v(Te),o()}catch(ve){te(ve instanceof Error?ve.message:"Failed to parse CSV.")}}})]})]}),b.jsxs("div",{className:"field-group",style:{marginTop:"0.25rem"},children:[b.jsx("label",{htmlFor:"gsheet-csv-url",className:"field-label",children:"Sync from a Published Google Sheet CSV URL"}),b.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[b.jsx("input",{id:"gsheet-csv-url",type:"url",className:"text-input",placeholder:"https://docs.google.com/spreadsheets/d/.../pub?output=csv",value:Y,onChange:ce=>V(ce.target.value)}),b.jsx("button",{type:"button",className:"btn",onClick:async()=>{if(te(null),!!Y.trim())try{const ce=await fetch(Y.trim());if(!ce.ok)throw new Error(`HTTP ${ce.status}`);const O=await ce.text(),ae=Dm(O);if(ae.length===0)throw new Error("No tower rows found.");v(ae),o()}catch{te("Could not load that URL. Make sure the sheet is published as CSV.")}},children:"Import"})]}),b.jsx("span",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:"In Google Sheets: File → Share → Publish to web → Comma-separated values (.csv)"})]}),ne&&b.jsx("p",{style:{color:"var(--danger)",fontSize:"0.82rem",margin:0},children:ne})]}),_==="seasons"&&b.jsxs("div",{className:"field-group",style:{gap:"0.75rem"},children:[b.jsxs("div",{style:{display:"flex",gap:"0.45rem"},children:[b.jsx("input",{type:"text",className:"text-input",placeholder:"e.g. Spring 2026",value:L,onChange:ce=>k(ce.target.value)}),b.jsx("button",{type:"button",className:"btn primary",onClick:()=>{h(L.trim()||`Season ${t.length+1}`),k("")},children:"Save Snapshot"})]}),t.length===0?b.jsx("p",{style:{fontSize:"0.85rem",color:"var(--text-muted)",margin:0},children:"Save a snapshot of your current towers before replanting for a new season so you can rotate crops easily."}):b.jsx("div",{className:"variety-list",children:t.map(ce=>b.jsxs("div",{className:"variety-row-btn",style:{cursor:"default"},children:[b.jsxs("div",{children:[b.jsx("div",{style:{fontWeight:700,fontSize:"0.88rem"},children:ce.name}),b.jsxs("div",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:[ce.towers.length," ",ce.towers.length===1?"tower":"towers"," ·"," ",new Date(ce.savedAt).toLocaleDateString()]})]}),b.jsxs("div",{style:{display:"flex",gap:"0.35rem"},children:[b.jsxs("button",{type:"button",className:"btn",style:{minHeight:34,padding:"0.2rem 0.6rem",fontSize:"0.78rem"},onClick:()=>f(ce),title:"Restore this season layout",children:[b.jsx(jg,{size:13,style:{marginRight:4,verticalAlign:"-2px"}}),"Load"]}),b.jsx("button",{type:"button",className:"btn danger",style:{minHeight:34,padding:"0.2rem 0.55rem"},onClick:()=>p(ce.id),"aria-label":`Delete ${ce.name}`,children:b.jsx($g,{size:13})})]})]},ce.id))})]}),_==="backup"&&b.jsxs("div",{className:"field-group",style:{gap:"0.75rem"},children:[b.jsx("p",{style:{fontSize:"0.85rem",color:"var(--text-muted)",margin:0},children:"Your plan is saved automatically on this device. Use these tools to move or back up your towers across devices."}),b.jsxs("button",{type:"button",className:"btn primary",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.45rem"},onClick:F,children:[D?b.jsx(Zs,{size:16}):b.jsx(Tm,{size:16}),b.jsx("span",{children:D?"Shareable Link Copied!":"Copy Shareable Plan Link"})]}),b.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.5rem"},children:[b.jsxs("button",{type:"button",className:"btn",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.4rem"},onClick:G,children:[b.jsx(nd,{size:16}),b.jsx("span",{children:"Export JSON"})]}),b.jsxs("label",{className:"btn",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:"0.4rem",cursor:"pointer"},children:[b.jsx(Cm,{size:16}),b.jsx("span",{children:"Import JSON"}),b.jsx("input",{type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Q})]})]}),de&&b.jsx("p",{style:{color:"var(--danger)",fontSize:"0.82rem",margin:0},children:de})]})]})},vw=()=>{var $,K;const[s,e]=Oe.useState(()=>{const U=fx(window.location.hash);return U?(window.history.replaceState(null,"",window.location.pathname),U):sx()}),[t,r]=Oe.useState(()=>{var U;return((U=s[0])==null?void 0:U.id)??""}),[o,l]=Oe.useState(0),[c,h]=Oe.useState(()=>ox()),[f,p]=Oe.useState(()=>ux()),[v,S]=Oe.useState(null),[g,M]=Oe.useState(null),[E,P]=Oe.useState(!1),[_,y]=Oe.useState(()=>localStorage.getItem("greenstalk-google-client-id")||""),[L,k]=Oe.useState(null),[D,N]=Oe.useState(()=>{try{const U=localStorage.getItem("greenstalk-linked-sheet");return U?JSON.parse(U):null}catch{return null}}),[R,x]=Oe.useState(()=>localStorage.getItem("greenstalk-sheet-autosync")==="true");Oe.useEffect(()=>{if(ax(s),R&&L&&D){const U=globalThis.setTimeout(()=>{ql(L,D.spreadsheetId,D.sheetId,s).catch(()=>{})},1200);return()=>globalThis.clearTimeout(U)}},[s,R,L,D]),Oe.useEffect(()=>{lx(c)},[c]),Oe.useEffect(()=>{cx(f)},[f]);const A=Oe.useMemo(()=>s.find(U=>U.id===t)??s[0],[s,t]);if(Oe.useEffect(()=>{A&&o>=A.tiers.length&&l(Math.max(0,A.tiers.length-1))},[A,o]),!A)return null;const W=Ud(A.colorId,A.customColor),B=A.tiers.length*6,q=A.tiers.reduce((U,G)=>U+G.pockets.filter(F=>F.plantId!==null||F.customName).length,0);function Y(U){e(G=>G.map(F=>F.id===A.id?U(F):F))}function V(U,G=!1){if(!v)return;const{tierIndex:F,pocketIndex:Q}=v;Y(ce=>({...ce,tiers:ce.tiers.map((O,ae)=>ae!==F?O:{...O,pockets:O.pockets.map(ve=>G||ve.pocketIndex===Q?{...U,pocketIndex:ve.pocketIndex}:ve)})})),S(null)}function ne(U){if(g==="create"){const G=e0(U);e(F=>[...F,G]),r(G.id),l(0)}else g==="edit"&&Y(G=>{let F=G.tiers;if(U.tierCount>G.tiers.length){const Q=Cf(U.tierCount-G.tiers.length).map((ce,O)=>({...ce,tierNumber:G.tiers.length+O+1}));F=[...G.tiers,...Q]}else U.tierCount<G.tiers.length&&(F=G.tiers.slice(0,U.tierCount));return{...G,name:U.name,model:U.model,colorId:U.colorId,customColor:U.customColor,tiers:F}});M(null)}function te(){if(s.length<=1)return;const U=s.filter(G=>G.id!==A.id);e(U),r(U[0].id),l(0),M(null)}const de=v!==null?(($=A.tiers[v.tierIndex])==null?void 0:$.pockets[v.pocketIndex])??null:null;return b.jsxs("div",{className:"app-shell",children:[b.jsx("header",{className:"app-header",children:b.jsxs("div",{className:"header-inner",children:[b.jsxs("div",{className:"brand-row",children:[b.jsxs("h1",{className:"brand-title",children:[b.jsx("span",{className:"brand-badge",style:{background:W.hex},"aria-hidden":"true",children:b.jsx(tx,{size:18})}),"GreenStalk Planner"]}),b.jsxs("div",{className:"header-actions",children:[b.jsxs("button",{type:"button",className:"icon-btn",onClick:()=>P(!0),"aria-label":"Garden tools, seed list, and backup",children:[b.jsx(q_,{size:17}),b.jsx("span",{children:"Tools"})]}),b.jsxs("button",{type:"button",className:"icon-btn",onClick:()=>M("edit"),"aria-label":"Tower settings",children:[b.jsx(Q_,{size:17}),b.jsx("span",{children:"Settings"})]}),b.jsxs("button",{type:"button",className:"icon-btn primary",onClick:()=>M("create"),children:[b.jsx(Xg,{size:17}),b.jsx("span",{children:"Add Tower"})]})]})]}),b.jsx("div",{className:"tower-tabs",role:"group","aria-label":"Your towers",children:s.map(U=>{const G=Ud(U.colorId,U.customColor),F=U.id===A.id;return b.jsxs("button",{type:"button",className:"tower-tab","aria-pressed":F,onClick:()=>{r(U.id),l(0)},children:[b.jsx("span",{className:"tower-dot",style:{background:G.hex},"aria-hidden":"true"}),b.jsx("span",{children:U.name})]},U.id)})})]})}),b.jsxs("main",{className:"app-main",children:[b.jsxs("aside",{className:"card tower-overview-card","aria-label":"Tower overview and color",children:[b.jsx("div",{className:"tower-meta-header",children:b.jsxs("div",{children:[b.jsx("h2",{className:"tower-name",children:A.name}),b.jsxs("p",{className:"tower-subtitle",children:[((K=Ks[A.model])==null?void 0:K.label)??"Custom"," · ",q,"/",B," planted"]})]})}),b.jsx(uw,{tower:A,color:W,activeTierIndex:o,onSelectTier:l,onSelectPocket:(U,G)=>S({tierIndex:U,pocketIndex:G})}),b.jsx("div",{className:"care-bar",role:"group","aria-label":"Tower care log",children:(()=>{const U=id(A.lastWatered),G=id(A.lastFertilized),F=id(A.lastRotated);return b.jsxs(b.Fragment,{children:[b.jsxs("button",{type:"button",className:`care-btn ${U?"done-today":""}`,"aria-pressed":U,onClick:()=>Y(Q=>({...Q,lastWatered:U?void 0:new Date().toISOString()})),title:U?"Tap to clear today’s watering log":"Log watered today",children:[U?b.jsx(Zs,{size:15,style:{color:"#2D5A3C"}}):b.jsx($_,{size:15,style:{color:"#2F7A78"}}),b.jsx("span",{className:"care-label",children:U?"Watered ✓":"Watered"}),b.jsx("span",{className:"care-sub",children:rd(A.lastWatered)})]}),b.jsxs("button",{type:"button",className:`care-btn ${G?"done-today":""}`,"aria-pressed":G,onClick:()=>Y(Q=>({...Q,lastFertilized:G?void 0:new Date().toISOString()})),title:G?"Tap to clear today’s feeding log":"Log fertilized today",children:[G?b.jsx(Zs,{size:15,style:{color:"#2D5A3C"}}):b.jsx(Yg,{size:15,style:{color:"#6B7B47"}}),b.jsx("span",{className:"care-label",children:G?"Fed ✓":"Fed"}),b.jsx("span",{className:"care-sub",children:rd(A.lastFertilized)})]}),b.jsxs("button",{type:"button",className:`care-btn ${F?"done-today":""}`,"aria-pressed":F,onClick:()=>Y(Q=>({...Q,lastRotated:F?void 0:new Date().toISOString(),rotationDeg:((Q.rotationDeg??0)+90)%360})),title:"Log 90° tower rotation",children:[F?b.jsx(Zs,{size:15,style:{color:"#2D5A3C"}}):b.jsx(qg,{size:15,style:{color:"#C25E3E"}}),b.jsx("span",{className:"care-label",children:F?"Rotated ✓":"Rotate 90°"}),b.jsx("span",{className:"care-sub",children:rd(A.lastRotated)})]})]})})()}),b.jsxs("div",{className:"field-group",children:[b.jsxs("span",{className:"field-label",children:["Tower Color (",W.name,")"]}),b.jsxs("div",{className:"color-strip",role:"group","aria-label":"Quick change tower color",children:[nu.map(U=>b.jsx("button",{type:"button",className:"color-swatch",style:{backgroundColor:U.hex},"aria-label":`Set tower color to ${U.name}`,"aria-pressed":A.colorId===U.id,onClick:()=>Y(G=>({...G,colorId:U.id,customColor:void 0})),title:U.name},U.id)),b.jsxs("label",{className:"custom-color-wrap",title:"Pick custom tower color",children:["+",b.jsx("input",{type:"color",className:"custom-color-input","aria-label":"Pick custom tower color",value:W.hex,onChange:U=>Y(G=>({...G,colorId:"custom",customColor:U.target.value}))})]})]})]})]}),b.jsx(fw,{tower:A,color:W,activeTierIndex:o,onTierChange:l,onSelectPocket:(U,G)=>S({tierIndex:U,pocketIndex:G})})]}),b.jsx(pw,{open:v!==null,tierNumber:v!==null?v.tierIndex+1:1,totalTiers:A.tiers.length,pocket:de,onClose:()=>S(null),onSavePocket:V}),b.jsx(mw,{open:g!==null,mode:g??"create",initialTower:A,canDelete:s.length>1,onClose:()=>M(null),onSubmit:ne,onDelete:te}),b.jsx(gw,{open:E,towers:s,seasons:c,seedChecks:f,onClose:()=>P(!1),onToggleSeedCheck:U=>p(G=>({...G,[U]:!G[U]})),onClearSeedChecks:()=>p({}),onSaveSeason:U=>h(G=>[{id:`season-${Date.now()}`,name:U,savedAt:new Date().toISOString(),towers:JSON.parse(JSON.stringify(s))},...G]),onRestoreSeason:U=>{var G;e(JSON.parse(JSON.stringify(U.towers))),r(((G=U.towers[0])==null?void 0:G.id)??""),l(0),P(!1)},onDeleteSeason:U=>h(G=>G.filter(F=>F.id!==U)),onImportTowers:U=>{var G;e(U),r(((G=U[0])==null?void 0:G.id)??""),l(0)},googleClientId:_,googleAccessToken:L,linkedSheet:D,autoSyncSheet:R,onSaveGoogleConfig:U=>{U.clientId!==void 0&&(y(U.clientId),localStorage.setItem("greenstalk-google-client-id",U.clientId)),U.accessToken!==void 0&&k(U.accessToken),U.linkedSheet!==void 0&&(N(U.linkedSheet),U.linkedSheet?localStorage.setItem("greenstalk-linked-sheet",JSON.stringify(U.linkedSheet)):localStorage.removeItem("greenstalk-linked-sheet")),U.autoSync!==void 0&&(x(U.autoSync),localStorage.setItem("greenstalk-sheet-autosync",String(U.autoSync)))}})]})};k_.createRoot(document.getElementById("root")).render(b.jsx(Oe.StrictMode,{children:b.jsx(vw,{})}));
